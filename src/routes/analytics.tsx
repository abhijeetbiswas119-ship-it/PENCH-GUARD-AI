import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { z } from "zod";
import { PageHeader, SectionTitle } from "@/components/kit/PageHeader";
import { MovementTimeline } from "@/components/analytics/MovementTimeline";
import { SurveyEffortCard } from "@/components/analytics/SurveyEffortCard";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { captureTrend, stationUsage, tigers } from "@/data/demo";

export const Route = createFileRoute("/analytics")({
  validateSearch: z.object({ tiger: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Movement Intelligence — PenchGuard AI" },
      {
        name: "description",
        content:
          "Movement timelines, range shifts, station usage and behavioural deviation analysis for individual tigers.",
      },
      { property: "og:title", content: "Movement Intelligence — PenchGuard AI" },
      {
        property: "og:description",
        content: "Deviation analysis comparing historical range with current observations.",
      },
    ],
  }),
  component: AnalyticsPage,
});

const axis = { stroke: "var(--color-muted-foreground)", fontSize: 11 };

function AnalyticsPage() {
  const search = Route.useSearch();
  const [selected, setSelected] = useState(search.tiger ?? "T-17");
  const tiger = tigers.find((t) => t.id === selected) ?? tigers[0]!;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Behavioural analytics"
        title="Movement Intelligence"
        description="How each individual is using the reserve over time — and where that differs from its established pattern."
        actions={
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-xs"
            aria-label="Select tiger"
          >
            {tigers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — {t.name}
              </option>
            ))}
          </select>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_400px]">
        <div className="panel p-5">
          <SectionTitle title={`Movement timeline · ${tiger.id}`} hint="Station sequence for the current cycle" />
          <MovementTimeline />
        </div>

        <div className="space-y-4">
          <div className="panel p-5">
            <SectionTitle title="Deviation Analysis" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Compare title="Normal behaviour" tone="success" rows={[["Historical range", "Core Zone"], ["Stations used", "ST-01 · ST-04 · ST-07"], ["Centroid", `${tiger.historicCentroid.x}, ${tiger.historicCentroid.y}`]]} />
              <Compare title="Current observation" tone="warning" rows={[["Current range", tiger.zone], ["New station", "ST-42"], ["Centroid", `${tiger.centroid.x}, ${tiger.centroid.y}`]]} />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <Kv label="Centroid shift" value="+17.8 km²" />
              <Kv label="Distance travelled" value="27.4 km" />
              <Kv label="Core/buffer transitions" value="3" />
              <Kv label="Survey coverage" value="Adequate" />
            </dl>
            <div className="mt-4">
              <ConfidenceBar value={91} label="Deviation confidence" />
              <div className="mt-3 rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs font-medium text-warning">
                HIGH CONFIDENCE DEVIATION — recommended for officer review
              </div>
            </div>
          </div>
          <SurveyEffortCard />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel p-5">
          <SectionTitle title="Captures vs blank frames" hint="Last six months" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={captureTrend}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
                <YAxis tick={axis} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="captures" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="blanks" stroke="var(--color-chart-3)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <SectionTitle title="Station usage" hint={`Visits recorded for ${tiger.id}`} />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stationUsage}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="station" tick={axis} axisLine={false} tickLine={false} />
                <YAxis tick={axis} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "var(--color-accent)" }}
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="visits" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function Compare({
  title,
  tone,
  rows,
}: {
  title: string;
  tone: "success" | "warning";
  rows: [string, string][];
}) {
  return (
    <div
      className={
        tone === "success"
          ? "rounded-lg border border-success/30 bg-success/5 p-3"
          : "rounded-lg border border-warning/40 bg-warning/5 p-3"
      }
    >
      <div className="label-eyebrow mb-2">{title}</div>
      <dl className="space-y-1.5 text-xs">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Kv({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 px-3 py-2">
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="numeric mt-0.5 text-sm font-medium">{value}</dd>
    </div>
  );
}
