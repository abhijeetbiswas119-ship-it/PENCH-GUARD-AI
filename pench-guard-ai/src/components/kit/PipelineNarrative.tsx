import { ChevronRight } from "lucide-react";

const steps = ["Raw data", "AI triage", "Tiger ID", "Movement", "Alert", "Human decision"];

export function PipelineNarrative() {
  return (
    <div className="rounded-xl border border-border bg-surface-2/50 px-4 py-3">
      <div className="label-eyebrow mb-2">From SD card to field decision</div>
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-border bg-background/50 px-2 py-1">{s}</span>
            {i < steps.length - 1 && <ChevronRight className="size-3 text-muted-foreground" />}
          </span>
        ))}
      </div>
    </div>
  );
}
