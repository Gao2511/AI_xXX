import { readFile } from "node:fs/promises";
import {
  DEFAULT_TEAM_SEED,
  TeamSeedDataSchema,
  type MemberDetail,
  type MemberRole,
  type TeamInfo,
  type TeamSeedData,
} from "@team/contracts";

export interface TeamRepository {
  getTeamInfo(): Promise<TeamInfo>;
  listMemberDetails(role?: MemberRole): Promise<MemberDetail[]>;
  findMemberByIdOrSlug(idOrSlug: string): Promise<MemberDetail | undefined>;
}

export class InMemoryTeamRepository implements TeamRepository {
  private readonly data: TeamSeedData;

  constructor(seed: TeamSeedData = DEFAULT_TEAM_SEED) {
    this.data = TeamSeedDataSchema.parse(seed);
  }

  async getTeamInfo(): Promise<TeamInfo> {
    return this.data.team;
  }

  async listMemberDetails(role?: MemberRole): Promise<MemberDetail[]> {
    if (!role) {
      return [...this.data.members];
    }
    return this.data.members.filter((member) => member.role === role);
  }

  async findMemberByIdOrSlug(idOrSlug: string): Promise<MemberDetail | undefined> {
    return this.data.members.find(
      (member) => member.id === idOrSlug || member.slug === idOrSlug,
    );
  }
}

export class JsonFileTeamRepository implements TeamRepository {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  private async loadData(): Promise<TeamSeedData> {
    const raw = await readFile(this.filePath, "utf-8");
    const json: unknown = JSON.parse(raw);
    return TeamSeedDataSchema.parse(json);
  }

  async getTeamInfo(): Promise<TeamInfo> {
    const data = await this.loadData();
    return data.team;
  }

  async listMemberDetails(role?: MemberRole): Promise<MemberDetail[]> {
    const data = await this.loadData();
    if (!role) {
      return [...data.members];
    }
    return data.members.filter((member) => member.role === role);
  }

  async findMemberByIdOrSlug(idOrSlug: string): Promise<MemberDetail | undefined> {
    const data = await this.loadData();
    return data.members.find(
      (member) => member.id === idOrSlug || member.slug === idOrSlug,
    );
  }
}
