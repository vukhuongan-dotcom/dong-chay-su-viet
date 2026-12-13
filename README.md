# Dòng Chảy Sử Việt — Triển Lãm Sử Học Tương Tác Scrollytelling (`v1.3.1`)

> 🌐 **Bản trực tuyến (GitHub Pages):** <https://vukhuongan-dotcom.github.io/dong-chay-su-viet/>

Triển lãm sử học tương tác Scrollytelling toàn màn hình `100dvh` (*Editorial Heritage* — Track 2), phủ trọn **100% 53 chương** nguyên tác ***Việt Nam Sử Lược*** của học giả **Trần Trọng Kim** (**56 phân cảnh** xuyên suốt **5 Thời đại**, từ *Lời Tựa* `tr. 3` đến *Tổng Kết* `tr. 237`).

> **Ranh giới sử liệu bất biến:** Toàn bộ trích dẫn, chú thích số chương/trang và mốc sử liệu tuân thủ nguyên văn *Việt Nam Sử Lược* (`tr. 3–237`, đến mốc ~1902), **loại trừ hoàn toàn** phụ lục Niên biểu `1945–1995` của bản số hóa năm 2001 (`tr. 245–252`).

## Kiến trúc & Tính năng chính (`v1.3.1`)

- **Frontend tĩnh 100% (`Next.js 15 App Router`, `output: 'export'`):** TypeScript + TailwindCSS v4 + Vanilla CSS Tokens tại [`DESIGN.md`](DESIGN.md) (*Giấy Dó* `#FAF7F0` cho Light Mode & *Mực Đêm* `#111318` cho Dark Mode, phông chữ Việt đủ dấu `Newsreader`, `Be Vietnam Pro`, `JetBrains Mono` kèm `tabular-nums`), 0 CDN runtime bên ngoài.
- **Điều hướng phân tầng 5 Thời đại & Scrollytelling liền mạch (`EraSwitcherBar`, `useSceneStepper`, `RightTimelineRail`):**
  - Thanh chọn 5 Thời đại (`I. Thượng Cổ` · `II. Bắc Thuộc` · `III. Tự Chủ` · `IV. Phân Tranh` · `V. Cận Kim`), render phân đoạn theo từng Thời đại giúp tối ưu hiệu năng và giữ chiều cao Mobile (`390×844`, `DPR=2`) dưới trần `16.384px` của Chromium Skia.
  - Cuộn chuột / phím mũi tên chuyển dứt khoát từng cảnh (khóa quán tính `650ms`, mượt `520ms`) và tự động chuyển tiếp mượt qua ranh giới giữa các Thời đại, kết hợp `RightTimelineRail` gọn theo Thời đại và nút chuyển Thời đại cuối cảnh.
  - Ngăn kéo **Mục lục 56 phân cảnh** (`TopChronicleBar`) tích hợp ô tìm kiếm tiếng Việt không dấu theo tên chương, niên đại, Thời đại và danh nhân.
- **Trực quan hóa sử học & Nghệ thuật:**
  - **`56/56` tranh khắc gỗ / thủy mặc độc bản** tại `public/images/eras/` (9 tranh `.png` nền tảng + 47 tranh `.webp` `1280×720` tối ưu dung lượng và `loading="lazy"`).
  - **8 mốc Bản đồ Cương vực (`TerritoryEvolutionMap`):** Nền địa hình cổ Việt Nam chuẩn chữ S có Hoàng Sa & Trường Sa (`public/images/maps/vietnam-relief-base.png`) kết hợp Vector SVG qua 8 giai đoạn (`van-lang` → `dai-nam-ba-ky`).
  - **6 Lược đồ Chiến thuật Hình 2 (`BattleTacticalStage`):** Tái dựng 6 đại chiến (`Bạch Đằng 938`, `Như Nguyệt 1077`, `Bạch Đằng 1288`, `Chi Lăng 1427`, `Rạch Gầm – Xoài Mút 1785`, `Ngọc Hồi – Đống Đa 1789`) với bản đồ định vị có Hoàng Sa/Trường Sa, bảng **CHÚ GIẢI** 2 cột và 4 chế độ diễn biến pha.
  - **Biểu đồ Triều đại tới năm 1902 (`DynastyTimelineChart`) & 32 Hồ sơ Danh nhân (`HISTORICAL_ENTITIES`, `EntityAvatar`):** Bao quát 4 nhóm thời kỳ (`Bắc thuộc`, `Tự chủ Thống nhất`, `Nam Bắc Phân tranh`, `Cận kim 1802–1902`) và 32 nhân vật lịch sử kèm chân dung khắc gỗ thủy mặc `.webp` (`512×512`) và trích dẫn xác thực từ nguyên tác.
- **Bộ máy Nhạc nền 7 Bản Google Lyria Lazy-Decode (`AdaptiveAudioEngine`):** Web Audio API tải/giải mã theo nhu cầu và equal-power crossfade `1,8s` qua `7` bản `.mp3` `44.1 kHz` stereo (`-16 LUFS`, nối vòng `qsin` seamless) gồm `ambient-guong-chung.mp3`, `era-1..5` (`lyria-3.5` `100%` không lời) và `battle-heroic.mp3` (`lyria-3-clip-preview` `118 BPM`) cho 6 đại chiến qua `src/data/audio-config.json`.
- **Triển khai tĩnh & Subpath CI/CD (`.github/workflows/deploy.yml`):** Hỗ trợ `NEXT_PUBLIC_BASE_PATH` qua `withBasePath()`, tự động build và xuất bản lên GitHub Pages (`out/.nojekyll`) mỗi lần push `main`.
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

## Kiểm định chất lượng (7 cổng)

```bash
python3 ~/Projects/_agents/scripts/ag_lint.py --check agents_md
python3 ~/Projects/_agents/scripts/sync_system_infra_to_projects.py --check
python3 ~/Projects/_agents/scripts/ag_lint.py --check-scaffold . --profile webapp --require-version-md
python3 ~/Projects/_agents/scripts/ag_lint.py --check project-registries
~/.ag-venv/bin/python3 -m pytest tests/test_historical_integrity.py -v
npm run build
~/.ag-venv/bin/python3 ~/Projects/_agents/skills/web-design-craft/scripts/audit_web_antislop.py out --strict
~/.ag-venv/bin/python3 ~/Projects/_agents/skills/web-design-craft/scripts/capture_visual_qa.py http://127.0.0.1:3088 --strict
~/.ag-venv/bin/python3 tests/e2e_prototype_verify.py
```
