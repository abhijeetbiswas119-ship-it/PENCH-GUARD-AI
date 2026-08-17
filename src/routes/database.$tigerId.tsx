import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { StripeMatchPanel } from "@/components/tiger/StripeMatchPanel";
import { MovementTimeline } from "@/components/analytics/MovementTimeline";
import { BehaviourHistory } from "@/components/behaviour/BehaviourHistory";
import { alerts, auditTrail, tigerById, trapImages } from "@/data/demo";

export const Route = createFileRoute("/database/$tigerId")({
  loader: ({ params }) => {
    const tiger = tigerById(params.tigerId);
    if (!tiger) throw notFound();
    return { tiger };
  },
  head: ({ params }) => ({
    meta: [
      { title: `Tiger ${params.tigerId} — PenchGuard AI` },
      {
        name: "description",
        content: `Complete monitoring profile for tiger ${params.tigerId}: captures, stations, occupancy, movement and audit history.`,
      },
      { property: "og:title", content: `Tiger ${params.tigerId} — PenchGuard AI` },
      {
        property: "og:description",
        content: `Individual tiger profile from Pench Tiger Reserve monitoring cycle PENCH-AUG-2026.`,
      },
    ],
  }),
  component: TigerProfile,
});

function TigerProfile() {
  const { tiger } = Route.useLoaderData();
  const tigerAlerts = alerts.filter((a) => a.tiger === tiger.id);

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link to="/database">
          <ArrowLeft className="size-4" /> Back to database
        </Link>
      </Button>

      <PageHeader
        eyebrow={tiger.name}
        title={`Tiger ${tiger.id}`}
        description={`${tiger.sex} · first recorded ${tiger.firstSeen} · ${tiger.captures} captures across ${tiger.stationsUsed.length} stations.`}
        actions={
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1.5 text-xs">
            <StatusDot
              tone={tiger.status === "Active" ? "success" : tiger.status === "Absent" ? "critical" : "warning"}
            />
            {tiger.status}
          </span>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[420px_1fr]">
        <div className="panel overflow-hidden">
          <img
            src={tiger.image}
            alt={`Primary reference image of tiger ${tiger.id}`}
            width={1024}
            height={640}
            className="h-64 w-full object-cover"
          />
          <div className="space-y-3 p-4">
            <ConfidenceBar value={tiger.confidence} label="Identification confidence" />
            <dl className="grid grid-cols-2 gap-y-3 text-xs">
              <Field label="First seen" value={tiger.firstSeen} />
              <Field label="Last seen" value={tiger.lastSeen} />
              <Field label="Total detections" value={String(tiger.captures)} />
              <Field label="Stations visited" value={String(tiger.stationsUsed.length)} />
              <Field label="Occupancy area" value={`${tiger.areaKm2} km²`} />
              <Field label="Current zone" value={tiger.zone} />
            </dl>
          </div>
        </div>

        <Tabs defaultValue="overview" className="panel p-4">
          <TabsList className="flex-wrap bg-surface-2/60">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="behaviour">Behaviour &amp; Condition</TabsTrigger>
            <TabsTrigger value="movement">Movement</TabsTrigger>
            <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="audit">Audit History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4 text-sm">
            <p className="text-muted-foreground">
              {tiger.id} has been recorded {tiger.captures} times since {tiger.firstSeen}. Its
              activity centroid sits in the {tiger.zone.toLowerCase()} area, covering an estimated{" "}
              {tiger.areaKm2} km² of surveyed habitat.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Box label="Stations used" value={tiger.stationsUsed.join(", ")} />
              <Box label="Historical centroid" value={`${tiger.historicCentroid.x}, ${tiger.historicCentroid.y}`} />
              <Box label="Current centroid" value={`${tiger.centroid.x}, ${tiger.centroid.y}`} />
            </div>
          </TabsContent>

          <TabsContent value="images" className="mt-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {trapImages.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Capture ${i + 1} of ${tiger.id}`}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-32 w-full rounded-lg border border-border object-cover"
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="behaviour" className="mt-4">
            <BehaviourHistory tigerId={tiger.id} />
          </TabsContent>

          <TabsContent value="movement" className="mt-4">
            <MovementTimeline />
          </TabsContent>

          <TabsContent value="occupancy" className="mt-4 space-y-3 text-sm">
            {tiger.stationsUsed.map((s) => (
              <div key={s} className="flex items-center gap-3">
                <span className="w-16 text-xs text-muted-foreground">{s}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${30 + s.length * 8}%` }} />
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Occupancy is estimated from station-level detections within the active survey period.
            </p>
          </TabsContent>

          <TabsContent value="alerts" className="mt-4 space-y-2.5">
            {tigerAlerts.length === 0 && (
              <p className="text-sm text-muted-foreground">No alerts recorded for this individual.</p>
            )}
            {tigerAlerts.map((a) => (
              <div key={a.id} className="rounded-lg border border-border bg-surface-2/40 px-3.5 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <StatusDot tone={a.severity === "critical" ? "critical" : "warning"} />
                  <span className="font-medium">{a.type}</span>
                  <span className="numeric ml-auto text-xs text-muted-foreground">{a.confidence}%</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{a.whatChanged}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="audit" className="mt-4 space-y-2.5 text-sm">
            {auditTrail.map((a) => (
              <div key={a.at} className="flex gap-3 border-b border-border/60 pb-2.5 text-xs">
                <span className="w-40 shrink-0 text-muted-foreground">{a.at}</span>
                <span className="w-52 shrink-0">{a.actor}</span>
                <span className="text-muted-foreground">{a.action}</span>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <StripeMatchPanel referenceImage={tiger.image} />
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}

function Box({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 px-3 py-2.5">
      <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-medium">{value}</div>
    </div>
  );
}
