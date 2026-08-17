import { AlertTriangle, ShieldQuestion } from "lucide-react";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import type { BehaviourObservation } from "@/data/behaviour";

/** Section 5 — visible anomaly flagging. Never a medical diagnosis. */
export function AnomalyPanel({ observation }: { observation: BehaviourObservation }) {
  const a = observation.anomaly;

  if (!a) {
    return (
      <div className="panel flex items-start gap-3 p-4">
        <ShieldQuestion className="mt-0.5 size-4 text-muted-foreground" strokeWidth={1.75} />
        <div className="text-xs">
          <div className="font-medium">No visible anomaly flagged</div>
          <p className="mt-1 text-muted-foreground">
            No wounds, gait irregularity, swelling, entanglement or other visible abnormality was
            detected in the visible portion of this frame. Absence of a flag is not a health
            clearance.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel border-warning/40 bg-warning/5 p-4">
      <div className="mb-3 flex items-center gap-2 text-warning">
        <AlertTriangle className="size-4" strokeWidth={2} />
        <span className="text-sm font-semibold">Potential Visible Anomaly Detected</span>
      </div>
      <dl className="space-y-2 text-xs">
        <div>
          <dt className="text-muted-foreground">Observation</dt>
          <dd className="text-sm">{a.observation}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Action</dt>
          <dd>{a.action}</dd>
        </div>
      </dl>
      <ConfidenceBar className="mt-3" value={a.confidence} label="Confidence" />
      <p className="mt-3 text-[11px] text-muted-foreground">
        PenchGuard AI does not diagnose diseases or medical conditions. This is a potential visible
        anomaly requiring expert / field verification.
      </p>
    </div>
  );
}
