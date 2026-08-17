import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { StatusDot } from "@/components/kit/StatusDot";
import { trapImages, type Tiger } from "@/data/demo";

export function TigerPanel({ tiger, onClose }: { tiger: Tiger; onClose: () => void }) {
  return (
    <aside className="panel rise flex h-full flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <div className="label-eyebrow">Tiger</div>
          <h3 className="font-display text-xl font-semibold">{tiger.id}</h3>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <StatusDot tone={tiger.status === "Active" ? "success" : tiger.status === "Absent" ? "critical" : "warning"} />
            {tiger.status} · {tiger.name}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Close tiger panel"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
          <Field label="Captures" value={String(tiger.captures)} />
          <Field label="Stations used" value={String(tiger.stationsUsed.length)} />
          <Field label="First seen" value={tiger.firstSeen} />
          <Field label="Last seen" value={tiger.lastSeen} />
          <Field label="Occupied area" value={`${tiger.areaKm2} km²`} />
          <Field label="Current zone" value={tiger.zone} />
          <Field
            label="Activity centroid"
            value={`${tiger.centroid.x.toFixed(1)}, ${tiger.centroid.y.toFixed(1)}`}
          />
          <Field label="Sex" value={tiger.sex} />
        </dl>

        <ConfidenceBar value={tiger.confidence} label="Identification confidence" />

        {tiger.alert && (
          <div className="rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning">
            ⚠ {tiger.alert}
          </div>
        )}

        <div>
          <div className="label-eyebrow mb-2">Recent captures</div>
          <div className="grid grid-cols-3 gap-2">
            {trapImages.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Recent camera trap capture ${i + 1} of ${tiger.id}`}
                loading="lazy"
                width={1024}
                height={640}
                className="h-16 w-full rounded-md border border-border object-cover"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-t border-border px-4 py-3">
        <Button asChild size="sm" className="flex-1">
          <Link to="/database/$tigerId" params={{ tigerId: tiger.id }}>
            View Full Profile
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="flex-1">
          <Link to="/analytics" search={{ tiger: tiger.id }}>
            Movement History
          </Link>
        </Button>
      </div>
    </aside>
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
