import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bookmark, ArrowRight } from "lucide-react";

import { getBookmarks } from "@/lib/storage";
import { moduleById } from "@/data/modules";
import { sceneMeta } from "@/lib/scene-meta";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/bookmarks")({
  head: () => ({
    meta: [
      { title: "Đã đánh dấu — Drone Photogrammetry KTHS" },
      { name: "description", content: "Các module bạn đã đánh dấu để tra cứu nhanh." },
    ],
  }),
  component: BookmarksPage,
});

function BookmarksPage() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(getBookmarks());
  }, []);

  const mods = ids.map(moduleById).filter(Boolean);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader title="Đã đánh dấu" description="Module bạn lưu để tra cứu nhanh." />

      {mods.length === 0 ? (
        <Card className="p-10 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">Chưa có mục nào được đánh dấu.</p>
          <Button asChild className="mt-4">
            <Link to="/">Khám phá module</Link>
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {mods.map((m) => {
            if (!m) return null;
            const meta = sceneMeta[m.sceneType];
            const Icon = meta.icon;
            return (
              <Link key={m.id} to="/module/$moduleId" params={{ moduleId: m.id }}>
                <Card
                  className="group h-full border-l-4 p-5 transition hover:shadow-md"
                  style={{ borderLeftColor: meta.colorVar }}
                >
                  <div className="flex items-start gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${meta.bgSoftClass}`}>
                      <Icon className={`h-5 w-5 ${meta.textClass}`} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold">{m.title}</h3>
                      <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{m.summary}</p>
                    </div>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:gap-2">
                    Xem quy trình <ArrowRight className="h-3.5 w-3.5 transition-all" />
                  </span>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
