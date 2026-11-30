# Design: Team Website MVP (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Stack:** TypeScript 5.x (Node 22 LTS, ESM) + Next.js 15 / React 19 / Tailwind CSS + OpenAPI 3.1 / Zod + Docker Compose  
**Source PRD/SRS:** [team-website-srs.md](../product/team-website-srs.md)  
**Skills applied:** `open-sdlc-skills` (`/architect-design`)

---

## 1. Problem

Xây dựng kiến trúc kỹ thuật gọn nhẹ, kiểm tra kiểu nghiêm ngặt (strictly typed) cho website giới thiệu team 4 thành viên (`PM`, `BA`, `FE`, `BE`), tách biệt rõ Frontend hiển thị và Backend API quản lý dữ liệu thành viên, cho phép FE và BE phát triển song song ngay từ ngày đầu thông qua contract dùng chung.

---

## 2. Design (Kiến trúc tổng thể)

```mermaid
flowchart LR
    Visitor["Visitor (Desktop / Mobile Browser)"]
    Web["Web Frontend\nNext.js + React + Tailwind\n(TypeScript strict)"]
    API["Team API Service\nNode LTS + Fastify/Hono\n(TypeScript strict + Zod)"]
    Store["Seed / JSON or SQLite Store\n(Backend Data Layer)"]

    Visitor -->|"HTTPS"| Web
    Web -->|"GET /api/v1/team\nGET /api/v1/members?role=\nGET /api/v1/members/:slug"| API
    API -->|"Read / Filter"| Store
```

### Components
1. **`packages/contracts`** — Nguồn chân lý duy nhất (Single Source of Truth) định nghĩa Zod schemas, TypeScript types và đặc tả OpenAPI cho `TeamOverview`, `TeamMemberSummary`, `TeamMemberDetail`, `RoleEnum`, `ApiError`.
2. **`apps/api`** — Backend REST API phục vụ dữ liệu động của team và 4 thành viên; validate mọi tham số đầu vào (`role`, `slug`) bằng Zod, trả mã lỗi chuẩn (`400`, `404`, `500`), đọc từ repository interface (MVP dùng file JSON/SQLite seed, dễ nâng cấp lên PostgreSQL khi có Admin ở P2).
3. **`apps/web`** — Web Frontend Next.js + React + Tailwind CSS, dùng typed API client parse response bằng Zod schemas từ `packages/contracts` (không dùng `as SomeType`), xử lý loading skeleton, error fallback với Retry, role filter và modal/route xem chi tiết.

### Data Flow & Failure Paths
- **Happy Path:** Trình duyệt tải `apps/web` → gọi `GET /api/v1/team` và `GET /api/v1/members` → parse qua Zod → render Hero + 4 thẻ thành viên → người dùng bấm filter `PM|BA|FE|BE` (gọi `GET /api/v1/members?role=...` hoặc lọc đồng bộ) → bấm **Xem chi tiết** → gọi `GET /api/v1/members/:slug` → mở Modal/Drawer.
- **Failure Paths:**
  - `role` query sai giá trị → API trả `400 Bad Request` (`{ code: "INVALID_ROLE", message }`).
  - `slug` không tồn tại → API trả `404 Not Found` (`{ code: "MEMBER_NOT_FOUND", message }`), FE hiển thị thông báo thân thiện và nút quay lại danh sách.
  - Network/Timeout/5xx → FE bắt lỗi trong API client, hiển thị error card + nút **Thử lại** mà không crash trang.
  - Ảnh đại diện lỗi (`onError`) → FE tự chuyển sang avatar initials theo vai trò.

---

## 3. Language Choices

| Component | Language | Why this one | Type gate in CI |
| :--- | :--- | :--- | :--- |
| `packages/contracts` | TypeScript | Chia sẻ trực tiếp schema Zod và kiểu dữ liệu giữa FE và BE, triệt tiêu lệch schema (schema drift). | `tsc --noEmit` (`strict: true`, `noUncheckedIndexedAccess: true`) |
| `apps/web` | TypeScript | Bắt buộc cho trình duyệt (Next.js + React + Tailwind). | `tsc --noEmit` |
| `apps/api` | TypeScript | Backend IO-bound nhẹ (BFF/directory read-only) chia sẻ trực tiếp kiểu với Frontend; giữ hệ thống 1 ngôn ngữ duy nhất để giảm chi phí build/CI cho team 4 người. | `tsc --noEmit` |

---

## 4. Contracts (Hợp đồng giao tiếp API)

**Source of truth:** `packages/contracts/src/team.schema.ts` (Zod → export TypeScript types + sinh OpenAPI JSON).

### Endpoints
| Method | Endpoint | Query / Path Params | Success Response | Error Responses |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | — | `200 { status: "ok" }` | — |
| `GET` | `/api/v1/team` | — | `200 { data: TeamOverview }` | `500 ApiError` |
| `GET` | `/api/v1/members` | `role?: "PM" \| "BA" \| "FE" \| "BE"` | `200 { data: TeamMemberSummary[], meta: { total: number } }` | `400 ApiError`, `500 ApiError` |
| `GET` | `/api/v1/members/:slug` | `slug: string` | `200 { data: TeamMemberDetail }` | `404 ApiError`, `500 ApiError` |

### Error Envelope
```json
{
  "error": {
    "code": "INVALID_ROLE | MEMBER_NOT_FOUND | INTERNAL_ERROR",
    "message": "Thông báo lỗi dễ hiểu, không lộ stack trace"
  }
}
```

---

## 5. Deployment Shape

- `apps/api/Dockerfile` & `apps/web/Dockerfile` (multi-stage Node 22 Alpine).
- `docker-compose.yml` chạy đồng thời `api` (port `4000`) và `web` (port `3000`) cho local dev và môi trường kiểm thử E2E.
- Cấu hình qua biến môi trường: `PORT`, `NEXT_PUBLIC_API_BASE_URL`, `DATA_SOURCE_PATH` (không hardcode URL hay secret vào image).

---

## 6. Test Strategy (Thiết kế kiểm thử trước khi code)

| Component | Unit Tests | Contract / Integration Tests | E2E Tests |
| :--- | :--- | :--- | :--- |
| `packages/contracts` | Vitest: validate schema hợp lệ/không hợp lệ (thiếu `fullName`, sai enum `role`, sai format `email`). | Snapshot/schema validation khớp giữa fixture API và FE parser. | — |
| `apps/api` | Vitest: service lọc thành viên theo `role`, tra cứu theo `slug`, xử lý seed data. | Supertest/Fastify inject test đủ 4 endpoint (`200`, `400`, `404`, CORS, health). | Chạy container thật qua Docker Compose. |
| `apps/web` | Vitest + React Testing Library: Hero CTA, MemberCard render đủ 5 trường, RoleFilter đổi trạng thái active, MemberDetailModal mở/đóng `Esc`, Loading/Error/Retry, fallback avatar. | MSW / mock HTTP ở biên API client nhưng parse bằng Zod contract thật. | Playwright E2E (Desktop `1440×900` + Mobile `375×812`): mở trang → bấm CTA → lọc `PM/BA/FE/BE/All` → mở chi tiết thành viên → kiểm tra link liên hệ + chụp screenshot bằng chứng. |

---

## 7. Delivery Slices (Cắt lát triển khai song song — Contract-first)

| Slice | Tên công việc | Loại | Vai trò | Acceptance Criterion chính |
| :--- | :--- | :--- | :--- | :--- |
| **S0** | **Contract & Repo Scaffold** (`packages/contracts` + seed schema + CI `tsc --noEmit`) | Contract-first | BE + FE | Zod schemas, API contract, 4-member fixture và CI typecheck chạy xanh. |
| **S1** | **Backend Team & Members API** (`apps/api` + seed data 4 thành viên + API tests) | Vertical slice | BE | 4 endpoint hoạt động, trả đủ 4 thành viên `PM/BA/FE/BE`, test `200/400/404` xanh. |
| **S2** | **Frontend Hero / About Section & Layout Shell** | Vertical slice | FE | Hero hiển thị dữ liệu từ `/api/v1/team`, CTA cuộn mượt tới `#members`, responsive chuẩn. |
| **S3** | **Frontend Team Members Grid & Role Filter** | Vertical slice | FE | Render 4 thẻ đủ trường AC2, lọc `All/PM/BA/FE/BE` chính xác, responsive 2–4 cột / 1 cột. |
| **S4** | **Frontend Member Detail Modal/View & Contact Links** | Vertical slice | FE | Nhấn thẻ mở đầy đủ kinh nghiệm, dự án tiêu biểu, link `mailto:`/LinkedIn/GitHub; đóng bằng nút/`Esc`. |
| **S5** | **Loading/Error Resilience, Docker Compose & E2E Proof** | Hardening & QA | FE + BE + QA | Skeleton loading, error + Retry khi API lỗi, không vỡ layout, Playwright E2E xanh + screenshots. |

### Dependency Chain (Đường găng)
- `S0 → { S1, S2, S3, S4 }` (sau khi `S0` merge, BE làm `S1` song song hoàn toàn với FE làm `S2`, `S3`, `S4` bằng typed client + fixture).
- `S1 + S2 + S3 + S4 → S5` (tích hợp end-to-end thật và kiểm thử E2E/Responsive).
- Chuỗi dài nhất: **3 mắt xích** (`S0 → S3 → S5`) — đạt chuẩn ≤ 3 links của `/architect-design`.

---

## 8. Deviations from the Default Stack

1. **OpenAPI + Zod thay vì Protobuf/gRPC + grpc-gateway:** Hệ thống chỉ có 3 endpoint REST read-only và dùng chung TypeScript giữa `apps/web` và `apps/api`. Dùng `packages/contracts` (Zod + OpenAPI) giữ nguyên nguyên tắc *single source of truth + runtime boundary parsing + zero hand-cast*, đồng thời loại bỏ chi phí sinh mã protobuf không cần thiết cho MVP. Nếu ở quy mô 10x phát sinh service Go/Python riêng, chuyển biên giới sang `.proto` + `grpc-gateway`.

---

## 9. Rejected Alternatives

1. **Hardcode dữ liệu 4 thành viên ngay trong Next.js (Static JSON trong FE):** Bị loại vì vi phạm trực tiếp yêu cầu nghiệp vụ (AC4: dữ liệu phải lấy từ Backend API để dễ cập nhật).
2. **Backend viết bằng Go + PostgreSQL ngay ở MVP:** Quá nặng cho 4 bản ghi read-only trong Sprint 1 và tăng thêm 1 build/CI lane. Repository interface trong `apps/api` cho phép chuyển sang PostgreSQL (hoặc Go service) ở giai đoạn P2 khi có Admin CRUD mà không đổi API contract.
