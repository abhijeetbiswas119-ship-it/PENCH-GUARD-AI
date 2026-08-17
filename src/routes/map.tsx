import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/kit/PageHeader";
import { ReserveMap } from "@/components/map/ReserveMap";
import { TigerPanel } from "@/components/tiger/TigerPanel";
import { stations, tigers } from "@/data/demo";
import { StatusDot } from "@/components/kit/StatusDot";
import { MapBehaviourAlerts } from "@/components/behaviour/MapBehaviourAlerts";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Reserve Map — PenchGuard AI" },
      {
        name: "description",
        content:
          "Interactive Pench Tiger Reserve map with camera stations, tiger sightings, home ranges and alert locations.",
      },
      { property: "og:title", content: "Reserve Map — PenchGuard AI" },
      {
        property: "og:description",
        content: "Occupancy and movement GIS view for forest officers and researchers.",
      },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  const [selected, setSelected] = useState("T-17");
  const tiger = tigers.find((t) => t.id === selected) ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="GIS · occupancy & movement"
        title="Reserve Map"
        description="Camera stations, individual home ranges, movement paths and alert locations across core, buffer and village-adjacent areas."
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <ReserveMap
          selectedTiger={selected}
          onSelectTiger={setSelected}
          onSelectStation={(id) => {
            const s = stations.find((x) => x.id === id);
            toast.info(`Station ${id}`, {
              description: `${s?.zone} zone · ${s?.captures} captures · ${s?.active ? "active" : "inactive"}`,
            });
          }}
        />
        <div className="space-y-4">
          <MapBehaviourAlerts onFocusTiger={setSelected} />
          {tiger ? (
            <TigerPanel tiger={tiger} onClose={() => setSelected("all")} />
          ) : (
            <div className="panel p-5">
              <div className="label-eyebrow mb-3">Station status</div>
              <ul className="space-y-2 text-xs">
                {stations.slice(0, 10).map((s) => (
                  <li key={s.id} className="flex items-center gap-2">
                    <StatusDot
                      tone={s.status === "alert" ? "critical" : s.status === "attention" ? "warning" : "success"}
                    />
                    <span className="font-medium">{s.id}</span>
                    <span className="text-muted-foreground">{s.zone}</span>
                    <span className="numeric ml-auto text-muted-foreground">{s.captures}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
