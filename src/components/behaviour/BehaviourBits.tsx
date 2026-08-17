import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Eye, HelpCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { AI_DISCLAIMER, stateMeta, type BehaviourState, type DataQuality } from "@/data/behaviour";

const stateClass: Record<BehaviourState, string> = {
  routine: "border-success/40 bg-success/10 text-success",
  attentive: "border-info/40 bg-info/10 text-info",
  deviation: "border-warning/40 bg-warning/10 text-warning",
  insufficient: "border-border bg-surface-2/60 text-muted-foreground",
};

const stateIcon: Record<BehaviourState, typeof Eye> = {
  routine: CheckCircle2,
  attentive: Eye,
  deviation: AlertTriangle,
  insufficient: HelpCircle,
};

export function StateBadge({
  state,
  label,
  className,
}: {
  state: BehaviourState;
  label?: string;
  className?: string;
}) {
  const Icon = stateIcon[state];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        stateClass[state],
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2} />
      {label ?? stateMeta[state].label}
    </span>
  );
}

export function QualityBadge({ quality }: { quality: DataQuality }) {
  const tone =
    quality === "Good"
      ? "border-success/40 text-success"
      : quality === "Moderate"
        ? "border-warning/40 text-warning"
        : "border-destructive/40 text-destructive";
  return (
    <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[11px]", tone)}>
      Data quality: {quality}
    </span>
  );
}

/** Rule 8 — observed facts are visually distinct from AI interpretation. */
export function ObservedBlock({ items, title = "Observed" }: { items: string[]; title?: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 p-3">
      <div className="label-eyebrow mb-2 flex items-center gap-1.5">
        <Eye className="size-3.5" strokeWidth={2} /> {title}
      </div>
      <ul className="space-y-1.5 text-xs text-foreground/90">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InterpretationBlock({
  text,
  confidence,
  children,
}: {
  text: string;
  confidence: number;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-primary/25 bg-primary/5 p-3">
      <div className="label-eyebrow mb-2 flex items-center gap-1.5 text-primary">
        <Info className="size-3.5" strokeWidth={2} /> AI Interpretation
      </div>
      <p className="text-sm">{text}</p>
      {children}
      <ConfidenceBar className="mt-3" value={confidence} label="Confidence" />
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("text-[11px] leading-relaxed text-muted-foreground", className)}>
      {AI_DISCLAIMER}
    </p>
  );
}
