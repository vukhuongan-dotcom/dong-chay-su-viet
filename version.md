# Lịch Sử Phiên Bản (Changelog) — Dòng Chảy Sử Việt

Mọi thay đổi đáng chú ý của dự án được ghi nhận tại tệp này.

Định dạng tuân thủ chuẩn [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) và quy tắc đánh số phiên bản theo [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) (`MAJOR.MINOR.PATCH`).
Các nhóm phân loại hợp lệ: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.

## [Unreleased]

### Added
- Chuẩn hóa toàn diện dự án dong-chay-su-viet theo tiêu chuẩn AG 4 lớp (R02 §5, R22, R45, R47) (`[FEAT-003]`).

## [0.2.1] - 2026-12-13

### Added
- Tệp `README.md` chuẩn dự án tại thư mục gốc và `ADR-004` trong `PROJECT_CONTEXT/CONTEXT.md` ([FEAT-003]).
- Cài đặt cặp Git Hooks `R45` (Hook Chaining Dispatcher `pre-commit` & `commit-msg`) và quy tắc loại trừ `.ag_registry_state/` chuẩn Zero-PHI trong `.gitignore` ([FEAT-003]).
- Tích hợp hệ sinh thái AG: đăng ký thư mục vào `workspace.code-workspace`, cập nhật Shared Memory (`memory/projects/active.md`) và khởi tạo checkpoint `~/.ag-contexts/dong-chay-su-viet/context.json` ([FEAT-003]).

### Changed
- Đồng bộ mục `## 0.1` của `AGENTS.md` khớp 100% chuẩn `Rule v2:R02 §5` (`Time-Anchor: 12/12/2026`, `43` Always-On · `28` On-Demand · `15` Workflows), triệt tiêu toàn bộ 4 lỗi `ag_lint --check project-registries` và đưa `sync_system_infra_to_projects.py --check` về `PASS=26, FAIL=0` ([FEAT-003]).
- Ánh xạ Commit SHA thật cho `FEAT-001` (`604bbab`) và `FEAT-002` (`bcc9dfd`) qua `project_registry_gate.py backfill-sha`, đồng bộ `"version": "0.2.1"` trong `package.json` và cập nhật biên lai `PROJECT_CONTEXT/scaffolding_receipt.md` (`Scaffold-Schema: v2.2`) ([FEAT-003]).

## [0.2.0] - 2026-12-12

### Added
- Cơ chế cuộn chuyển cảnh 1 nấc trên Desktop (`useSceneStepper`, khóa quán tính `650ms`) kèm thanh Timeline dọc 10 mốc năm bên phải màn hình (`RightTimelineRail`) ([FEAT-002]).
- Bổ sung 6 tranh nền khắc gỗ/thủy mặc độc bản cho các cảnh `3, 4, 6, 7, 9, 10` (phủ đủ `10/10` phân cảnh).
- Bản đồ địa lý cổ Việt Nam (`vietnam-relief-base.png` chuẩn hình chữ S, Hoàng Sa & Trường Sa) kết hợp Vector SVG cương vực 4 thời kỳ và nhãn đường dẫn chống đè chữ.

### Changed
- Tái thiết kế lược đồ chiến thuật Bạch Đằng (`938` & `1288`) theo bố cục quân sự Bắc Bộ – Vịnh Bắc Bộ kiểu Hình 2, kèm bản đồ định vị có Hoàng Sa/Trường Sa, bảng **CHÚ GIẢI** 2 cột và bảng màu *Editorial Heritage* (`--accent-cinnabar`, `--tactic-enemy`, `--tactic-river`).

## [0.1.0] - 2026-12-12

### Added
- Khởi tạo bộ khung dự án chuẩn `Rule v2:R47` (5 tệp Day-0, `scaffolding_receipt.md`), phân loại `OWNED_ENFORCED` và Sổ theo dõi lỗi Dual SSoT `R45` ([FEAT-001]).
- Triển lãm Scrollytelling **Dòng Chảy Sử Việt** (`Next.js 15 Static Export` + `TailwindCSS v4` + `DESIGN.md` Editorial Heritage Light/Dark Mode) gồm 10 phân cảnh `100dvh` cho Thời đại I (*Hồng Bàng – Âu Lạc*) và Thời đại III (*Ngô – Lý – Trần kháng Nguyên*) bám sát nguyên tác *Việt Nam Sử Lược* (`tr. 3–237`).
- Ba module đồ họa tương tác SVG (Bản đồ cương vực 4 giai đoạn, Biểu đồ Triều đại `939–1802`, Sơ đồ chiến thuật 3 pha trận Bạch Đằng `938` & `1288` + hồ sơ 5 nhân vật) và 3 tranh khắc gỗ/thủy mặc.
- Bộ máy nhạc nền thích ứng Web Audio crossfade `1,8s` giữa `ambient-history.wav` (64 BPM) và `battle-heroic.wav` (116 BPM) kèm cấu hình `src/data/audio-config.json`.

<!--
Hướng dẫn khi chốt mốc phát hành (Release Cut):
1. Chuyển các mục dưới [Unreleased] xuống tiêu đề phiên bản mới theo định dạng:
   ## [0.1.0] - 2026-12-12
2. Quyết định mức tăng MAJOR.MINOR.PATCH dựa trên tác động thực tế lên Hợp đồng tương thích (Public Contract).
3. Không dùng tiền tố "v" bên trong dấu ngoặc vuông (dùng [0.1.0], không dùng [v0.1.0]).
-->
