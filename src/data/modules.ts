import type { Module } from "./types";

// Spec section 8 — Nội dung nghiệp vụ chi tiết.
// 5 modules: general (12 steps) + 4 scene types.

export const modules: Module[] = [
  {
    id: "module_general",
    title: "Quy trình xử lý hiện trường 3D",
    sceneType: "general",
    icon: "Drone",
    color: "scene-general",
    summary:
      "Quy trình 12 bước chuẩn từ đánh giá hiện trường, lập kế hoạch bay, đặt bia tiêu điểm GCP, bay chụp ảnh hiện trường đến xử lý ảnh và xuất mô hình 3D.",
    safetyWarnings: [
      "An toàn bay: kiểm tra không phận, vật cản, thời tiết, pin trước mỗi chuyến bay.",
      "Cố định hiện trường (đánh dấu vật chứng, giăng dây) trước khi Flycam cất cánh để tránh xáo trộn.",
    ],
    recommendation: {
      altitude: "Tùy loại hiện trường (10 – 100 m)",
      pattern: "Grid",
      oblique: "Nadir + Topview 90°",
    },
    legalRefs: ["uav", "scene", "custody"],
    sections: [
      {
        id: "sec_general_plan",
        title: "Chuẩn bị & Lập kế hoạch",
        order: 1,
        steps: [
          {
            id: "step_g1",
            title: "Bước 1 — Đánh giá hiện trường & xác định yêu cầu",
            purpose: "Xác định phạm vi khu vực cần chụp, điều kiện môi trường.",
            actions: [
              "Đi bộ quan sát tổng thể; ước lượng diện tích.",
              "Xác định vị trí đặt bia tiêu điểm GCP.",
              "Ghi nhận vật cản (cây, cột điện, dây điện, nhà cao tầng).",
            ],
            checklist: [
              { id: "chk_g1_1", label: "Đã xác định ranh giới khu vực chụp", required: true },
              { id: "chk_g1_2", label: "Đã ghi nhận vật cản nguy hiểm (dây điện, cây cao, cột)" },
              { id: "chk_g1_3", label: "Đã kiểm tra điều kiện ánh sáng, thời tiết" },
            ],
          },
          {
            id: "step_g2",
            title: "Bước 2 — Lập kế hoạch bay (Flight Planning)",
            purpose: "Tính toán tham số bay tối ưu, lập đường bay tự động.",
            actions: [
              "Chọn kiểu bay (grid/circle/double grid).",
              "Thiết lập độ chồng lấp ảnh (overlap); xác định hướng bay.",
              "Kiểm tra thời lượng pin; tính thời gian bay ước tính.",
            ],
            checklist: [
              { id: "chk_g2_1", label: "Đã chọn kiểu bay phù hợp (grid/circle/double grid)", required: true },
              { id: "chk_g2_2", label: "Đã thiết lập overlap tối thiểu 75%", required: true },
              { id: "chk_g2_3", label: "Đã kiểm tra pin đủ thời gian bay + 30% pin dự phòng", required: true },
              { id: "chk_g2_4", label: "Đã lưu kế hoạch bay" },
            ],
          },
          {
            id: "step_g3",
            title: "Bước 3 — Chuẩn bị & đặt GCP (Ground Control Points)",
            purpose: "Tạo điểm tham chiếu tọa độ chính xác cho mô hình 3D.",
            actions: [
              "Đặt tối thiểu 3 GCP rải đều (mỗi góc + 1 trung tâm).",
              "GCP làm bằng bạt hoặc giấy là bia tiêu điểm trắng/đen ≥ 30×30 cm.",
            ],
            tools: ["Bia tiêu điểm"],
            commonMistakes: ["Đặt quá ít GCP (<3)", "GCP không rải đều"],
            checklist: [
              { id: "chk_g3_1", label: "Đã đặt tối thiểu 3 GCP rải đều", required: true },
              { id: "chk_g3_2", label: "GCP không bị che khuất trong ảnh Flycam chụp được" },
            ],
          },
          {
            id: "step_g4",
            title: "Bước 4 — Kiểm tra an toàn & không phận",
            purpose: "Đảm bảo chuyến bay an toàn, hợp pháp.",
            actions: [
              "Kiểm tra quy định không phận địa phương (khu vực cấm/hạn chế bay).",
              "Kiểm tra thời tiết (gió ≤ 8 m/s, không mưa, tầm nhìn tốt).",
              "Kiểm tra Flycam (cánh quạt, pin, cảm biến, GPS lock, chống rung).",
              "Kiểm tra khu vực cất/hạ cánh.",
            ],
            tools: ["App kiểm tra không phận (https://cambay.mod.gov.vn/)", "Đèn báo drone"],
            commonMistakes: ["Bay khi gió mạnh → ảnh rung, mờ", "Không kiểm tra không phận → vi phạm an toàn bay", "Pin yếu → drone rơi"],
            checklist: [
              { id: "chk_g4_1", label: "Đã kiểm tra không phận — không có hạn chế", required: true },
              { id: "chk_g4_2", label: "Đã kiểm tra thời tiết: gió ≤ 8 m/s, không mưa", required: true },
              { id: "chk_g4_3", label: "Đã kiểm tra Flycam: pin, cánh quạt, cảm biến, GPS, compass", required: true },
              { id: "chk_g4_4", label: "Đã xác định khu vực cất/hạ cánh an toàn" },
            ],
          },
        ],
      },
      {
        id: "sec_general_capture",
        title: "Bay chụp tại hiện trường",
        order: 2,
        steps: [
          {
            id: "step_g5",
            title: "Bước 5 — Thiết lập thông số camera",
            purpose: "Cấu hình camera drone để chụp ảnh tối ưu cho dựng lại hiện trường 3D.",
            actions: [
              "Chọn chế độ chụp Manual (M) hoặc Auto.",
              "ISO thấp nhất có thể (100-400).",
              "Khẩu độ f/4-f/5.6; tốc độ màn trập ≥ 1/500s.",
              "Lấy nét cố định; chụp RAW + JPG; cân bằng trắng cố định.",
            ],
            commonMistakes: ["Auto ISO → noise cao", "Tốc độ quá chậm → motion blur", "Auto white balance → màu không đồng nhất"],
            checklist: [
              { id: "chk_g5_1", label: "Đã chuyển camera sang chế độ Manual hoặc chụp Auto", required: true },
              { id: "chk_g5_2", label: "ISO cố định ≤ 400" },
              { id: "chk_g5_3", label: "Tốc độ màn trập ≥ 1/500s", required: true },
              { id: "chk_g5_4", label: "Lấy nét cố định (vô cực hoặc manual focus)" },
              { id: "chk_g5_5", label: "Cân bằng trắng cố định" },
              { id: "chk_g5_6", label: "Chụp RAW + JPG" },
            ],
          },
          {
            id: "step_g6",
            title: "Bước 6 — Thực hiện quá trình bay chụp",
            purpose: "Thu thập bộ ảnh phủ kín toàn bộ hiện trường.",
            actions: [
              "Cất cánh → xác định điểm bắt đầu → giám sát.",
              "Theo dõi số ảnh, pin, tín hiệu.",
              "Chụp bổ sung ảnh xiên thủ công sau mission; hạ cánh an toàn.",
            ],
            commonMistakes: ["Rời mắt khỏi drone → mất kiểm soát", "Không kiểm tra ảnh giữa chừng"],
            checklist: [
              { id: "chk_g6_1", label: "Duy trì tầm nhìn trực tiếp với drone", required: true },
              { id: "chk_g6_2", label: "Bay và chụp từng ảnh theo lộ trình đã lên kế hoạch" },
              { id: "chk_g6_3", label: "Đã kiểm tra nhanh 2-3 ảnh không bị mờ/sai sáng" },
              { id: "chk_g6_4", label: "Drone đã hạ cánh an toàn" },
            ],
          },
          {
            id: "step_g7",
            title: "Bước 7 — Kiểm tra chất lượng ảnh tại hiện trường",
            purpose: "Xác nhận bộ ảnh đủ chất lượng trước khi rời hiện trường.",
            actions: [
              "Mở ảnh trên máy tính bảng/laptop; kiểm tra độ sắc nét (zoom 100%).",
              "Kiểm tra độ phủ (không có lỗ hổng vùng không chụp).",
              "Kiểm tra độ sáng đồng đều; GCP xuất hiện rõ.",
              "Nếu thiếu → bay bổ sung ngay.",
            ],
            commonMistakes: ["Không kiểm tra tại chỗ → về phát hiện thiếu ảnh, phải quay lại hiện trường (có thể đã bị thay đổi)"],
            checklist: [
              { id: "chk_g7_1", label: "Đã kiểm tra ≥ 10% số ảnh, phân bố đều", required: true },
              { id: "chk_g7_2", label: "Không có ảnh mờ, cháy sáng, quá tối" },
              { id: "chk_g7_3", label: "GCP xuất hiện rõ trong ảnh" },
              { id: "chk_g7_4", label: "Không có lỗ hổng vùng không được chụp" },
              { id: "chk_g7_5", label: "Nếu thiếu → đã bay bổ sung" },
            ],
          },
        ],
      },
      {
        id: "sec_general_process",
        title: "Xử lý & Xuất mô hình 3D",
        order: 3,
        steps: [
          {
            id: "step_g8",
            title: "Bước 8 — Nhập ảnh vào phần mềm Reality Capture",
            purpose: "Chuẩn bị dữ liệu đầu vào cho xử lý.",
            actions: [
              "Copy ảnh từ thẻ nhớ; sắp xếp theo cấu trúc (Ngày/Hiện trường/).",
              "KHÔNG chỉnh sửa ảnh gốc.",
              "Import ảnh vào phần mềm RealityCapture 3D.",
            ],
            tools: ["Máy tính mạnh (RAM ≥ 32 GB, GPU ≥ 8 GB VRAM)", "Phần mềm photogrammetry"],
            commonMistakes: ["Chỉnh sửa ảnh gốc → mất metadata", "Không import GCP → thiếu độ chính xác tuyệt đối"],
            checklist: [
              { id: "chk_g8_1", label: "Đã copy toàn bộ ảnh gốc, không chỉnh sửa", required: true },
              { id: "chk_g8_2", label: "Đã import ảnh vào phần mềm Reality Capture 3D" },
              { id: "chk_g8_4", label: "Đã kiểm tra metadata ảnh (GPS, focal length, sensor size)" },
            ],
          },
          {
            id: "step_g9",
            title: "Bước 9 — Căn chỉnh ảnh (Align Photos)",
            purpose: "Xác định vị trí tương đối của các ảnh và tạo đám mây điểm.",
            actions: [
              "Chạy Align Photos chất lượng High; key point 40.000, tie point 4.000.",
              "Optimize Cameras; kiểm tra RMS reprojection error < 0.5 pixel.",
              "Lọc bỏ điểm nhiễu.",
            ],
            commonMistakes: ["Không gán GCP thủ công → mô hình nghiêng/sai tỷ lệ", "Không optimize sau gán GCP"],
            checklist: [
              { id: "chk_g9_1", label: "Align Photos hoàn tất, tỷ lệ ảnh căn chỉnh > 95%", required: true },
              { id: "chk_g9_2", label: "Đã gán GCP trên ≥ 5 ảnh cho mỗi điểm", required: true },
              { id: "chk_g9_3", label: "Đã Optimize Cameras" },
              { id: "chk_g9_4", label: "RMS reprojection error < 0.5 pixel" },
              { id: "chk_g9_5", label: "Đã lọc bỏ điểm bay lơ lửng (noise)" },
            ],
          },
          {
            id: "step_g10",
            title: "Bước 10 — Tạo Dense Point Cloud & Mesh",
            purpose: "Tạo mô hình 3D chi tiết.",
            actions: [
              "Build Dense Cloud chất lượng High/Ultra; lọc outlier.",
              "Build Mesh (High, 5-10 triệu mặt).",
              "Build Texture (4096 hoặc 8192).",
              "Kiểm tra mô hình (xoay, zoom, phát hiện lỗi).",
            ],
            processingTime: "30 phút → vài giờ tùy số ảnh và cấu hình máy.",
            checklist: [
              { id: "chk_g10_1", label: "Dense Cloud đã tạo, phủ kín khu vực", required: true },
              { id: "chk_g10_2", label: "Đã lọc bỏ điểm ngoại lai" },
              { id: "chk_g10_3", label: "Mesh không bị thủng lỗ lớn" },
              { id: "chk_g10_4", label: "Texture sắc nét, không bị nhòe" },
              { id: "chk_g10_5", label: "Mô hình 3D phản ánh đúng hiện trường" },
            ],
          },
          {
            id: "step_g11",
            title: "Bước 11 — Xuất mô hình 3D & Lưu trữ dữ liệu",
            purpose: "Tạo hồ sơ đầu ra và lưu trữ an toàn.",
            actions: [
              "Xuất mô hình 3D (*.XYZ).",
              "Lưu toàn bộ dữ liệu vào ổ cứng ngoài.",
            ],
            checklist: [
              { id: "chk_g12_1", label: "Đã xuất mô hình 3D (tối thiểu OBJ + PLY)", required: true },
              { id: "chk_g12_2", label: "Đã xuất báo cáo tóm tắt (PDF)", required: true },
              { id: "chk_g12_3", label: "Đã lưu bộ ảnh gốc (RAW/JPG) + file project" },
            ],
          },
          {
            id: "step_g12",
            title: "Bước 12 — Nhập file mô hình 3D vào phần mềm SCENE 3D",
            purpose: "Tạo hồ sơ đầu ra và lưu trữ an toàn.",
            actions: [
              "Nhập mô hình 3D (*.XYZ) vào SCENE.",
              "Xử lý dữ liệu và căn chỉnh thông số.",
            ],
            checklist: [
              { id: "chk_g12_1", label: "Đã nhập mô hình 3D vào phần mềm SCENE 3D" , required: true },
              { id: "chk_g12_2", label: "Đã hoàn thiện mô hình 3D", required: true },
              { id: "chk_g12_3", label: "Đã đo đạc hiện trường" },
            ],
          },
        ],
      },
    ],
  }
];

export const moduleById = (id: string) => modules.find((m) => m.id === id);
export const moduleBySceneType = (st: string) => modules.find((m) => m.sceneType === st);

// Spec section 8.1 — Nguyên tắc chung.
export const generalPrinciples: string[] = [
  "An toàn là trên hết — kiểm tra không phận, vật cản, thời tiết, pin trước mỗi chuyến bay. Không bay trên người, phương tiện đang di chuyển.",
  "Cố định hiện trường trước khi bay — đánh dấu vật chứng, giăng dây trước khi drone cất cánh.",
  "Chụp đủ overlap — tối thiểu 75% overlap trước và 65% overlap cạnh; hiện trường phức tạp tăng lên 85/75%.",
  "GSD phù hợp mục tiêu — dấu vết nhỏ ≤ 0.5 cm/pixel; tổng quan ≤ 3 cm/pixel; đo khoảng cách ≤ 2 cm/pixel.",
  "Dùng GCP để tăng độ chính xác tuyệt đối — tối thiểu 5 GCP rải đều, đo bằng GNSS RTK hoặc toàn đạc.",
  "Chụp ảnh Nadir + Xiên — thêm ảnh xiên 45-60° để tái tạo mặt đứng, gầm xe, khe hở.",
  "Kiểm tra chất lượng ảnh ngay tại hiện trường — không mờ, không quá sáng/tối, không thiếu vùng.",
  "Chuỗi lưu hành dữ liệu số — bảo toàn ảnh gốc, ghi log, băm file (MD5/SHA256).",
  "Điều kiện ánh sáng — ưu tiên trời nhiều mây; tránh nắng gắt giữa trưa hoặc ngược sáng mạnh.",
  "Tôn trọng quyền riêng tư — hạn chế chụp khu dân cư không liên quan; làm mờ khuôn mặt người không liên quan.",
];
