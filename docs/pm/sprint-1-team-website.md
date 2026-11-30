# Sprint Plan & GitHub Project Sync Record: Sprint 2026-W49

**Date:** 2026-11-30  
**Target Repository:** https://github.com/Gao2511/AI_xXX  
**Target GitHub Project:** https://github.com/users/Gao2511/projects/2 (`AI_Xxx`)  
**Methodology:** `open-sdlc-skills` (`/pm-sprint-delivery`, `_shared/labels.md`, `_shared/estimates.md`, `_shared/verification.md`)

---

## 1. Umbrella Issue & Release Verification

- **Sprint Umbrella:** [#11 — Sprint 2026-W49: Ship Website giới thiệu Team (PM, BA, FE, BE) MVP](https://github.com/Gao2511/AI_xXX/issues/11) (`epic`, `sprint`, `role:PM`)
- **Release Verification Ticket:** [#10 — Release verification: next release (opened 2026-11-30)](https://github.com/Gao2511/AI_xXX/issues/10) (`epic`, `release`)

---

## 2. Danh sách GitHub Issues đã đồng bộ lên GitHub Project #2

| Issue | Title | Phase / Priority | Size | Estimate (h) | Iteration | Timeline (Start → Target) | Role | Labels |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| [#11](https://github.com/Gao2511/AI_xXX/issues/11) | Sprint 2026-W49: Ship Website giới thiệu Team (PM, BA, FE, BE) MVP | Umbrella / `P0` | `L` | 32 | Iteration | `2026-11-30` → `2026-12-07` | PM | `epic`, `sprint`, `role:PM` |
| [#1](https://github.com/Gao2511/AI_xXX/issues/1) | [Contract] Định nghĩa Typed API Contract & Seed Data cho 4 thành viên (PM, BA, FE, BE) | Phase 1 / `P0` | `S` | 3 | Iteration | `2026-11-30` → `2026-12-01` | BA, BE | `enhancement`, `product`, `phase-1-flow`, `size:S`, `role:BA`, `role:BE` |
| [#2](https://github.com/Gao2511/AI_xXX/issues/2) | [BE] Xây dựng Backend REST API phục vụ thông tin Team & Thành viên | Phase 1 / `P0` | `M` | 7 | Iteration | `2026-12-01` → `2026-12-03` | BE | `enhancement`, `product`, `phase-1-flow`, `size:M`, `role:BE` |
| [#3](https://github.com/Gao2511/AI_xXX/issues/3) | [FE] Xây dựng Hero / About Section & Khung giao diện Responsive | Phase 1 / `P0` | `S` | 4 | Iteration | `2026-12-01` → `2026-12-02` | FE | `enhancement`, `product`, `phase-1-flow`, `size:S`, `role:FE`, `needs-verification` |
| [#4](https://github.com/Gao2511/AI_xXX/issues/4) | [FE] Xây dựng danh sách 4 thẻ thành viên & Bộ lọc vai trò (All, PM, BA, FE, BE) | Phase 1 / `P0` | `M` | 7 | Iteration | `2026-12-01` → `2026-12-04` | FE | `enhancement`, `product`, `phase-1-flow`, `size:M`, `role:FE`, `needs-verification` |
| [#5](https://github.com/Gao2511/AI_xXX/issues/5) | [FE] Xây dựng xem hồ sơ chi tiết thành viên & Trạng thái Loading/Error | Phase 1 / `P0` | `M` | 7 | Iteration | `2026-12-03` → `2026-12-05` | FE | `enhancement`, `product`, `phase-1-flow`, `size:M`, `role:FE`, `needs-verification` |
| [#6](https://github.com/Gao2511/AI_xXX/issues/6) | [Integration/QA] Tích hợp Docker Compose, kiểm thử Responsive & E2E Flow | Phase 1 / `P0` | `S` | 4 | Iteration | `2026-12-05` → `2026-12-06` | PM, FE, BE | `ci`, `phase-1-flow`, `size:S`, `role:PM`, `role:FE`, `role:BE`, `needs-verification` |
| [#10](https://github.com/Gao2511/AI_xXX/issues/10) | Release verification: next release (opened 2026-11-30) | Verification / `P0` | `S` | 2 | Iteration | `2026-12-05` → `2026-12-07` | QA / PM | `epic`, `release` |
| [#7](https://github.com/Gao2511/AI_xXX/issues/7) | [P1] Form gửi tin nhắn liên hệ trực tiếp trên website | Phase 2 / `P1` | `M` | 6 | Iteration 2 | `2026-12-13` → `2026-12-18` | BA, FE, BE | `enhancement`, `product`, `phase-2-optimize`, `size:M`, `role:BA`, `role:FE`, `role:BE` |
| [#8](https://github.com/Gao2511/AI_xXX/issues/8) | [P1] Mục Dự án tiêu biểu của Team (Team Showcase) | Phase 2 / `P1` | `M` | 6 | Iteration 2 | `2026-12-13` → `2026-12-20` | BA, FE, BE | `enhancement`, `product`, `phase-2-optimize`, `size:M`, `role:BA`, `role:FE`, `role:BE` |
| [#9](https://github.com/Gao2511/AI_xXX/issues/9) | [P2] Trang quản trị (Admin CMS) quản lý hồ sơ thành viên | Later / `P2` | `L` | 16 | Iteration 3 | `2026-12-27` → `2027-01-08` | PM, BE, FE | `enhancement`, `product`, `phase-2-optimize`, `size:L`, `role:PM`, `role:BE`, `role:FE` |

---

## 3. Critical Path & Verification

- **Critical Path:** `#1 → #4 → #5 → #6` (`#2` và `#3` chạy song song sau `#1`).
- **Verification Rows (`#10`):** `#3`, `#4`, `#5`, `#6` mang nhãn `needs-verification` và có dòng kiểm chứng tập trung trên [#10](https://github.com/Gao2511/AI_xXX/issues/10).
- **Open Questions (`Q1`–`Q5`):** Đã chốt 5/5 theo mặc định (`⏭ default accepted` bởi `@Gao2511`, `2026-11-30`), đã gỡ toàn bộ nhãn `needs-decision` trên `#1`, `#2`, `#5`, `#8`. SRS & Architecture đã chuyển sang trạng thái `accepted`, sẵn sàng triển khai từ [#1](https://github.com/Gao2511/AI_xXX/issues/1).
