import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { StateBadge } from "@/components/behaviour/BehaviourBits";
import { behaviourTimeline, observationsForTiger } from "@/data/behaviour";

/** Section 11 — Behaviour & Condition History inside a tiger profile. */
export function BehaviourHistory({ tigerId }: { tigerId: string }) {
  const timeline = behaviourTimeline[tigerId] ?? [];
  const observations = observationsForTiger(tigerId);
  const anomalies = observations.filter((o) => o.anomaly);
  const reviewed = observations.filter((o) => o.review.decision !== "Pending");

  if (timeline.length === 0 && observations.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No behaviour observations have been recorded for {tigerId} in this monitoring cycle.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Box label="Behaviour records" value={String(timeline.length)} />
        <Box label="Visible anomaly flags" value={String(anomalies.length)} tone={anomalies.length ? "warn" : undefined} />
        <Box label="Reviewed alerts" value={String(reviewed.length)} />
      </div>

      <div>
        <div className="label-eyebrow mb-3">Behaviour timeline</div>
        <ol className="space-y-3 border-l border-border pl-4">
          {timeline.map((entry) => (
            <li key={entry.date + entry.label} className="relative">
              <span
                className={cn(
                  "absolute -left-[21px] top-1.5 size-2 rounded-full",
                  entry.state === "deviation"
                    ? "bg-warning"
                    : entry.state === "attentive"
                      ? "bg-info"
                      : entry.state === "insufficient"
                        ? "bg-muted-foreground"
                        : "bg-success",
                )}
              />
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="numeric w-24 text-xs text-muted-foreground">{entry.date}</span>
                <span className="flex items-center gap-1.5">
                  {entry.anomaly && <AlertTriangle className="size-3.5 text-warning" strokeWidth={2} />}
                  {entry.label}
                </span>
                <span className="numeric ml-auto text-xs text-muted-foreground">
                  {entry.confidence > 0 ? `${entry.confidence}%` : "—"}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {observations.length > 0 && (
        <div>
          <div className="label-eyebrow mb-3">Posture observations & review status</div>
          <div className="space-y-2">
            {observations.map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface-2/40 px-3 py-2 text-xs"
              >
                <span className="numeric font-medium">{o.id}</span>
                <span className="text-muted-foreground">{o.station}</span>
                <span>{o.posture.label}</span>
                <StateBadge state={o.behaviour.state} />
                <span className="ml-auto text-muted-foreground">{o.review.decision}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[11px] text-muted-foreground">
        Behaviour records are AI-assisted estimates reviewed by forest personnel. They are not
        health assessments.
      </p>
    </div>
  );
}

function Box({ label, value, tone }: { label: string; value: string; tone?: "warn" | undefined }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 p-3">
      <div className="label-eyebrow">{label}</div>
      <div className={cn("numeric mt-1 font-display text-xl font-semibold", tone === "warn" && "text-warning")}>
        {value}
      </div>
    </div>
  );
}
