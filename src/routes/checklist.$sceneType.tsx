import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Save,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Calculator,
} from "lucide-react";

import { moduleBySceneType } from "@/data/modules";
import type { Module, Step } from "@/data/types";
import { sceneMeta } from "@/lib/scene-meta";
import {
  saveSession,
  uid,
  type ChecklistSession,
} from "@/lib/storage";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export const Route = createFileRoute("/checklist/$sceneType")({
  loader: ({ params }) => {
    const mod = moduleBySceneType(params.sceneType);
    if (!mod) throw notFound();
    return { mod };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `Checklist: ${loaderData.mod.title} — Drone 3D KTHS` }]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="font-display text-xl font-semibold">Không tìm thấy checklist</h1>
      <Link to="/" className="mt-4 inline-block text-primary hover:underline">
        ← Về trang chủ
      </Link>
    </div>
  ),
  component: ChecklistPage,
});

interface FlatStep extends Step {
  sectionTitle: string;
}

function ChecklistPage() {
  const { mod } = Route.useLoaderData() as { mod: Module };
  const navigate = useNavigate();
  const meta = sceneMeta[mod.sceneType];

  const flatSteps: FlatStep[] = useMemo(
    () =>
      mod.sections.flatMap((sec) =>
        sec.steps.map((step) => ({ ...step, sectionTitle: sec.title })),
      ),
    [mod],
  );

  const allItems = useMemo(
    () => flatSteps.flatMap((s) => s.checklist),
    [flatSteps],
  );
  const requiredIds = useMemo(
    () => allItems.filter((i) => i.required).map((i) => i.id),
    [allItems],
  );

  const [started, setStarted] = useState(false);
  const [sessionId] = useState(() => uid());
  const [caseRef, setCaseRef] = useState("");
  const [location, setLocation] = useState("");
  const [stepIdx, setStepIdx] = useState(0);
  const [items, setItems] = useState<ChecklistSession["items"]>({});
  const [notes, setNotes] = useState("");

  const doneCount = Object.values(items).filter((i) => i.done).length;
  const totalCount = allItems.length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
  const missingRequired = requiredIds.filter((id) => !items[id]?.done);

  const buildSession = (status: ChecklistSession["status"]): ChecklistSession => ({
    sessionId,
    sceneType: mod.sceneType,
    moduleId: mod.id,
    moduleTitle: mod.title,
    caseRef,
    location,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status,
    items,
    notes,
  });

  // Autosave after each change once started.
  useEffect(() => {
    if (!started) return;
    saveSession(buildSession(missingRequired.length === 0 ? "completed" : "in_progress"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, notes, started]);

  const toggleItem = (id: string) => {
    setItems((prev) => {
      const cur = prev[id];
      return {
        ...prev,
        [id]: cur?.done
          ? { ...cur, done: false }
          : { ...cur, done: true, doneAt: new Date().toISOString() },
      };
    });
  };

  const setItemNote = (id: string, note: string) => {
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], done: prev[id]?.done ?? false, note } }));
  };

  if (!started) {
    const Icon = meta.icon;
    return (
      <div className="mx-auto max-w-md px-4 py-8">
        <Link
          to="/module/$moduleId"
          params={{ moduleId: mod.id }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại module
        </Link>
        <Card className="mt-4 p-6">
          <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${meta.bgSoftClass}`}>
            <Icon className={`h-7 w-7 ${meta.textClass}`} />
          </span>
          <h1 className="mt-3 font-display text-xl font-bold">Chạy checklist</h1>
          <p className="text-sm text-muted-foreground">{mod.title}</p>

          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="caseRef">Mã nội bộ / số vụ việc</Label>
              <Input
                id="caseRef"
                value={caseRef}
                onChange={(e) => setCaseRef(e.target.value)}
                placeholder="VD: TL-2026-0001"
                className="mt-1.5 h-11"
              />
            </div>
            <div>
              <Label htmlFor="loc">Địa điểm (tùy chọn)</Label>
              <Input
                id="loc"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Mô tả ngắn địa điểm"
                className="mt-1.5 h-11"
              />
            </div>
          </div>

          <p className="mt-4 rounded-md bg-muted p-3 text-xs text-muted-foreground">
            Dữ liệu chỉ lưu trên thiết bị này. Bật chế độ riêng tư bằng cách không nhập tọa độ GPS
            thực.
          </p>

          <Button className="mt-5 h-12 w-full" size="lg" onClick={() => setStarted(true)}>
            Bắt đầu — {totalCount} mục
          </Button>
        </Card>
      </div>
    );
  }

  const step = flatSteps[stepIdx];

  return (
    <div className="mx-auto max-w-5xl px-4 py-4 sm:py-6">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/module/$moduleId"
          params={{ moduleId: mod.id }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> {mod.title}
        </Link>
        <Badge variant="outline">
          Bước {stepIdx + 1}/{flatSteps.length}
        </Badge>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Tiến độ tổng</span>
          <span className="text-muted-foreground">
            {doneCount}/{totalCount} · {pct}%
          </span>
        </div>
        <Progress value={pct} className="mt-1.5 h-2.5" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <Card className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {step.sectionTitle}
          </p>
          <h2 className="mt-0.5 font-display text-lg font-semibold">{step.title}</h2>
          {step.purpose && <p className="mt-1 text-sm text-muted-foreground">{step.purpose}</p>}

          <ul className="mt-4 space-y-3">
            {step.checklist.map((c) => {
              const state = items[c.id];
              return (
                <li key={c.id} className="rounded-lg border p-3">
                  <label className="flex cursor-pointer items-start gap-3">
                    <Checkbox
                      checked={!!state?.done}
                      onCheckedChange={() => toggleItem(c.id)}
                      className="mt-0.5 h-5 w-5"
                    />
                    <span className="flex-1 text-sm">
                      {c.label}
                      {c.required && (
                        <Badge
                          variant="outline"
                          className="ml-1.5 border-destructive/40 text-[10px] text-destructive"
                        >
                          bắt buộc
                        </Badge>
                      )}
                    </span>
                  </label>
                  {c.note && (
                    <p className="mt-1.5 pl-8 text-xs text-muted-foreground">{c.note}</p>
                  )}
                  {c.safetyAlert && (
                    <p className="mt-1.5 ml-8 flex items-center gap-1.5 rounded bg-safety/15 px-2 py-1 text-xs text-safety-foreground">
                      <AlertTriangle className="h-3.5 w-3.5 text-safety" /> {c.safetyAlert}
                    </p>
                  )}
                  {state?.done && (
                    <Input
                      value={state.note ?? ""}
                      onChange={(e) => setItemNote(c.id, e.target.value)}
                      placeholder="Ghi chú…"
                      className="mt-2 ml-8 h-9 w-[calc(100%-2rem)] text-sm"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center justify-between gap-2">
            <Button
              variant="outline"
              className="h-11"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="h-4 w-4" /> Quay
            </Button>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => {
                saveSession(buildSession(missingRequired.length === 0 ? "completed" : "in_progress"));
                toast.success("Đã lưu phiên");
              }}
            >
              <Save className="h-4 w-4" /> Lưu
            </Button>
            {stepIdx < flatSteps.length - 1 ? (
              <Button className="h-11" onClick={() => setStepIdx((i) => i + 1)}>
                Tiếp <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                className="h-11"
                onClick={() => {
                  if (missingRequired.length > 0) {
                    toast.warning(`Còn ${missingRequired.length} mục bắt buộc chưa hoàn thành`);
                    return;
                  }
                  saveSession(buildSession("completed"));
                  toast.success("Hoàn thành checklist!");
                  navigate({ to: "/history" });
                }}
              >
                <CheckCircle2 className="h-4 w-4" /> Hoàn thành
              </Button>
            )}
          </div>
        </Card>

        <aside className="space-y-4">
          <Card className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Tham số bay khuyến nghị
            </p>
            <dl className="mt-2 space-y-1.5 text-sm">
              {mod.recommendation.altitude && (
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Độ cao</dt>
                  <dd className="text-right font-medium">{mod.recommendation.altitude}</dd>
                </div>
              )}
              {mod.recommendation.pattern && (
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Pattern</dt>
                  <dd className="text-right font-medium">{mod.recommendation.pattern}</dd>
                </div>
              )}
            </dl>
            <Button asChild variant="outline" size="sm" className="mt-3 w-full">
              <Link to="/flight-planner">
                <Calculator className="h-4 w-4" /> Tính tham số bay
              </Link>
            </Button>
          </Card>

          <Card className="p-4">
            <Label htmlFor="snotes" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Ghi chú phiên
            </Label>
            <Textarea
              id="snotes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ghi chú chung cho phiên này…"
              className="mt-2 min-h-24"
            />
          </Card>

          {missingRequired.length > 0 && (
            <Card className="border-destructive/30 bg-destructive/5 p-4">
              <p className="flex items-center gap-1.5 text-sm font-medium text-destructive">
                <AlertTriangle className="h-4 w-4" /> Còn {missingRequired.length} mục bắt buộc
              </p>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
