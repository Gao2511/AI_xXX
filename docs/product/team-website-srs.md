# SRS & PRD: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Owner:** Stakeholder / BA / PM  
**Source:** [user-story-team-website.md](../../user-story-team-website.md)  
**Skills applied:** `open-sdlc-skills` (`/product-define`, `_shared/labels.md`, `_shared/estimates.md`)

---

## 1. Problem (Bài toán & Bối cảnh)

- **Ai đang gặp vấn đề:** Đối tác, khách hàng tiềm năng và nhà tuyển dụng muốn đánh giá nhanh năng lực thực tế của đội ngũ 4 thành viên (`PM`, `BA`, `FE`, `BE`) và tìm đúng người để liên hệ hợp tác.
- **Hiện trạng & chi phí:** Hiện tại chưa có một trang web tập trung, chuyên nghiệp giới thiệu tổng quan team và hồ sơ từng thành viên. Việc gửi CV rời rạc hoặc giới thiệu thủ công gây mất thời gian, thiếu nhất quán thương hiệu và khó cập nhật khi thông tin dự án/kỹ năng thay đổi.
- **Tại sao làm ngay (MVP):** Cần hoàn thiện một website giới thiệu gọn gàng, tải nhanh trên Desktop & Mobile với dữ liệu quản lý qua Backend API (không hardcode cứng trên FE) để làm nền tảng mở rộng các tính năng về sau (form liên hệ, portfolio dự án của team, trang quản trị).
- **Bằng chứng (Evidence):** Chưa có số liệu đo lường định lượng (giả định cần xác thực sau khi triển khai MVP bằng công cụ đo lường truy cập cơ bản).

---

## 2. Target User (Người dùng mục tiêu)

| Vai trò người dùng | Mục tiêu (Job-to-be-done) |
| :--- | :--- |
| **Đối tác / Khách hàng tiềm năng** | Nhanh chóng nắm được định hướng làm việc, năng lực từng vai trò (PM, BA, FE, BE) và dự án tiêu biểu để quyết định hợp tác. |
| **Nhà tuyển dụng** | Xem nhanh kỹ năng cốt lõi, kinh nghiệm và đường dẫn hồ sơ (LinkedIn, GitHub, Email) của từng thành viên. |
| **Thành viên Team (Nội bộ — giai đoạn sau)** | Cập nhật thông tin hồ sơ/kỹ năng qua dữ liệu Backend mà không phải sửa trực tiếp mã nguồn giao diện. |

---

## 3. Success Metrics (Chỉ số đo lường thành công)

| Metric | Baseline | Target (MVP) | Cách đo |
| :--- | :--- | :--- | :--- |
| **Tỷ lệ hoàn thành luồng xem hồ sơ chi tiết** | Unknown — instrument first | ≥ 60% phiên truy cập có tương tác xem ít nhất 1 hồ sơ chi tiết hoặc click CTA liên hệ | Event tracking / E2E funnel |
| **Thời gian tải trang lần đầu (LCP)** | Unknown — instrument first | ≤ 2.5s trên Desktop và Mobile (mạng 4G tiêu chuẩn) | Lighthouse / Web Vitals |
| **Độ ổn định hiển thị dữ liệu động** | N/A (xây mới) | 100% dữ liệu 4 thành viên tải từ Backend API; 0 lỗi vỡ layout khi API chậm hoặc lỗi (5xx/timeout) | Automated E2E + QA verification |

---

## 4. Software Requirements Specification (SRS)

### 4.1. Functional Requirements (Yêu cầu chức năng)

| Mã FR | Tên yêu cầu | Mô tả chi tiết | Map AC | Ưu tiên |
| :--- | :--- | :--- | :--- | :--- |
| **FR-01** | **Hero / About Section** | Hiển thị tên team, slogan, mô tả ngắn về định hướng làm việc và ít nhất 1 nút CTA cuộn mượt tới danh sách thành viên (`#members`) hoặc khu vực liên hệ (`#contact`). | AC1 | P0 (MVP) |
| **FR-02** | **Danh sách 4 thành viên** | Hiển thị 4 thẻ thành viên tương ứng 4 vai trò `PM`, `BA`, `FE`, `BE`. Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò, Bio ngắn, Danh sách kỹ năng nổi bật (Tags), nút/hành động **Xem chi tiết**. | AC2 | P0 (MVP) |
| **FR-03** | **Hồ sơ chi tiết thành viên** | Khi nhấn vào thẻ thành viên hoặc nút **Xem chi tiết**, hiển thị đầy đủ: kinh nghiệm làm việc, danh sách dự án tiêu biểu, và các link liên hệ (`Email`, `LinkedIn`, `GitHub`, `Portfolio` nếu có). | AC2 | P0 (MVP) |
| **FR-04** | **Lọc thành viên theo vai trò** | Cung cấp bộ lọc với 5 tùy chọn: `All`, `PM`, `BA`, `FE`, `BE`. Mặc định chọn `All`. Khi chọn vai trò cụ thể, chỉ hiển thị thành viên khớp vai trò đó và hiển thị trạng thái active của bộ lọc. | AC3 | P0 (MVP) |
| **FR-05** | **Backend API quản lý dữ liệu** | Cung cấp REST API trả về thông tin tổng quan team, danh sách thành viên (hỗ trợ filter theo `role`) và chi tiết 1 thành viên theo `id`/`slug`. Dữ liệu lưu ở lớp dữ liệu/seed phía Backend, không hardcode trên Frontend. | AC4 | P0 (MVP) |
| **FR-06** | **Xử lý trạng thái Loading & Error** | Frontend hiển thị skeleton/spinner khi đang gọi API; khi API lỗi/timeout/404 hiển thị thông báo lỗi thân thiện kèm nút **Thử lại (Retry)**, tuyệt đối không vỡ layout hay màn hình trắng. | AC4 | P0 (MVP) |
| **FR-07** | **Giao diện Responsive** | Tự động điều chỉnh bố cục: Desktop hiển thị lưới 2 hoặc 4 cột; Mobile (< 768px) hiển thị 1 cột, không tràn ngang (`overflow-x`), nút bấm/thẻ dễ thao tác cảm ứng. | AC5 | P0 (MVP) |

### 4.2. Non-Functional Requirements (Yêu cầu phi chức năng)

| Mã NFR | Hạng mục | Tiêu chí kiểm chứng |
| :--- | :--- | :--- |
| **NFR-01** | **Hiệu năng (Performance)** | Thời gian phản hồi API p95 < 300ms với dữ liệu 4 thành viên; điểm Lighthouse Performance ≥ 85 trên Mobile và ≥ 90 trên Desktop. |
| **NFR-02** | **Tương thích trình duyệt & thiết bị** | Hiển thị đúng trên Chrome, Edge, Safari phiên bản mới nhất; kiểm thử tối thiểu tại viewport `1440×900` (Desktop), `768×1024` (Tablet), `375×812` (Mobile). |
| **NFR-03** | **Khả năng bảo trì & tách biệt dữ liệu** | Mọi schema API được định nghĩa có kiểu rõ ràng (typed contract) và validate ở biên; cập nhật hồ sơ thành viên chỉ cần sửa nguồn dữ liệu Backend. |
| **NFR-04** | **Khả năng truy cập cơ bản (A11y)** | Ảnh đại diện có thuộc tính `alt` mô tả tên + vai trò; nút lọc và modal/drawer chi tiết hỗ trợ điều hướng bàn phím (`Tab`, `Enter`, `Esc`). |
| **NFR-05** | **An toàn dữ liệu công khai** | Chỉ trả về thông tin công khai đã duyệt; không lộ cấu trúc nội bộ/stack trace khi API trả lỗi `500`; validate tham số query `role` và path `slug`. |

### 4.3. Data Dictionary (Từ điển dữ liệu cốt lõi)

#### Entity 1: `TeamOverview`
| Trường | Kiểu dữ liệu | Bắt buộc | Mô tả |
| :--- | :--- | :---: | :--- |
| `name` | `string` | Có | Tên hiển thị của team |
| `slogan` | `string` | Có | Khẩu hiệu ngắn gọn |
| `description` | `string` | Có | Mô tả định hướng làm việc của nhóm |
| `contactEmail` | `string (email)` | Có | Email liên hệ chung của team |

#### Entity 2: `TeamMember`
| Trường | Kiểu dữ liệu | Bắt buộc | Mô tả |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Có | Định danh duy nhất |
| `slug` | `string` | Có | Đường dẫn thân thiện (vd: `nguyen-van-a-pm`) |
| `fullName` | `string` | Có | Họ và tên thành viên |
| `role` | `enum('PM','BA','FE','BE')` | Có | Vai trò trong team |
| `roleTitle` | `string` | Có | Chức danh hiển thị đầy đủ (vd: `Product / Project Manager`) |
| `avatarUrl` | `string (URL)` | Có | URL ảnh đại diện (FE có fallback chữ cái đầu nếu lỗi tải ảnh) |
| `shortBio` | `string` | Có | Giới thiệu ngắn hiển thị trên thẻ (tối đa ~200 ký tự) |
| `skills` | `string[]` | Có | Danh sách kỹ năng nổi bật (tối thiểu 1 tag) |
| `experiences` | `ExperienceItem[]` | Không | Kinh nghiệm làm việc (chức vụ, tổ chức, thời gian, mô tả) |
| `featuredProjects` | `ProjectItem[]` | Không | Các dự án tiêu biểu cá nhân (tên, vai trò, mô tả, link) |
| `links` | `{ email, linkedin?, github?, portfolio? }` | `email` bắt buộc | Thông tin liên hệ và portfolio |

---

## 5. MVP Scope — The Core Journey (Phạm vi MVP & User Stories P0)

**Hành trình cốt lõi (Core Journey — cũng là Happy Path cho `/qa-e2e-test`):**  
Khách truy cập mở trang chủ → đọc giới thiệu team ở Hero/About → bấm nút CTA cuộn xuống danh sách 4 thành viên tải từ Backend API → lọc thử theo vai trò (`PM`/`BA`/`FE`/`BE`/`All`) → nhấn **Xem chi tiết** một thành viên để xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (Email/LinkedIn/GitHub).

### US-01: Backend API cung cấp thông tin Team & Hồ sơ 4 thành viên
**Story:** As a Frontend application / API consumer, I want stable REST APIs serving team overview, member list (filterable by role), and member detail so that member data is managed dynamically without hardcoding on the UI.  
**Owner chính:** BE (`role:be`)  
**Priority:** P0 (MVP)  
**Acceptance criteria:**
- [ ] `GET /api/v1/team` trả về `200 OK` gồm `name`, `slogan`, `description`, `contactEmail`.
- [ ] `GET /api/v1/members` trả về `200 OK` danh sách đủ 4 thành viên (`PM`, `BA`, `FE`, `BE`) với đầy đủ trường tối thiểu (`id`, `slug`, `fullName`, `role`, `roleTitle`, `avatarUrl`, `shortBio`, `skills`).
- [ ] `GET /api/v1/members?role=FE` chỉ trả về thành viên có vai trò `FE`; truyền `role` không hợp lệ trả về `400 Bad Request` theo format lỗi chuẩn.
- [ ] `GET /api/v1/members/:slug` trả về `200 OK` đầy đủ thông tin chi tiết (`experiences`, `featuredProjects`, `links`); truyền `slug` không tồn tại trả về `404 Not Found`.
- [ ] Dữ liệu 4 thành viên được nạp từ seed data / nguồn dữ liệu Backend (có thể chỉnh sửa mà không cần sửa code Frontend).

### US-02: Hiển thị khu vực tổng quan Team (Hero / About Section)
**Story:** As a visitor (partner, client, or recruiter), I want to see the team name, slogan, working philosophy, and a clear CTA immediately on landing so that I understand who the team is and navigate quickly.  
**Owner chính:** FE (`role:fe`)  
**Priority:** P0 (MVP)  
**Acceptance criteria:**
- [ ] Khu vực Hero/About hiển thị tên team, slogan và mô tả ngắn lấy từ `GET /api/v1/team`.
- [ ] Nút CTA hiển thị rõ ràng phía trên màn hình đầu tiên (above the fold); khi nhấn sẽ cuộn mượt đến khu vực danh sách thành viên (`#members`) hoặc khu vực liên hệ (`#contact`).
- [ ] Bố cục gọn gàng, đọc tốt trên cả Desktop (`1440px`) và Mobile (`375px`).

### US-03: Hiển thị danh sách 4 thành viên & Lọc theo vai trò
**Story:** As a visitor, I want to browse all 4 team members and filter them by role (`All`, `PM`, `BA`, `FE`, `BE`) so that I can quickly identify the person matching my needs.  
**Owner chính:** FE (`role:fe`)  
**Priority:** P0 (MVP)  
**Acceptance criteria:**
- [ ] Mặc định (`All`) hiển thị đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) từ Backend API.
- [ ] Mỗi thẻ hiển thị tối thiểu: ảnh đại diện (có fallback nếu ảnh lỗi), họ tên, vai trò, bio ngắn, các skill tags và nút **Xem chi tiết**.
- [ ] Thanh lọc có đủ 5 lựa chọn `All`, `PM`, `BA`, `FE`, `BE`; lựa chọn đang kích hoạt có trạng thái highlight rõ ràng (`aria-pressed` hoặc `aria-selected`).
- [ ] Khi chọn 1 vai trò (ví dụ `BA`), danh sách chỉ hiển thị thành viên `BA`; chọn lại `All` hiển thị đủ 4 thành viên.

### US-04: Xem hồ sơ chi tiết thành viên & Liên hệ
**Story:** As a visitor, I want to open a member's full profile with experience, featured projects, and contact links so that I can evaluate their capabilities and reach out directly.  
**Owner chính:** FE (`role:fe`)  
**Priority:** P0 (MVP)  
**Acceptance criteria:**
- [ ] Nhấn vào thẻ thành viên hoặc nút **Xem chi tiết** gọi `GET /api/v1/members/:slug` và mở khung chi tiết (Modal/Drawer hoặc trang chi tiết).
- [ ] Khung chi tiết hiển thị đầy đủ: ảnh đại diện, họ tên, vai trò, bio, kỹ năng, kinh nghiệm làm việc, dự án tiêu biểu và link liên hệ (`Email`, `LinkedIn`, `GitHub` nếu có).
- [ ] Link `Email` sử dụng `mailto:`; link ngoài (`LinkedIn`, `GitHub`, `Portfolio`) mở tab mới với `rel="noopener noreferrer"`.
- [ ] Đóng khung chi tiết hoạt động bằng nút Close, click backdrop và phím `Esc`.

### US-05: Xử lý trạng thái Loading, Error & Tương thích đa thiết bị (Responsive)
**Story:** As a visitor on desktop or mobile (including slow or unstable connections), I want clean loading/error states and responsive grids so that the website never breaks layout or leaves me stuck.  
**Owner chính:** FE (`role:fe`)  
**Priority:** P0 (MVP)  
**Acceptance criteria:**
- [ ] Khi API danh sách hoặc chi tiết đang tải, giao diện hiển thị skeleton/loading indicator ổn định, không giật vỡ bố cục.
- [ ] Khi API trả lỗi `500` hoặc mất kết nối mạng, hiển thị thông báo lỗi thân thiện tiếng Việt và nút **Thử lại** giúp gọi lại API thành công khi mạng/server phục hồi.
- [ ] Ở viewport Desktop (`≥ 1024px`), danh sách thành viên hiển thị dạng lưới 2 hoặc 4 cột cân đối; ở Mobile (`375px`), hiển thị 1 cột, không xuất hiện thanh cuộn ngang (`scrollWidth <= innerWidth`).

---

## 6. Later Phases (Giai đoạn sau — P1 / P2)

| Story | Tên tính năng | Priority | Lý do dời sang giai đoạn sau |
| :--- | :--- | :---: | :--- |
| **US-06** | Form gửi tin nhắn liên hệ trực tiếp trên website | P1 | MVP đã có liên hệ nhanh qua link Email/LinkedIn/GitHub; form cần thêm chống spam & cấu hình SMTP/webhook. |
| **US-07** | Mục "Dự án tiêu biểu của Team" (Team Showcase) | P1 | MVP đã có dự án tiêu biểu trong hồ sơ từng thành viên; mục showcase chung của team tối ưu ở Sprint 2. |
| **US-08** | Trang quản trị (Admin) cập nhật hồ sơ thành viên | P2 | Yêu cầu thêm xác thực (Auth/RBAC) và upload ảnh; ở MVP cập nhật qua DB/seed data là đủ nhanh và an toàn. |

---

## 7. Out of Scope (Ngoài phạm vi MVP)

- **Đăng nhập / Tài khoản khách truy cập:** Website giới thiệu công khai, không cần authentication cho người xem.
- **Đa ngôn ngữ (i18n Việt/Anh):** Giữ một ngôn ngữ (tiếng Việt) cho MVP để tránh nhân đôi nội dung và kiểm thử.
- **CMS / Blog tin tức:** Không nằm trong mục tiêu giới thiệu năng lực cốt lõi của 4 thành viên.

---

## 8. Decided (Các quyết định đã chốt)

> Toàn bộ 5 câu hỏi mở (`Q1`–`Q5`) đã được Stakeholder (`@Gao2511`) xác nhận chấp nhận giá trị mặc định vào ngày `2026-11-30` (đồng bộ trên Umbrella [#11](https://github.com/Gao2511/AI_xXX/issues/11)).

| # | Câu hỏi | Quyết định chốt | Người duyệt | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| **Q1** | MVP có cần form gửi tin nhắn liên hệ trực tiếp không? | Chỉ hiển thị link Email (`mailto:`) / LinkedIn / GitHub ở MVP; form liên hệ chuyển sang P1 (`#7`). | `@Gao2511` | ⏭ default accepted |
| **Q2** | Có đưa mục **Dự án tiêu biểu của Team** vào MVP không? | Không — chuyển sang P1 (`#8`); MVP chỉ hiển thị dự án tiêu biểu trong hồ sơ chi tiết từng thành viên. | `@Gao2511` | ⏭ default accepted |
| **Q3** | MVP cập nhật hồ sơ thành viên qua trang Admin hay seed data / DB? | Cập nhật qua seed data / database phía Backend (`#2`); trang Admin chuyển sang P2 (`#9`). | `@Gao2511` | ⏭ default accepted |
| **Q4** | Hiển thị chi tiết thành viên (AC2) dạng Modal/Drawer hay trang riêng? | Modal/Drawer trên trang chính (hỗ trợ đóng bằng nút Close, backdrop và phím `Esc`). | `@Gao2511` | ⏭ default accepted |
| **Q5** | Dữ liệu 4 thành viên & ảnh đại diện fallback ở MVP? | Dùng bộ seed data mẫu chuẩn cho 4 vai trò (`PM`, `BA`, `FE`, `BE`) trước; fallback avatar dạng chữ cái viết tắt theo vai trò khi ảnh lỗi/thiếu. | `@Gao2511` | ⏭ default accepted |

---

## 9. Open Questions & Assumptions (Câu hỏi mở & Giả định)

- **Open questions (MVP Sprint 1):** Không còn câu hỏi mở (`0 open`).
- **Assumptions cần kiểm chứng sau khi phát hành MVP:**
  - Chưa có số liệu baseline về tỷ lệ xem hồ sơ chi tiết và LCP — cần gắn đo lường cơ bản / Lighthouse ở bước nghiệm thu (`#6`, `#10`).
  - Thông tin thật của 4 thành viên sẽ thay thế seed mẫu sau khi bàn giao MVP bằng cách cập nhật trực tiếp dữ liệu Backend mà không sửa mã Frontend.

---

## 10. Traceability Matrix (Ma trận truy vết yêu cầu)

| AC gốc | Functional / Non-Functional Req | User Story | Vai trò chịu trách nhiệm |
| :--- | :--- | :--- | :--- |
| **AC1** (Hero / About) | FR-01, NFR-01, NFR-04 | US-01, US-02 | BA, FE, BE |
| **AC2** (4 thẻ & Chi tiết) | FR-02, FR-03, NFR-04 | US-01, US-03, US-04 | BA, FE, BE |
| **AC3** (Role Filter) | FR-04, FR-05 | US-01, US-03 | FE, BE |
| **AC4** (Backend API & Loading/Error) | FR-05, FR-06, NFR-01, NFR-03, NFR-05 | US-01, US-05 | BE, FE |
| **AC5** (Responsive Desktop/Mobile) | FR-07, NFR-02 | US-02, US-03, US-05 | FE |
