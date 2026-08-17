import { Check } from "lucide-react";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { QualityBadge } from "@/components/behaviour/BehaviourBits";
import type { DataQuality } from "@/data/behaviour";

/** Section 9 — every alert explains WHY it was generated. */
export function EvidencePanel({
  evidence,
  confidence,
  quality,
}: {
  evidence: string[];
  confidence: number;
  quality: DataQuality;
}) {
  return (
    <div className="panel p-4">
      <div className="label-eyebrow mb-3">AI Observations</div>
      <ul className="space-y-2 text-xs">
        {evidence.map((e) => (
          <li key={e} className="flex gap-2">
            <Check className="mt-0.5 size-3.5 shrink-0 text-success" strokeWidth={2.5} />
            <span className="text-foreground/90">{e}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-3 border-t border-border pt-3">
        <ConfidenceBar value={confidence} label="Overall confidence" />
        <QualityBadge quality={quality} />
      </div>
    </div>
  );
}
