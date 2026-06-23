export interface LegalSection {
  id: string;
  title: string;
  items: string[];
}

// Spec section 11 — Khung pháp lý (cần xác minh hiệu lực).
export const legalSections: LegalSection[] = [
  {
    id: "uav",
    title: "11.1 Quy định về thiết bị bay không người lái tại Việt Nam",
    items: [
      "Nghị định 288/2025/NĐ-CP về quản lý tàu bay không người lái và phương tiện bay khác",
      "Thông tư 35/2017/TT-BQP của Bộ Quốc phòng về quản lý hoạt động bay của tàu bay không người lái.",
      "Cần xin phép bay từ cơ quan có thẩm quyền (Bộ Quốc phòng, Cục Tác chiến) cho drone ≥ 250g hoặc bay trong khu vực hạn chế.",
    ],
  },
  {
    id: "scene",
    title: "11.2 Pháp lý về khám nghiệm hiện trường",
    items: [
      "Điều 201 Bộ luật Tố tụng Hình sự 2015 (sửa đổi, bổ sung 2021) — Điều về khám nghiệm hiện trường.",
    ],
  },
  {
    id: "iso",
    title: "11.4 Tiêu chuẩn quốc tế tham khảo",
    items: [
      "ISO 19130:2010 — Sensor and data model for imagery and gridded data.",
      "ASTM E2919-14 — Standard test method for evaluating the performance of 3D imaging systems.",
      "OSAC (Forensic Science Standards) — Best practice recommendations for 3D scene documentation.",
    ],
  },
];

export const disclaimer =
  "Trang web được xây dựng cung cấp hướng dẫn tham khảo về quy trình kỹ thuật và vận hành thiết bị bay không người lái dùng cho lực lượng Kỹ thuật hình sự. Mọi thắc mắc về chuyên môn và pháp lý, vui lòng liên hệ đồng chí Thượng tá Nguyễn Đức Nghĩa - Đội trưởng.";
