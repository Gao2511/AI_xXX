"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Briefcase,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Linkedin,
  Mail,
  RefreshCw,
  X,
} from "lucide-react";
import type { MemberDetail, MemberSummary } from "@team/contracts";
import { getInitials, ROLE_STYLES, RoleBadge } from "./RoleBadge";

export interface MemberDetailModalProps {
  selectedSummary: MemberSummary | null;
  detail: MemberDetail | null;
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onClose: () => void;
}

export function MemberDetailModal({
  selectedSummary,
  detail,
  isLoading,
  errorMessage,
  onRetry,
  onClose,
}: MemberDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [selectedSummary?.id]);

  useEffect(() => {
    if (!selectedSummary) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSummary, onClose]);

  if (!selectedSummary) {
    return null;
  }

  const profile = detail ?? selectedSummary;
  const style = ROLE_STYLES[profile.role];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              {!imgFailed && profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={`Ảnh đại diện của ${profile.fullName} (${profile.role})`}
                  className="h-full w-full object-cover"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center text-lg font-extrabold ${style.avatarBg}`}
                >
                  {getInitials(profile.fullName)}
                </div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="member-modal-title"
                  className="text-xl font-extrabold text-slate-900"
                >
                  {profile.fullName}
                </h2>
                <RoleBadge role={profile.role} />
              </div>
              <p className="mt-0.5 text-sm font-semibold text-indigo-600">
                {profile.roleTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hồ sơ chi tiết"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 px-6 py-6">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {profile.shortBio}
          </p>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Kỹ năng cốt lõi
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {isLoading && (
            <div
              aria-label="Đang tải hồ sơ chi tiết"
              className="animate-pulse space-y-4 border-t border-slate-100 pt-5"
            >
              <div className="h-4 w-40 rounded bg-slate-200" />
              <div className="h-16 w-full rounded-xl bg-slate-100" />
              <div className="h-4 w-36 rounded bg-slate-200" />
              <div className="h-20 w-full rounded-xl bg-slate-100" />
            </div>
          )}

          {!isLoading && errorMessage && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 text-center"
            >
              <AlertTriangle className="mx-auto h-6 w-6 text-rose-600" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-slate-800">{errorMessage}</p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thử lại</span>
              </button>
            </div>
          )}

          {!isLoading && !errorMessage && detail && (
            <>
              {detail.experiences.length > 0 && (
                <section className="border-t border-slate-100 pt-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Briefcase className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <span>Kinh nghiệm làm việc</span>
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {detail.experiences.map((exp) => (
                      <li
                        key={`${exp.title}-${exp.organization}`}
                        className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                      >
                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                          <span className="font-bold text-slate-900">{exp.title}</span>
                          <span className="text-xs font-semibold text-indigo-600">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-500">
                          {exp.organization}
                        </p>
                        <p className="mt-1.5 text-sm text-slate-600">{exp.summary}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {detail.featuredProjects.length > 0 && (
                <section className="border-t border-slate-100 pt-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <FolderGit2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <span>Dự án tiêu biểu</span>
                  </h3>
                  <div className="mt-3 space-y-3">
                    {detail.featuredProjects.map((project) => (
                      <div
                        key={project.name}
                        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-bold text-slate-900">{project.name}</h4>
                            <p className="text-xs font-medium text-indigo-600">
                              Vai trò: {project.role}
                            </p>
                          </div>
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                            >
                              <span>Xem</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{project.summary}</p>
                        {project.techStack.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="border-t border-slate-100 pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Liên hệ trực tiếp
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${detail.links.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  {detail.links.linkedin && (
                    <a
                      href={detail.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50/60"
                    >
                      <Linkedin className="h-4 w-4 text-sky-600" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {detail.links.github && (
                    <a
                      href={detail.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                    >
                      <Github className="h-4 w-4 text-slate-900" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {detail.links.portfolio && (
                    <a
                      href={detail.links.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50/60"
                    >
                      <Globe className="h-4 w-4 text-teal-600" aria-hidden="true" />
                      <span>Portfolio</span>
                    </a>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
