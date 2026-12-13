# Biên Lai Nghiệm Thu Bộ Khung Dự Án (Scaffolding Receipt)
**Hệ thống / Dự án:** Dòng Chảy Sử Việt (`dong-chay-su-viet`)  
**Thời gian thiết lập & cập nhật:** 2026-12-13  
**Quy chuẩn áp dụng:** Rule `v2:R02 §5` · Rule `v2:R22` · Rule `v2:R45 [T3-QA]` (Schema v3.1) · Rule `v2:R47 [T3-DEV]` · `Scaffold-Schema: v2.2`  
**Profile:** `webapp` (Rule v2:R47)  
**Mã định danh dự án:** `proj_b1cb5ea4c2f03ce6` (`OWNED_ENFORCED`)  
**Trạng thái kiểm duyệt:** `VERIFIED_READY`  
**Chủ quản & Thẩm quyền duyệt:** BSCKII. Vũ Khương An

---

## 📊 BẢNG TRA CỨU MÃ BĂM TOÀN VẸN (SHA-256 INTEGRITY MANIFEST)

| Tệp tin quản trị & Chuyên môn | Kích thước | Mã băm SHA-256 xác thực |
|---|---|---|
| `AGENTS.md` | `10491` bytes | `78272d2017a536a65b11d067bdfabef76401c41c3c3ce457c5665e9c5b1620be` |
| `README.md` | `5783` bytes | `57c2a05f868b3900a0bea1fa90323f15810a44f14de1d0f4079396f436df23fb` |
| `.gitignore` | `225` bytes | `3bff8c6d19e800de4ac7d6b7945594dcdc16a2541b32b95449b1ad0dde0768fe` |
| `DESIGN.md` | `3569` bytes | `3c53b3022889bf50580fdf56fbc73c4a9d624b44d33ca5c9422037ba928efcef` |
| `package.json` | `571` bytes | `4e44e62c2ef33386be8d629b2f2068ffa5d2aa6f53368b4726c82607387c90b9` |
| `PROJECT_CONTEXT/CONTEXT.md` | `2995` bytes | `10851e164dce0deaca405dc9ac657319e0cc2ef7ea3f2f41145f8175b39dae8a` |
| `PROJECT_CONTEXT/file_classification_matrix.md` | `2976` bytes | `14937a3c159eaec186ee0a44818d0c21dcaebf461e60b22b31ed6d2a3988a6fe` |
| `version.md`, `docs/BUG_FIX_REGISTRY.md`, `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md` | Đồng bộ tự động | Xác thực qua `project_registry_gate.py verify` |

---

## 🛡️ KẾT QUẢ KIỂM TOÁN TỰ ĐỘNG (L1 & L2 QUALITY GATES — v1.0.0)
1. **`ag_lint.py --check-scaffold` (`--profile webapp --require-version-md`):** Đạt chuẩn `Rule v2:R47` (`0` lỗi, `0` cảnh báo).
2. **Đồng bộ hạ tầng 4 lớp (`sync_system_infra_to_projects.py --check` & `ag_lint.py --check project-registries`):** `AGENTS.md` khớp 100% `Time-Anchor: 12/12/2026` (`43` Always-On · `28` On-Demand · `15` Workflows), đạt `PASS=26, FAIL=0` (`0` lỗi thuộc `dong-chay-su-viet`).
3. **Dual SSoT Registry & Hook Chaining Dispatcher R45:** Khớp 100% SHA-256 giữa `docs/BUG_FIX_REGISTRY.md` và `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md` (không dùng symlink), phân loại `OWNED_ENFORCED` (`proj_b1cb5ea4c2f03ce6`), cài đặt cặp Git Hooks `pre-commit` & `commit-msg`, và ghi nhận `FEAT-001` (`604bbab`), `FEAT-002` (`bcc9dfd`), `FEAT-003` (`43d8036`), `FEAT-004` (`v1.0.0`).
4. **7 Cổng Kiểm Định v1.0.0 (`G1–G7`):** `pytest` `7/7` PASS (`56` phân cảnh phủ trọn `53` chương `tr. 3–237`, `56` tranh độc bản, `6` WAV stereo, `32` danh nhân, `8` mốc bản đồ, `6` đại chiến, biểu đồ tới `1902`), `next build` xuất tĩnh `out/`, `audit_web_antislop --strict` (`floor=0, reflex=0`), `capture_visual_qa --strict` (`0px` tràn, `broken_img=0`, `wcag_fail=0`), và `e2e_prototype_verify.py` (`Era V mobile = 15.212px < 16.384px`) đạt `PASS`.
5. **Strict Zero-PHI Guard:** Loại trừ `.ag_registry_state/`, `test-results/`, `screenshots/*.png`, `data/raw/`, `02_DuLieu_Tho/` khỏi Git; toàn bộ trích dẫn bám sát nguyên tác *Việt Nam Sử Lược* (`tr. 3–237`) theo Luật BVDLCN `91/2025/QH15` và Nghị định `356/2025/NĐ-CP`.
