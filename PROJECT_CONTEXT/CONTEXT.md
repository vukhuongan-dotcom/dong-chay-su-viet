# CONTEXT — Dòng Chảy Sử Việt (`dong-chay-su-viet`)

> Tệp ngữ cảnh trung tâm định nghĩa thuật ngữ, phạm vi sử liệu và quyết định kiến trúc (ADR) của dự án.

## 1. Bảng Thuật Ngữ & Định Danh (Glossary)

| Thuật ngữ | Định nghĩa trong dự án |
|---|---|
| **Dòng Chảy Sử Việt** | Tên hiển thị chính thức của triển lãm sử học Scrollytelling, thiết kế kiến trúc mở để nạp nhiều tác phẩm sử học về sau. |
| **Nguyên tác Trần Trọng Kim** | Bộ *Việt Nam Sử Lược* từ Lời Tựa đến Tổng Kết và danh mục kê cứu (`tr. 2–237` trong PDF nguồn, mốc ~1902). Loại trừ hoàn toàn phụ lục Niên biểu `1945–1995` của bản số hóa năm 2001 (`tr. 245–252`). |
| **Scrollytelling Scene (`100dvh`)** | Một phân cảnh toàn màn hình điện ảnh gồm lớp nền đồ họa/tranh + thẻ đọc cố định độ tương phản cao và trích dẫn nguyên văn có số chương/trang. |
| **Audio Mood (`ambient` / `battle`)** | Hai trạng thái âm thanh không lời của Web Audio Engine: *Khúc Sử Thanh Bình* (ngũ cung 64 BPM) tự động chuyển equal-power crossfade sang *Trống Trận Hào Hùng* (116 BPM) ở các phân cảnh chiến trận. |
| **Editorial Heritage (Track 2)** | Hệ thống thẩm mỹ Giấy Dó (`#FAF7F0`) – Chu Sa (`#9B1C1C`) – Vàng Đồng (`#8C6527`) và Mực Đêm (`#111318`) được khóa tại `DESIGN.md`. |

## 2. Quyết Định Kiến Trúc (ADR)

- **ADR-001 — Next.js App Router (`output: 'export'`) + TailwindCSS v4 + Vanilla CSS Tokens:** Hỗ trợ kiến trúc đa trang chuẩn SEO khi mở rộng nhiều bộ sử, đồng thời xuất ra tệp tĩnh 100% (`out/`) để chạy mượt không cần server backend.
- **ADR-002 — Tách lớp dữ liệu sử liệu (`src/data/works/<work-slug>/`):** Tách `manifest.ts`, `entities.ts`, `scenes-prototype.ts` khỏi UI để dễ dàng nhân rộng từ Prototype (Thời đại I & III) sang đủ 5 Thời đại ở Giai đoạn 2 và nạp thêm các bộ sử khác.
- **ADR-003 — Web Audio Equal-Power Crossfade + Cấu hình mở (`audio-config.json`):** Khởi chạy khi có thao tác người dùng (tránh lỗi Autoplay policy), cho phép thay thế file `.mp3`/`.wav` trong `public/audio/` không cần sửa code.
- **ADR-004 — Chuyển Cảnh 1 Nấc, Đồ Họa Bản Địa & Quản Trị AG 4 Lớp:** Desktop dùng `useSceneStepper` (`650ms` khóa quán tính) + `RightTimelineRail` (`10` mốc năm), bản đồ cương vực kết hợp nền địa hình cổ VN (`vietnam-relief-base.png`, đủ Hoàng Sa & Trường Sa) với Vector SVG chống đè chữ, lược đồ trận Bạch Đằng (`938`/`1288`) theo bố cục giáo khoa Hình 2 giữ bảng màu web, và vận hành dưới cổng khóa `OWNED_ENFORCED` + Git Hooks `R45` + `AGENTS.md` chuẩn `Rule v2:R02 §5`.
