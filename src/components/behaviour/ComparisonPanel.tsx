import { ArrowLeftRight } from "lucide-react";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import type { BehaviourObservation } from "@/data/behaviour";

/** Section 10 — previous normal observation vs current observation. */
export function ComparisonPanel({ observation }: { observation: BehaviourObservation }) {
  const c = observation.comparison;
  if (!c) {
    return (
      <div className="panel p-4 text-xs text-muted-foreground">
        No comparable previous observation was retained for {observation.tigerId} at this station.
      </div>
    );
  }

  return (
    <div className="panel p-4">
      <div className="label-eyebrow mb-3 flex items-center gap-1.5">
        <ArrowLeftRight className="size-3.5" strokeWidth={2} /> Image comparison
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <figure>
          <img
            src={c.previousImage}
            alt={`Previous observation of ${observation.tigerId} on ${c.previousDate}`}
            loading="lazy"
            width={1024}
            height={640}
            className="h-40 w-full rounded-lg border border-border object-cover"
          />
          <figcaption className="mt-2 text-[11px] text-muted-foreground">
            <span className="label-eyebrow block">Previous normal observation</span>
            {c.previousDate}
          </figcaption>
        </figure>
        <figure>
          <img
            src={observation.image}
            alt={`Current observation of ${observation.tigerId} on ${observation.timestamp}`}
            loading="lazy"
            width={1024}
            height={640}
            className="h-40 w-full rounded-lg border border-warning/40 object-cover"
          />
          <figcaption className="mt-2 text-[11px] text-muted-foreground">
            <span className="label-eyebrow block">Current observation</span>
            {observation.timestamp}
          </figcaption>
        </figure>
      </div>

      <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Previous</dt>
          <dd>{c.previousLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Current</dt>
          <dd>{observation.behaviour.label}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Observed change</dt>
          <dd className="text-warning">{c.changeLevel}</dd>
        </div>
      </dl>
      <ConfidenceBar className="mt-3" value={observation.behaviour.confidence} label="Confidence" />
    </div>
  );
}
