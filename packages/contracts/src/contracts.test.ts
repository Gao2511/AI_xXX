import { describe, expect, it, vi } from "vitest";
import {
  createTeamApiClient,
  DEFAULT_TEAM_SEED,
  MEMBER_ROLES,
  MemberDetailSchema,
  MemberRoleSchema,
  TeamApiError,
  TeamSeedDataSchema,
} from "./index.js";

describe("@team/contracts schemas & seed data", () => {
  it("validates DEFAULT_TEAM_SEED with all 4 required roles (PM, BA, FE, BE)", () => {
    const parsed = TeamSeedDataSchema.parse(DEFAULT_TEAM_SEED);
    expect(parsed.members).toHaveLength(4);

    const roles = parsed.members.map((m) => m.role).sort();
    expect(roles).toEqual([...MEMBER_ROLES].sort());
  });

  it("rejects invalid member roles", () => {
    const result = MemberRoleSchema.safeParse("QA");
    expect(result.success).toBe(false);
  });

  it("rejects member payload missing required fields or invalid email", () => {
    const broken = {
      ...DEFAULT_TEAM_SEED.members[0],
      fullName: "",
      links: { email: "not-an-email" },
    };
    const result = MemberDetailSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });
});

describe("@team/contracts typed API client", () => {
  it("fetches and parses team info and filtered members", async () => {
    const pmMember = DEFAULT_TEAM_SEED.members[0]!;
    const mockFetch = vi.fn<typeof fetch>().mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith("/api/v1/team")) {
        return new Response(JSON.stringify({ data: DEFAULT_TEAM_SEED.team }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.endsWith("/api/v1/members?role=PM")) {
        return new Response(
          JSON.stringify({ data: [pmMember], meta: { total: 1, role: "PM" } }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      return new Response(JSON.stringify({ data: pmMember }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });

    const client = createTeamApiClient({ baseUrl: "http://localhost:4000/", fetchImpl: mockFetch });

    const team = await client.getTeam();
    expect(team.name).toBe(DEFAULT_TEAM_SEED.team.name);

    const members = await client.listMembers("PM");
    expect(members).toHaveLength(1);
    expect(members[0]?.role).toBe("PM");

    const detail = await client.getMemberById(pmMember.slug);
    expect(detail.links.email).toBe(pmMember.links.email);
  });

  it("throws typed TeamApiError on 404 API error envelope", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          error: { code: "MEMBER_NOT_FOUND", message: "Không tìm thấy thành viên" },
        }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      ),
    );
    const client = createTeamApiClient({ baseUrl: "http://localhost:4000", fetchImpl: mockFetch });

    await expect(client.getMemberById("unknown")).rejects.toMatchObject({
      name: "TeamApiError",
      status: 404,
      code: "MEMBER_NOT_FOUND",
    } satisfies Partial<TeamApiError>);
  });

  it("throws INVALID_RESPONSE when payload violates schema contract", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ data: { wrong: true } }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    const client = createTeamApiClient({ baseUrl: "http://localhost:4000", fetchImpl: mockFetch });

    await expect(client.getTeam()).rejects.toMatchObject({
      code: "INVALID_RESPONSE",
    });
  });

  it("throws NETWORK_ERROR when fetch rejects", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockRejectedValue(new Error("ECONNREFUSED"));
    const client = createTeamApiClient({ baseUrl: "http://localhost:4000", fetchImpl: mockFetch });

    await expect(client.listMembers()).rejects.toMatchObject({
      code: "NETWORK_ERROR",
      status: 0,
    });
  });
});
