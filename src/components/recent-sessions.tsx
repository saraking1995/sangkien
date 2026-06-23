import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { History, ChevronRight } from "lucide-react";

import { getSessions, type ChecklistSession } from "@/lib/storage";
import { sceneMeta } from "@/lib/scene-meta";
import type { SceneType } from "@/data/types";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function progressOf(s: ChecklistSession) {
  const items = Object.values(s.items);
  const total = items.length || 1;
  const done = items.filter((i) => i.done).length;
  return Math.round((done / total) * 100);
}

export function RecentSessions() {
  const [sessions, setSessions] = useState<ChecklistSession[]>([]);

  useEffect(() => {
    setSessions(getSessions().slice(0, 4));
  }, []);

  if (!sessions.length) return null;

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">Phiên hoạt động gần đây</h2>
        <Link to="/history" className="text-sm font-medium text-primary hover:underline">
          Xem tất cả
        </Link>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {sessions.map((s) => {
          const meta = sceneMeta[s.sceneType as SceneType];
          const Icon = meta?.icon ?? History;
          const pct = progressOf(s);
          return (
            <Link key={s.sessionId} to="/history">
              <Card className="flex items-center gap-3 p-4 transition hover:shadow-md">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${meta?.bgSoftClass ?? "bg-muted"}`}
                >
                  <Icon className={`h-5 w-5 ${meta?.textClass ?? "text-muted-foreground"}`} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-medium">{s.caseRef || "Không mã"}</p>
                    <span className="text-xs text-muted-foreground">{pct}%</span>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{s.moduleTitle}</p>
                  <Progress value={pct} className="mt-2 h-1.5" />
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
