import { z } from "zod";

export const MEMBER_ROLES = ["PM", "BA", "FE", "BE"] as const;

export const MemberRoleSchema = z.enum(MEMBER_ROLES);
export type MemberRole = z.infer<typeof MemberRoleSchema>;

export const TeamHighlightSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
  highlights: z.array(TeamHighlightSchema).default([]),
});
export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const ExperienceItemSchema = z.object({
  title: z.string().min(1),
  organization: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
});
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;

export const ProjectItemSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
  techStack: z.array(z.string().min(1)).default([]),
  url: z.string().url().optional(),
});
export type ProjectItem = z.infer<typeof ProjectItemSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  portfolio: z.string().url().optional(),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  fullName: z.string().min(1),
  role: MemberRoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().min(1),
  shortBio: z.string().min(1).max(260),
  skills: z.array(z.string().min(1)).min(1),
});
export type MemberSummary = z.infer<typeof MemberSummarySchema>;

export const MemberDetailSchema = MemberSummarySchema.extend({
  experiences: z.array(ExperienceItemSchema).default([]),
  featuredProjects: z.array(ProjectItemSchema).default([]),
  links: ContactLinksSchema,
});
export type MemberDetail = z.infer<typeof MemberDetailSchema>;

export const TeamResponseSchema = z.object({
  data: TeamInfoSchema,
});
export type TeamResponse = z.infer<typeof TeamResponseSchema>;

export const MembersListResponseSchema = z.object({
  data: z.array(MemberSummarySchema),
  meta: z.object({
    total: z.number().int().nonnegative(),
    role: MemberRoleSchema.optional(),
  }),
});
export type MembersListResponse = z.infer<typeof MembersListResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  data: MemberDetailSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

export const ApiErrorCodeSchema = z.enum([
  "INVALID_ROLE",
  "MEMBER_NOT_FOUND",
  "INTERNAL_ERROR",
  "INVALID_RESPONSE",
  "NETWORK_ERROR",
]);
export type ApiErrorCode = z.infer<typeof ApiErrorCodeSchema>;

export const ApiErrorResponseSchema = z.object({
  error: z.object({
    code: ApiErrorCodeSchema,
    message: z.string().min(1),
  }),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;

export const TeamSeedDataSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberDetailSchema).min(1),
});
export type TeamSeedData = z.infer<typeof TeamSeedDataSchema>;
