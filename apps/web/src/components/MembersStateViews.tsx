"use client";

import { AlertTriangle, RefreshCw, Users } from "lucide-react";

export function MembersLoadingSkeleton() {
  return (
    <div
      aria-label="Đang tải danh sách thành viên"
      aria-busy="true"
      className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-start justify-between">
            <div className="h-16 w-16 rounded-2xl bg-slate-200" />
            <div className="h-6 w-12 rounded-full bg-slate-200" />
          </div>
          <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-5/6 rounded bg-slate-100" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded-lg bg-slate-100" />
            <div className="h-6 w-20 rounded-lg bg-slate-100" />
          </div>
          <div className="mt-6 h-10 w-full rounded-xl bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export interface MembersErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function MembersErrorState({ message, onRetry }: MembersErrorStateProps) {
  return (
    <div
      role="alert"
      className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/70 px-6 py-12 text-center shadow-sm"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-slate-900">
        Không thể tải dữ liệu đội ngũ
      </h3>
      <p className="mt-2 max-w-md text-sm text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        <span>Thử lại</span>
      </button>
    </div>
  );
}

export function MembersEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <Users className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-slate-900">
        Không có thành viên nào khớp bộ lọc
      </h3>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        Xem tất cả thành viên
      </button>
    </div>
  );
}
