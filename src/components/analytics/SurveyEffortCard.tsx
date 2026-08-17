import { surveyEffort } from "@/data/demo";
import { SectionTitle } from "@/components/kit/PageHeader";
import { cn } from "@/lib/utils";

const toneClass = {
  success: "bg-success",
  warning: "bg-warning",
  muted: "bg-muted-foreground",
} as const;

export function SurveyEffortCard() {
  const s = surveyEffort;
  return (
    <div className="panel p-5">
      <SectionTitle
        title="Survey Effort Awareness"
        hint="Alert confidence is adjusted when camera coverage changes could explain new detections."
      />
      <div className="grid grid-cols-2 gap-3 text-sm">
        <Metric label="Active cameras" value={`${s.activeCameras} / ${s.totalCameras}`} />
        <Metric label="Coverage" value={`${s.coverage}%`} tone="success" />
        <Metric label="New cameras" value={String(s.newCameras)} tone="warning" />
        <Metric label="Inactive cameras" value={String(s.inactiveCameras)} tone="muted" />
      </div>

      <div className="mt-5">
        <div className="label-eyebrow mb-2">Alert reliability</div>
        <div className="flex h-2 overflow-hidden rounded-full">
          {s.reliability.map((r) => (
            <div key={r.label} className={cn(toneClass[r.tone])} style={{ width: `${r.value}%` }} />
          ))}
        </div>
        <ul className="mt-3 space-y-1.5 text-xs">
          {s.reliability.map((r) => (
            <li key={r.label} className="flex items-center gap-2">
              <span className={cn("size-2 rounded-sm", toneClass[r.tone])} />
              <span className="text-muted-foreground">{r.label}</span>
              <span className="numeric ml-auto font-medium">{r.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone = "muted",
}: {
  label: string;
  value: string;
  tone?: "success" | "warning" | "muted";
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 px-3 py-2.5">
      <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div
        className={cn(
          "numeric mt-1 font-display text-lg font-semibold",
          tone === "success" && "text-success",
          tone === "warning" && "text-warning",
        )}
      >
        {value}
      </div>
    </div>
  );
}
