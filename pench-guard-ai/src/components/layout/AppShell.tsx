import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ScanLine,
  Brain,
  Database,
  Map,
  Route as RouteIcon,
  Bell,
  UserCheck,
  FileText,
  Activity,
  WifiOff,
  CircleUser,
  RadioTower,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { cycle } from "@/data/demo";
import { StatusDot } from "@/components/kit/StatusDot";
import { Logo } from "@/components/kit/Logo";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/processing", label: "Camera Trap Processing", icon: ScanLine },
  { to: "/intelligence", label: "Tiger Intelligence", icon: Brain },
  { to: "/database", label: "Tiger Database", icon: Database },
  { to: "/map", label: "Reserve Map", icon: Map },
  { to: "/analytics", label: "Movement Analytics", icon: RouteIcon },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/review", label: "Human Review", icon: UserCheck },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/system", label: "System Health", icon: Activity },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[272px_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl lg:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <Logo className="size-9" />
          <div className="leading-tight">
            <div className="font-display text-[15px] font-semibold tracking-tight">
              PenchGuard <span className="text-primary">AI</span>
            </div>
            <div className="text-[11px] text-muted-foreground">See. Identify. Understand. Protect.</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {nav.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_2px_0_0_0_var(--color-primary)]"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon
                  className={cn("size-4 shrink-0 transition-colors", active && "text-primary")}
                  strokeWidth={1.75}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-sidebar-border px-4 py-4">
          <div className="rounded-lg border border-border bg-surface-2/60 px-3 py-2.5">
            <div className="flex items-center gap-2 text-xs font-medium">
              <WifiOff className="size-3.5 text-primary" strokeWidth={2} />
              Offline Mode
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <StatusDot tone="success" /> System running locally
            </div>
          </div>
          <div className="px-1 text-[11px] leading-relaxed text-muted-foreground">
            <div className="font-medium text-foreground/90">{cycle.reserve}</div>
            {cycle.region}
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-4 px-5 py-3 lg:px-8">
            <div className="flex items-center gap-3 lg:hidden">
              <Logo className="size-8" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="font-display text-sm font-semibold tracking-tight">
                PenchGuard <span className="text-primary">AI</span>
              </div>
              <div className="truncate text-[11px] text-muted-foreground">
                Wildlife Intelligence Command Center
              </div>
            </div>

            <div className="ml-auto flex flex-wrap items-center gap-2.5 text-xs">
              <span className="hidden items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1.5 xl:inline-flex">
                <RadioTower className="size-3.5 text-primary" strokeWidth={2} />
                Processing idle · queue 3
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-medium text-primary">
                <StatusDot tone="success" pulse /> OFFLINE — LOCAL PROCESSING
              </span>
              <span className="hidden text-muted-foreground md:inline">
                Last run: {cycle.lastRun}
              </span>
              <button
                type="button"
                className="relative rounded-lg border border-border bg-surface-2/60 p-2 transition-colors hover:bg-accent"
                aria-label="Notifications"
              >
                <Bell className="size-4" strokeWidth={1.75} />
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[9px] font-semibold text-destructive-foreground">
                  6
                </span>
              </button>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-2.5 py-1.5">
                <CircleUser className="size-4 text-muted-foreground" strokeWidth={1.75} />
                <div className="hidden leading-tight sm:block">
                  <div className="text-[11px] font-medium">R. Deshmukh</div>
                  <div className="text-[10px] text-muted-foreground">Range Officer</div>
                </div>
              </div>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs text-muted-foreground [&.active]:bg-accent [&.active]:text-foreground"
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">{children}</main>

        <footer className="border-t border-border px-5 py-4 text-[11px] text-muted-foreground lg:px-8">
          PenchGuard AI · Decision-support prototype for {cycle.reserve}. All figures shown are
          sample data from monitoring cycle {cycle.id}.
        </footer>
      </div>
    </div>
  );
}
