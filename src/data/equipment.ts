export interface EquipmentRow {
  item: string;
  min: string;
  optimal: string;
}

export interface EquipmentSimpleRow {
  item: string;
  desc: string;
}

export interface EquipmentGroup {
  id: string;
  title: string;
  type: "compare" | "simple";
  rows: EquipmentRow[] | EquipmentSimpleRow[];
}

// Spec section 9 — Dụng cụ & trang thiết bị chuẩn.
export const equipmentGroups: EquipmentGroup[] = [
  {
    id: "drone",
    title: "Thiết bị bay (Drone)",
    type: "compare",
    rows: [
      { item: "Drone", min: "DJI Air 2S", optimal: "DJI Matrice 350 RTK + Zenmuse P1" },
      { item: "Cảm biến camera", min: "1\" CMOS, 20 MP", optimal: "Full-frame 45 MP (Sony A7R IV)" },
      { item: "Ống kính", min: "24 mm (tương đương)", optimal: "24 mm + 35 mm + 50 mm (hoán đổi)" },
      { item: "Cảm biến tránh vật cản", min: "Đa hướng (tối thiểu: trước, dưới)", optimal: "Đa hướng + RTK positioning" },
      { item: "GNSS", min: "GPS + GLONASS + Galileo", optimal: "RTK/PPK (độ chính xác ≤ 2 cm)" },
      { item: "Pin dự phòng", min: "3 pin (tổng ≥ 60 phút)", optimal: "6 pin (≥ 120 phút)" },
      { item: "Thẻ nhớ", min: "64 GB UHS-I U3", optimal: "128 GB UHS-II U3 × 2" },
      { item: "Phụ kiện", min: "Cánh quạt dự phòng", optimal: "Đèn LED chiếu sáng, dù (parachute)" },
    ] as EquipmentRow[],
  },
  {
    id: "gcp",
    title: "GCP",
    type: "simple",
    rows: [
      { item: "Bạt/miếng Bia tiêu điểm GCP", desc: "In chữ thập/bàn cờ, ≥ 30×30 cm (nhỏ) / ≥ 60×60 cm (lớn). Tương phản cao. Số lượng ≥ 5." },
    ] as EquipmentSimpleRow[],
  },
  {
    id: "software",
    title: "Phần mềm",
    type: "simple",
    rows: [
      { item: "Phần mềm điều khiển thiết bị bay", desc: "DJI Fly" },
      { item: "Phần mềm dựng hiện trường 3D", desc: "RealityCapture" },
      { item: "Xem mô hình 3D và xử lý mô hình", desc: "FARO SCENE" },
      { item: "Kiểm tra không phận an toàn bay", desc: "https://cambay.mod.gov.vn/" },
    ] as EquipmentSimpleRow[],
  },
  {
    id: "hardware",
    title: "Phần cứng xử lý. Yêu cầu cấu hình máy tính cao để xử lý hiện trường 3D",
    type: "compare",
    rows: [
      { item: "CPU", min: "Intel Core i7 / Ryzen 7 (8 nhân)", optimal: "Intel Core i9 / Ryzen 9 (16+ nhân)" },
      { item: "RAM", min: "32 GB", optimal: "64 GB" },
      { item: "GPU", min: "NVIDIA RTX 3060 (8 GB VRAM)", optimal: "NVIDIA RTX 4080/4090 (16-24 GB VRAM)" },
      { item: "Ổ cứng", min: "SSD 512 GB", optimal: "NVMe SSD 2 TB + HDD 4 TB" },
      { item: "Màn hình", min: "15\" Full HD IPS", optimal: "17\" 4K IPS (kiểm tra texture)" },
    ] as EquipmentRow[],
  },
];
