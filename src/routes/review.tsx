import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Plus, X, Shuffle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, SectionTitle } from "@/components/kit/PageHeader";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { auditTrail, reviewQueue } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Human-in-the-Loop Review — PenchGuard AI" },
      {
        name: "description",
        content:
          "Verify low-confidence tiger identifications, correct AI decisions and record an auditable review trail.",
      },
      { property: "og:title", content: "Human-in-the-Loop Review — PenchGuard AI" },
      {
        property: "og:description",
        content: "Forest officers confirm, reassign or reject every low-confidence AI match.",
      },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const [index, setIndex] = useState(0);
  const [log, setLog] = useState(auditTrail);
  const item = reviewQueue[index] ?? reviewQueue[0]!;

  const record = (action: string) => {
    setLog((l) => [
      { at: "Just now", actor: "R. Deshmukh (Range Officer)", action: `${action} on ${item.id}` },
      ...l,
    ]);
    toast.success("Review recorded", { description: `${action} · audit record created` });
    setIndex((i) => (i + 1) % reviewQueue.length);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Verification workspace"
        title="Human-in-the-Loop Review"
        description="23 images require human verification. Every decision is written to the audit trail with reviewer, timestamp and outcome."
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs">
            <span className="label-eyebrow">
              Item {index + 1} of {reviewQueue.length} · {item.id}
            </span>
            <span className="text-muted-foreground">
              {item.station} · {item.timestamp}
            </span>
          </div>
          <img
            src={item.image}
            alt={`Capture awaiting verification at ${item.station}`}
            width={1024}
            height={640}
            className="h-[420px] w-full bg-surface-2 object-contain"
          />
          <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
            <Button size="sm" onClick={() => record(`Confirmed ${item.predicted}`)}>
              <Check className="size-4" /> Confirm {item.predicted}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => record(`Reassigned to ${item.alternatives[0]?.id}`)}
            >
              <Shuffle className="size-4" /> Assign {item.alternatives[0]?.id}
            </Button>
            <Button size="sm" variant="outline" onClick={() => record("Created new individual")}>
              <Plus className="size-4" /> Create New Individual
            </Button>
            <Button size="sm" variant="destructive" onClick={() => record("Rejected detection")}>
              <X className="size-4" /> Reject Detection
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="panel p-5">
            <SectionTitle title="AI proposal" hint="Below the auto-accept threshold of 75%." />
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-surface-2/40 px-3 py-2.5">
                <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Predicted individual
                </div>
                <div className="font-display text-xl font-semibold">{item.predicted}</div>
              </div>
              <ConfidenceBar value={item.confidence} label="AI confidence" />
              <div className="label-eyebrow pt-1">Alternative matches</div>
              {item.alternatives.map((a) => (
                <div key={a.id}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>{a.id}</span>
                    <span className="numeric text-muted-foreground">{a.score}%</span>
                  </div>
                  <ConfidenceBar value={a.score} />
                </div>
              ))}
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                The system does not auto-assign identities below the confidence threshold. A reviewer
                decision replaces the AI prediction in the database.
              </p>
            </div>
          </div>

          <div className="panel p-5">
            <SectionTitle title="Audit trail" hint="Most recent decisions" />
            <ul className="space-y-2.5 text-xs">
              {log.slice(0, 6).map((a, i) => (
                <li
                  key={`${a.at}-${i}`}
                  className={cn(
                    "rounded-lg border border-border bg-surface-2/40 px-3 py-2",
                    i === 0 && "rise border-primary/40",
                  )}
                >
                  <div className="text-muted-foreground">{a.at}</div>
                  <div className="font-medium">{a.actor}</div>
                  <div className="text-muted-foreground">{a.action}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
