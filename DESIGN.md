---
version: "1.5.0"
name: Dòng Chảy Sử Việt
description: "Hệ thống thiết kế Editorial Heritage (Track 2) cho triển lãm sử học tương tác Scrollytelling 100dvh trên nền nguyên tác Việt Nam Sử Lược."
colors:
  bg-canvas: "#FAF7F0"
  bg-surface: "#F3EDE0"
  bg-elevated: "#FFFFFF"
  ink-primary: "#1A1917"
  ink-secondary: "#4A453E"
  accent-cinnabar: "#9B1C1C"
  accent-bronze: "#835E24"
  border-subtle: "#DDD4C2"
  map-polity-a: "#9B1C1C"
  map-polity-b: "#6E501F"
  map-polity-c: "#355C52"
  dynasty-can-kim: "#4A5568"
  tactic-enemy: "#2B4C7E"
  tactic-river: "#5E7F97"
typography:
  display:
    fontFamily: "'Newsreader', 'Noto Serif', Georgia, serif"
    fontSize: "48px"
    lineHeight: "1.15"
    fontWeight: "600"
  sans:
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: "1.65"
    fontWeight: "400"
rounded:
  base: "4px"
  panel: "8px"
spacing:
  base: "8px"
  section: "64px"
---

## Overview

Triển lãm sử học kể chuyện theo cuộn **Dòng Chảy Sử Việt** tuân thủ ngôn ngữ thẩm mỹ **Editorial Heritage (Track 2)**: kết hợp cảm giác trang sách giấy dó, mực tàu và dấu son cổ điển cùng đồ họa vector SVG sắc nét và nhịp chuyển cảnh `100dvh` mượt ở `60fps`.

## Colors

Hệ màu sử dụng biến CSS tùy biến tại `:root` (Sáng — Giấy Dó) và `[data-theme="dark"]` (Tối — Mực Đêm), bảo đảm tương phản WCAG 2.1 AA (`>= 5.0:1` cho nhãn phụ đồng thau trên nền surface, `>= 6.7:1` cho son chu sa, `>= 7:1` cho văn bản chính trong mọi khung đọc).

## Themes

| Vai trò Token | Light Mode (Giấy Dó & Mực Son) | Dark Mode (Phòng Đọc Mực Đêm) |
|---|---|---|
| `--bg-canvas` | `#FAF7F0` | `#111318` |
| `--bg-surface` | `#F3EDE0` | `#1A1D26` |
| `--bg-elevated` | `#FFFFFF` | `#222633` |
| `--bg-panel-solid` | `rgba(250, 247, 240, 0.98)` | `rgba(26, 29, 38, 0.98)` |
| `--ink-primary` | `#1A1917` | `#F5F2EB` |
| `--ink-secondary` | `#4A453E` | `#C2BCB0` |
| `--accent-cinnabar` | `#9B1C1C` | `#EE7A5C` |
| `--accent-bronze` | `#835E24` | `#D4A857` |
| `--border-subtle` | `#DDD4C2` | `#2C3140` |
| `--artwork-scrim-gradient` | `90deg 0.82 → 0.58 → 0.32` (Giấy Dó) | `90deg 0.86 → 0.68 → 0.42` (Mực Đêm ấm) |
| `--map-land` | `#EAE3D2` | `#262B38` |
| `--map-polity-a` | `#9B1C1C` | `#EE7A5C` |
| `--map-polity-b` | `#6E501F` | `#D4A857` |
| `--map-polity-c` | `#355C52` | `#6AB09E` |
| `--dynasty-can-kim` | `#4A5568` | `#94A3B8` |
| `--tactic-enemy` | `#2B4C7E` | `#7CA6DE` |
| `--tactic-river` | `#5E7F97` | `#527292` |

## Typography

- **Tiêu đề & Trích dẫn nguyên văn:** Sử dụng họ serif hỗ trợ đầy đủ dấu tiếng Việt (`Newsreader`, `Noto Serif`, `Georgia`), áp dụng `text-wrap: balance` cho `h1, h2, h3`.
- **Nội dung kể chuyện & Điều khiển:** Sử dụng `Be Vietnam Pro` không chân rõ nét, tối đa 3 cấp cỡ chữ thân bài, cỡ chữ đọc thân bài tối thiểu `15px` trên di động (`>= 14px` cho văn bản đọc) và `.narrative-prose { text-wrap: pretty; }`.
- **Niên đại & Số liệu:** Sử dụng `Be Vietnam Pro` kết hợp bắt buộc `font-variant-numeric: tabular-nums` (không nạp font monospace phụ thừa).

## Layout

- Sân khấu Scrollytelling toàn màn hình `min-height: calc(100dvh - 120px)` kèm `contain: layout paint` trên `.scene-stage`, khóa an toàn `overflow-x: clip` trên `html, body` và `scroll-padding-top: 120px`.
- Thanh điều hướng đầu trang `.sticky-chronicle-header` dùng nền đục `--bg-canvas` (chống hiện chữ xuyên nền) và tự nhả `position: relative` khi chiều cao khung nhìn `<= 480px`.
- Lớp phủ tranh nền `.scene-artwork-scrim` dùng gradient có hướng bảo vệ độ đọc bên khung chữ mà vẫn giữ sắc độ tranh thủy mặc.
- Mọi phần tử tương tác trên thiết bị cảm ứng (`@media (pointer: coarse)`) gắn `.touch-target-44` đạt kích thước chạm tối thiểu `44×44px`.

## Do's and Don'ts

- **Do:** Chỉ dùng GPU `transform` và `opacity` kết hợp `IntersectionObserver`, chỉ gắn `will-change` trong pha đang lật `[data-phase="flipping"]`, chuyển giao diện Sáng/Tối `520ms` qua View Transitions API; duy trì đúng 1 khối `@media (prefers-reduced-motion: reduce)`; dùng duy nhất bộ icon nét mảnh `Lucide` (`strokeWidth: 1.5`).
- **Don't:** Cấm dùng `transition: all`, `100vw`, `overflow-x: hidden`, gradient tím/hồng neon, lưới 3 thẻ bo tròn đối xứng, card lồng card, hoặc emoji Unicode trong tiêu đề/nút/liên kết.
