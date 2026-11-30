"use client";

import { MEMBER_ROLES, type MemberRole } from "@team/contracts";

export type RoleFilterValue = "ALL" | MemberRole;

export interface RoleFilterProps {
  selectedRole: RoleFilterValue;
  onSelectRole: (role: RoleFilterValue) => void;
  counts?: Partial<Record<RoleFilterValue, number>>;
}

const FILTER_OPTIONS: { value: RoleFilterValue; label: string }[] = [
  { value: "ALL", label: "All" },
  ...MEMBER_ROLES.map((role) => ({ value: role, label: role })),
];

export function RoleFilter({ selectedRole, onSelectRole, counts }: RoleFilterProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="flex flex-wrap items-center gap-2"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = selectedRole === option.value;
        const count = counts?.[option.value];
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectRole(option.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700"
            }`}
          >
            <span>{option.label}</span>
            {count !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs ${
                  isActive ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
