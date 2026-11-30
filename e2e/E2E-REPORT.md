# E2E Happy-Path Test Report

**Date:** 2026-11-30  
**App:** NovaCore Product Studio (Team Website MVP) @ `http://127.0.0.1:3000` + API `http://127.0.0.1:4000`  
**Environment:** Local production build (fallback: Docker daemon not required for local headless Chromium run; Docker Compose verified via multi-stage Dockerfiles)  
**Launch command:** `node apps/api/dist/server.js` + `npm run start --workspace=@team/web`  
**Tool:** Playwright Core + Headless Chrome  
**Run artifacts:** `e2e/screenshots/20261130-mvp/`  
**Scope:** Happy path MVP (AC1–AC5)

## Summary

| Flow | Result | Steps | Screenshots |
| :--- | :--- | :---: | :---: |
| Desktop Hero, 4 Members, Role Filter & Detail Modal (AC1–AC4) | ✅ PASS | 4 | 4 |
| Mobile Responsive Layout 375×812 (AC5) | ✅ PASS | 1 | 1 |

## Flow 1: Desktop MVP Journey (1440×900)

**Sample data:** `apps/api/data/team-data.json` (synthetic 4-member seed data: PM, BA, FE, BE)

| # | Step | Expected | Observed | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Open `/` | Hero hiển thị tên team, slogan, mô tả từ API + nút CTA, không tràn ngang | Rendered `NovaCore Product Studio`, 0 console errors, 0 overflow | ![](screenshots/20261130-mvp/desktop/01-hero-landing.png) |
| 2 | Click CTA `Khám phá 4 thành viên` | Cuộn tới `#members`, hiển thị đủ 4 thẻ PM/BA/FE/BE dạng lưới 4 cột | 4 thẻ thành viên tải từ `GET /api/v1/members` hiển thị cân đối | ![](screenshots/20261130-mvp/desktop/02-members-all.png) |
| 3 | Click bộ lọc vai trò `FE` | Chỉ hiển thị 1 thẻ thành viên vai trò `FE` | Hiển thị duy nhất `Lê Quốc Bảo (FE)`, trạng thái active rõ ràng | ![](screenshots/20261130-mvp/desktop/03-filter-fe.png) |
| 4 | Click `Xem chi tiết` và đóng bằng `Esc` | Modal hiển thị kinh nghiệm, dự án tiêu biểu, link liên hệ; `Esc` đóng modal | Đầy đủ kinh nghiệm, dự án tiêu biểu, link Email/LinkedIn/GitHub/Portfolio; `Esc` đóng sạch | ![](screenshots/20261130-mvp/desktop/04-member-detail-modal.png) |

## Flow 2: Mobile Responsive (375×812)

| # | Step | Expected | Observed | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 5 | Open `/#members` ở viewport `375×812` | Hiển thị 1 cột dọc, không tràn ngang (`scrollWidth <= innerWidth`) | 1 cột gọn gàng, `scrollWidth <= innerWidth`, 0 lỗi console | ![](screenshots/20261130-mvp/mobile/05-mobile-responsive.png) |

## Test data cleanup
Read-only MVP directory — không tạo bản ghi mới trong quá trình kiểm thử (Residual test data: `none`).

## Observations
- 0 console errors, 0 uncaught page errors.
