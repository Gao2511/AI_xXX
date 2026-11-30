import { Mail, Users } from "lucide-react";

export interface NavbarProps {
  teamName?: string;
}

export function Navbar({ teamName = "NovaCore" }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#about" className="flex items-center gap-2.5 font-bold text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Users className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm sm:text-base">{teamName}</span>
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-5 text-sm font-medium text-slate-600">
          <a href="#about" className="transition hover:text-indigo-600">
            Tổng quan
          </a>
          <a href="#members" className="transition hover:text-indigo-600">
            Thành viên
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 sm:text-sm"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Liên hệ</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
