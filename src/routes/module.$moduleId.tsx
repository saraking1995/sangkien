import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  PlayCircle,
  Calculator,
  ArrowUpFromLine,
  Grid3x3,
  Camera,
  Wrench,
  TriangleAlert,
  Sigma,
  Clock,
  CheckSquare,
} from "lucide-react";

import { moduleById } from "@/data/modules";
import type { Module } from "@/data/types";
import { sceneMeta } from "@/lib/scene-meta";
import { SafetyBanner } from "@/components/safety-banner";
import { BookmarkButton } from "@/components/bookmark-button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/module/$moduleId")({
  loader: ({ params }) => {
    const mod = moduleById(params.moduleId);
    if (!mod) throw notFound();
    return { mod };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.mod.title} — Drone 3D KTHS` },
          { name: "description", content: loaderData.mod.summary },
          { property: "og:title", content: loaderData.mod.title },
          { property: "og:description", content: loaderData.mod.summary },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="font-display text-xl font-semibold">Không tìm thấy module</h1>
      <Link to="/" className="mt-4 inline-block text-primary hover:underline">
        ← Về trang chủ
      </Link>
    </div>
  ),
  component: ModulePage,
});

function ModulePage() {
  const { mod } = Route.useLoaderData() as { mod: Module };
  const meta = sceneMeta[mod.sceneType];
  const Icon = meta.icon;

  const recBadges = [
    { icon: ArrowUpFromLine, label: "Độ cao", value: mod.recommendation.altitude },
    { icon: Grid3x3, label: "Pattern", value: mod.recommendation.pattern },
    { icon: Camera, label: "Ảnh xiên", value: mod.recommendation.oblique },
  ].filter((b) => b.value);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${meta.bgSoftClass}`}
        >
          <Icon className={`h-7 w-7 ${meta.textClass}`} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h1 className="font-display text-2xl font-bold tracking-tight">{mod.title}</h1>
            <BookmarkButton id={mod.id} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{mod.summary}</p>
        </div>
      </div>

      <SafetyBanner warnings={mod.safetyWarnings} />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recBadges.map((b) => (
          <Card key={b.label} className="p-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <b.icon className="h-3.5 w-3.5" /> {b.label} khuyến nghị
            </div>
            <p className="mt-1 text-sm font-semibold">{b.value}</p>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg" className="h-12">
          <Link to="/checklist/$sceneType" params={{ sceneType: mod.sceneType }}>
            <PlayCircle className="h-5 w-5" /> Chạy checklist module này
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12">
          <Link to="/flight-planner">
            <Calculator className="h-5 w-5" /> Mở công cụ tính tham số bay
          </Link>
        </Button>
      </div>

      <div className="space-y-5">
        {mod.sections.map((sec) => (
          <section key={sec.id}>
            <h2 className="font-display text-lg font-semibold">
              <span className="text-primary">{sec.order}.</span> {sec.title}
            </h2>
            {sec.description && (
              <p className="mt-1 text-sm text-muted-foreground">{sec.description}</p>
            )}
            <div className="mt-3 space-y-3">
              {sec.steps.map((step) => (
                <Card key={step.id} className="p-4">
                  <h3 className="font-display text-base font-semibold">{step.title}</h3>
                  {step.purpose && (
                    <p className="mt-1 text-sm">
                      <span className="font-medium text-foreground">Mục đích: </span>
                      <span className="text-muted-foreground">{step.purpose}</span>
                    </p>
                  )}

                  {step.actions && step.actions.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Thao tác
                      </p>
                      <ul className="mt-1.5 space-y-1 text-sm">
                        {step.actions.map((a, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {step.formulas && step.formulas.length > 0 && (
                    <div className="mt-3 rounded-md bg-muted p-3">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Sigma className="h-3.5 w-3.5" /> Công thức
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {step.formulas.map((f, i) => (
                          <li key={i} className="font-mono text-xs">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {step.tools && step.tools.length > 0 && (
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          <Wrench className="h-3.5 w-3.5" /> Dụng cụ
                        </p>
                        <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                          {step.tools.map((t, i) => (
                            <li key={i}>• {t}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {step.commonMistakes && step.commonMistakes.length > 0 && (
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-destructive">
                          <TriangleAlert className="h-3.5 w-3.5" /> Sai lầm thường gặp
                        </p>
                        <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                          {step.commonMistakes.map((c, i) => (
                            <li key={i}>• {c}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {step.processingTime && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> Thời gian xử lý: {step.processingTime}
                    </p>
                  )}

                  <div className="mt-3 border-t pt-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      <CheckSquare className="h-3.5 w-3.5" /> Checklist ({step.checklist.length})
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm">
                      {step.checklist.map((c) => (
                        <li key={c.id} className="flex items-start gap-2">
                          <span className="mt-0.5 text-muted-foreground">☐</span>
                          <span>
                            {c.label}
                            {c.required && (
                              <Badge variant="outline" className="ml-1.5 border-destructive/40 text-[10px] text-destructive">
                                bắt buộc
                              </Badge>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 border-t pt-5">
        <Button asChild size="lg" className="h-12">
          <Link to="/checklist/$sceneType" params={{ sceneType: mod.sceneType }}>
            <PlayCircle className="h-5 w-5" /> Bắt đầu checklist tương tác
          </Link>
        </Button>
      </div>
    </div>
  );
}
