# BẢNG TỔNG HỢP LỖI & TÍNH NĂNG MỚI (BUG & FEATURE REGISTRY SCHEMA V3.1)
## Hệ Thống / Dự Án: dong-chay-su-viet

> 📌 **Quy tắc Quản trị Vòng đời Sản phẩm (Rule v2:R45 [T3-QA] / GEMINI.md §1.8):**
> 1. Ghi nhận lỗi trước bước sửa mã nguồn đầu tiên (`OPEN` / `CONTAINED`) và chỉ chuyển sang `VERIFIED_CLOSED` khi có biên lai thực chứng `VerificationReceipt v1` (`exit_code == 0` khớp `worktree_source_digest`).
> 2. Sử dụng chung một chuỗi STT tăng dần liên tục: mã `BUG-xxx` cho sửa lỗi và `FEAT-xxx` cho tính năng mới.
> 3. Cập nhật đồng bộ song hành 100% giữa 2 tệp: `docs/BUG_FIX_REGISTRY.md` và `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md`. Tuyệt đối không dùng symlink.

---

## 📊 1. THỐNG KÊ TỔNG QUAN

* **Tổng số sự cố & tính năng ghi nhận:** 2
* **Đang xử lý (`OPEN`):** 0
* **Đã phong tỏa an toàn (`CONTAINED`):** 0
* **Đã sửa, chờ kiểm chứng (`FIXED_PENDING_VERIFY`):** 0
* **Lịch sử kế thừa chưa thẩm tra (`UNVERIFIED_HISTORICAL`):** 0
* **Đã xác minh hoàn tất (`VERIFIED_CLOSED`):** 2
* **Mở lại sau đóng (`REOPENED`):** 0

---

## 📋 2. MA TRẬN THEO DÕI SỰ CỐ & TÍNH NĂNG (SCHEMA V3.1 — 14 TRƯỜNG BẮT BUỘC)

| STT | Mã định danh | Ngày ghi nhận | Commit Link | Phân hệ ảnh hưởng | Tiêu đề tóm tắt | Hiện tượng / Bối cảnh | Mức độ | Trạng thái RCA | Giải pháp & Build | Trạng thái kỹ thuật | Biên lai xác minh | Rủi ro tồn dư | Ngày đóng & Người duyệt |
|:---:|:---:|:---:|:---:|:---:|---|---|:---:|:---:|---|:---:|---|---|:---:|
| 1 | `FEAT-001` | 2026-12-12 | `PENDING_COMMIT` | Prototype Giai đoạn 1 (Next.js + SVG + Audio) | Xây dựng Prototype Scrollytelling Dòng Chảy Sử Việt (Thời đại I & III) | Khởi tạo mới website triển lãm sử học 100dvh theo nguyên tác Việt Nam Sử Lược (tr. 2-237) gồm 10 phân cảnh, bản đồ cương vực SVG, biểu đồ triều đại, sơ đồ trận Bạch Đằng, 3 tranh khắc gỗ/thủy mặc và nhạc nền thích ứng | N/A | N/A | Hoàn thiện Next.js 15 Static Export, DESIGN.md Editorial Heritage, 10 phân cảnh khớp trích dẫn PDF gốc tr. 3-236, 3 tranh nghệ thuật, 2 bản nhạc stereo crossfade 1.8s, 3 module SVG tương tác và vượt qua đủ 6 Verification Gates | `VERIFIED_CLOSED` | `RCPT-20261212T082102Z-FEAT-001-4641fd34` (exit=0, src=`0ae5a705`, cmd: `/Users/khuonganvu/.ag-venv/bin/python3 -c <br>import subprocess, sys<br>cmds = [<br> ["python3", "/Users/khuonganvu/Projects/_agents/scripts/ag_lint.py", "--check-scaffold", "/Users/khuonganvu/Projects/dong-chay-su-viet", "--profile", "webapp", "--require-version-md"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "-m", "pytest", "/Users/khuonganvu/Projects/dong-chay-su-viet/tests/test_historical_integrity.py", "-v"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/_agents/skills/web-design-craft/scripts/audit_web_antislop.py", "/Users/khuonganvu/Projects/dong-chay-su-viet/out", "--strict"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/_agents/skills/web-design-craft/scripts/capture_visual_qa.py", "http://127.0.0.1:3088", "--out-dir", "/tmp/dcsv_visual_qa", "--strict"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/dong-chay-su-viet/tests/e2e_prototype_verify.py"],<br>]<br>for c in cmds:<br> r = subprocess.run(c)<br> if r.returncode != 0:<br> sys.exit(r.returncode)<br>`) — 6/6 Verification Gates PASS (ag_lint scaffold 0 errors, pytest 4/4, next build static export, audit_web_antislop floor=0 reflex=0, capture_visual_qa --strict PASS, e2e_prototype_verify PASS) | Chưa mở khóa 3 Thời đại còn lại ở Giai đoạn 2 (ngoài phạm vi Prototype) | 2026-12-12 — BSCKII. Vũ Khương An |
| 2 | `FEAT-002` | 2026-12-12 | `PENDING_COMMIT` | Nâng cấp v0.2.0: Snap-step + Timeline phải + 6 tranh nền + Bản đồ địa hình + Lược đồ Hình 2 | Nâng cấp trải nghiệm v0.2.0 (Chuyển cảnh 1 nấc, 10 tranh nền, Bản đồ địa hình VN & Lược đồ Hình 2) | Bác sĩ góp ý nâng cấp 4 điểm từ v0.1.0: lăn chuột chuyển dứt khoát 1 cảnh + Timeline phải, bổ sung 6 tranh nền cho cảnh 3/4/6/7/9/10, bản đồ địa hình VN chuẩn chữ S có Hoàng Sa/Trường Sa và lược đồ chiến thuật kiểu Hình 2 giữ bảng màu web | N/A | N/A | Hoàn thiện useSceneStepper 1-nấc 650ms, RightTimelineRail 10 mốc năm, sinh đủ 6 tranh nền (10/10 cảnh), bản đồ địa hình cổ VN kết hợp Vector SVG chống đè nhãn và lược đồ quân sự Bắc Bộ kiểu Hình 2 chuẩn màu Editorial Heritage | `VERIFIED_CLOSED` | `RCPT-20261212T084710Z-FEAT-002-babef2bf` (exit=0, src=`2208de05`, cmd: `/Users/khuonganvu/.ag-venv/bin/python3 -c <br>import subprocess, sys<br>cmds = [<br> ["python3", "/Users/khuonganvu/Projects/_agents/scripts/ag_lint.py", "--check-scaffold", "/Users/khuonganvu/Projects/dong-chay-su-viet", "--profile", "webapp", "--require-version-md"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "-m", "pytest", "/Users/khuonganvu/Projects/dong-chay-su-viet/tests/test_historical_integrity.py", "-v"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/_agents/skills/web-design-craft/scripts/audit_web_antislop.py", "/Users/khuonganvu/Projects/dong-chay-su-viet/out", "--strict", "--json-out", "/tmp/dcsv_antislop_v020.json"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/_agents/skills/web-design-craft/scripts/capture_visual_qa.py", "http://127.0.0.1:3088", "--out-dir", "/tmp/dcsv_visual_qa_v020", "--strict"],<br> ["/Users/khuonganvu/.ag-venv/bin/python3", "/Users/khuonganvu/Projects/dong-chay-su-viet/tests/e2e_prototype_verify.py"],<br>]<br>for c in cmds:<br> r = subprocess.run(c)<br> if r.returncode != 0:<br> sys.exit(r.returncode)<br>`) — 6/6 Verification Gates PASS (ag_lint scaffold 0 lỗi, pytest 4/4, next build static export, audit_web_antislop floor=0 reflex=0, capture_visual_qa --strict PASS, e2e_prototype_verify PASS) | Chưa mở khóa 3 Thời đại còn lại ở Giai đoạn 2 | 2026-12-12 — BSCKII. Vũ Khương An |

---

### 📖 Hướng Dẫn Điền Chuẩn Schema v3.1:
* **Mức độ (Severity):** `P0 - Critical` \| `P1 - High` \| `P2 - Medium` \| `P3 - Low` \| `N/A` (Dành cho `FEAT`).
* **Trạng thái RCA:** `VERIFIED_ROOT_CAUSE` \| `HYPOTHESIS_PENDING_VERIFY` \| `UNVERIFIED_ROOT_CAUSE` \| `N/A`.
* **Trạng thái kỹ thuật:** `OPEN` \| `CONTAINED` \| `FIXED_PENDING_VERIFY` \| `VERIFIED_CLOSED` \| `REOPENED` \| `UNVERIFIED_HISTORICAL`.
* **Biên lai xác minh:** BẮT BUỘC có `VerificationReceipt v1` (`RCPT-...`, `exit=0`, khớp `worktree_source_digest`) trước khi đặt `VERIFIED_CLOSED`.
* **Ngày đóng & Người duyệt:** `PENDING` khi đang mở; `YYYY-MM-DD — BSCKII. Vũ Khương An` khi đóng.
