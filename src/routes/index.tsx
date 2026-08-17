import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Play, Upload, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/kit/StatCard";
import { SectionTitle } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { ReserveMap } from "@/components/map/ReserveMap";
import { TigerPanel } from "@/components/tiger/TigerPanel";
import { SurveyEffortCard } from "@/components/analytics/SurveyEffortCard";
import { PipelineNarrative } from "@/components/kit/PipelineNarrative";
import { alerts, cycle, kpis, tigers } from "@/data/demo";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — PenchGuard AI Command Center" },
      {
        name: "description",
        content:
          "Live overview of camera-trap triage, tiger identification and movement alerts for Pench Tiger Reserve.",
      },
      { property: "og:title", content: "Overview — PenchGuard AI Command Center" },
      {
        property: "og:description",
        content: "Thousands of raw camera-trap images converted into actionable tiger intelligence.",
      },
    ],
  }),
  component: Overview,
});

function Overview() {
  const [selected, setSelected] = useState("all");
  const [panelTiger, setPanelTiger] = useState<string | null>("T-17");

  const tiger = tigers.find((t) => t.id === panelTiger) ?? null;
  const openAlerts = alerts.filter((a) => a.status !== "Resolved");

  return (
    <div className="space-y-8">
      <section className="panel relative overflow-hidden px-6 py-7 lg:px-8 lg:py-9">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
                <Sparkles className="size-3" /> DEMO MODE · Sample data
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-2.5 py-1 text-[11px] text-muted-foreground">
                <StatusDot tone="success" /> Cycle {cycle.id}
              </span>
            </div>
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight lg:text-[38px]">
              Pench Wildlife Intelligence Center
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">
              AI-powered camera-trap monitoring, tiger identification and movement intelligence —
              running entirely on a local field laptop, with no internet connection required.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Button asChild>
                <Link to="/processing">
                  <Upload className="size-4" /> Process New Camera Trap Data
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/intelligence">
                  View Latest Analysis <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                onClick={() =>
                  toast.success("Demo monitoring cycle loaded", {
                    description: `${cycle.id} · 48,291 images · 27 individuals · 6 alerts`,
                  })
                }
              >
                <Play className="size-4" /> Load Demo Monitoring Cycle
              </Button>
            </div>
          </div>
          <PipelineNarrative />
        </div>
      </section>

      <section>
        <SectionTitle
          title="Cycle Performance"
          hint={`Monitoring cycle ${cycle.id} · last processing run ${cycle.lastRun}`}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpis.map((k) => (
            <StatCard key={k.key} kpi={k} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <ReserveMap
          selectedTiger={selected}
          onSelectTiger={(id) => {
            setSelected(id);
            if (id !== "all") setPanelTiger(id);
          }}
          onSelectStation={(id) =>
            toast.info(`Station ${id}`, { description: "Station detail view is part of the full build." })
          }
        />
        <div className="min-h-[420px]">
          {tiger ? (
            <TigerPanel tiger={tiger} onClose={() => setPanelTiger(null)} />
          ) : (
            <div className="panel flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
              Select a tiger from the map selector to open its profile.
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_400px]">
        <div className="panel p-5">
          <SectionTitle
            title="Priority Alerts"
            hint="Decision-support recommendations — final action rests with the forest officer."
            actions={
              <Button asChild size="sm" variant="outline">
                <Link to="/alerts">Open Alert Center</Link>
              </Button>
            }
          />
          <div className="space-y-2.5">
            {openAlerts.slice(0, 3).map((a) => (
              <Link
                key={a.id}
                to="/alerts"
                className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface-2/40 px-3.5 py-3 transition-colors hover:border-border-strong hover:bg-accent/40"
              >
                <StatusDot tone={a.severity === "critical" ? "critical" : "warning"} pulse />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">
                    {a.type} · {a.tiger}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Detected at {a.station} · {a.evidence} · {a.detected}
                  </div>
                </div>
                <div className="w-32">
                  <ConfidenceBar value={a.confidence} />
                </div>
                <span className="numeric text-xs text-muted-foreground">{a.confidence}%</span>
              </Link>
            ))}
          </div>
        </div>
        <SurveyEffortCard />
      </section>
    </div>
  );
}
