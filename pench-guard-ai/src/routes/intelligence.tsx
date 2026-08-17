import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { StripeMatchPanel } from "@/components/tiger/StripeMatchPanel";
import { tigers } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/intelligence")({
  head: () => ({
    meta: [
      { title: "Individual Tiger Intelligence — PenchGuard AI" },
      {
        name: "description",
        content:
          "Per-individual tiger profiles with capture counts, zones, identification confidence and movement alerts.",
      },
      { property: "og:title", content: "Individual Tiger Intelligence — PenchGuard AI" },
      {
        property: "og:description",
        content: "Stripe-based identification with explainable top matches and confidence scoring.",
      },
    ],
  }),
  component: IntelligencePage,
});

const filters = ["All", "Active", "Monitoring", "Absent", "Flagged"] as const;

function IntelligencePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const list = tigers.filter((t) =>
    filter === "All" ? true : filter === "Flagged" ? Boolean(t.alert) : t.status === filter,
  );

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Computer vision workspace"
        title="Individual Tiger Intelligence"
        description="Stripe-pattern matching links every relevant capture to a known individual, with confidence shown for every decision."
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
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <article
            key={t.id}
            className="panel group overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
          >
            <div className="relative">
              <img
                src={t.image}
                alt={`Reference capture of tiger ${t.id}`}
                loading="lazy"
                width={1024}
                height={640}
                className="h-40 w-full object-cover"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] backdrop-blur">
                <StatusDot
                  tone={t.status === "Active" ? "success" : t.status === "Absent" ? "critical" : "warning"}
                />
                {t.status}
              </span>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg font-semibold">{t.id}</h3>
                <span className="text-xs text-muted-foreground">{t.name}</span>
              </div>
              <dl className="grid grid-cols-2 gap-y-2 text-xs">
                <Item label="Captures" value={String(t.captures)} />
                <Item label="Last seen" value={t.lastSeen} />
                <Item label="Zone" value={t.zone} />
                <Item label="Stations" value={String(t.stationsUsed.length)} />
              </dl>
              <ConfidenceBar value={t.confidence} label="Identification confidence" />
              {t.alert ? (
                <div className="rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1.5 text-[11px] text-warning">
                  ⚠ {t.alert}
                </div>
              ) : (
                <div className="rounded-md border border-border bg-surface-2/40 px-2.5 py-1.5 text-[11px] text-muted-foreground">
                  No behavioural deviation detected
                </div>
              )}
              <Button asChild size="sm" variant="outline" className="w-full">
                <Link to="/database/$tigerId" params={{ tigerId: t.id }}>
                  Open Profile
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>

      <StripeMatchPanel />
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
