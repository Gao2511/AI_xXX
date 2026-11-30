import type { TeamSeedData } from "./schemas.js";

export const DEFAULT_TEAM_SEED: TeamSeedData = {
  team: {
    name: "NovaCore Product Studio",
    slogan: "Tinh gọn trong quy trình — Bền vững trong từng sản phẩm số.",
    description:
      "Đội ngũ 4 chuyên gia cốt lõi (PM, BA, FE, BE) đồng hành cùng đối tác và doanh nghiệp từ khâu định hình bài toán, phân tích nghiệp vụ đến thiết kế giao diện và xây dựng hệ thống Backend ổn định, sẵn sàng mở rộng.",
    contactEmail: "hello@novacore-demo.example.com",
    highlights: [
      { label: "Thành viên cốt lõi", value: "04 chuyên gia" },
      { label: "Quy trình chuẩn hóa", value: "SDLC End-to-End" },
      { label: "Cam kết chất lượng", value: "Typed API & TDD" },
    ],
  },
  members: [
    {
      id: "mem-pm-01",
      slug: "nguyen-minh-khoi-pm",
      fullName: "Nguyễn Minh Khôi",
      role: "PM",
      roleTitle: "Product / Project Manager",
      avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=MinhKhoiPM&backgroundColor=e0e7ff",
      shortBio:
        "Điều phối lộ trình sản phẩm, chốt phạm vi MVP tinh gọn và đảm bảo tiến độ giao hàng minh bạch giữa các bên liên quan.",
      skills: ["Product Strategy", "Agile / Scrum", "Roadmapping", "Risk Management", "Stakeholder Alignment"],
      experiences: [
        {
          title: "Senior Project Manager",
          organization: "NovaCore Product Studio",
          period: "2024 – Hiện tại",
          summary: "Dẫn dắt 6 dự án chuyển đổi số quy mô SME với tỷ lệ bàn giao đúng hạn 95%.",
        },
        {
          title: "Product Owner",
          organization: "FinFlow Tech (Demo)",
          period: "2021 – 2024",
          summary: "Quản lý backlog và tối ưu phễu kích hoạt người dùng cho nền tảng quản lý hóa đơn SaaS.",
        },
      ],
      featuredProjects: [
        {
          name: "Nền tảng quản trị Sprint & SDLC",
          role: "Project Manager",
          summary: "Chuẩn hóa quy trình từ PRD, kiến trúc đến phát hành liên tục giúp rút ngắn 35% thời gian ra mắt MVP.",
          techStack: ["GitHub Projects", "Scrum", "OKRs"],
          url: "https://github.com/Gao2511/AI_xXX",
        },
      ],
      links: {
        email: "khoi.pm@novacore-demo.example.com",
        linkedin: "https://linkedin.com/in/novacore-demo-pm",
        github: "https://github.com/novacore-demo-pm",
      },
    },
    {
      id: "mem-ba-02",
      slug: "tran-thao-linh-ba",
      fullName: "Trần Thảo Linh",
      role: "BA",
      roleTitle: "Business Analyst",
      avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=ThaoLinhBA&backgroundColor=fce7f3",
      shortBio:
        "Chuyển hóa mục tiêu kinh doanh thành tài liệu SRS, User Story và bộ Acceptance Criteria kiểm thử được, không mơ hồ.",
      skills: ["SRS / PRD", "BPMN 2.0", "User Stories", "Data Modeling", "UAT Coordination"],
      experiences: [
        {
          title: "Lead Business Analyst",
          organization: "NovaCore Product Studio",
          period: "2023 – Hiện tại",
          summary: "Phụ trách khám phá yêu cầu, đặc tả hợp đồng dữ liệu và tổ chức nghiệm thu UAT cùng khách hàng.",
        },
        {
          title: "Business Analyst",
          organization: "EduBridge Solutions (Demo)",
          period: "2020 – 2023",
          summary: "Thiết kế luồng nghiệp vụ LMS và cổng tuyển sinh trực tuyến phục vụ hơn 40.000 học viên.",
        },
      ],
      featuredProjects: [
        {
          name: "Hệ thống Đặc tả & Truy vết Yêu cầu SRS",
          role: "Business Analyst",
          summary: "Xây dựng ma trận truy vết từ mục tiêu Stakeholder tới từng API và tiêu chí nghiệm thu tự động.",
          techStack: ["SRS", "BPMN", "OpenAPI", "SQL"],
          url: "https://github.com/Gao2511/AI_xXX",
        },
      ],
      links: {
        email: "linh.ba@novacore-demo.example.com",
        linkedin: "https://linkedin.com/in/novacore-demo-ba",
        github: "https://github.com/novacore-demo-ba",
      },
    },
    {
      id: "mem-fe-03",
      slug: "le-quoc-bao-fe",
      fullName: "Lê Quốc Bảo",
      role: "FE",
      roleTitle: "Frontend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=QuocBaoFE&backgroundColor=ccfbf1",
      shortBio:
        "Thiết kế giao diện tinh tế, tốc độ tải nhanh, chuẩn responsive đa thiết bị với React, Next.js, TypeScript và Tailwind CSS.",
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Accessibility", "Vitest"],
      experiences: [
        {
          title: "Senior Frontend Engineer",
          organization: "NovaCore Product Studio",
          period: "2023 – Hiện tại",
          summary: "Xây dựng Design System và kiến trúc giao diện kết nối typed API client cho các ứng dụng web hiện đại.",
        },
        {
          title: "Frontend Developer",
          organization: "CloudRetail Labs (Demo)",
          period: "2021 – 2023",
          summary: "Tối ưu Core Web Vitals (LCP giảm từ 4.1s xuống 1.6s) cho storefront thương mại điện tử.",
        },
      ],
      featuredProjects: [
        {
          name: "Design System & Cổng Giới Thiệu Team",
          role: "Frontend Lead",
          summary: "Phát triển giao diện responsive chuẩn A11y, hỗ trợ lọc tức thì, modal chi tiết và fallback trạng thái lỗi.",
          techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Zod"],
          url: "https://github.com/Gao2511/AI_xXX",
        },
      ],
      links: {
        email: "bao.fe@novacore-demo.example.com",
        linkedin: "https://linkedin.com/in/novacore-demo-fe",
        github: "https://github.com/novacore-demo-fe",
        portfolio: "https://portfolio-fe.novacore-demo.example.com",
      },
    },
    {
      id: "mem-be-04",
      slug: "pham-duc-anh-be",
      fullName: "Phạm Đức Anh",
      role: "BE",
      roleTitle: "Backend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/notionists/svg?seed=DucAnhBE&backgroundColor=fef3c7",
      shortBio:
        "Kiến trúc REST API hiệu năng cao, chuẩn hóa hợp đồng dữ liệu và tối ưu khả năng kiểm thử, đóng gói container linh hoạt.",
      skills: ["Node.js", "TypeScript", "Fastify", "REST API", "Zod", "Docker", "PostgreSQL"],
      experiences: [
        {
          title: "Backend Engineer",
          organization: "NovaCore Product Studio",
          period: "2023 – Hiện tại",
          summary: "Thiết kế dịch vụ API hướng hợp đồng (contract-first), đảm bảo độ ổn định và độ trễ p95 dưới 150ms.",
        },
        {
          title: "Software Engineer",
          organization: "DataPulse Vietnam (Demo)",
          period: "2020 – 2023",
          summary: "Phát triển dịch vụ đồng bộ dữ liệu thời gian thực và hệ thống quản lý hồ sơ khách hàng B2B.",
        },
      ],
      featuredProjects: [
        {
          name: "Team Directory Typed REST Service",
          role: "Backend Engineer",
          summary: "API quản lý thông tin team & thành viên tách lớp Repository, kiểm thử tích hợp tự động và đóng gói Docker.",
          techStack: ["Node 22", "Fastify", "TypeScript", "Docker"],
          url: "https://github.com/Gao2511/AI_xXX",
        },
      ],
      links: {
        email: "anh.be@novacore-demo.example.com",
        linkedin: "https://linkedin.com/in/novacore-demo-be",
        github: "https://github.com/novacore-demo-be",
      },
    },
  ],
};
