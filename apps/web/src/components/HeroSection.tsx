"use client";

import { ArrowDown, Mail, Sparkles } from "lucide-react";
import type { TeamInfo } from "@team/contracts";

export interface HeroSectionProps {
  team: TeamInfo | null;
  isLoading: boolean;
}

export function HeroSection({ team, isLoading }: HeroSectionProps) {
  if (isLoading && !team) {
    return (
      <section
        id="about"
        aria-label="Đang tải thông tin tổng quan nhóm"
        className="relative overflow-hidden border-b border-slate-200/80 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="animate-pulse space-y-5">
            <div className="h-7 w-48 rounded-full bg-slate-200" />
            <div className="h-12 w-full max-w-2xl rounded-xl bg-slate-200" />
            <div className="h-20 w-full max-w-3xl rounded-xl bg-slate-100" />
            <div className="flex gap-3 pt-2">
              <div className="h-12 w-48 rounded-xl bg-indigo-200" />
              <div className="h-12 w-40 rounded-xl bg-slate-200" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const displayTeam: TeamInfo = team ?? {
    name: "NovaCore Product Studio",
    slogan: "Tinh gọn trong quy trình — Bền vững trong từng sản phẩm số.",
    description:
      "Đội ngũ 4 chuyên gia cốt lõi (PM, BA, FE, BE) đồng hành cùng đối tác từ định hình bài toán đến vận hành sản phẩm số hoàn chỉnh.",
    contactEmail: "hello@novacore-demo.example.com",
    highlights: [],
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-indigo-50/35 to-slate-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>CORE PRODUCT TEAM · PM · BA · FE · BE</span>
        </div>

        <h1 className="mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
          {displayTeam.name}
        </h1>

        <p className="mt-4 max-w-3xl text-lg font-semibold text-indigo-700 sm:text-2xl">
          {displayTeam.slogan}
        </p>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {displayTeam.description}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#members"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <span>Khám phá 4 thành viên</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${displayTeam.contactEmail}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <Mail className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <span>Liên hệ hợp tác</span>
          </a>
        </div>

        {displayTeam.highlights.length > 0 && (
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-3">
            {displayTeam.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {item.label}
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
