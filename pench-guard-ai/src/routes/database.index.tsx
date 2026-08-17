import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, Search, ArrowUpDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/kit/PageHeader";
import { StatusDot } from "@/components/kit/StatusDot";
import { tigers } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/database/")({
  head: () => ({
    meta: [
      { title: "Tiger Database — PenchGuard AI" },
      {
        name: "description",
        content:
          "Searchable database of identified tigers in Pench Tiger Reserve with captures, stations, occupancy and confidence.",
      },
      { property: "og:title", content: "Tiger Database — PenchGuard AI" },
      {
        property: "og:description",
        content: "Persistent individual tiger history with export and profile access.",
      },
    ],
  }),
  component: DatabasePage,
});

type SortKey = "id" | "captures" | "areaKm2" | "confidence";

function DatabasePage() {
  const [q, setQ] = useState("");
  const [zone, setZone] = useState("all");
  const [sort, setSort] = useState<SortKey>("id");
  const [asc, setAsc] = useState(true);

  const rows = useMemo(() => {
    const filtered = tigers.filter(
      (t) =>
        (zone === "all" || t.zone.toLowerCase().includes(zone)) &&
        (t.id.toLowerCase().includes(q.toLowerCase()) ||
          t.name.toLowerCase().includes(q.toLowerCase())),
    );
    return [...filtered].sort((a, b) => {
      const av = a[sort];
      const bv = b[sort];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return asc ? cmp : -cmp;
    });
  }, [q, zone, sort, asc]);

  const toggleSort = (k: SortKey) => {
    if (k === sort) setAsc((v) => !v);
    else {
      setSort(k);
      setAsc(true);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Persistent individual history"
        title="Tiger Database"
        description="Every identified individual, its capture history and the stations where it has been recorded."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("CSV export prepared (demo)")}
            >
              <Download className="size-4" /> Export CSV
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.success("JSON export prepared (demo)")}>
              <Download className="size-4" /> Export JSON
            </Button>
          </>
        }
      />

      <div className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
          <div className="relative min-w-56 flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tiger ID or name…"
              className="border-border bg-surface-2/60 pl-9"
            />
          </div>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-xs"
            aria-label="Filter by zone"
          >
            <option value="all">All zones</option>
            <option value="core">Core</option>
            <option value="buffer">Buffer</option>
          </select>
          <span className="numeric text-xs text-muted-foreground">{rows.length} individuals</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                <Th onClick={() => toggleSort("id")}>Tiger ID</Th>
                <th className="px-4 py-2.5 font-medium">Reference</th>
                <th className="px-4 py-2.5 font-medium">First seen</th>
                <th className="px-4 py-2.5 font-medium">Last seen</th>
                <Th onClick={() => toggleSort("captures")}>Captures</Th>
                <th className="px-4 py-2.5 font-medium">Stations</th>
                <Th onClick={() => toggleSort("areaKm2")}>Area</Th>
                <th className="px-4 py-2.5 font-medium">Zone</th>
                <Th onClick={() => toggleSort("confidence")}>Confidence</Th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} className="border-b border-border/60 transition-colors hover:bg-accent/30">
                  <td className="px-4 py-3 font-medium">{t.id}</td>
                  <td className="px-4 py-2">
                    <img
                      src={t.image}
                      alt={`Reference capture of ${t.id}`}
                      loading="lazy"
                      width={1024}
                      height={640}
                      className="h-10 w-16 rounded-md border border-border object-cover"
                    />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{t.firstSeen}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.lastSeen}</td>
                  <td className="numeric px-4 py-3">{t.captures}</td>
                  <td className="numeric px-4 py-3">{t.stationsUsed.length}</td>
                  <td className="numeric px-4 py-3">{t.areaKm2} km²</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.zone}</td>
                  <td className={cn("numeric px-4 py-3", t.confidence >= 90 ? "text-success" : "text-warning")}>
                    {t.confidence}%
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <StatusDot
                        tone={t.status === "Active" ? "success" : t.status === "Absent" ? "critical" : "warning"}
                      />
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button asChild size="sm" variant="ghost">
                      <Link to="/database/$tigerId" params={{ tigerId: t.id }}>
                        View Profile
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Th({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <th className="px-4 py-2.5 font-medium">
      <button type="button" onClick={onClick} className="inline-flex items-center gap-1 hover:text-foreground">
        {children}
        <ArrowUpDown className="size-3" />
      </button>
    </th>
  );
}
