import { Button } from "@/components/ui/button";
import type { ReviewDecision } from "@/data/behaviour";

const options: { value: ReviewDecision; label: string }[] = [
  { value: "Confirmed", label: "Confirm" },
  { value: "Dismissed", label: "Dismiss" },
  { value: "Needs Field Verification", label: "Needs Field Verification" },
  { value: "Insufficient Evidence", label: "Insufficient Evidence" },
];

/** Section 13 — human-in-the-loop review. */
export function ReviewActions({
  current,
  officer,
  at,
  aiPrediction,
  aiConfidence,
  onDecide,
}: {
  current: ReviewDecision;
  officer: string | null;
  at: string | null;
  aiPrediction: string;
  aiConfidence: number;
  onDecide: (decision: ReviewDecision) => void;
}) {
  return (
    <div className="panel p-4">
      <div className="label-eyebrow mb-3">Human review</div>

      <dl className="grid gap-2 text-xs sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">AI prediction</dt>
          <dd>{aiPrediction}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">AI confidence</dt>
          <dd className="numeric">{aiConfidence}%</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Officer decision</dt>
          <dd>{current}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Review timestamp</dt>
          <dd>{at ?? "—"}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-muted-foreground">Reviewed by</dt>
          <dd>{officer ?? "Awaiting review"}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((o) => (
          <Button
            key={o.value}
            size="sm"
            variant={current === o.value ? "default" : "outline"}
            onClick={() => onDecide(o.value)}
          >
            {o.label}
          </Button>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Every decision is written to the audit database with the reviewing officer and timestamp.
      </p>
    </div>
  );
}
