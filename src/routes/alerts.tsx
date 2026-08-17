import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, MapPin, Search as SearchIcon, Siren } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { alerts, trapImages, type Severity } from "@/data/demo";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Wildlife Alert Center — PenchGuard AI" },
      {
        name: "description",
        content:
          "Explainable movement alerts with evidence, survey quality and recommended actions for forest officers.",
      },
      { property: "og:title", content: "Wildlife Alert Center — PenchGuard AI" },
      {
        property: "og:description",
        content: "Decision-support alerts for buffer movement, new stations and prolonged absence.",
      },
    ],
  }),
  component: AlertsPage,
});

const filters: ("All" | Severity)[] = ["All", "critical", "high", "medium", "resolved"];
const labelFor = (f: string) => (f === "All" ? "All" : f[0]!.toUpperCase() + f.slice(1));

function AlertsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [evidenceFor, setEvidenceFor] = useState<string | null>(null);

  const list = alerts.filter((a) => filter === "All" || a.severity === filter);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Decision support"
        title="Wildlife Alert Center"
        description="Every alert explains what changed, why it matters and how reliable the evidence is. Final management decisions remain with the forest officer."
        actions={
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  filter === f
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {labelFor(f)}
              </button>
            ))}
          </div>
        }
      />

      <div className="space-y-4">
        {list.map((a) => (
          <article
            key={a.id}
            className={cn(
              "panel p-5 transition-all duration-200 hover:shadow-[var(--shadow-lift)]",
              a.severity === "critical" && "border-destructive/40",
              a.severity === "high" && "border-warning/40",
            )}
          >
            <div className="flex flex-wrap items-start gap-4">
              <div
                className={cn(
                  "rounded-xl border p-2.5",
                  a.severity === "critical"
                    ? "border-destructive/40 bg-destructive/10 text-destructive"
                    : a.severity === "resolved"
                      ? "border-border bg-surface-2/60 text-muted-foreground"
                      : "border-warning/40 bg-warning/10 text-warning",
                )}
              >
                {a.severity === "critical" ? (
                  <Siren className="size-5" strokeWidth={1.8} />
                ) : (
                  <AlertTriangle className="size-5" strokeWidth={1.8} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-semibold uppercase tracking-tight">
                    {a.type}
                  </h2>
                  <span className="rounded-full border border-border bg-surface-2/60 px-2 py-0.5 text-[11px] text-muted-foreground">
                    {a.id}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <StatusDot
                      tone={a.severity === "critical" ? "critical" : a.severity === "resolved" ? "muted" : "warning"}
                      pulse={a.status === "Open"}
                    />
                    {a.status}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                  <span>Tiger <span className="font-medium text-foreground">{a.tiger}</span></span>
                  <span>Detected at <span className="font-medium text-foreground">{a.station}</span></span>
                  <span>Evidence: {a.evidence}</span>
                  <span>{a.detected}</span>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  <Explain title="What changed?" body={a.whatChanged} />
                  <Explain title="Why does it matter?" body={a.whyMatters} />
                  <Explain title="Evidence" body={a.evidenceDetail} />
                  <Explain title="Survey quality" body={a.surveyQuality} />
                  <Explain title="Recommended action" body={a.recommendation} tone="primary" />
                  <div className="rounded-lg border border-border bg-surface-2/40 px-3 py-2.5">
                    <div className="label-eyebrow mb-2">Confidence</div>
                    <ConfidenceBar value={a.confidence} />
                    <div className="numeric mt-2 font-display text-xl font-semibold">{a.confidence}%</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => toast.info(`${a.id} marked as under investigation (demo)`)}>
                    <SearchIcon className="size-4" /> Investigate
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/map">
                      <MapPin className="size-4" /> View on Map
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEvidenceFor(a.id)}>
                    View Evidence
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <Link to="/review">Send to Human Review</Link>
                  </Button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={Boolean(evidenceFor)} onOpenChange={(o) => !o && setEvidenceFor(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Supporting evidence · {evidenceFor}</DialogTitle>
            <DialogDescription>
              Independent captures used to raise this alert. Each image is linked to its station and
              timestamp in the audit trail.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-3">
            {trapImages.map((src, i) => (
              <figure key={src}>
                <img
                  src={src}
                  alt={`Evidence capture ${i + 1}`}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-32 w-full rounded-lg border border-border object-cover"
                />
                <figcaption className="mt-1.5 text-[11px] text-muted-foreground">
                  ST-42 · 1{6 + i} Aug 2026 · 0{2 + i}:1{i}
                </figcaption>
              </figure>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Explain({ title, body, tone }: { title: string; body: string; tone?: "primary" }) {
  return (
    <div
      className={cn(
        "rounded-lg border px-3 py-2.5",
        tone === "primary" ? "border-primary/30 bg-primary/5" : "border-border bg-surface-2/40",
      )}
    >
      <div className="label-eyebrow mb-1">{title}</div>
      <p className="text-xs leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
