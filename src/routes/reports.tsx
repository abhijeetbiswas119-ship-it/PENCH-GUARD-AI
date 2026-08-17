import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileDown, FileJson, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/kit/PageHeader";
import { cycle, reportTypes } from "@/data/demo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Forest Intelligence Reports — PenchGuard AI" },
      {
        name: "description",
        content:
          "Generate tiger activity, occupancy, deviation, processing and human review reports as PDF, CSV or JSON.",
      },
      { property: "og:title", content: "Forest Intelligence Reports — PenchGuard AI" },
      {
        property: "og:description",
        content: "Export monitoring cycle results for the Forest Department record.",
      },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const [selected, setSelected] = useState(reportTypes[0]!.id);

  const generate = (format: string) =>
    toast.success(`${format} generation started`, {
      description: `${reportTypes.find((r) => r.id === selected)?.name} · cycle ${cycle.id} (demo)`,
    });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Monitoring cycle ${cycle.id}`}
        title="Generate Forest Intelligence Report"
        description="Reports are compiled locally from the on-device database and can be shared with the range office without an internet connection."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-3 sm:grid-cols-2">
          {reportTypes.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelected(r.id)}
              className={cn(
                "panel flex gap-3 p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                selected === r.id && "border-primary/50 ring-1 ring-primary/30",
              )}
            >
              <FileText
                className={cn("size-5 shrink-0", selected === r.id ? "text-primary" : "text-muted-foreground")}
                strokeWidth={1.7}
              />
              <span>
                <span className="block font-medium">{r.name}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{r.detail}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="panel h-fit p-5">
          <div className="label-eyebrow mb-3">Export</div>
          <div className="space-y-2">
            <Button className="w-full" onClick={() => generate("PDF")}>
              <FileDown className="size-4" /> Generate PDF
            </Button>
            <Button variant="outline" className="w-full" onClick={() => generate("CSV")}>
              <FileSpreadsheet className="size-4" /> Export CSV
            </Button>
            <Button variant="outline" className="w-full" onClick={() => generate("JSON")}>
              <FileJson className="size-4" /> Export JSON
            </Button>
          </div>
          <dl className="mt-5 space-y-2 text-xs">
            <Row label="Cycle" value={cycle.id} />
            <Row label="Images processed" value={cycle.imagesProcessed.toLocaleString()} />
            <Row label="Individuals" value={String(cycle.tigers)} />
            <Row label="Alerts" value={String(cycle.alerts)} />
            <Row label="Last run" value={cycle.lastRun} />
          </dl>
          <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
            Prototype interaction — export files are produced by the processing service in the full
            build.
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2 border-b border-border/60 pb-1.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="numeric font-medium">{value}</dd>
    </div>
  );
}
