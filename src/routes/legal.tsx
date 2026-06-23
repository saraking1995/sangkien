import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, Scale } from "lucide-react";

import { legalSections, disclaimer } from "@/data/legal";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Khung pháp lý & Miễn trừ — KTHS" },
      {
        name: "description",
        content: "Khung pháp lý tham khảo về thiết bị bay, khám nghiệm hiện trường.",
      },
    ],
  }),
  component: LegalPage,
});

function renderItem(text: string, i: number) {
  // Visually flag "[cần xác minh ...]" markers.
  const parts = text.split(/(\[cần[^\]]*\])/g);
  return (
    <li key={i} className="flex gap-2 text-sm">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
      <span>
        {parts.map((p, j) =>
          p.startsWith("[cần") ? (
            <span
              key={j}
              className="mx-0.5 rounded bg-safety/25 px-1 text-xs font-medium text-safety-foreground"
            >
              {p}
            </span>
          ) : (
            <span key={j}>{p}</span>
          ),
        )}
      </span>
    </li>
  );
}

function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Khung pháp lý"
        description="Tài liệu tham khảo."
      />

      <Card className="border-safety/40 bg-safety/10 p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-safety-foreground">
          <ShieldAlert className="h-5 w-5 text-safety" /> Miễn trừ trách nhiệm
        </div>
        <p className="mt-2 text-sm text-foreground/90">{disclaimer}</p>
      </Card>

      {legalSections.map((sec) => (
        <Card key={sec.id} className="p-4">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold">
            <Scale className="h-4 w-4 text-primary" /> {sec.title}
          </h2>
          <ul className="mt-3 space-y-2">{sec.items.map(renderItem)}</ul>
        </Card>
      ))}

    </div>
  );
}
