import { useMemo, useState } from "react";
import { Layers, Satellite, Trees } from "lucide-react";
import { cn } from "@/lib/utils";
import { stations, tigers, alerts, type Tiger } from "@/data/demo";
import { Button } from "@/components/ui/button";

type Toggles = {
  stations: boolean;
  sightings: boolean;
  ranges: boolean;
  alerts: boolean;
};

const toPoly = (pts: { x: number; y: number }[]) => pts.map((p) => `${p.x},${p.y}`).join(" ");

export function ReserveMap({
  selectedTiger,
  onSelectTiger,
  onSelectStation,
  compact = false,
}: {
  selectedTiger: string;
  onSelectTiger: (id: string) => void;
  onSelectStation?: (id: string) => void;
  compact?: boolean;
}) {
  const [basemap, setBasemap] = useState<"terrain" | "satellite">("terrain");
  const [toggles, setToggles] = useState<Toggles>({
    stations: true,
    sightings: true,
    ranges: true,
    alerts: true,
  });

  const visibleTigers = useMemo<Tiger[]>(
    () => (selectedTiger === "all" ? tigers : tigers.filter((t) => t.id === selectedTiger)),
    [selectedTiger],
  );

  const alertStations = new Set(alerts.filter((a) => a.status !== "Resolved").map((a) => a.station));
  const stationById = (id: string) => stations.find((s) => s.id === id);

  const toggle = (k: keyof Toggles) => setToggles((t) => ({ ...t, [k]: !t[k] }));

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
        <div className="mr-auto">
          <div className="label-eyebrow">Tiger Movement &amp; Occupancy</div>
          <div className="mt-0.5 text-xs text-muted-foreground">
            Pench Tiger Reserve · schematic reserve grid (sample data)
          </div>
        </div>

        <div className="flex items-center rounded-lg border border-border bg-surface-2/60 p-0.5">
          {(["terrain", "satellite"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBasemap(b)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs capitalize transition-colors",
                basemap === b ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {b === "terrain" ? <Trees className="size-3.5" /> : <Satellite className="size-3.5" />}
              {b}
            </button>
          ))}
        </div>

        <select
          value={selectedTiger}
          onChange={(e) => onSelectTiger(e.target.value)}
          className="rounded-lg border border-border bg-surface-2/60 px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring"
          aria-label="Select individual tiger"
        >
          <option value="all">All Tigers</option>
          {tigers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.id} — {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-border px-4 py-2">
        <Layers className="mr-1 size-3.5 text-muted-foreground" />
        {(
          [
            ["stations", "Camera Stations"],
            ["sightings", "Tiger Sightings"],
            ["ranges", "Home Ranges"],
            ["alerts", "Alerts"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => toggle(key)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
              toggles[key]
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={cn("relative", compact ? "h-[380px]" : "h-[520px]")}>
        <svg viewBox="0 0 100 90" className="size-full" role="img" aria-label="Pench reserve map">
          <defs>
            <linearGradient id="pg-terrain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.24 0.03 158)" />
              <stop offset="100%" stopColor="oklch(0.19 0.02 168)" />
            </linearGradient>
            <linearGradient id="pg-sat" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.22 0.04 140)" />
              <stop offset="100%" stopColor="oklch(0.16 0.02 200)" />
            </linearGradient>
            <pattern id="pg-grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M5 0H0V5" fill="none" stroke="oklch(1 0 0 / 4%)" strokeWidth="0.15" />
            </pattern>
          </defs>

          <rect width="100" height="90" fill={basemap === "terrain" ? "url(#pg-terrain)" : "url(#pg-sat)"} />
          <rect width="100" height="90" fill="url(#pg-grid)" />

          {/* Village-adjacent belt */}
          <polygon
            points="70,20 96,26 94,80 62,84"
            fill="oklch(0.78 0.14 70 / 8%)"
            stroke="oklch(0.78 0.14 70 / 35%)"
            strokeWidth="0.3"
            strokeDasharray="1.5 1.2"
          />
          {/* Buffer zone */}
          <polygon
            points="10,16 82,12 90,60 66,82 22,78 6,48"
            fill="oklch(0.72 0.14 152 / 6%)"
            stroke="oklch(0.72 0.14 152 / 30%)"
            strokeWidth="0.35"
          />
          {/* Core zone */}
          <polygon
            points="22,24 64,20 72,46 56,68 30,64 18,44"
            fill="oklch(0.72 0.14 152 / 12%)"
            stroke="oklch(0.72 0.14 152 / 55%)"
            strokeWidth="0.45"
          />
          {/* River */}
          <path
            d="M8 30 C 26 38, 34 20, 50 30 S 74 52, 96 46"
            fill="none"
            stroke="oklch(0.6 0.07 220 / 55%)"
            strokeWidth="0.6"
          />

          <text x="38" y="34" fontSize="2.4" fill="oklch(0.75 0.06 152 / 70%)" letterSpacing="0.4">
            CORE ZONE
          </text>
          <text x="14" y="70" fontSize="2.2" fill="oklch(0.7 0.05 152 / 60%)" letterSpacing="0.4">
            BUFFER ZONE
          </text>
          <text x="76" y="24" fontSize="2.1" fill="oklch(0.78 0.1 70 / 70%)" letterSpacing="0.35">
            VILLAGE-ADJACENT
          </text>

          {/* Home ranges */}
          {toggles.ranges &&
            visibleTigers.map((t) => (
              <polygon
                key={`range-${t.id}`}
                points={toPoly(t.range)}
                fill={t.alert ? "oklch(0.78 0.14 70 / 10%)" : "oklch(0.72 0.14 152 / 10%)"}
                stroke={t.alert ? "oklch(0.78 0.14 70 / 55%)" : "oklch(0.72 0.14 152 / 45%)"}
                strokeWidth="0.35"
                strokeDasharray="2 1.4"
              />
            ))}

          {/* Movement paths */}
          {toggles.sightings &&
            visibleTigers.map((t) => {
              const pts = t.path.map(stationById).filter(Boolean) as typeof stations;
              if (pts.length < 2) return null;
              const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
              return (
                <path
                  key={`path-${t.id}`}
                  d={d}
                  fill="none"
                  className="path-flow"
                  stroke={t.alert ? "oklch(0.78 0.14 70 / 85%)" : "oklch(0.72 0.14 152 / 80%)"}
                  strokeWidth="0.5"
                  strokeLinecap="round"
                />
              );
            })}

          {/* Sighting points + centroid */}
          {toggles.sightings &&
            visibleTigers.map((t) => (
              <g key={`c-${t.id}`}>
                <circle
                  cx={t.centroid.x}
                  cy={t.centroid.y}
                  r="1.5"
                  fill="oklch(0.95 0.01 150 / 85%)"
                  stroke="oklch(0.17 0.01 160)"
                  strokeWidth="0.3"
                />
                <text
                  x={t.centroid.x + 2.2}
                  y={t.centroid.y + 0.8}
                  fontSize="2.2"
                  fill="oklch(0.95 0.01 150 / 85%)"
                >
                  {t.id}
                </text>
              </g>
            ))}

          {/* Stations */}
          {toggles.stations &&
            stations.map((s) => {
              const isAlert = toggles.alerts && alertStations.has(s.id);
              const color = isAlert
                ? "oklch(0.63 0.2 25)"
                : s.status === "attention"
                  ? "oklch(0.78 0.14 70)"
                  : s.active
                    ? "oklch(0.72 0.14 152)"
                    : "oklch(0.6 0.01 160)";
              return (
                <g
                  key={s.id}
                  onClick={() => onSelectStation?.(s.id)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`Station ${s.id}`}
                >
                  {isAlert && (
                    <circle cx={s.x} cy={s.y} r="1.6" fill={color} opacity="0.45" className="pulse-ring" />
                  )}
                  <rect
                    x={s.x - 0.9}
                    y={s.y - 0.9}
                    width="1.8"
                    height="1.8"
                    rx="0.4"
                    fill={color}
                    opacity={s.active ? 1 : 0.45}
                  />
                  <title>{`${s.id} · ${s.zone} · ${s.captures} captures`}</title>
                </g>
              );
            })}
        </svg>

        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-lg border border-border bg-background/70 px-3 py-2 text-[11px] backdrop-blur">
          <Legend color="bg-success" label="Normal activity" />
          <Legend color="bg-warning" label="Potential deviation" />
          <Legend color="bg-destructive" label="High-priority alert" />
        </div>
      </div>

      {selectedTiger !== "all" && (
        <div className="flex flex-wrap items-center gap-4 border-t border-border px-4 py-3 text-xs">
          {(() => {
            const t = tigers.find((x) => x.id === selectedTiger)!;
            return (
              <>
                <span className="text-muted-foreground">
                  Showing <span className="font-medium text-foreground">{t.id}</span> · {t.captures} captures
                </span>
                <span className="text-muted-foreground">
                  Stations: <span className="text-foreground">{t.stationsUsed.length}</span>
                </span>
                <span className="text-muted-foreground">
                  Occupied area: <span className="numeric text-foreground">{t.areaKm2} km²</span>
                </span>
                <Button variant="ghost" size="sm" className="ml-auto h-7" onClick={() => onSelectTiger("all")}>
                  Reset view
                </Button>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-muted-foreground">
      <span className={cn("size-2 rounded-sm", color)} /> {label}
    </span>
  );
}
