import {
  AlertTriangle,
  Camera,
  Filter,
  Images,
  PawPrint,
  UserCheck,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Kpi } from "@/data/demo";

const icons = {
  images: Images,
  filter: Filter,
  paw: PawPrint,
  camera: Camera,
  alert: AlertTriangle,
  review: UserCheck,
  trend: TrendingUp,
} as const;

const toneRing = {
  neutral: "text-muted-foreground",
  success: "text-success",
  warning: "text-warning",
  critical: "text-destructive",
} as const;

export function StatCard({ kpi }: { kpi: Kpi }) {
  const Icon = icons[kpi.icon as keyof typeof icons] ?? Images;
  return (
    <div className="panel group relative overflow-hidden p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-start justify-between gap-3">
        <div className="label-eyebrow">{kpi.label}</div>
        <Icon className={cn("size-4", toneRing[kpi.tone])} strokeWidth={1.75} />
      </div>
      <div className="numeric mt-3 font-display text-[26px] font-semibold leading-none">
        {kpi.value}
      </div>
      <div className={cn("mt-2 text-xs", toneRing[kpi.tone])}>{kpi.hint}</div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
