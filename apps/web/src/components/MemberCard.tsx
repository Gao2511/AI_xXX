"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { MemberSummary } from "@team/contracts";
import { getInitials, ROLE_STYLES, RoleBadge } from "./RoleBadge";

export interface MemberCardProps {
  member: MemberSummary;
  onSelectMember: (member: MemberSummary) => void;
}

export function MemberCard({ member, onSelectMember }: MemberCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const style = ROLE_STYLES[member.role];

  return (
    <article
      data-testid={`member-card-${member.role.toLowerCase()}`}
      onClick={() => onSelectMember(member)}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
            {!imgFailed && member.avatarUrl ? (
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.fullName} (${member.role})`}
                className="h-full w-full object-cover"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div
                aria-label={`Avatar chữ viết tắt của ${member.fullName}`}
                className={`flex h-full w-full items-center justify-center text-lg font-extrabold ${style.avatarBg}`}
              >
                {getInitials(member.fullName)}
              </div>
            )}
          </div>
          <RoleBadge role={member.role} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-900 transition group-hover:text-indigo-700">
          {member.fullName}
        </h3>
        <p className="text-sm font-medium text-indigo-600">{member.roleTitle}</p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
          {member.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </span>
          ))}
          {member.skills.length > 4 && (
            <span className="rounded-lg bg-slate-50 px-2 py-1 text-xs font-medium text-slate-500">
              +{member.skills.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectMember(member);
          }}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span>Xem chi tiết</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
