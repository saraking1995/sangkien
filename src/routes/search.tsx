import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";

import { search, highlight, type SearchResult } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => ({
    q: typeof s.q === "string" ? s.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Tìm kiếm — Drone Photogrammetry KTHS" },
      { name: "description", content: "Tìm kiếm full-text trong sổ tay quy trình và thuật ngữ." },
    ],
  }),
  component: SearchPage,
});

function HighlightText({ text, q }: { text: string; q: string }) {
  const parts = highlight(text, q);
  return (
    <>
      {parts.map((p, i) =>
        p.hit ? (
          <mark key={i} className="rounded bg-safety/40 px-0.5 text-foreground">
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

function SearchPage() {
  const { q: initialQ } = Route.useSearch();
  const navigate = useNavigate();
  const [q, setQ] = useState(initialQ ?? "");
  const results: SearchResult[] = search(q);

  const onChange = (val: string) => {
    setQ(val);
    navigate({ to: "/search", search: { q: val || undefined }, replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader title="Tìm kiếm" description="Tra cứu quy trình, bước, và thuật ngữ chuyên ngành." />

      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          value={q}
          onChange={(e) => onChange(e.target.value)}
          placeholder="VD: GSD, overlap, GCP, point cloud…"
          className="h-12 pl-10 text-base"
        />
      </div>

      {q && (
        <p className="text-sm text-muted-foreground">
          {results.length} kết quả cho “{q}”
        </p>
      )}

      <div className="space-y-2">
        {results.map((r, i) => {
          const content = (
            <Card className="p-4 transition hover:shadow-md">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {r.type}
                </Badge>
              </div>
              <h3 className="mt-1.5 font-display font-semibold">
                <HighlightText text={r.title} q={q} />
              </h3>
              <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
                <HighlightText text={r.snippet} q={q} />
              </p>
            </Card>
          );
          return r.params ? (
            <Link key={i} to={r.to as "/module/$moduleId"} params={r.params as { moduleId: string }}>
              {content}
            </Link>
          ) : (
            <Link key={i} to={r.to as "/glossary"}>
              {content}
            </Link>
          );
        })}
        {q && results.length === 0 && (
          <Card className="p-8 text-center text-muted-foreground">
            Không tìm thấy kết quả phù hợp.
          </Card>
        )}
      </div>
    </div>
  );
}
