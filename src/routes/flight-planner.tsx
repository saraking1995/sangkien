import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Copy, Camera, Clock, Ruler, HardDrive, ArrowUpFromLine } from "lucide-react";

import { drones, droneById } from "@/data/drones";
import { computeFlight, type FlightInputs } from "@/lib/flight-calc";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/flight-planner")({
  head: () => ({
    meta: [
      { title: "Công cụ tính tham số bay" },
      {
        name: "description",
        content:
          "Tính độ cao bay, số ảnh, thời gian bay và dung lượng từ GSD mục tiêu và thông số flycam (Air 2S, Mavic 3E, Phantom 4 RTK, Matrice 350).",
      },
    ],
  }),
  component: FlightPlanner,
});

function FlightPlanner() {
  const [droneId, setDroneId] = useState(drones[0].id);
  const [input, setInput] = useState<FlightInputs>({
    altitudeM: 30,
    overlapFront: 80,
    overlapSide: 70,
    flightSpeedMs: 5,
    areaM2: 5000,
  });

  const drone = droneById(droneId)!;
  const results = useMemo(() => computeFlight(drone, input), [drone, input]);

  const set = (k: keyof FlightInputs, v: number) =>
    setInput((p) => ({ ...p, [k]: isNaN(v) ? 0 : v }));

  const copy = () => {
    const text = [
      `Flycam: ${drone.name}`,
      `Độ cao bay: ${input.altitudeM} m`,
      `Overlap: ${input.overlapFront}/${input.overlapSide}%`,
      `Số ảnh dự kiến: ${results.estimatedPhotos}`,
      `Thời gian bay: ~${results.estimatedDurationMin} phút`,
      `Diện tích phủ: ${input.areaM2} m²`,
      `Dung lượng ước tính: ${results.storageGb} GB`,
    ].join("\n");
    navigator.clipboard?.writeText(text);
    toast.success("Đã sao chép tham số bay");
  };

  const numField = (
    label: string,
    key: keyof FlightInputs,
    unit: string,
    step = 1,
  ) => (
    <div>
      <Label htmlFor={key}>
        {label} <span className="text-muted-foreground">({unit})</span>
      </Label>
      <Input
        id={key}
        type="number"
        step={step}
        value={input[key]}
        onChange={(e) => set(key, parseFloat(e.target.value))}
        className="mt-1.5 h-11"
      />
    </div>
  );

  const resultCards = [
    { icon: ArrowUpFromLine, label: "Độ cao bay", value: `${results.altitudeM} m`, primary: true },
    { icon: Camera, label: "Số ảnh dự kiến", value: `~${results.estimatedPhotos} ảnh` },
    { icon: Clock, label: "Thời gian bay", value: `~${results.estimatedDurationMin} phút` },
    { icon: Ruler, label: "Vùng phủ 1 ảnh", value: `${results.footprintWidthM}×${results.footprintHeightM} m` },
    { icon: HardDrive, label: "Dung lượng ước tính", value: `${results.storageGb} GB` },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Công cụ tính tham số bay"
        description="Nhập độ cao bay và thông số Flycam để ước lượng số ảnh, thời gian và dung lượng."
      >
        <Button variant="outline" onClick={copy} className="h-10">
          <Copy className="h-4 w-4" /> Sao chép
        </Button>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-display text-base font-semibold">Thông số flycam</h2>
          <div className="mt-3 space-y-4">
            <div>
              <Label>Model drone</Label>
              <Select value={droneId} onValueChange={setDroneId}>
                <SelectTrigger className="mt-1.5 h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {drones.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="mt-1.5 text-xs text-muted-foreground">{drone.sensorDesc}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-muted p-2.5">
                <p className="text-xs text-muted-foreground">Tiêu cự</p>
                <p className="font-medium">{drone.focalLengthMm} mm</p>
              </div>
              <div className="rounded-md bg-muted p-2.5">
                <p className="text-xs text-muted-foreground">Kích thước cảm biến</p>
                <p className="font-medium">{drone.sensorWidthMm} mm</p>
              </div>
              <div className="rounded-md bg-muted p-2.5">
                <p className="text-xs text-muted-foreground">Độ phân giải</p>
                <p className="font-medium">
                  {drone.imageWidthPx}×{drone.imageHeightPx} px
                </p>
              </div>
            </div>
          </div>

          <h2 className="mt-6 font-display text-base font-semibold">Thông số bay</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {numField("Độ cao bay", "altitudeM", "m", 1)}
            {numField("Diện tích phủ", "areaM2", "m²", 100)}
            {numField("Overlap trước", "overlapFront", "%", 5)}
            {numField("Overlap cạnh", "overlapSide", "%", 5)}
            {numField("Tốc độ bay", "flightSpeedMs", "m/s", 0.5)}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-primary to-accent p-5 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/80">
              Kết quả tính toán
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {resultCards.map((r) => (
                <div
                  key={r.label}
                  className={`rounded-lg p-3 ${r.primary ? "bg-primary-foreground/20" : "bg-primary-foreground/10"}`}
                >
                  <div className="flex items-center gap-1.5 text-xs text-primary-foreground/80">
                    <r.icon className="h-3.5 w-3.5" /> {r.label}
                  </div>
                  <p className="mt-1 font-mono text-lg font-semibold">{r.value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <p className="rounded-md bg-muted p-2.5 text-xs text-muted-foreground">
              Số ảnh, thời gian và dung lượng là ước lượng tham khảo; kết quả thực tế phụ thuộc địa
              hình, kiểu bay và phần mềm xử lý.
            </p>
          </Card>

          <section className="mt-6">
            <h2 className="font-display text-base font-semibold mb-3">Hướng dẫn quy trình bay theo hiện trường</h2>
            <div className="grid grid-cols-2 gap-3">
              <Card className="cursor-pointer p-4 hover:border-primary/50 transition-colors" onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}>
                <p className="text-sm font-medium">Hiện trường Chết người</p>
              </Card>
              <Card className="cursor-pointer p-4 hover:border-primary/50 transition-colors" onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}>
                <p className="text-sm font-medium">Cháy - Nổ</p>
              </Card>
              <Card className="cursor-pointer p-4 hover:border-primary/50 transition-colors" onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}>
                <p className="text-sm font-medium">Tai nạn giao thông</p>
              </Card>
              <Card className="cursor-pointer p-4 hover:border-primary/50 transition-colors" onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}>
                <p className="text-sm font-medium">Trộm cắp tài sản</p>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
