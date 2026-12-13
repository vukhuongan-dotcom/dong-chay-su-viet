# Dòng Chảy Sử Việt — Triển Lãm Sử Học Tương Tác Scrollytelling

Triển lãm sử học tương tác Scrollytelling toàn màn hình `100dvh` (*Editorial Heritage* — Track 2), xây dựng dựa trên nguyên tác ***Việt Nam Sử Lược*** của học giả **Trần Trọng Kim**. Phiên bản Prototype Giai đoạn 1 (`v0.2.1`) gồm **10 phân cảnh** cho **Thời đại I** (*Hồng Bàng – Âu Lạc*) và **Thời đại III** (*Ngô – Lý – Trần kháng Nguyên*).

> **Ranh giới sử liệu bất biến:** Toàn bộ trích dẫn, chú thích số chương/trang và mốc sử liệu tuân thủ nguyên văn *Việt Nam Sử Lược* (`tr. 2–237`, đến mốc ~1902), **loại trừ hoàn toàn** phụ lục Niên biểu `1945–1995` của bản số hóa năm 2001 (`tr. 245–252`).

## Kiến trúc & Tính năng chính

- **Frontend tĩnh 100% (`Next.js 15 App Router`, `output: 'export'`):** TypeScript + TailwindCSS v4 + Vanilla CSS Tokens tại [`DESIGN.md`](DESIGN.md) (*Giấy Dó* `#FAF7F0` cho Light Mode & *Mực Đêm* `#111318` cho Dark Mode, phông chữ Việt đủ dấu `Newsreader`, `Be Vietnam Pro`, `JetBrains Mono` kèm `tabular-nums`).
- **Điều hướng Scrollytelling (`useSceneStepper` & `RightTimelineRail`):** Cuộn chuột / phím mũi tên chuyển dứt khoát từng cảnh trên Desktop (khóa quán tính `650ms`, mượt `520ms`), kết hợp thanh Timeline dọc 10 mốc năm bên phải màn hình và chế độ chuyển 2 tab trên Mobile.
- **Trực quan hóa sử học & Nghệ thuật:**
  - `10/10` tranh khắc gỗ / thủy mặc độc bản tại `public/images/eras/`.
  - **Bản đồ Cương vực (`TerritoryEvolutionMap`):** Nền ảnh địa hình cổ Việt Nam chuẩn hình chữ S có đầy đủ Hoàng Sa & Trường Sa (`public/images/maps/vietnam-relief-base.png`) kết hợp lớp Vector SVG 4 giai đoạn và nhãn đường dẫn chống đè chữ.
  - **Lược đồ Chiến thuật (`BattleTacticalStage`):** Tái dựng trận Bạch Đằng (`938` & `1288`) kiểu bản đồ quân sự giáo khoa (Sông Bạch Đằng, Bắc Bộ – Vịnh Bắc Bộ, bản đồ định vị có Hoàng Sa/Trường Sa, bảng **CHÚ GIẢI** 2 cột, 4 chế độ diễn biến pha) đồng bộ bảng màu *Editorial Heritage*.
  - **Biểu đồ Triều đại (`DynastyChronicleChart`):** Trục thời gian các triều đại `939–1802` và hồ sơ 5 nhân vật lịch sử tương tác.
- **Nhạc nền thích ứng (`AdaptiveAudioEngine`):** Web Audio API tự động equal-power crossfade `1,8s` giữa *Khúc Sử Thanh Bình* (`ambient-history.wav`, 64 BPM) và *Trống Trận Hào Hùng* (`battle-heroic.wav`, 116 BPM) qua cấu hình mở `src/data/audio-config.json`.
- **An toàn dữ liệu (`Strict Zero-PHI`):** Không thu thập định danh người dùng hay gửi telemetry; chỉ lưu tiến độ cảnh xem dở cục bộ tại `localStorage`.

## Quản trị Dự án Chuẩn AG (`Rule v2:R02 §5`, `R45`, `R47`)

- **Phân loại & Định danh:** `OWNED_ENFORCED` (`proj_b1cb5ea4c2f03ce6`, Profile `webapp`).
- **Quy chuẩn cục bộ & Kế thừa hệ thống:** [`AGENTS.md`](AGENTS.md) đồng bộ `Time-Anchor: 12/12/2026` (`43` Always-On · `28` On-Demand · `15` Workflows).
- **Sổ theo dõi lỗi & tính năng Dual SSoT (`Schema v3.1`):** Cập nhật song hành `WAL + CAS` giữa [`docs/BUG_FIX_REGISTRY.md`](docs/BUG_FIX_REGISTRY.md) và [`PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md`](PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md), bảo vệ bởi cặp Git Hooks `pre-commit` và `commit-msg` (`Hook Chaining Dispatcher R45`).
- **Lịch sử phát hành & Biên nhận bộ khung:** [`version.md`](version.md) (Keep a Changelog 1.1.0 & SemVer 2.0.0) và [`PROJECT_CONTEXT/scaffolding_receipt.md`](PROJECT_CONTEXT/scaffolding_receipt.md) (`Scaffold-Schema: v2.2`).

## Phát triển & Build cục bộ

```bash
npm run dev        # Chạy dev server Next.js
npm run build      # Xuất bản tĩnh 100% ra thư mục out/
```

## Kiểm định chất lượng (6 cổng)

```bash
python3 ~/Projects/_agents/scripts/ag_lint.py --check-scaffold . --profile webapp --require-version-md
python3 ~/Projects/_agents/scripts/project_registry_gate.py verify --repo-root .
~/.ag-venv/bin/python3 -m pytest tests/test_historical_integrity.py -v
~/.ag-venv/bin/python3 ~/Projects/_agents/skills/web-design-craft/scripts/audit_web_antislop.py out --strict
~/.ag-venv/bin/python3 ~/Projects/_agents/skills/web-design-craft/scripts/capture_visual_qa.py http://127.0.0.1:3088 --strict
~/.ag-venv/bin/python3 tests/e2e_prototype_verify.py
```
