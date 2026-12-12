---
version: alpha
name: Dòng Chảy Sử Việt
description: "Hệ thống thiết kế Editorial Heritage (Track 2) cho triển lãm sử học tương tác Scrollytelling 100dvh trên nền nguyên tác Việt Nam Sử Lược."
colors:
  bg-canvas: "#FAF7F0"
  bg-surface: "#F3EDE0"
  bg-elevated: "#FFFFFF"
  ink-primary: "#1A1917"
  ink-secondary: "#4A453E"
  accent-cinnabar: "#9B1C1C"
  accent-bronze: "#8C6527"
  border-subtle: "#DDD4C2"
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
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "14px"
    lineHeight: "1.4"
    fontWeight: "500"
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

Hệ màu sử dụng biến CSS tùy biến tại `:root` (Sáng — Giấy Dó) và `[data-theme="dark"]` (Tối — Mực Đêm), bảo đảm tương phản WCAG 2.1 AA (`>= 7:1` cho văn bản chính trong mọi khung đọc).

## Themes

| Vai trò Token | Light Mode (Giấy Dó & Mực Son) | Dark Mode (Phòng Đọc Mực Đêm) |
|---|---|---|
| `--bg-canvas` | `#FAF7F0` | `#111318` |
| `--bg-surface` | `#F3EDE0` | `#1A1D26` |
| `--bg-elevated` | `#FFFFFF` | `#222633` |
| `--ink-primary` | `#1A1917` | `#F5F2EB` |
| `--ink-secondary` | `#4A453E` | `#C2BCB0` |
| `--accent-cinnabar` | `#9B1C1C` | `#F27272` |
| `--accent-bronze` | `#8C6527` | `#D4A857` |
| `--border-subtle` | `#DDD4C2` | `#2C3140` |
| `--tactic-enemy` | `#2B4C7E` | `#7CA6DE` |
| `--tactic-river` | `#5E7F97` | `#527292` |

## Typography

- **Tiêu đề & Trích dẫn nguyên văn:** Sử dụng họ serif hỗ trợ đầy đủ dấu tiếng Việt (`Newsreader`, `Noto Serif`, `Georgia`).
- **Nội dung kể chuyện & Điều khiển:** Sử dụng `Be Vietnam Pro` không chân rõ nét, tối đa 3 cấp cỡ chữ thân bài, cỡ chữ đọc không nhỏ hơn `14px`.
- **Niên đại & Số liệu:** Sử dụng `JetBrains Mono` hoặc `Be Vietnam Pro` kết hợp bắt buộc `font-variant-numeric: tabular-nums`.

## Layout

- Sân khấu Scrollytelling toàn màn hình `min-height: 100dvh` với khóa an toàn `overflow-x: clip` trên `html, body`.
- Khung đọc nội dung đặt trên nền đặc có viền hairline `1px`, giữ độ đục cao trên nền tranh/bản đồ để vượt qua kiểm toán tương phản pixel-contrast.
- Mọi phần tử tương tác trên thiết bị di động có kích thước chạm tối thiểu `44×44px`.

## Do's and Don'ts

- **Do:** Chỉ dùng GPU `transform` và `opacity` kết hợp `IntersectionObserver`; tôn trọng `@media (prefers-reduced-motion: reduce)`; dùng duy nhất bộ icon nét mảnh `Lucide` (`strokeWidth: 1.5`).
- **Don't:** Cấm dùng `transition: all`, `100vw`, `overflow-x: hidden`, gradient tím/hồng neon, lưới 3 thẻ bo tròn đối xứng, card lồng card, hoặc emoji Unicode trong tiêu đề/nút/liên kết.
