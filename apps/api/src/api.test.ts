import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import {
  ApiErrorResponseSchema,
  createTeamApiClient,
  MEMBER_ROLES,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  TeamResponseSchema,
} from "@team/contracts";
import { buildApp } from "./app.js";
import { JsonFileTeamRepository, type TeamRepository } from "./repository.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFilePath = path.resolve(__dirname, "../data/team-data.json");

describe("Backend REST API (/api/v1/*)", () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    const repository = new JsonFileTeamRepository(dataFilePath);
    app = await buildApp({ repository });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /healthz returns 200 ok", async () => {
    const res = await app.inject({ method: "GET", url: "/healthz" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: "ok" });
  });

  it("GET /api/v1/team returns validated TeamInfo", async () => {
    const res = await app.inject({ method: "GET", url: "/api/v1/team" });
    expect(res.statusCode).toBe(200);

    const parsed = TeamResponseSchema.parse(res.json());
    expect(parsed.data.name).toBeTruthy();
    expect(parsed.data.slogan).toBeTruthy();
    expect(parsed.data.description).toBeTruthy();
  });

  it("GET /api/v1/members returns all 4 roles (PM, BA, FE, BE)", async () => {
    const res = await app.inject({ method: "GET", url: "/api/v1/members" });
    expect(res.statusCode).toBe(200);

    const parsed = MembersListResponseSchema.parse(res.json());
    expect(parsed.meta.total).toBe(4);
    expect(parsed.data).toHaveLength(4);
    expect(parsed.data.map((m) => m.role).sort()).toEqual([...MEMBER_ROLES].sort());
  });

  it.each(MEMBER_ROLES)("GET /api/v1/members?role=%s filters accurately", async (role) => {
    const res = await app.inject({ method: "GET", url: `/api/v1/members?role=${role}` });
    expect(res.statusCode).toBe(200);

    const parsed = MembersListResponseSchema.parse(res.json());
    expect(parsed.meta.total).toBe(1);
    expect(parsed.meta.role).toBe(role);
    expect(parsed.data[0]?.role).toBe(role);
  });

  it("GET /api/v1/members?role=INVALID returns 400 INVALID_ROLE", async () => {
    const res = await app.inject({ method: "GET", url: "/api/v1/members?role=DESIGNER" });
    expect(res.statusCode).toBe(400);

    const parsed = ApiErrorResponseSchema.parse(res.json());
    expect(parsed.error.code).toBe("INVALID_ROLE");
  });

  it("GET /api/v1/members/:id returns full detail by slug and by id", async () => {
    const bySlug = await app.inject({
      method: "GET",
      url: "/api/v1/members/le-quoc-bao-fe",
    });
    expect(bySlug.statusCode).toBe(200);
    const parsedSlug = MemberDetailResponseSchema.parse(bySlug.json());
    expect(parsedSlug.data.role).toBe("FE");
    expect(parsedSlug.data.experiences.length).toBeGreaterThan(0);
    expect(parsedSlug.data.featuredProjects.length).toBeGreaterThan(0);
    expect(parsedSlug.data.links.email).toContain("@");

    const byId = await app.inject({
      method: "GET",
      url: `/api/v1/members/${parsedSlug.data.id}`,
    });
    expect(byId.statusCode).toBe(200);
    expect(MemberDetailResponseSchema.parse(byId.json()).data.slug).toBe(parsedSlug.data.slug);
  });

  it("GET /api/v1/members/:id returns 404 MEMBER_NOT_FOUND for unknown id", async () => {
    const res = await app.inject({ method: "GET", url: "/api/v1/members/non-existent" });
    expect(res.statusCode).toBe(404);

    const parsed = ApiErrorResponseSchema.parse(res.json());
    expect(parsed.error.code).toBe("MEMBER_NOT_FOUND");
  });

  it("returns sanitized 500 INTERNAL_ERROR without leaking stack trace when repository throws", async () => {
    const brokenRepo: TeamRepository = {
      async getTeamInfo() {
        throw new Error("SECRET_DB_CONNECTION_STRING_LEAK");
      },
      async listMemberDetails() {
        throw new Error("SECRET_DB_CONNECTION_STRING_LEAK");
      },
      async findMemberByIdOrSlug() {
        throw new Error("SECRET_DB_CONNECTION_STRING_LEAK");
      },
    };
    const faultyApp = await buildApp({ repository: brokenRepo });
    const res = await faultyApp.inject({ method: "GET", url: "/api/v1/team" });
    expect(res.statusCode).toBe(500);

    const parsed = ApiErrorResponseSchema.parse(res.json());
    expect(parsed.error.code).toBe("INTERNAL_ERROR");
    expect(parsed.error.message).not.toContain("SECRET_DB_CONNECTION_STRING_LEAK");
    await faultyApp.close();
  });

  it("works end-to-end with @team/contracts createTeamApiClient over real HTTP", async () => {
    const liveApp = await buildApp({ repository: new JsonFileTeamRepository(dataFilePath) });
    const address = await liveApp.listen({ port: 0, host: "127.0.0.1" });
    try {
      const client = createTeamApiClient({ baseUrl: address });
      const team = await client.getTeam();
      const members = await client.listMembers();
      const firstDetail = await client.getMemberById(members[0]!.slug);

      expect(team.name).toBe("NovaCore Product Studio");
      expect(members).toHaveLength(4);
      expect(firstDetail.fullName).toBe(members[0]!.fullName);
    } finally {
      await liveApp.close();
    }
  });
});
