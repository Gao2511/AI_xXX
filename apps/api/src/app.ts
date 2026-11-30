import cors from "@fastify/cors";
import Fastify, { type FastifyInstance } from "fastify";
import { z } from "zod";
import {
  MEMBER_ROLES,
  MemberRoleSchema,
  type ApiErrorResponse,
  type MemberDetailResponse,
  type MembersListResponse,
  type TeamResponse,
} from "@team/contracts";
import { InMemoryTeamRepository, type TeamRepository } from "./repository.js";
import { TeamService } from "./service.js";

export interface BuildAppOptions {
  repository?: TeamRepository;
  corsOrigin?: string | boolean;
  logger?: boolean;
}

const MembersQuerySchema = z.object({
  role: z.string().optional(),
});

const MemberParamsSchema = z.object({
  id: z.string().min(1),
});

export async function buildApp(options: BuildAppOptions = {}): Promise<FastifyInstance> {
  const app = Fastify({
    logger: options.logger ?? false,
  });

  await app.register(cors, {
    origin: options.corsOrigin ?? true,
    methods: ["GET", "OPTIONS"],
  });

  const repository = options.repository ?? new InMemoryTeamRepository();
  const service = new TeamService(repository);

  app.get("/healthz", async () => ({ status: "ok" }));
  app.get("/api/v1/health", async () => ({ status: "ok" }));

  app.get<{ Reply: TeamResponse }>("/api/v1/team", async () => {
    const team = await service.getTeam();
    return { data: team };
  });

  app.get<{ Reply: MembersListResponse | ApiErrorResponse }>(
    "/api/v1/members",
    async (request, reply) => {
      const parsedQuery = MembersQuerySchema.safeParse(request.query);
      const rawRole = parsedQuery.success ? parsedQuery.data.role?.trim() : undefined;

      if (rawRole !== undefined && rawRole.length > 0) {
        const parsedRole = MemberRoleSchema.safeParse(rawRole.toUpperCase());
        if (!parsedRole.success) {
          return reply.code(400).send({
            error: {
              code: "INVALID_ROLE",
              message: `Vai trò '${rawRole}' không hợp lệ. Chỉ chấp nhận: ${MEMBER_ROLES.join(", ")}.`,
            },
          });
        }

        const members = await service.listMembers(parsedRole.data);
        return {
          data: members,
          meta: {
            total: members.length,
            role: parsedRole.data,
          },
        };
      }

      const members = await service.listMembers();
      return {
        data: members,
        meta: {
          total: members.length,
        },
      };
    },
  );

  app.get<{ Reply: MemberDetailResponse | ApiErrorResponse }>(
    "/api/v1/members/:id",
    async (request, reply) => {
      const parsedParams = MemberParamsSchema.safeParse(request.params);
      if (!parsedParams.success) {
        return reply.code(404).send({
          error: {
            code: "MEMBER_NOT_FOUND",
            message: "Không tìm thấy hồ sơ thành viên yêu cầu.",
          },
        });
      }

      const member = await service.getMemberDetail(parsedParams.data.id);
      if (!member) {
        return reply.code(404).send({
          error: {
            code: "MEMBER_NOT_FOUND",
            message: `Không tìm thấy thành viên với mã '${parsedParams.data.id}'.`,
          },
        });
      }

      return { data: member };
    },
  );

  app.setErrorHandler((_error, _request, reply) => {
    const payload: ApiErrorResponse = {
      error: {
        code: "INTERNAL_ERROR",
        message: "Máy chủ gặp sự cố tạm thời. Vui lòng thử lại sau.",
      },
    };
    return reply.code(500).send(payload);
  });

  return app;
}
