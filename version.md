# Lịch Sử Phiên Bản (Changelog) — Dòng Chảy Sử Việt

Mọi thay đổi đáng chú ý của dự án được ghi nhận tại tệp này.

Định dạng tuân thủ chuẩn [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) và quy tắc đánh số phiên bản theo [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) (`MAJOR.MINOR.PATCH`).
Các nhóm phân loại hợp lệ: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.

## [Unreleased]

## [1.5.0] - 2026-12-19

### Added
- 1.5.0 (`[FEAT-017]`).
  - **Hiệu năng & Đa phương tiện:** Chuyển toàn bộ `10` PNG cũ sang WebP (`vietnam-relief-base.webp`, `hero-dong-chay-su-viet.webp`...), bổ sung `56` ảnh mobile `eras-768/*.webp` (`srcSet`/`sizes`), `32` ảnh `avatars-thumb/*.webp` (`256×256`), nén `6` MP3 Lyria sang `128 kbps` + LRU `2` `AudioBuffer`, cách ly nguyên bản cũ theo `Rule v2:R15 Zero-RM`; bổ sung `icon.svg` + `favicon.ico`, skip-link, preload Hero và dọn `6` tệp font WOFF2 Cyrillic/Greek không dùng.
  - **Mỹ thuật & Minh họa:** Vẽ mới `4` tranh chuẩn sử học & đồng bộ thủy mặc (`S16` rồng thời Lý không sừng, `S17` Văn Miếu – Quốc Tử Giám, `S20` Bạch Đằng 1288 thủy triều rút, `S42` Ngọ Môn 1838 Đại Nam), chỉnh mũ & nền `2` avatar (`Đinh Tiên Hoàng`, `Lê Thái Tổ`), color-grade `5` tranh đậm + `S01` và đồng bộ nền giấy ấm `#F3EDE0` cho `32` avatar; sửa `artworkAlt` của `scene-27` và điền `artworkFocus` `56/56` cảnh.
  - **Thẩm mỹ & A11y WCAG 2.1 AA:** Đổi Light `--accent-bronze` sang `#835E24` (`5.01:1`), Dark `--accent-cinnabar` sang `#EE7A5C` (`6.70:1`), scrim gradient `90°` ấm, header đục; nâng cỡ chữ di động lên `15px/1.6`, `text-wrap: balance/pretty`, `@media (pointer: coarse)` `.touch-target-44`; thêm hook `useDialogFocus` (focus trap & trả focus cho `3/3` hộp thoại), `<h1 class="sr-only">` xuyên suốt 5 Thời đại, `aria-live="polite"`, `document.title` động, `<figure>/<figcaption>`, APG `tablist`/`tab`/`tabpanel` đầy đủ phím `←/→/Home/End`.
  - **UX, Điều hướng & Trực quan hóa dữ liệu:** Deep-link `#scene-XX` + `pushState`/`popstate`; chỉ khóa cuộn 1 nấc từ `>=1024px` kèm kiểm tra hình học chống nhảy đáy ở `1280×720` & zoom `150%`; sửa kẹt bìa lật ngược `backward` + tránh đè `RightTimelineRail`; đổi tab mobile `"Thông tin Nhạc nền"` → `"Tranh & Tư liệu"` có icon; ghim nút `×` trên `EntityDetailDrawer` `max-h-[88dvh]` + chip nhảy cảnh; tách `CHÚ GIẢI` lược đồ ra HTML `12px`, phóng inset Hoàng Sa–Trường Sa `1.46×`, pill bản đồ 1 hàng mobile, `<clipPath>` bờ biển, `asOfYear`, `glossary` từ cổ, `DynastyTimelineChart` khớp `4/4` cảnh & thống nhất Nhà Lý `1009–1225` (`216 năm`).
  - **Âm thanh:** Hiện `isLoading`/`error` kèm reset `isPlaying` & nút `"Thử lại"`, hỗ trợ iOS `interrupted` + `visibilitychange`, lưu `dcsv_audio_prefs_v1`, tách `sfxEnabled` cho tiếng lật giấy và tích hợp `navigator.mediaSession`.

## [1.4.2] - 2026-12-19

### Added
- Áp dụng hiệu ứng đổi giao diện Sáng/Tối lan tròn 750ms qua View Transitions API chuẩn PTDTT Web (v1.4.2) (`[FEAT-016]`).
  - Bổ sung module `src/lib/themeTransition.ts` quản lý tọa độ tâm nút (`--theme-vt-x`, `--theme-vt-y`, `--theme-vt-r`), an toàn click kép liên tiếp (`skipTransition()`), đồng bộ React 19 bằng `flushSync`, tự rơi về chuyển tức thì khi thiếu API hoặc bật `prefers-reduced-motion: reduce`.
  - Lưu lựa chọn giao diện `dcsv_theme_v1` trong `localStorage`, khôi phục trước lần vẽ đầu tiên tại `layout.tsx` (chống chớp sáng) và đồng bộ `meta[name="theme-color"]` (`#FAF7F0` / `#111318`).
- Lưu quy tắc chỉ xem trên GitHub Pages, không mở bản local trong AGENTS.md (`[FEAT-015]`).

## [1.4.1] - 2026-12-13

### Changed
- Tắt tự xoay bìa chuyển Thời đại, chờ click nút Mở chương mới hoặc cuộn xuống mới xoay 3D 1.000ms (v1.4.1) (`[FEAT-014]`).
  - Bỏ thanh tiến độ đếm ngược `era-flip-progress`, thay bằng nút CTA viền son đỏ + dòng gợi ý *"Nhấn hoặc cuộn xuống để lật trang"*.
  - Rút gọn pha xoay 3D 2 mặt đồng bộ tiếng lật giấy xuống **`1.000ms`** cho phản hồi sắc nét, bỏ qua cuộn lên (`deltaY < 0`).

## [1.4.0] - 2026-12-13

### Changed
- Nâng cấp hiệu ứng lật trang 2 pha đọc chậm 4.500ms và lật sớm tương tác (v1.4.0) (`[FEAT-013]`).
  - Bổ sung vạch tiến độ đọc mảnh `2px` thuần GPU (`scaleX`) và dòng gợi ý *"Nhấn hoặc cuộn để lật trang ngay"* cho phép bấm chuột/chạm, lăn chuột (sau `650ms` khóa quán tính trackpad) hoặc nhấn `Space`/`Enter`/`ArrowDown` để vào pha lật 3D ngay.
  - Nâng `RightTimelineRail` lên `z-[36]` để vẫn nhảy thẳng tới bất kỳ cảnh nào bất cứ lúc nào và tạm khóa `useSceneStepper` trong khi bìa đang hiển thị.

## [1.3.3] - 2026-12-13

### Changed
- Bỏ nhãn và dòng nhạc nền lặp lại trong phần chi tiết cảnh (v1.3.3) (`[FEAT-012]`).

## [1.3.2] - 2026-12-13

### Fixed
- Sửa lỗi build GitHub Actions do next/font/google crash bằng self-hosted .woff2 (v1.3.2) (`[BUG-011]`).

## [1.3.1] - 2026-12-13

### Added
- Triển khai Dòng Chảy Sử Việt lên GitHub Pages qua GitHub Actions và hỗ trợ subpath basePath (v1.3.1) (`[FEAT-010]`).
- Tiện ích `withBasePath()` (`src/lib/assetPath.ts`) kết hợp `NEXT_PUBLIC_BASE_PATH` trong `next.config.mjs` cho toàn bộ ảnh nền (`56` cảnh), chân dung (`32` avatar `EntityAvatar`), bản đồ địa hình (`TerritoryEvolutionMap`) và `7` bản nhạc Lyria (`AdaptiveAudioEngine`).

### Changed
- Đồng bộ `package-lock.json` lên `1.3.1` phục vụ `npm ci` trên GitHub Actions và cập nhật liên kết bản live trong `README.md` (`[FEAT-010]`).

## [1.3.0] - 2026-12-13

### Changed
- Thay thế toàn bộ nhạc nền tổng hợp bằng **7 bản nhạc độc lập sáng tác từ Google Lyria** qua `gemini-api music` (`44.1 kHz` stereo `192 kbps` MP3, chuẩn hóa `-16 LUFS` 2 lượt và nối vòng lặp `qsin` seamless) ([FEAT-009]):
  - **6 bản `lyria-3.5` khí nhạc dân tộc Việt Nam + dàn dây điện ảnh (`100%` không lời):** `ambient-guong-chung.mp3` (*Gương Chung Cổ Sử* cho `scene-01` *Lời Tựa* & `scene-56` *Tổng Kết*) và 5 bản riêng cho 5 Thời đại (`era-1-thuong-co.mp3`, `era-2-bac-thuoc.mp3`, `era-3-tu-chu.mp3`, `era-4-phan-tranh.mp3`, `era-5-can-kim.mp3`).
  - **1 bản `lyria-3-clip-preview` sử thi điện ảnh hiện đại:** `battle-heroic.mp3` (*Trống Trận Hào Hùng*) cho 6 Đại chiến.
  - Kiểm định không ca từ bằng `gemini-api analyze`, cách ly an toàn `7` tệp `.wav` cũ vào thư mục cách ly theo `Rule v2:R15 Zero-RM`, cập nhật `AdaptiveAudioEngine` (`mood` khởi đầu `'ambient'` & nạp trước `'era-1'`), `test_historical_integrity.py`, và `e2e_prototype_verify.py`.

## [1.2.0] - 2026-12-13

### Added
- Thiết kế trọn bộ **32 avatar chân dung khắc gỗ & thủy mặc thuần Việt** (`512×512 .webp` tại `public/images/avatars/`) cho toàn bộ `32` hồ sơ nhân vật trong `HISTORICAL_ENTITIES` từ Kinh Dương Vương đến Phan Đình Phùng ([FEAT-008]):
  - Phục trang thuần Việt theo từng triều đại (gồm 2 khung đôi *Kinh Dương Vương & Lạc Long Quân* và *Hai Bà Trưng*), đồng bộ bảng màu giấy dó `#FAF7F0` / tối `#111318` / son đỏ `#9B1C1C`.
  - Tạo thành phần `EntityAvatar` tích hợp tại **3 vị trí**: nút *Hồ sơ* trên từng cảnh (`28px`, giữ nguyên chiều cao `reading-panel`), hộp thoại `EntityDetailDrawer` (`88px`), và bổ sung tab **Danh nhân (32)** tìm kiếm không dấu trong hộp thoại `Mục lục` (`TopChronicleBar`).
  - Bổ sung kiểm định `test_avatars_32_unique_and_valid_on_disk` trong `tests/test_historical_integrity.py` và bài kiểm tra Playwright tải ảnh thật + tab Danh nhân trong `tests/e2e_prototype_verify.py`.

## [1.1.1] - 2026-12-13

### Changed
- Nâng cấp hiệu ứng lật trang sách cổ thư 3D sang **2 mặt (`Front` / `Back`) nhịp điện ảnh chậm sâu `2.200ms`** đồng nhất cả Desktop & Mobile (`EraPageFlipOverlay`, `globals.css`, [FEAT-007]):
  - Kéo dài pha đọc bìa và tóm tắt lên `950ms` (`10%–53%`) trước khi lật sâu `0° → ±168°` (`1.030ms`) qua góc `90°` để lộ mặt sau tờ giấy dó mờ họa tiết cùng vệt sáng sống gấp thuần GPU (`transform` + `opacity`).
  - Nâng độ dài tiếng lật giấy Web Audio lên `~0,55s` ấm dày hơn (`AdaptiveAudioEngine.playPageTurn`), phát ngay tại thời điểm chuyển Thời đại khi đang bật nhạc.

## [1.1.0] - 2026-12-13

### Added
- Hiệu ứng lật trang sách cổ thư 3D thuần GPU (`60fps`, `~680ms` trên Desktop / `~540ms` trên Mobile) khi chuyển giữa 5 Thời đại (`EraPageFlipOverlay`, [FEAT-006]):
  - Tự phân biệt chiều tiến (`forward`, gập quanh gáy trái) và chiều lùi (`backward`, gập quanh gáy phải) cho mọi thao tác đổi Thời đại qua `useSceneStepper` (`onEraTransition`).
  - Hiển thị tờ giấy dó mang số La Mã, tên Thời đại đích, niên đại, phạm vi chương và dấu triện son đỏ `Sử Lược`; thích ứng cả hai chế độ Sáng/Tối và tự tắt khi bật `prefers-reduced-motion: reduce`.
  - Hỗ trợ ngắt mượt khi bấm liên tiếp và tổng hợp tiếng sột soạt lật giấy dịu nhẹ qua Web Audio (`AdaptiveAudioEngine.playPageTurn`) khi người dùng đang bật nhạc nền.

## [1.0.1] - 2026-12-13

### Fixed
- Khắc phục triệt để lỗi lọt chữ và bảng biểu khỏi khung nhìn dọc trên desktop (`1440×900` & `1280×720`) xuyên suốt `56` cảnh ([BUG-005]):
  - Chuẩn hóa chiều cao `.scene-stage` (`calc(100dvh - 120px)`) và khoảng đệm dọc `ChronicleExperience` (`md:py-3.5`), bổ sung vùng cuộn nội bộ giới hạn chiều cao `md:max-h-[calc(100dvh-152px)]` cho `reading-panel` và Epilogue.
  - Bổ sung hộp cuộn nội bộ (`data-allow-inner-scroll="true"`, `md:max-h-[235px]..[285px]`) cho danh sách 17 triều đại trong `DynastyTimelineChart` và thu gọn kích thước tối đa biểu đồ `BattleTacticalStage` / bản đồ `TerritoryEvolutionMap` trên desktop mà vẫn giữ chạm `>= 44px` trên Mobile.
  - Nâng cấp `useSceneStepper` (`isInnerScrollTarget`) chỉ giữ cuộn nội bộ khi phần tử thực sự tràn và chưa chạm biên cuộn trên/dưới, không chặn chuyển cảnh ở các hộp vừa khít màn hình.

## [1.0.0] - 2026-12-13

### Added
- Phủ trọn **100% 53 chương** nguyên tác *Việt Nam Sử Lược* của Trần Trọng Kim (`56` phân cảnh xuyên suốt 5 Thời đại, *Lời Tựa* `tr. 3` đến *Tổng Kết* `tr. 237`, loại trừ tuyệt đối phụ lục `1945–1995` tại `tr. 245–252`) với `56/56` trích dẫn nguyên văn khớp PDF nguồn ([FEAT-004]).
- Sinh mới `47` tranh khắc gỗ / thủy mặc độc bản chuẩn `.webp` `1280×720` tại `public/images/eras/` (đạt `56/56` phân cảnh có ảnh độc bản không trùng lặp, giữ nguyên `9` tranh `.png` giai đoạn Prototype) ([FEAT-004]).
- Bộ máy âm thanh `AdaptiveAudioEngine` đa luồng Lazy-Decode Equal-Power Crossfade (`1,8s`) cùng `5` bản nhạc chủ đề stereo seamless-loop riêng biệt cho 5 Thời đại (`era-1-thuong-co.wav` .. `era-5-can-kim.wav`) và nhịp trống trận `battle-heroic.wav` cho 6 đại chiến ([FEAT-004]).
- Điều hướng phân tầng 5 Thời đại (`EraSwitcherBar`), chuyển tiếp liền mạch liên Thời đại (`useSceneStepper` & `useActiveScene`), thanh `RightTimelineRail` gọn theo Thời đại (chống tràn `100dvh`), nút chuyển Thời đại cuối cảnh (`next-era-cta`), và ô tìm kiếm không dấu toàn bộ 56 cảnh trong `Mục lục` (`TopChronicleBar`) ([FEAT-004]).
- Mở rộng **8 mốc Bản đồ cương vực** trên nền địa hình cổ (`TerritoryEvolutionMap`), **6 Lược đồ chiến thuật kiểu Hình 2** (`bach-dang-938`, `nhu-nguyet-1077`, `bach-dang-1288`, `chi-lang-1427`, `rach-gam-1785`, `ngoc-hoi-dong-da-1789` trong `BattleTacticalStage`), **Biểu đồ Triều đại tới năm 1902** qua 4 nhóm thời kỳ (`DynastyTimelineChart`), và **30 hồ sơ danh nhân** (`HISTORICAL_ENTITIES`) ([FEAT-004]).
- Kiểm soát chiều cao Mobile (`390×844`, `DPR=2`) của Thời đại V (`17` cảnh) dưới ngưỡng `16.384px` của Chromium Skia (`capture_visual_qa.py --strict`), nâng cấp bộ test `tests/test_historical_integrity.py` & `tests/e2e_prototype_verify.py` ([FEAT-004]).

### Changed
- Mở khóa toàn bộ 5 Thời đại (`status: 'active'`) trong `src/data/works/viet-nam-su-luoc/manifest.ts` và chuẩn hóa hợp đồng TypeScript `EraId`, `AudioMood`, `MapStageId`, `BattleId` trong `types.ts` ([FEAT-004]).
- Cập nhật `README.md`, `PROJECT_CONTEXT/scaffolding_receipt.md`, `memory/projects/active.md` và checkpoint `~/.ag-contexts/dong-chay-su-viet/context.json` cho bản phát hành `v1.0.0` ([FEAT-004]).

## [0.2.1] - 2026-12-13

### Added
- Chuẩn hóa toàn diện dự án dong-chay-su-viet theo tiêu chuẩn AG 4 lớp (R02 §5, R22, R45, R47) (`[FEAT-003]`).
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
