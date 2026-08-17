import { ArrowLeftRight } from "lucide-react";
import { SectionTitle } from "@/components/kit/PageHeader";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { matchCandidates, trapImages } from "@/data/demo";
import { cn } from "@/lib/utils";

export function StripeMatchPanel({
  inputImage = trapImages[0],
  referenceImage = trapImages[1],
  candidates = matchCandidates,
  lowConfidence = false,
}: {
  inputImage?: string;
  referenceImage?: string;
  candidates?: { id: string; score: number }[];
  lowConfidence?: boolean;
}) {
  const top = candidates[0] ?? { id: "—", score: 0 };
  return (
    <section className="panel p-5">
      <SectionTitle
        title="Individual Identification"
        hint="Stripe-pattern similarity between the new capture and stored reference crops."
      />
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <figure>
            <img
              src={inputImage}
              alt="Input tiger capture flank crop"
              loading="lazy"
              width={1024}
              height={640}
              className="h-44 w-full rounded-xl border border-border object-cover"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Input capture · ST-42 · 18 Aug 2026
            </figcaption>
          </figure>
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <ArrowLeftRight className="size-5" strokeWidth={1.6} />
            <span className="numeric font-display text-xl font-semibold text-foreground">
              {top.score}%
            </span>
            <span className="text-[11px]">similarity</span>
          </div>
          <figure>
            <img
              src={referenceImage}
              alt={`Reference image for ${top.id}`}
              loading="lazy"
              width={1024}
              height={640}
              className="h-44 w-full rounded-xl border border-border object-cover"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Reference match · {top.id}
            </figcaption>
          </figure>
        </div>

        <div className="space-y-3">
          <div className="label-eyebrow">Top matches</div>
          {candidates.map((c) => (
            <div key={c.id}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium">{c.id}</span>
                <span className="numeric text-muted-foreground">{c.score}%</span>
              </div>
              <ConfidenceBar value={c.score} />
            </div>
          ))}
          <div
            className={cn(
              "rounded-lg border px-3 py-2.5 text-xs",
              lowConfidence
                ? "border-warning/40 bg-warning/10 text-warning"
                : "border-success/40 bg-success/10 text-success",
            )}
          >
            AI Decision: {lowConfidence ? "Human Review Required" : "High Confidence Match"}
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            The system reports similarity scores rather than certainty. Matches below the confidence
            threshold are routed to the Human Review Center.
          </p>
        </div>
      </div>
    </section>
  );
}
