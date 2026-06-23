import { createFileRoute } from "@tanstack/react-router";

import { equipmentGroups, type EquipmentRow, type EquipmentSimpleRow } from "@/data/equipment";
import { drones } from "@/data/drones";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/equipment")({
  head: () => ({
    meta: [
      { title: "Thiết bị chuẩn — Flycam KTHS" },
      {
        name: "description",
        content: "Bảng thiết bị bay, GCP, phần mềm, phần cứng xử lý và bảo hộ chuẩn cho KTHS.",
      },
    ],
  }),
  component: EquipmentPage,
});

function EquipmentPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Dụng cụ & trang thiết bị chuẩn"
        description="Khuyến nghị thiết bị cho quy trình bay Flycam và xử lý hiện trường 3D."
      />

      <Card className="p-4">
        <h2 className="font-display text-base font-semibold">Profile drone tích hợp</h2>
        <div className="mt-3 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Model</TableHead>
                <TableHead>Tiêu cự</TableHead>
                <TableHead>Cảm biến</TableHead>
                <TableHead>Độ phân giải</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drones.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.name}</TableCell>
                  <TableCell>{d.focalLengthMm} mm</TableCell>
                  <TableCell>{d.sensorWidthMm} mm</TableCell>
                  <TableCell>
                    {d.imageWidthPx}×{d.imageHeightPx}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {equipmentGroups.map((g) => (
        <Card key={g.id} className="p-4">
          <h2 className="font-display text-base font-semibold">{g.title}</h2>
          <div className="mt-3 overflow-x-auto">
            {g.type === "compare" ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hạng mục</TableHead>
                    <TableHead>Tối thiểu</TableHead>
                    <TableHead>Tối ưu</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(g.rows as EquipmentRow[]).map((r) => (
                    <TableRow key={r.item}>
                      <TableCell className="font-medium">{r.item}</TableCell>
                      <TableCell className="text-muted-foreground">{r.min}</TableCell>
                      <TableCell>{r.optimal}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hạng mục</TableHead>
                    <TableHead>Mô tả</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(g.rows as EquipmentSimpleRow[]).map((r) => (
                    <TableRow key={r.item}>
                      <TableCell className="font-medium align-top">{r.item}</TableCell>
                      <TableCell className="text-muted-foreground">{r.desc}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
