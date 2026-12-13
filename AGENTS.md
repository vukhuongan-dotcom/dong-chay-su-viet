# AGENTS.md — QUY CHUẨN KỸ THUẬT & QUY TẮC NỘI BỘ DỰ ÁN
> 📌 **Nguyên tắc nạp quy tắc tự động:** Tệp này được Antigravity tự động phát hiện và nạp khi hoạt động bên trong thư mục dự án `dong-chay-su-viet`. Tệp áp dụng cho thư mục gốc và toàn bộ các thư mục con của dự án.  
> ⚖️ **Thứ tự ưu tiên bất biến:** Mọi quy tắc trong tệp này thuộc cấp độ Cục bộ Dự án (Local Project Rules). Nếu có bất kỳ xung đột nào với Bộ Quy tắc Toàn cục của Antigravity (`rules.md` Tầng 1–5: Approval Gate `v2:R01`, Rule Auto-Audit Gate `v2:R02`, Local-First `v2:R03`, Performance Policy Tầng 4, Runtime Primitives Tầng 5), **quy tắc toàn cục luôn có giá trị tối thượng**.

---

## 0.1 QUY CHUẨN VIẾT PLAN CHUẨN V3 & TỰ ĐỘNG KẾ THỪA THAY ĐỔI HỆ THỐNG (RULE v2:R02 & v2:R24.3–R24.4)
1. **Đặt tên file Plan có ngữ cảnh & Không tạo file dư thừa (`Rule v2:R24.1–R24.2`):**
   - Chỉ tạo duy nhất 01 file kế hoạch: `plan_<noi_dung_ngan_gon>.md` (ví dụ: `plan_deploy_v2.md`, `plan_fix_bug_123.md`) với `RequestFeedback: true, UserFacing: true`.
   - Tuyệt đối cấm tạo file `implementation_plan.md` dưới bất kỳ hình thức nào.
2. **Cấu trúc Hình Tháp Ngược & Khuyến Nghị Mô Hình ở Vị Trí Thứ 3 (`C1–C4` — `Rule v2:R24.3` / `GEMINI.md §0.1`):**
   - **`C1` — `## 1. Đề Xuất Tổng Thể (Executive Proposal)`:** Bắt buộc có Callout `> [!IMPORTANT]` nêu giải pháp cốt lõi (BLUF), mục tiêu và phạm vi ngay dưới `# H1`.
   - **`C2` — `## 2. Việc Cần Quyết Định (Decisions Required)`:** Bắt buộc có Callout `> [!WARNING]` và/hoặc bảng chốt phương án cần Bác sĩ phê duyệt ngay đầu Plan.
   - **`C3` — Vị trí thứ 3 ngay sau Quyết định (`## 3. Khuyến Nghị Mô Hình Thực Thi (Execution Model Recommendation)`):** Đặt duy nhất 01 mục khuyến nghị mô hình ngay sau `## 2.` (hoặc `### 🤖 Khuyến Nghị Mô Hình Thực Thi` ở cuối `## 2.`), chọn đúng **1 trong 5 cấu hình nội sinh chuẩn** theo Antigravity `v2.36.0` (ngừng `Argon` từ `30/11/2026`):
     * 🚀 `Orchestrator (Neon)` (`gemini-pro-orchestrator-neon`) — **mặc định khuyến nghị hàng đầu** (`Neon Planner` + `Hydrogen Executor`, cấu hình tại `Settings > Models > Orchestrator Settings` mặc định `High` hoặc hover `Orchestrator`) cho đa số feature, sửa lỗi, refactor đa tệp, Web y tế, Web UI đơn lẻ, script `1–2` tệp, pipeline tài liệu/nhiều công cụ.
     * 🎯 `Orchestrator (Carbon)` (`gemini-pro-orchestrator`) — điều phối 2 Pha chuyên sâu (`Carbon Planner` + `Hydrogen Executor`, kèm phanh an toàn lần 2 `enter_plan_mode`) cho đại phẫu kiến trúc liên dự án, bảo mật/`WAL+CAS`, DB/Git/VPS, RCA đa lớp, `/swarm`.
     * 💠 `Gemini 4 Neon (Extra/XHigh/High/Medium/Low)` — **model đơn mặc định** (ngữ cảnh tối đa `512K` tokens, rẻ hơn `Carbon` `32%` ở mức `High`, tỷ lệ ảo giác thấp nhất; nhãn `Extra` trên App tương ứng `xhigh` trên CLI) cho đọc y văn dài, bài báo/phản biện NCKH, soạn `.docx` NĐ 30/ISO, `.pptx` OpenXML, Typst/PDF, `.xlsx`, refactor đa tệp 1 luồng.
     * 💎 `Gemini 4 Carbon (High/Medium/Low)` — suy luận sâu nhất 1 luồng xuyên suốt cho thiết kế hệ thống mới, điều kiện tranh chấp (`race conditions`), di trú đa repo, pháp lý VBQPPL, toán thống kê sinh tồn phức tạp.
     * 🧪 `Gemini 4 Hydrogen (Extra/XHigh/High/Medium/Low)` — `Low–High` cho lập trình/bảo trì tốc độ cao không cần pha Plan riêng (boilerplate, khử trùng lặp, unit test hàm đã rõ đặc tả, skill `ralph-test`, worker `/swarm`); `Extra/XHigh` cho thuật toán biên khó, kiểm toán chéo độc lập, soi điểm mù Paul–Elder (`adhd`, `grill-me`).
   - **`C4` — `## 4..N. Chi Tiết 1..K — ...`:** Đánh số tuần tự các mục `Chi Tiết 1..K — <Tiêu đề>` ngay sau mục Khuyến nghị Mô hình (hoặc `## 3..N` nếu mục mô hình là H3 cuối phần 2), khối cuối gồm 2 mục Paul–Elder & `Verification Gates`.
3. **Cấm Tuyệt Đối Model Bên Thứ 3 (`C5` — `Rule v2:R24.4`):** Tuyệt đối không đề xuất/nhắc model bên thứ 3 (`Claude`, `Opus`, `Sonnet`, `Haiku`, `GPT-OSS`, `GPT-4`, `GPT-5`, `ChatGPT`, `Anthropic`, `OpenAI`) trong mục khuyến nghị mô hình của Plan; kiểm chứng tự động qua `ag_lint.py --check brain`.
4. **Tự Động Lan Truyền Thay Đổi Luật & Hạ Tầng Hệ Thống Đủ 4 Lớp (`Rule v2:R02 §5`):** Mọi thay đổi mang tính hệ thống của Antigravity (`rules.md`, `GEMINI.md`, `AGENTS.md`, `skills`/`workflows`, chuẩn Plan/bảo mật) tự động có hiệu lực xuôi chiều cho toàn bộ dự án đang hoạt động tính từ thời điểm ban hành (`Time-Anchor` trong `PROJECT_CONTEXT/infra_manifest.json`, đồng bộ đủ 4 lớp: SSoT toàn cục, `18` `OWNED_ENFORCED` + dự án Drive khai báo, Day-0 + `memory/`, và mirror `~/.claude/` qua L1 `ag_lint.py` & L2 `sync_system_infra_to_projects.py`; giữ nguyên các tài liệu/artifact lịch sử đã đóng băng trừ khi có yêu cầu riêng).
5. **Hạ Tầng Skill – Workflow Chuẩn (`Time-Anchor: 13/12/2026` — Neo `PROJECT_CONTEXT/infra_manifest.json`):** Hệ thống vận hành tinh gọn gồm **`43` Always-On Skills · `29` On-Demand Skills** (`skills/_on_demand/`, bật/tắt 1s qua `python3 "$AGENTS_ROOT/scripts/manage_on_demand_skill.py" enable|disable <ten>`) **· `15` Workflows**. Định tuyến hợp nhất bắt buộc: văn bản NĐ 30/DOCX/XLSX (`vanphong-pro`), xuất & xử lý PDF (`pdf-toolkit`), quy trình ISO/Typst (`iso_procedure_generator`), slide học thuật/Marp/ca lâm sàng (`pptx-generation`) & deck VIP (`ppt-master`), bài báo/abstract y khoa (`medical-academic-writing`), quy chuẩn đặt tên & `CONTEXT.md` (`context-doc`), quản trị Drive (`folder-template`), Fanpage (`fb-content-planner`), pháp lý & trích dẫn (`tu-van-phap-luat`), nhân sự/thống kê khoa (`ptdtt-manager`), kiểm thử trình duyệt (`ralph-test`), checkpoint/bàn giao (`handoff`), thẩm mỹ web chống AI-slop + pixel WCAG QA (`web-design-craft`), sáng kiến BVBD (`/bvbd-sang-kien`).

---

## 1. MỤC TIÊU & PHẠM VI DỰ ÁN
* **Tên dự án:** Dòng Chảy Sử Việt (`dong-chay-su-viet`)
* **Mục tiêu cốt lõi:** Xây dựng triển lãm sử học tương tác Scrollytelling `100dvh` (*Editorial Heritage* — Track 2) trên nền nguyên tác *Việt Nam Sử Lược* của Trần Trọng Kim (`tr. 2–237`), kết hợp bản đồ cương vực SVG, biểu đồ triều đại, sơ đồ chiến thuật trận đánh, tranh khắc gỗ/thủy mặc và nhạc nền thích ứng.
* **Ranh giới sử liệu bất biến:** Toàn bộ trích dẫn và mốc sử liệu ở Giai đoạn 1–2 bám sát nguyên tác *Việt Nam Sử Lược* (`tr. 2–237`, đến mốc ~1902), tuyệt đối loại bỏ phụ lục Niên biểu `1945–1995` của bản số hóa năm 2001 (`tr. 245–252`).
* **Công nghệ chủ đạo:** Next.js (App Router, `output: 'export'`), TypeScript, TailwindCSS v4 (`@theme` + Vanilla CSS Tokens `DESIGN.md`), Web Audio API, Lucide SVG Icons, `pytest` + Playwright Visual QA 2 lớp (`web-design-craft`).
* **Chủ quản & Thẩm quyền duyệt:** BSCKII. Vũ Khương An

---

## 2. QUY CHUẨN LƯU TRỮ & PHÂN LOẠI FILE
1. **Tuân thủ Bảng Ma Trận Phân Loại Tệp Tin (`PROJECT_CONTEXT/file_classification_matrix.md`):**
   - Mọi tệp tin tạo mới trong dự án bắt buộc nằm trong đúng thư mục được quy định (`src/`, `tests/`, `scripts/`, `public/`, `docs/`, `PROJECT_CONTEXT/`).
   - Cấm tạo tệp nghiệp vụ hoặc dữ liệu tạm rải rác ở thư mục gốc.
2. **Quy chuẩn đặt tên file & thư mục:**
   - Tuân thủ `context-doc`: `snake_case` cho scripts/tests Python và `kebab-case` hoặc PascalCase chuẩn Next.js cho web modules/components.
3. **Chuẩn giao diện & QA 2 lớp (`web-design-craft` + `60fps-animation`):**
   - Chữ Việt đủ dấu (`Newsreader`, `Be Vietnam Pro`, `JetBrains Mono`), `tabular-nums` cho niên đại/bảng số, Light Giấy Dó (`#FAF7F0`) và Dark Mực Đêm (`#111318`).
   - Đạt `floor=0` trên `audit_web_antislop.py --strict` và `0px` tràn ngang / đạt WCAG pixel-contrast trên `capture_visual_qa.py --strict` (1440×900 & 390×844 × Light/Dark).

---

## 3. CHÍNH SÁCH BẢO MẬT & BẢO VỆ DỮ LIỆU CÁ NHÂN (STRICT ZERO-PHI)
1. **Tuân thủ pháp luật:** Tuân thủ Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.
2. **Tuyệt đối không lưu dữ liệu cá nhân người dùng hoặc thông tin nhạy cảm (Zero-PHI):** Website chỉ lưu tiến độ cảnh xem dở cục bộ trên trình duyệt (`localStorage`), không thu thập dữ liệu định danh, không gửi telemetry ra ngoài.
3. **Bảo vệ mã khóa & Bí mật hệ thống:** Tuyệt đối cấm commit API keys, mật khẩu, file `.env` vào repository.

---

## 4. QUY CHUẨN GHI NHẬN SỰ CỐ, TÍNH NĂNG MỚI & PHIÊN BẢN SẢN PHẨM (RULE v2:R45 [T3-QA] & v2:R47 [T3-DEV])
1. **Vòng đời ghi nhận 2 giai đoạn (`S1 Mở lỗi/tính năng` $\rightarrow$ `S2 Nghiệm thu đóng`):**
   - **Giai đoạn `S1`:** Mở `BUG-xxx`/`FEAT-xxx` ở `OPEN` qua `python3 ~/Projects/_agents/scripts/project_registry_gate.py record --repo-root . --payload-stdin` trước khi chỉnh sửa mã nguồn.
   - **Giai đoạn `S2`:** Chạy `python3 ~/Projects/_agents/scripts/project_registry_gate.py run-verify-cmd --repo-root . --bug-id <ID> --scope "<phạm vi>" -- <lệnh test>` (`exit_code == 0`) trước khi chuyển sang `VERIFIED_CLOSED` và ghi `version.md`.
2. **Giao dịch đa tệp `WAL + CAS` đồng bộ song hành 2 tệp SSoT (Không dùng symlink):**
   - `docs/BUG_FIX_REGISTRY.md`
   - `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md`
3. **Duy trì `version.md`:** Tuân thủ Keep a Changelog 1.1.0 & SemVer 2.0.0 (`0.y.z` ở giai đoạn khởi đầu).

---

## 5. QUY TẮC XEM TRƯỚC & TRIỂN KHAI (GITHUB PAGES-FIRST)
1. **Không mở bản cục bộ trên trình duyệt:** Dự án đã xuất bản trực tuyến chính thức tại `https://vukhuongan-dotcom.github.io/dong-chay-su-viet/`. Tuyệt đối **không mở Chrome vào `http://127.0.0.1:3088` / `localhost`** và **không giữ máy chủ tĩnh cục bộ chạy nền** sau khi xong việc.
2. **Phạm vi dùng server cục bộ (chỉ nội bộ QA):** Nếu cần chạy kiểm thử tự động headless (`capture_visual_qa.py`, `e2e_prototype_verify.py`), chỉ khởi chạy server cục bộ tạm thời trong phạm vi lệnh kiểm thử và **tắt ngay sau khi kiểm định hoàn tất**.
3. **Xem trước chính thức:** Mọi thao tác mở trình duyệt cho người dùng xem thành quả (nếu có) chỉ dùng liên kết GitHub Pages `https://vukhuongan-dotcom.github.io/dong-chay-su-viet/` sau khi workflow `deploy.yml` hoàn tất.
