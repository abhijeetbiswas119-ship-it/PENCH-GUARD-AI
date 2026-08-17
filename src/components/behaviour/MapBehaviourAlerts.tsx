import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfidenceBar } from "@/components/kit/ConfidenceBar";
import { Disclaimer, QualityBadge, StateBadge } from "@/components/behaviour/BehaviourBits";
import { behaviourObservations, type BehaviourObservation } from "@/data/behaviour";

/** Section 12 — behaviour alerts surfaced on the reserve map. */
export function MapBehaviourAlerts({ onFocusTiger }: { onFocusTiger?: (id: string) => void }) {
  const [open, setOpen] = useState<BehaviourObservation | null>(null);
  const markers = behaviourObservations.filter(
    (o) => o.alert !== null || o.behaviour.state === "deviation",
  );

  return (
    <>
      <div className="panel p-4">
        <div className="label-eyebrow mb-3 flex items-center gap-1.5">
          <AlertTriangle className="size-3.5 text-warning" strokeWidth={2} /> Behaviour alerts on map
        </div>
        {markers.length === 0 && (
          <p className="text-xs text-muted-foreground">No behaviour alerts in this cycle.</p>
        )}
        <ul className="space-y-2">
          {markers.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => {
                  onFocusTiger?.(o.tigerId);
                  setOpen(o);
                }}
                className="flex w-full items-center gap-2 rounded-lg border border-warning/30 bg-warning/5 px-3 py-2 text-left text-xs transition-colors hover:bg-warning/10"
              >
                <span aria-hidden>🐅</span>
                <span className="font-medium">{o.tigerId}</span>
                <span className="text-warning">⚠ Behaviour Alert</span>
                <span className="ml-auto flex items-center gap-1 text-muted-foreground">
                  <MapPin className="size-3" /> {o.station}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-muted-foreground">
          Markers are placed at the detecting camera station. Select one to open the observation.
        </p>
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-lg">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {open.tigerId} · {open.station}
                </DialogTitle>
                <DialogDescription>
                  {open.timestamp} · {open.gps}
                </DialogDescription>
              </DialogHeader>
              <img
                src={open.image}
                alt={`Camera-trap capture of ${open.tigerId} at ${open.station}`}
                width={1024}
                height={640}
                className="h-44 w-full rounded-lg border border-border object-cover"
              />
              <div className="flex flex-wrap items-center gap-2">
                <StateBadge state={open.behaviour.state} label={open.behaviour.label} />
                <QualityBadge quality={open.imageQuality} />
                <span className="text-[11px] text-muted-foreground">
                  Review status: {open.review.decision}
                </span>
              </div>
              <p className="text-sm">{open.behaviour.reason}</p>
              <ConfidenceBar value={open.behaviour.confidence} label="Confidence" />
              <Disclaimer />
              <Button asChild size="sm">
                <Link to="/behaviour">Open Behaviour Intelligence</Link>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
