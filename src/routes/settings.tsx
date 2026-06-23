import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sun, Moon, Type, Trash2, ShieldCheck } from "lucide-react";

import { useSettings } from "@/lib/settings";
import { clearAllData } from "@/lib/storage";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Cài đặt — SCENE 3D KTHS" },
      { name: "description", content: "Tùy chỉnh giao diện, cỡ chữ và quản lý dữ liệu trên thiết bị." },
    ],
  }),
  component: SettingsPage,
});

const fontOptions = [
  { value: "normal", label: "Bình thường" },
  { value: "large", label: "Lớn" },
  { value: "xlarge", label: "Rất lớn" },
] as const;

function SettingsPage() {
  const { theme, setTheme, fontScale, setFontScale } = useSettings();
  const [cleared, setCleared] = useState(false);

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader title="Cài đặt" description="Tùy chỉnh giao diện và dữ liệu cục bộ." />

      <Card className="p-5">
        <h2 className="font-display text-base font-semibold">Giao diện</h2>
        <div className="mt-3 flex items-center justify-between gap-4">
          <div>
            <p className="font-medium">Chế độ hiển thị</p>
            <p className="text-sm text-muted-foreground">Sáng giúp đọc ngoài nắng; tối tiết kiệm pin.</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              className="h-11"
              onClick={() => setTheme("light")}
            >
              <Sun className="h-4 w-4" /> Sáng
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              className="h-11"
              onClick={() => setTheme("dark")}
            >
              <Moon className="h-4 w-4" /> Tối
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold">
          <Type className="h-4 w-4" /> Cỡ chữ
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Tăng cỡ chữ để dễ đọc ngoài hiện trường.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {fontOptions.map((o) => (
            <Button
              key={o.value}
              variant={fontScale === o.value ? "default" : "outline"}
              className="h-11"
              onClick={() => setFontScale(o.value)}
            >
              {o.label}
            </Button>
          ))}
        </div>
      </Card>

      <Card className="border-success/30 p-5">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold">
          <ShieldCheck className="h-4 w-4 text-success" /> Bảo mật dữ liệu
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Toàn bộ checklist, ghi chú và bookmark chỉ lưu trên thiết bị này (localStorage), không gửi
          lên máy chủ.
        </p>
      </Card>

      <Card className="border-destructive/30 p-5">
        <h2 className="font-display text-base font-semibold text-destructive">Xóa dữ liệu</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Xóa toàn bộ phiên checklist, ghi chú và bookmark khỏi thiết bị. Không thể hoàn tác.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="mt-3 h-11">
              <Trash2 className="h-4 w-4" /> Xóa toàn bộ dữ liệu
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Xóa toàn bộ dữ liệu?</AlertDialogTitle>
              <AlertDialogDescription>
                Hành động này sẽ xóa vĩnh viễn mọi phiên checklist, ghi chú và bookmark trên thiết bị
                này.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Hủy</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  clearAllData();
                  setCleared(true);
                  toast.success("Đã xóa toàn bộ dữ liệu");
                }}
              >
                Xóa
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        {cleared && <p className="mt-2 text-sm text-success">Đã xóa dữ liệu cục bộ.</p>}
      </Card>
    </div>
  );
}
