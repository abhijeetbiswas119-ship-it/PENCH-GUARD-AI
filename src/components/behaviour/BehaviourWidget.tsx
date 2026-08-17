import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";
import { behaviourSummary } from "@/data/behaviour";

/** Section 14 — dashboard card. Clicking opens the Behaviour Intelligence page. */
export function BehaviourWidget() {
  const s = behaviourSummary();
  const rows = [
    { label: "Routine activity", value: s.routine, tone: "text-success" },
    { label: "Alert / attentive", value: s.attentive, tone: "text-info" },
    { label: "Potential deviations", value: s.deviation, tone: "text-warning" },
    { label: "Visible anomalies", value: s.anomalies, tone: "text-warning" },
    { label: "Needs review", value: s.needsReview, tone: "text-destructive" },
  ];

  return (
    <Link
      to="/behaviour"
      className="panel group block p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="mb-4 flex items-center gap-2">
        <HeartPulse className="size-4 text-primary" strokeWidth={2} />
        <span className="label-eyebrow">Tiger Behaviour Intelligence</span>
        <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
      <dl className="space-y-2.5 text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className={cn("numeric ml-auto font-medium", r.tone)}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
        Non-diagnostic behavioural estimates with evidence and confidence. Every flag requires human
        verification.
      </p>
    </Link>
  );
}
