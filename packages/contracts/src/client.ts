import {
  ApiErrorResponseSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  TeamResponseSchema,
  type ApiErrorCode,
  type MemberDetail,
  type MemberRole,
  type MemberSummary,
  type TeamInfo,
} from "./schemas.js";

export class TeamApiError extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;

  constructor(message: string, status: number, code: ApiErrorCode) {
    super(message);
    this.name = "TeamApiError";
    this.status = status;
    this.code = code;
  }
}

export interface TeamApiClientOptions {
  baseUrl: string;
  fetchImpl?: typeof fetch;
}

export interface TeamApiClient {
  getTeam(): Promise<TeamInfo>;
  listMembers(role?: MemberRole): Promise<MemberSummary[]>;
  getMemberById(idOrSlug: string): Promise<MemberDetail>;
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, "");
}

export function createTeamApiClient(options: TeamApiClientOptions): TeamApiClient {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const fetchFn = options.fetchImpl ?? fetch;

  async function requestJson<T>(
    path: string,
    parse: (raw: unknown) => T,
  ): Promise<T> {
    let response: Response;
    try {
      response = await fetchFn(`${baseUrl}${path}`, {
        headers: {
          Accept: "application/json",
        },
      });
    } catch {
      throw new TeamApiError(
        "Không thể kết nối tới máy chủ dữ liệu. Vui lòng kiểm tra kết nối và thử lại.",
        0,
        "NETWORK_ERROR",
      );
    }

    let rawJson: unknown;
    try {
      rawJson = await response.json();
    } catch {
      throw new TeamApiError(
        "Phản hồi từ máy chủ không đúng định dạng JSON.",
        response.status,
        "INVALID_RESPONSE",
      );
    }

    if (!response.ok) {
      const parsedError = ApiErrorResponseSchema.safeParse(rawJson);
      if (parsedError.success) {
        throw new TeamApiError(
          parsedError.data.error.message,
          response.status,
          parsedError.data.error.code,
        );
      }
      throw new TeamApiError(
        `Yêu cầu thất bại với mã lỗi ${response.status}.`,
        response.status,
        "INTERNAL_ERROR",
      );
    }

    try {
      return parse(rawJson);
    } catch {
      throw new TeamApiError(
        "Dữ liệu trả về từ máy chủ không khớp đặc tả hợp đồng API.",
        response.status,
        "INVALID_RESPONSE",
      );
    }
  }

  return {
    async getTeam(): Promise<TeamInfo> {
      return requestJson("/api/v1/team", (raw) => TeamResponseSchema.parse(raw).data);
    },

    async listMembers(role?: MemberRole): Promise<MemberSummary[]> {
      const query = role ? `?role=${encodeURIComponent(role)}` : "";
      return requestJson(
        `/api/v1/members${query}`,
        (raw) => MembersListResponseSchema.parse(raw).data,
      );
    },

    async getMemberById(idOrSlug: string): Promise<MemberDetail> {
      return requestJson(
        `/api/v1/members/${encodeURIComponent(idOrSlug)}`,
        (raw) => MemberDetailResponseSchema.parse(raw).data,
      );
    },
  };
}
