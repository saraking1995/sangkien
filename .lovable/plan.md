# Web app: Drone Photogrammetry KTHS — Bản lõi (MVP)

Dựng theo file spec `huong_dan_drone_photogeo_KTHS.md`. Lần này tập trung **phần lõi**: nội dung 5 module + checklist tương tác + công cụ tính tham số bay + tra cứu. Viewer 3D và xuất PDF để Phase sau.

## Hướng giao diện
- **Tông màu**: Navy Trust — navy đậm `#0f1b3d`, xanh ngành `#1e3a5f`/`#3b6fa0`, nền sáng `#e8edf3`. Mỗi loại hiện trường có màu nhận diện riêng (người chết, tài sản, TNGT, cháy nổ). Contrast cao WCAG AA, đọc tốt ngoài nắng.
- **Font**: Sora (tiêu đề) + Manrope (nội dung), nạp qua `<link>` Google Fonts ở root.
- **Bố cục**: Sidebar điều hướng bên trái (thu gọn được) + vùng nội dung. Nút bấm lớn ≥44px cho dùng ngoài hiện trường. Có chế độ sáng/tối + chỉnh cỡ chữ.

## Phạm vi lần này (IN)
- 5 module nội dung nạp tĩnh (dạng dữ liệu TypeScript theo schema spec mục 4).
- Trang module: banner cảnh báo an toàn, badge GSD/độ cao/kiểu bay khuyến nghị, danh sách section + step (mục đích, thao tác, dụng cụ, sai lầm thường gặp, công thức).
- **ChecklistRunner**: stepper từng bước, tick item lưu ngay vào localStorage, thanh tiến độ, ghi chú từng item, cảnh báo item `[bắt buộc]` chưa xong, panel tham số bay bên cạnh.
- **Công cụ tính tham số bay**: nhập GSD mục tiêu + thông số drone/sensor → tính độ cao bay, số ảnh, thời gian bay, diện tích phủ, dung lượng ước tính. Có sẵn ≥3 profile drone (Mavic 3E, Phantom 4 RTK, Matrice 350).
- Lịch sử phiên checklist, tìm kiếm full-text, bookmark (đều lưu localStorage).
- Trang Glossary (thuật ngữ), Equipment (thiết bị chuẩn), Legal (khung pháp lý + miễn trừ trách nhiệm với cờ "cần xác minh").
- Cài đặt: sáng/tối, cỡ chữ, xóa dữ liệu.

## Ngoài phạm vi lần này (để Phase sau)
- Viewer 3D (Three.js), xuất PDF, PWA service worker offline đầy đủ, đăng nhập/đồng bộ cloud, bản đồ flight path. (App vẫn chạy được khi mất mạng vì nội dung tĩnh + localStorage; PWA cache đầy đủ làm sau.)

## Cấu trúc kỹ thuật
- **Routing** (TanStack Start, file-based trong `src/routes/`):
  - `/` Dashboard — 5 thẻ module + truy cập nhanh (tính bay, lịch sử)
  - `/module/$moduleId` — đọc nội dung module
  - `/checklist/$sceneType` — chạy checklist
  - `/flight-planner` — công cụ tính tham số bay
  - `/history`, `/search`, `/bookmarks`, `/equipment`, `/glossary`, `/legal`, `/settings`
- **Dữ liệu**: `src/data/modules.ts`, `glossary.ts`, `equipment.ts`, `legal.ts`, `drones.ts` — chuyển nguyên văn nội dung mục 8–11 của spec thành object theo schema (Module → Section → Step → ChecklistItem).
- **Lưu trữ**: lớp `src/lib/storage.ts` bọc localStorage cho ChecklistSession, bookmark, settings.
- **State**: React context cho settings (theme, cỡ chữ); component cục bộ cho checklist.
- **Tính toán**: `src/lib/flight-calc.ts` — công thức GSD, độ cao bay, số ảnh, thời gian (theo công thức spec mục 8.2).
- **Tìm kiếm**: index client-side đơn giản trên dữ liệu module + glossary, hỗ trợ tiếng Việt có dấu/không dấu.
- **Sidebar**: shadcn `Sidebar` + `AppSidebar`, đặt trong `__root.tsx`, highlight route hiện tại.

## Kỹ thuật cần lưu ý
- Toàn bộ frontend, không cần backend (đúng MVP spec). Dữ liệu nhạy cảm chỉ ở thiết bị.
- Token màu định nghĩa trong `src/styles.css` (oklch) + `@theme inline`; không hardcode màu trong component.
- Mọi trích dẫn pháp lý hiển thị kèm cờ "[cần xác minh]" và banner miễn trừ trách nhiệm rõ ràng.
- Thay nội dung placeholder ở `src/routes/index.tsx` bằng Dashboard thật.

## Nghiệm thu (theo spec mục 15, phần lõi)
- 5 module đầy đủ, mỗi module ≥3 section có checklist.
- Tick item lưu ngay, hiện tiến độ, cảnh báo item bắt buộc còn thiếu.
- Công cụ tính bay ra độ cao/số ảnh/thời gian với ≥3 profile drone.
- Tìm kiếm trả kết quả có highlight; responsive mobile ≥360px, nút ≥44px.
- Có phần Miễn trừ trách nhiệm + cờ "cần xác minh" cho trích dẫn pháp lý.
