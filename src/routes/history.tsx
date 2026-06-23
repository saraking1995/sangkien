import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trash2, MapPin, Calendar, CheckCircle2, Clock, PlayCircle } from "lucide-react";

import {
  getSessions,
  deleteSession,
  type ChecklistSession,
} from "@/lib/storage";
import { sceneMeta } from "@/lib/scene-meta";
import type { SceneType } from "@/data/types";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Lịch sử phiên checklist — Drone KTHS" },
      { name: "description", content: "Xem lại và tiếp tục các phiên checklist đã lưu trên thiết bị." },
    ],
  }),
  component: HistoryPage,
});

function fmt(iso: string) {
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function HistoryPage() {
  const [sessions, setSessions] = useState<ChecklistSession[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  const remove = (id: string) => {
    deleteSession(id);
    setSessions(getSessions());
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Lịch sử phiên checklist"
        description="Các phiên được lưu tự động trên thiết bị này."
      />

      {sessions.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="text-muted-foreground">Chưa có phiên nào.</p>
          <Button asChild className="mt-4">
            <Link to="/">Chọn loại hiện trường</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => {
            const meta = sceneMeta[s.sceneType as SceneType];
            const Icon = meta?.icon ?? Clock;
            const total = Object.keys(s.items).length || 1;
            const done = Object.values(s.items).filter((i) => i.done).length;
            const pct = Math.round((done / total) * 100);
            return (
              <Card key={s.sessionId} className="p-4">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${meta?.bgSoftClass ?? "bg-muted"}`}
                  >
                    <Icon className={`h-5 w-5 ${meta?.textClass ?? "text-muted-foreground"}`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-semibold">{s.caseRef || "Không mã"}</h3>
                      {s.status === "completed" ? (
                        <Badge className="bg-success text-success-foreground hover:bg-success">
                          <CheckCircle2 className="mr-1 h-3 w-3" /> Hoàn thành
                        </Badge>
                      ) : (
                        <Badge variant="outline">Đang làm</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{s.moduleTitle}</p>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {fmt(s.updatedAt)}
                      </span>
                      {s.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {s.location}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={pct} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground">
                        {done}/{total}
                      </span>
                    </div>
                    {s.notes && (
                      <p className="mt-2 rounded bg-muted p-2 text-xs text-muted-foreground">
                        {s.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Button asChild variant="outline" size="icon" className="h-9 w-9" aria-label="Tiếp tục">
                      <Link to="/checklist/$sceneType" params={{ sceneType: s.sceneType }}>
                        <PlayCircle className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 text-destructive"
                      aria-label="Xóa phiên"
                      onClick={() => remove(s.sessionId)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
