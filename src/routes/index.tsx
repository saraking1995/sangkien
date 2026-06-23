import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator, History, ArrowRight, ShieldAlert, ListChecks, Drone, Skull, Flame, Car, Shield } from "lucide-react";
import { toast } from "sonner";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RecentSessions } from "@/components/recent-sessions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tổng quan — Hiện trường 3D" },
      {
        name: "description",
        content:
          "Chọn loại hiện trường để xem quy trình bay drone & dựng mô hình 3D, chạy checklist tương tác hoặc tính tham số bay.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:py-8">
      <section className="rounded-xl border bg-gradient-to-br from-primary to-accent p-6 text-primary-foreground sm:p-8">
        <Badge className="bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20">
          Sổ tay nghiệp vụ KTHS
        </Badge>
        <h1 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight sm:text-3xl">
          Hiện trường 3D
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-primary-foreground/85">
          Hướng dẫn từng bước thực hiện, tạo bảng checklist tương tác và công cụ tính tham số bay — dùng được ngoài hiện trường, lưu dữ liệu ngay trên thiết bị.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/flight-planner"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary-foreground px-4 text-sm font-semibold text-primary transition hover:opacity-90"
          >
            <Calculator className="h-4 w-4" /> Tính tham số bay
          </Link>
          <Link
            to="/history"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-primary-foreground/30 px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
          >
            <History className="h-4 w-4" /> Lịch sử phiên hoạt động
          </Link>
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold">Bắt đầu</h2>
        <p className="text-sm text-muted-foreground">
          Xem quy trình xử lý hiện trường hoặc tính tham số bay.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Link to="/module/$moduleId" params={{ moduleId: "module_general" }}>
            <Card className="group h-full border-l-4 p-5 transition hover:shadow-md" style={{ borderLeftColor: "var(--scene-general)" }}>
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-scene-general/10">
                  <Drone className="h-6 w-6 text-scene-general" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold leading-snug">Quy trình xử lý hiện trường</h3>
                  <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">Quy trình 12 bước chuẩn từ đánh giá hiện trường, lập kế hoạch bay, đặt GCP, bay chụp đến xử lý ảnh và xuất mô hình 3D.</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <ListChecks className="h-3.5 w-3.5" />
                  3 mục
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-primary group-hover:gap-2">
                  Xem quy trình <ArrowRight className="h-3.5 w-3.5 transition-all" />
                </span>
              </div>
            </Card>
          </Link>
          <Link to="/flight-planner">
            <Card className="flex h-full flex-col justify-between border-dashed p-5 transition hover:shadow-md">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Calculator className="h-6 w-6 text-accent" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">Công cụ tính tham số bay</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tính độ cao bay, số ảnh, thời gian từ GSD mục tiêu và loại drone.
                  </p>
                </div>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                Mở công cụ <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Card>
          </Link>

          {[
            { title: "Hiện trường Chết người", icon: Skull, desc: "Quy trình xử lý hiện trường có người chết bằng Flycam." },
            { title: "Cháy - Nổ", icon: Flame, desc: "Quy trình xử lý hiện trường cháy nổ bằng Flycam." },
            { title: "Tai nạn giao thông", icon: Car, desc: "Quy trình xử lý hiện trường tai nạn giao thông bằng Flycam." },
            { title: "Trộm cắp tài sản", icon: Shield, desc: "Quy trình xử lý hiện trường trộm cắp tài sản bằng Flycam." },
          ].map((item) => (
            <Card
              key={item.title}
              className="cursor-pointer border-l-4 p-5 transition hover:shadow-md"
              style={{ borderLeftColor: "var(--muted-foreground)" }}
              onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted/50">
                  <item.icon className="h-6 w-6 text-muted-foreground" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <ListChecks className="h-3.5 w-3.5" />
                  Đang phát triển
                </span>
                <span className="inline-flex items-center gap-1">
                  Xem thêm <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <RecentSessions />

      <section className="rounded-lg border border-safety/40 bg-safety/10 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-safety-foreground">
          <ShieldAlert className="h-4 w-4 text-safety" /> Lưu ý
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Đây là công cụ tham khảo &amp; hỗ trợ lập kế hoạch dành cho cán bộ Kỹ thuật hình sự. Trong nội dung trình bày có sử dụng một số thuật ngữ rút gọn, các đồng chí vào tra cứu và nhập thuật ngữ sẽ hiển thị nội dung giải thích. Mọi thắc mắc về chuyên môn và hướng dẫn bay,
          vui lòng liên hệ đồng chí Thượng tá Nguyễn Đức Nghĩa - Đội trưởng.
        </p>
      </section>
    </div>
  );
}
