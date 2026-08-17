import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle, Crosshair, MapPin, Camera, Clock, History } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader, SectionTitle } from "@/components/kit/PageHeader";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { cn } from "@/lib/utils";
import {
  Disclaimer,
  InterpretationBlock,
  ObservedBlock,
  QualityBadge,
  StateBadge,
} from "@/components/behaviour/BehaviourBits";
import { EvidencePanel } from "@/components/behaviour/EvidencePanel";
import { AnomalyPanel } from "@/components/behaviour/AnomalyPanel";
import { ComparisonPanel } from "@/components/behaviour/ComparisonPanel";
import { ReviewActions } from "@/components/behaviour/ReviewActions";
import { AiAnalysisPanel } from "@/components/behaviour/AiAnalysisPanel";
import {
  behaviourObservations,
  behaviourSummary,
  stateMeta,
  type BehaviourObservation,
  type BehaviourState,
  type ReviewDecision,
} from "@/data/behaviour";

export const Route = createFileRoute("/behaviour")({
  head: () => ({
    meta: [
      { title: "Tiger Behaviour & Condition Intelligence — PenchGuard AI" },
      {
        name: "description",
        content:
          "Non-diagnostic behavioural and visible-condition analysis of camera-trap tiger detections, with evidence, confidence scores and human review.",
      },
      { property: "og:title", content: "Tiger Behaviour & Condition Intelligence — PenchGuard AI" },
      {
        property: "og:description",
        content:
          "Posture, visible facial cues, anomaly flags and historical comparison — evidence-based decision support for forest officers.",
      },
    ],
  }),
  component: BehaviourPage;
});

const filters: { key: "all" | BehaviourState | "anomaly"; label: string }[] = [
  { key: "all", label: "All observations" },
  { key: "routine", label: "Routine" },
  { key: "attentive", label: "Attentive / Alert" },
  { key: "deviation", label: "Possible deviation" },
  { key: "anomaly", label: "Visible anomaly" },
  { key: "insufficient", label: "Insufficient evidence" },
];

const pipeline = [
  "Camera-trap image",
  "Tiger detection",
  "Tiger body crop",
  "Body / posture analysis",
  "Visible facial-cue analysis",
  "Context & movement analysis",
  "Behaviour state estimation",
  "Confidence score",
  "Forest officer dashboard",
];

function BehaviourPage() {
  const [records, setRecords] = useState<BehaviourObservation[]>(behaviourObservations);
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [selectedId, setSelectedId] = useState(behaviourObservations[0]!.id);

  const visible = useMemo(
    () =>
      records.filter((o) =>
        filter === "all"
          ? true
          : filter === "anomaly"
            ? o.anomaly !== null
            : o.behaviour.state === filter,
      ),
    [records, filter],
  );

  const selected = records.find((o) => o.id === selectedId) ?? visible[0] ?? records[0]!;
  const summary = behaviourSummary();

  const decide = (decision: ReviewDecision) => {
    setRecords((prev) =>
      prev.map((o) =>
        o.id === selected.id
          ? {
              ...o,
              review: {
                decision,
                officer: "R. Deshmukh (Range Officer)",
                at: "18 Aug 2026 · 16:25",
              },
            }
          : o,
      ),
    );
    toast.success(`Review recorded — ${decision}`, {
      description: `${selected.id} · written to the audit database with reviewer and timestamp.`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI decision support · non-diagnostic"
        title="Tiger Behaviour & Condition Intelligence"
        description="PenchGuard AI does not simply detect a tiger — it analyzes observable behaviour, compares it with the tiger's history, identifies potential deviations, and provides evidence-based alerts for human verification."
      />

      {/* Section 14 — summary counters */}
      <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <Counter label="Routine activity" value={summary.routine} tone="success" />
        <Counter label="Alert / attentive" value={summary.attentive} tone="info" />
        <Counter label="Potential deviations" value={summary.deviation} tone="warning" />
        <Counter label="Visible anomalies" value={summary.anomalies} tone="warning" />
        <Counter
          label="Needs review"
          value={records.filter((o) => o.review.decision === "Pending" || o.review.decision === "Needs Field Verification").length}
          tone="critical"
        />
      </div>

      {/* Section 1 — pipeline */}
      <div className="panel p-4">
        <SectionTitle title="Analysis pipeline" hint="Every detection passes the same evidence chain." />
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px]">
          {pipeline.map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-border bg-surface-2/60 px-2.5 py-1">{step}</span>
              {i < pipeline.length - 1 && <span className="text-muted-foreground">→</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[11px] transition-colors",
              filter === f.key
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[340px_1fr]">
        {/* Observation list */}
        <div className="space-y-2">
          {visible.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedId(o.id)}
              className={cn(
                "panel w-full p-3 text-left transition-colors",
                selected.id === o.id ? "border-primary/50 bg-primary/5" : "hover:bg-surface-2/50",
              )}
            >
              <div className="flex items-start gap-3">
                <img
                  src={o.image}
                  alt={`Camera-trap capture of ${o.tigerId}`}
                  loading="lazy"
                  width={200}
                  height={140}
                  className="size-14 shrink-0 rounded-md border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    {o.tigerId}
                    {o.anomaly && <AlertTriangle className="size-3.5 text-warning" strokeWidth={2} />}
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {o.station} · {o.timestamp}
                  </div>
                  <div className="mt-1.5">
                    <StateBadge state={o.behaviour.state} />
                  </div>
                </div>
              </div>
            </button>
          ))}
          {visible.length === 0 && (
            <div className="panel p-4 text-xs text-muted-foreground">
              No observations match this filter.
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="space-y-4">
          {/* Section 2 — detection */}
          <div className="panel overflow-hidden">
            <div className="relative">
              <img
                src={selected.image}
                alt={`Detection of tiger ${selected.tigerId} at ${selected.station}`}
                width={1024}
                height={640}
                className="h-72 w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-[18%] inset-y-[16%] rounded-md border-2 border-primary/80 shadow-[0_0_0_9999px_oklch(0_0_0/25%)]">
                <span className="absolute -top-6 left-0 rounded bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  {selected.tigerId} · {selected.detectionConfidence}%
                </span>
              </div>
            </div>
            <div className="grid gap-3 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <Meta icon={Crosshair} label="Tiger ID" value={`${selected.tigerId} — ${selected.tigerName}`} />
              <Meta icon={Camera} label="Camera station" value={selected.station} />
              <Meta icon={Clock} label="Timestamp" value={selected.timestamp} />
              <Meta icon={MapPin} label="GPS location" value={selected.gps} />
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-3">
              <StateBadge state={selected.behaviour.state} label={selected.behaviour.label} />
              <QualityBadge quality={selected.imageQuality} />
              <span className="text-[11px] text-muted-foreground">
                Body visibility {selected.bodyVisibility}% · Face visibility {selected.faceVisibility}%
              </span>
              <span className="numeric ml-auto text-xs">
                Detection confidence {selected.detectionConfidence}%
              </span>
            </div>
          </div>

          {/* Section 8 — officer alert */}
          {selected.alert && (
            <div className="panel border-warning/40 bg-warning/5 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <AlertTriangle className="size-4 text-warning" strokeWidth={2} />
                <span className="font-display text-sm font-semibold text-warning">
                  {selected.alert.title.toUpperCase()}
                </span>
                <span className="ml-auto text-[11px] uppercase text-muted-foreground">
                  severity: {selected.alert.severity}
                </span>
              </div>
              <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Tiger</dt>
                  <dd>{selected.tigerId}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Station</dt>
                  <dd>{selected.station}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground">Observed</dt>
                  <dd>{selected.behaviour.reason}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground">Recommended action</dt>
                  <dd>{selected.alert.recommendation}</dd>
                </div>
              </dl>
              <ConfidenceBar className="mt-3" value={selected.behaviour.confidence} label="AI confidence" />
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => toast.info("Evidence panel opened below.")}>
                  View Evidence
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/database/$tigerId" params={{ tigerId: selected.tigerId }}>
                    View Tiger History
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/map">View on Map</Link>
                </Button>
                <Button size="sm" onClick={() => decide("Confirmed")}>
                  Mark as Reviewed
                </Button>
              </div>
            </div>
          )}

          <Tabs defaultValue="analysis" className="panel p-4">
            <TabsList className="flex-wrap bg-surface-2/60">
              <TabsTrigger value="analysis">Behaviour analysis</TabsTrigger>
              <TabsTrigger value="condition">Visible condition</TabsTrigger>
              <TabsTrigger value="temporal">Temporal</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
              <TabsTrigger value="evidence">Evidence</TabsTrigger>
              <TabsTrigger value="review">Human review</TabsTrigger>
              <TabsTrigger value="ai">Live AI</TabsTrigger>
            </TabsList>

            {/* Sections 3, 4 & 6 */}
            <TabsContent value="analysis" className="mt-4 space-y-4">
              <div className="grid gap-3 lg:grid-cols-2">
                <div className="space-y-3">
                  <div className="label-eyebrow">Body posture analysis</div>
                  <ObservedBlock items={selected.posture.observed} />
                  {selected.posture.sufficient ? (
                    <InterpretationBlock
                      text={`Observed activity: ${selected.posture.label}`}
                      confidence={selected.posture.confidence}
                    />
                  ) : (
                    <div className="rounded-lg border border-border bg-surface-2/40 p-3 text-xs text-muted-foreground">
                      Body partially hidden or image unclear — no posture estimate produced.
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="label-eyebrow">Visible facial-cue analysis</div>
                  <ObservedBlock items={selected.facialCues.observed} />
                  {selected.facialCues.sufficient ? (
                    <InterpretationBlock
                      text={selected.facialCues.interpretation}
                      confidence={selected.facialCues.confidence}
                    />
                  ) : (
                    <div className="rounded-lg border border-border bg-surface-2/40 p-3 text-xs text-muted-foreground">
                      {selected.facialCues.interpretation}. Facial cues were excluded from the
                      behaviour estimate.
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-border bg-surface-2/40 p-3 text-xs">
                <span className="label-eyebrow mr-2">Movement context</span>
                {selected.context}
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="label-eyebrow mb-2">Behaviour assessment</div>
                <div className="flex flex-wrap items-center gap-2">
                  <StateBadge state={selected.behaviour.state} label={selected.behaviour.label} />
                  <span className="text-xs text-muted-foreground">
                    {stateMeta[selected.behaviour.state].blurb}
                  </span>
                </div>
                <p className="mt-2 text-sm">{selected.behaviour.reason}</p>
                <ConfidenceBar className="mt-3" value={selected.behaviour.confidence} label="Confidence" />
              </div>

              <Disclaimer />
            </TabsContent>

            <TabsContent value="condition" className="mt-4 space-y-3">
              <AnomalyPanel observation={selected} />
              <Disclaimer />
            </TabsContent>

            {/* Section 7 */}
            <TabsContent value="temporal" className="mt-4">
              {selected.temporal ? (
                <div className="space-y-3">
                  <div className="label-eyebrow flex items-center gap-1.5">
                    <History className="size-3.5" strokeWidth={2} /> {selected.tigerId} historical behaviour
                  </div>
                  <dl className="grid gap-3 sm:grid-cols-3 text-xs">
                    <Field label="Previous" value={selected.temporal.previous} />
                    <Field label="Current" value={selected.temporal.current} />
                    <Field label="Change" value={selected.temporal.change} />
                  </dl>
                  <p className="text-xs text-muted-foreground">
                    Compared against {selected.temporal.observationsCompared} previous observations of
                    the same individual.
                  </p>
                  <ConfidenceBar value={selected.temporal.confidence} label="Confidence" />
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  No comparable history was available — a single-image estimate is never treated as a
                  behavioural conclusion.
                </p>
              )}
            </TabsContent>

            <TabsContent value="comparison" className="mt-4">
              <ComparisonPanel observation={selected} />
            </TabsContent>

            <TabsContent value="evidence" className="mt-4">
              <EvidencePanel
                evidence={selected.evidence}
                confidence={selected.behaviour.confidence}
                quality={selected.imageQuality}
              />
            </TabsContent>

            <TabsContent value="review" className="mt-4">
              <ReviewActions
                current={selected.review.decision}
                officer={selected.review.officer}
                at={selected.review.at}
                aiPrediction={selected.behaviour.label}
                aiConfidence={selected.behaviour.confidence}
                onDecide={decide}
              />
            </TabsContent>

            <TabsContent value="ai" className="mt-4">
              <AiAnalysisPanel observation={selected} />
            </TabsContent>
          </Tabs>

          {/* Section 15 */}
          <div className="panel p-4 text-[11px] leading-relaxed text-muted-foreground">
            <div className="label-eyebrow mb-2">Safety & accuracy rules</div>
            PenchGuard AI never claims to know a tiger's emotions, never diagnoses medical
            conditions, and never generates an alert when image quality is insufficient. Every
            output separates <span className="text-foreground">Observed</span> facts from{" "}
            <span className="text-foreground">AI Interpretation</span>, always shows{" "}
            <span className="text-foreground">Confidence</span>, and remains{" "}
            <span className="text-foreground">Requires Verification</span> until a trained officer
            reviews it.
          </div>
        </div>
      </div>
    </div>
  );
}

function Counter({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "success" | "info" | "warning" | "critical";
}) {
  const toneClass = {
    success: "text-success",
    info: "text-info",
    warning: "text-warning",
    critical: "text-destructive",
  }[tone];
  return (
    <div className="panel p-4">
      <div className="label-eyebrow">{label}</div>
      <div className={cn("numeric mt-2 font-display text-[26px] font-semibold leading-none", toneClass)}>
        {value}
      </div>
    </div>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Camera;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
      <div className="min-w-0">
        <div className="text-muted-foreground">{label}</div>
        <div className="truncate font-medium">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{value}</dd>
    </div>
  );
}
