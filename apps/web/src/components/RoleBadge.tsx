import type { MemberRole } from "@team/contracts";

export const ROLE_STYLES: Record<
  MemberRole,
  { badge: string; avatarBg: string; label: string }
> = {
  PM: {
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
    avatarBg: "bg-indigo-100 text-indigo-700",
    label: "PM",
  },
  BA: {
    badge: "bg-rose-50 text-rose-700 ring-rose-600/20",
    avatarBg: "bg-rose-100 text-rose-700",
    label: "BA",
  },
  FE: {
    badge: "bg-teal-50 text-teal-700 ring-teal-600/20",
    avatarBg: "bg-teal-100 text-teal-700",
    label: "FE",
  },
  BE: {
    badge: "bg-amber-50 text-amber-800 ring-amber-600/20",
    avatarBg: "bg-amber-100 text-amber-800",
    label: "BE",
  },
};

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
}

export function RoleBadge({ role }: { role: MemberRole }) {
  const style = ROLE_STYLES[role];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide ring-1 ring-inset ${style.badge}`}
    >
      {style.label}
    </span>
  );
}
