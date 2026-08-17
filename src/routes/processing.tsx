import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FolderUp, Play, ShieldCheck, RotateCcw, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, SectionTitle } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { blankImage, pipelineStages, processingStats, quarantine } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/processing")({
  head: () => ({
    meta: [
      { title: "Camera Trap Triage — PenchGuard AI" },
      {
        name: "description",
        content:
          "Process raw SD-card camera-trap folders offline: ingest, blank filtering, subject detection and tiger identification.",
      },
      { property: "og:title", content: "Camera Trap Triage — PenchGuard AI" },
      {
        property: "og:description",
        content: "Offline camera-trap processing pipeline with a safe image quarantine.",
      },
    ],
  }),
  component: ProcessingPage,
});

function ProcessingPage() {
  const [running, setRunning] = useState(false);
  const [processed, setProcessed] = useState(6421);
  const total = 10000;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setProcessed((p) => {
        if (p >= total) {
          clearInterval(id);
          return total;
        }
        return Math.min(total, p + 137);
      });
    }, 220);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (processed >= total && running) {
      setRunning(false);
      toast.success("Batch complete", { description: "10,000 images triaged · 23 flagged for review" });
    }
  }, [processed, running]);

  const pct = Math.round((processed / total) * 100);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSel = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Field ingestion"
        title="Camera Trap Triage"
        description="Process images directly from field SD cards. No internet connection required."
        actions={
          <>
            <Button variant="outline" onClick={() => { setProcessed(0); setRunning(true); }}>
              <Play className="size-4" /> Run Demo Batch
            </Button>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1.5 text-xs">
              <StatusDot tone={running ? "warning" : "success"} pulse={running} />
              {running ? "Processing locally" : "Idle"}
            </span>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_1fr]">
        <div className="panel flex flex-col items-center justify-center gap-3 border-dashed p-10 text-center transition-colors hover:border-primary/50">
          <div className="rounded-2xl border border-border bg-surface-2/60 p-4">
            <FolderUp className="size-7 text-primary" strokeWidth={1.6} />
          </div>
          <div className="font-display text-lg font-semibold">Drop Raw Camera Trap Folder Here</div>
          <p className="max-w-md text-sm text-muted-foreground">
            Process images directly from field SD cards. No internet connection required — all
            detection and matching runs on this laptop.
          </p>
          <Button className="mt-2" onClick={() => { setProcessed(0); setRunning(true); }}>
            Select Folder (demo)
          </Button>
          <span className="text-[11px] text-muted-foreground">
            Prototype interaction · runs the sample batch
          </span>
        </div>

        <div className="panel p-5">
          <SectionTitle title="Processing Pipeline" hint="Each stage writes an audit record." />
          <ol className="space-y-2">
            {pipelineStages.map((s, i) => {
              const state =
                running && i <= Math.floor((pct / 100) * pipelineStages.length)
                  ? "active"
                  : s.status;
              return (
                <li
                  key={s.key}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors",
                    state === "done" && "border-success/30 bg-success/5",
                    state === "active" && "border-warning/40 bg-warning/5",
                    state === "pending" && "border-border bg-surface-2/30",
                  )}
                >
                  <span className="numeric w-5 text-xs text-muted-foreground">{i + 1}</span>
                  {state === "done" ? (
                    <CheckCircle2 className="size-4 text-success" />
                  ) : (
                    <StatusDot tone={state === "active" ? "warning" : "muted"} pulse={state === "active"} />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{s.label}</div>
                    <div className="truncate text-xs text-muted-foreground">{s.detail}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="panel p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="label-eyebrow">Live progress</div>
            <div className="numeric mt-1 font-display text-xl font-semibold">
              Processing {processed.toLocaleString()} / {total.toLocaleString()} images
            </div>
          </div>
          <div className="numeric font-display text-2xl font-semibold text-primary">{pct}%</div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {processingStats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-surface-2/40 px-3 py-2.5">
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
              <div className="numeric mt-1 font-display text-lg font-semibold">{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel p-5">
        <SectionTitle
          title="Safe Image Quarantine"
          hint="Images are quarantined rather than permanently deleted. Human reviewers can restore any incorrectly classified frame."
          actions={
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => toast.info("Quarantine review opened (demo)")}>
                <ShieldCheck className="size-4" /> Review Quarantine
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  toast.success(`${selected.length || 0} image(s) restored`, {
                    description: "Restore recorded in the audit trail.",
                  })
                }
              >
                <RotateCcw className="size-4" /> Restore Selected
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => toast.warning("Removal requires a second approver (demo)")}
              >
                <Trash2 className="size-4" /> Approve Removal
              </Button>
            </div>
          }
        />
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface-2/40 px-4 py-3">
          <span className="numeric font-display text-2xl font-semibold">3,842</span>
          <span className="text-sm text-muted-foreground">
            images classified as blank in this cycle · retained for 90 days · fully auditable
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quarantine.map((q) => {
            const isSel = selected.includes(q.id);
            return (
              <button
                type="button"
                key={q.id}
                onClick={() => toggleSel(q.id)}
                className={cn(
                  "overflow-hidden rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5",
                  isSel ? "border-primary/60 ring-1 ring-primary/40" : "border-border",
                )}
              >
                <img
                  src={blankImage}
                  alt={`Quarantined blank frame ${q.id} from ${q.station}`}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-28 w-full object-cover opacity-80"
                />
                <div className="space-y-1 bg-surface-2/50 px-3 py-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{q.id}</span>
                    <span className="numeric text-muted-foreground">{q.confidence}% blank</span>
                  </div>
                  <div className="text-muted-foreground">
                    {q.station} · {q.timestamp}
                  </div>
                  <div className="text-muted-foreground">Reason: {q.reason}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
