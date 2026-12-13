# BẢNG MA TRẬN PHÂN LOẠI TỆP TIN DỰ ÁN (FILE CLASSIFICATION MATRIX)
**Dự án:** Dòng Chảy Sử Việt (`dong-chay-su-viet`)  
**Phiên bản:** 1.1 (Chuẩn hóa AG R02/R45/R47 — 2026-12-13)  
**Tiêu chuẩn tham khảo:** ISO 15489-1:2016 Records Management (§8.3 Business Classification System & §9.4 Classification and Indexing)  
**Căn cứ pháp lý bảo vệ dữ liệu:** Luật Khám bệnh, chữa bệnh số 15/2023/QH15, Luật Bảo vệ Dữ liệu Cá nhân số 91/2025/QH15, Nghị định số 356/2025/NĐ-CP

---

## 📊 1. MA TRẬN PHÂN LOẠI TỆP TIN (FILE TAXONOMY MATRIX)

| Mã Nhóm | Phân Loại Nghiệp Vụ | Định Dạng Cho Phép | Thư Mục Bắt Buộc | Điểm Đến Lưu Trữ & Chính Sách Git | Mức Độ Bảo Mật & Quyền Hạn |
|:---:|---|---|---|---|:---:|
| **CLS-01** | **Mã nguồn & Scripts** | `.ts`, `.tsx`, `.css`, `.mjs`, `.py`, `.json` | `src/`, `scripts/`, `tests/` | `CODE_REPOSITORY` — Git Versioned | Công khai / Nội bộ |
| **CLS-02** | **Đặc tả & Kiến trúc dự án** | `.md`, `.json`, `.yaml` | `PROJECT_CONTEXT/`, `docs/`, `DESIGN.md` | `CODE_REPOSITORY` — Git Versioned (SSoT Brain) | Nội bộ (Internal) |
| **CLS-03** | **Quy tắc nội bộ dự án** | `AGENTS.md` | Thư mục gốc (`project_root/`) | `CODE_REPOSITORY` — Git Versioned (Tự nạp tự động) | Nội bộ (Internal) |
| **CLS-04** | **Tài nguyên tĩnh đa phương tiện** | `.png`, `.svg`, `.wav`, `.mp3` | `public/images/`, `public/audio/` | `CODE_REPOSITORY` — Git Versioned | Công khai (Public Web Asset) |
| **CLS-05** | **Sản phẩm build & phụ thuộc** | `node_modules/`, `.next/`, `out/` | Bị loại trừ trong `.gitignore` | `LOCAL_SANDBOX` — Không commit Git | Tạm thời (Generated) |
| **CLS-06** | **Sổ theo dõi sự cố, Tính năng & Lịch sử phiên bản** | `.md` | `docs/BUG_FIX_REGISTRY.md`, `PROJECT_CONTEXT/BANG_TONG_HOP_LOI_VA_KHAC_PHUC.md` & `version.md` | `CODE_REPOSITORY` — Git Versioned theo Rule `v2:R45 [T3-QA]` & `v2:R47 [T3-DEV]` | Nội bộ (Internal) |

---

## 🔒 2. CHÍNH SÁCH BẢO VỆ DỮ LIỆU & ZERO-PHI
1. Dự án là triển lãm sử học công cộng, tuyệt đối không lưu trữ dữ liệu định danh cá nhân (Zero-PHI), không sử dụng thông tin bệnh nhân hay API key bí mật.
2. Toàn bộ dữ liệu lịch sử phải truy vết được số chương/trang trong nguyên tác *Việt Nam Sử Lược* (`tr. 2–237`).

---

## 🚫 3. QUY ĐỊNH VỀ TỆP TIN Ở THƯ MỤC GỐC (ROOT HYGIENE)
* Thư mục gốc chỉ chứa các tệp quản trị và cấu hình chuẩn: `AGENTS.md`, `README.md`, `DESIGN.md`, `version.md`, `.gitignore`, `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`, `next-env.d.ts`.
* Cấm tạo các tệp nghiệp vụ, file dữ liệu tạm thời nằm rải rác ở thư mục gốc.
