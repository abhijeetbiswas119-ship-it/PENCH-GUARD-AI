import { createFileRoute } from "@tanstack/react-router";
import { Cpu, HardDrive, MemoryStick, ListOrdered } from "lucide-react";
import { PageHeader, SectionTitle } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { systemHealth, auditTrail } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/system")({
  head: () => ({
    meta: [
      { title: "System Health — PenchGuard AI" },
      {
        name: "description",
        content:
          "Local resource usage, AI model status, database status and processing queue for the offline field deployment.",
      },
      { property: "og:title", content: "System Health — PenchGuard AI" },
      {
        property: "og:description",
        content: "Designed to run on an ordinary field laptop without internet access.",
      },
    ],
  }),
  component: SystemPage,
});

function SystemPage() {
  const s = systemHealth;
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Local deployment"
        title="System Health"
        description="PenchGuard AI runs entirely on the field laptop. These readings describe the local machine, not a cloud service."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Gauge icon={Cpu} label="CPU usage" value={s.cpu} suffix="%" />
        <Gauge icon={MemoryStick} label="RAM usage" value={s.ram} suffix="%" />
        <Gauge icon={HardDrive} label="Storage used" value={s.storageUsed} suffix="%" hint="72% available" />
        <Gauge icon={ListOrdered} label="Processing queue" value={s.queue} suffix=" batches" raw />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel p-5">
          <SectionTitle title="Services" hint={`Last successful processing run · ${s.lastRun}`} />
          <ul className="space-y-2.5">
            {s.services.map((svc) => (
              <li
                key={svc.name}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface-2/40 px-3.5 py-3"
              >
                <StatusDot tone={svc.state === "Idle" ? "warning" : "success"} />
                <div className="min-w-0">
                  <div className="text-sm font-medium">{svc.name}</div>
                  <div className="text-xs text-muted-foreground">{svc.detail}</div>
                </div>
                <span className="ml-auto text-xs text-muted-foreground">{svc.state}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-5">
          <SectionTitle title="Recent system activity" />
          <ul className="space-y-2 text-xs">
            {auditTrail.map((a) => (
              <li key={a.at} className="border-b border-border/60 pb-2">
                <span className="text-muted-foreground">{a.at}</span> — {a.action}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Gauge({
  icon: Icon,
  label,
  value,
  suffix,
  hint,
  raw = false,
}: {
  icon: typeof Cpu;
  label: string;
  value: number;
  suffix: string;
  hint?: string;
  raw?: boolean;
}) {
  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between">
        <span className="label-eyebrow">{label}</span>
        <Icon className="size-4 text-muted-foreground" strokeWidth={1.75} />
      </div>
      <div className="numeric mt-2 font-display text-2xl font-semibold">
        {value}
        {suffix}
      </div>
      {!raw && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div
            className={cn("h-full rounded-full", value > 80 ? "bg-destructive" : value > 60 ? "bg-warning" : "bg-primary")}
            style={{ width: `${value}%` }}
          />
        </div>
      )}
      {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}
