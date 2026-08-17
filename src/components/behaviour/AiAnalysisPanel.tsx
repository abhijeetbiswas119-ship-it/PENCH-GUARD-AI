import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import {
  Disclaimer,
  InterpretationBlock,
  ObservedBlock,
  QualityBadge,
  StateBadge,
} from "@/components/behaviour/BehaviourBits";
import { analyzeTigerBehaviour, type BehaviourAiResult } from "@/lib/behaviour.functions";
import type { BehaviourObservation } from "@/data/behaviour";
import { behaviourTimeline } from "@/data/behaviour";

async function toDataUrl(src: string) {
  const res = await fetch(src);
  const blob = await res.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.readAsDataURL(blob);
  });
}

/** Live AI pass over the selected camera-trap frame (Lovable AI). */
export function AiAnalysisPanel({ observation }: { observation: BehaviourObservation }) {
  const analyze = useServerFn(analyzeTigerBehaviour);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BehaviourAiResult | null>(null);

  const run = async () => {
    setLoading(true);
    setResult(null);
    try {
      const imageDataUrl = await toDataUrl(observation.image);
      const history = (behaviourTimeline[observation.tigerId] ?? [])
        .map((e) => `${e.date}: ${e.label} (${e.confidence}%)`)
        .join("; ");
      const data = await analyze({
        data: {
          imageDataUrl,
          tigerId: observation.tigerId,
          station: observation.station,
          timestamp: observation.timestamp,
          history,
        },
      });
      setResult(data);
      toast.success("AI analysis complete", {
        description: `${data.behaviour_label} · ${data.behaviour_confidence}% confidence`,
      });
    } catch (err) {
      toast.error("AI analysis failed", {
        description: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="label-eyebrow flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-primary" strokeWidth={2} /> Live AI re-analysis
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Re-run the behaviour pipeline on this frame using the on-platform vision model.
          </p>
        </div>
        <Button size="sm" onClick={run} disabled={loading}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {loading ? "Analyzing…" : "Run AI analysis"}
        </Button>
      </div>

      {loading && (
        <p className="text-xs text-muted-foreground">
          Detecting subject → analysing posture → visible facial cues → context → behaviour state…
        </p>
      )}

      {result && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <StateBadge state={result.behaviour_state} label={result.behaviour_label} />
            <QualityBadge quality={result.image_quality} />
            <span className="text-[11px] text-muted-foreground">
              Body visibility {Math.round(result.body_visibility_percent)}% · Face visibility{" "}
              {Math.round(result.face_visibility_percent)}%
            </span>
          </div>

          <ObservedBlock
            title="Observed — posture signals"
            items={result.observed_posture_signals.length ? result.observed_posture_signals : ["No posture signals resolvable."]}
          />
          <ObservedBlock
            title="Observed — visible facial cues"
            items={result.observed_facial_cues.length ? result.observed_facial_cues : ["Face not sufficiently visible."]}
          />

          <InterpretationBlock text={result.behaviour_reason} confidence={result.behaviour_confidence}>
            <p className="mt-2 text-xs text-muted-foreground">
              Posture: {result.posture_label} ({result.posture_confidence}%) · Facial cue reading:{" "}
              {result.facial_interpretation} ({result.facial_confidence}%)
            </p>
          </InterpretationBlock>

          {result.anomaly_detected && result.anomaly_observation && (
            <div className="rounded-lg border border-warning/40 bg-warning/5 p-3">
              <div className="label-eyebrow mb-1 text-warning">Potential visible anomaly</div>
              <p className="text-sm">{result.anomaly_observation}</p>
              <ConfidenceBar className="mt-2" value={result.anomaly_confidence} label="Confidence" />
            </div>
          )}

          {result.evidence.length > 0 && (
            <ObservedBlock title="Supporting evidence" items={result.evidence} />
          )}

          <div className="rounded-lg border border-border bg-surface-2/40 p-3 text-xs">
            <span className="label-eyebrow mr-2">Recommended action</span>
            {result.recommended_action}
          </div>

          <Disclaimer />
        </div>
      )}
    </div>
  );
}
