import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";

import { glossary } from "@/data/glossary";
import { normalize } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [
      { title: "Thuật ngữ — KTHS" },
      {
        name: "description",
        content: "Tra cứu thuật ngữ và từ viết tắt chuyên ngành: GSD, overlap, GCP, point cloud, mesh…",
      },
    ],
  }),
  component: GlossaryPage,
});

function GlossaryPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const nq = normalize(q);
    if (!nq) return glossary;
    return glossary.filter((g) => normalize(g.term + " " + g.definition).includes(nq));
  }, [q]);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Thuật ngữ & từ viết tắt"
        description="Khái niệm chuyên ngành."
      />

      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Lọc thuật ngữ…"
          className="h-11 pl-10"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((g) => (
          <Card key={g.term} className="p-4">
            <h3 className="font-display font-semibold text-primary">{g.term}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{g.definition}</p>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card className="p-8 text-center text-muted-foreground">Không có thuật ngữ phù hợp.</Card>
        )}
      </div>
    </div>
  );
}
