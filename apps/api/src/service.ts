import {
  MemberSummarySchema,
  type MemberDetail,
  type MemberRole,
  type MemberSummary,
  type TeamInfo,
} from "@team/contracts";
import type { TeamRepository } from "./repository.js";

export class TeamService {
  private readonly repository: TeamRepository;

  constructor(repository: TeamRepository) {
    this.repository = repository;
  }

  async getTeam(): Promise<TeamInfo> {
    return this.repository.getTeamInfo();
  }

  async listMembers(role?: MemberRole): Promise<MemberSummary[]> {
    const details = await this.repository.listMemberDetails(role);
    return details.map((detail) =>
      MemberSummarySchema.parse({
        id: detail.id,
        slug: detail.slug,
        fullName: detail.fullName,
        role: detail.role,
        roleTitle: detail.roleTitle,
        avatarUrl: detail.avatarUrl,
        shortBio: detail.shortBio,
        skills: detail.skills,
      }),
    );
  }

  async getMemberDetail(idOrSlug: string): Promise<MemberDetail | undefined> {
    return this.repository.findMemberByIdOrSlug(idOrSlug);
  }
}
