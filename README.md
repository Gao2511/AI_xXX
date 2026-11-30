# Website Giới Thiệu Team (PM, BA, FE, BE)

Ứng dụng web giới thiệu thông tin tổng quan của đội ngũ **4 thành viên (`PM`, `BA`, `FE`, `BE`)** và hồ sơ chi tiết từng người, với dữ liệu động được quản lý qua Backend REST API và kiểm tra kiểu nghiêm ngặt (TypeScript `strict: true` + Zod).

- **Repository:** https://github.com/Gao2511/AI_xXX
- **GitHub Project:** https://github.com/users/Gao2511/projects/2
- **Quy trình phát triển:** `open-sdlc-skills` (`/product-define` → `/architect-design` → `/pm-sprint-delivery` → `/engineer-implement` → `/qa-e2e-test`)

## Tài liệu SDLC

| Giai đoạn | Tài liệu |
| :--- | :--- |
| User Story gốc | [user-story-team-website.md](user-story-team-website.md) |
| Stage 1 — SRS & PRD | [docs/product/team-website-srs.md](docs/product/team-website-srs.md) |
| Stage 2 — Architecture Design | [docs/architecture/team-website.md](docs/architecture/team-website.md) |
| Stage 3 — Sprint Delivery Plan | [docs/pm/sprint-1-team-website.md](docs/pm/sprint-1-team-website.md) |
| Stage 8 — E2E Report | [e2e/E2E-REPORT.md](e2e/E2E-REPORT.md) |

## Kiến trúc Monorepo

- `packages/contracts`: Single Source of Truth bằng **Zod + TypeScript** (schemas, typed API client, dữ liệu seed chuẩn cho 4 vai trò `PM`, `BA`, `FE`, `BE`).
- `apps/api`: **Fastify** REST API (Node 22 LTS, ESM) phục vụ `GET /healthz`, `GET /api/v1/team`, `GET /api/v1/members?role=...`, `GET /api/v1/members/:id`.
- `apps/web`: **Next.js 15 + React 19 + Tailwind CSS** hiển thị Hero/About + CTA, danh sách 4 thẻ thành viên, bộ lọc vai trò (`All`, `PM`, `BA`, `FE`, `BE`), Modal hồ sơ chi tiết, trạng thái Loading/Error/Retry và Responsive Desktop/Mobile.

## Chạy nhanh (Quickstart)

### Chạy local bằng npm
```bash
npm install
npm run typecheck
npm test
npm run dev:api   # http://localhost:4000
npm run dev:web   # http://localhost:3000
```

### Chạy bằng Docker Compose
```bash
docker compose up --build
# Frontend: http://localhost:3000
# Backend:  http://localhost:4000/api/v1/members
```
