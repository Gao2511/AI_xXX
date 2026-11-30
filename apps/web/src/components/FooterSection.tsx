import { Mail } from "lucide-react";

export interface FooterSectionProps {
  teamName?: string;
  contactEmail?: string;
}

export function FooterSection({
  teamName = "NovaCore Product Studio",
  contactEmail = "hello@novacore-demo.example.com",
}: FooterSectionProps) {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Sẵn sàng hợp tác cùng {teamName}?</h2>
          <p className="mt-1 text-sm text-slate-600">
            Liên hệ trực tiếp với đội ngũ PM, BA, FE, BE để trao đổi yêu cầu sản phẩm hoặc cơ hội tuyển dụng.
          </p>
        </div>

        <a
          href={`mailto:${contactEmail}`}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{contactEmail}</span>
        </a>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {teamName}. Xây dựng theo quy trình open-sdlc-skills.
      </div>
    </footer>
  );
}
