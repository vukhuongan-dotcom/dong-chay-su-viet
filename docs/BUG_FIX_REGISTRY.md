# BẢNG TỔNG HỢP LỖI & TÍNH NĂNG MỚI (BUG & FEATURE REGISTRY SCHEMA V3.1)
## Hệ Thống / Dự Án: dong-chay-su-viet

> 📌 **Quy tắc Quản trị Vòng đời Sản phẩm (Rule v2:R45 [T3-QA] / GEMINI.md §1.8):**
> 1. Ghi nhận lỗi trước bước sửa mã nguồn đầu tiên (`OPEN` / `CONTAINED`) và chỉ chuyển sang `VERIFIED_CLOSED` khi có biên lai thực chứng `VerificationReceipt v1` (`exit_code == 0` khớp `worktree_source_digest`).
> 2. Sử dụng chung một chuỗi STT tăng dần liên tục: mã `BUG-xxx` cho sửa lỗi và `FEAT-xxx` cho tính năng mới.
> 3. Cập nhật đồng bộ song hành 100% giữa 2 tệp: `docs/BUG_FIX_REGISTRY.md` và `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md`. Tuyệt đối không dùng symlink.

---

## 📊 1. THỐNG KÊ TỔNG QUAN

* **Tổng số sự cố & tính năng ghi nhận:** 0
* **Đang xử lý (`OPEN`):** 0
* **Đã phong tỏa an toàn (`CONTAINED`):** 0
* **Đã sửa, chờ kiểm chứng (`FIXED_PENDING_VERIFY`):** 0
* **Lịch sử kế thừa chưa thẩm tra (`UNVERIFIED_HISTORICAL`):** 0
* **Đã xác minh hoàn tất (`VERIFIED_CLOSED`):** 0
* **Mở lại sau đóng (`REOPENED`):** 0

---

## 📋 2. MA TRẬN THEO DÕI SỰ CỐ & TÍNH NĂNG (SCHEMA V3.1 — 14 TRƯỜNG BẮT BUỘC)

| STT | Mã định danh | Ngày ghi nhận | Commit Link | Phân hệ ảnh hưởng | Tiêu đề tóm tắt | Hiện tượng / Bối cảnh | Mức độ | Trạng thái RCA | Giải pháp & Build | Trạng thái kỹ thuật | Biên lai xác minh | Rủi ro tồn dư | Ngày đóng & Người duyệt |
|:---:|:---:|:---:|:---:|:---:|---|---|:---:|:---:|---|:---:|---|---|:---:|

---

### 📖 Hướng Dẫn Điền Chuẩn Schema v3.1:
* **Mức độ (Severity):** `P0 - Critical` \| `P1 - High` \| `P2 - Medium` \| `P3 - Low` \| `N/A` (Dành cho `FEAT`).
* **Trạng thái RCA:** `VERIFIED_ROOT_CAUSE` \| `HYPOTHESIS_PENDING_VERIFY` \| `UNVERIFIED_ROOT_CAUSE` \| `N/A`.
* **Trạng thái kỹ thuật:** `OPEN` \| `CONTAINED` \| `FIXED_PENDING_VERIFY` \| `VERIFIED_CLOSED` \| `REOPENED` \| `UNVERIFIED_HISTORICAL`.
* **Biên lai xác minh:** BẮT BUỘC có `VerificationReceipt v1` (`RCPT-...`, `exit=0`, khớp `worktree_source_digest`) trước khi đặt `VERIFIED_CLOSED`.
* **Ngày đóng & Người duyệt:** `PENDING` khi đang mở; `YYYY-MM-DD — BSCKII. Vũ Khương An` khi đóng.
