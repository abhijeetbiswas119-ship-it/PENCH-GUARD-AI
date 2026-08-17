import { movementTimeline } from "@/data/demo";
import { cn } from "@/lib/utils";

export function MovementTimeline() {
  return (
    <ol className="relative space-y-3 pl-6">
      <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
      {movementTimeline.map((m, i) => {
        const isLast = i === movementTimeline.length - 1;
        return (
          <li key={m.station} className="relative">
            <span
              className={cn(
                "absolute -left-[22px] top-2 size-3 rounded-full border-2 border-background",
                m.zone === "Core" ? "bg-success" : m.zone === "Buffer" ? "bg-warning" : "bg-destructive",
              )}
            />
            <div
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-lg border bg-surface-2/40 px-3.5 py-2.5 text-sm",
                isLast ? "border-destructive/40" : "border-border",
              )}
            >
              <span className="font-medium">{m.station}</span>
              <span className="text-xs text-muted-foreground">{m.zone}</span>
              <span className="text-xs text-muted-foreground">{m.date}</span>
              <span className="numeric ml-auto text-xs text-muted-foreground">
                {m.captures} captures · {m.distance}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
