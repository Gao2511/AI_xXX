import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaCore Product Studio — Giới thiệu Team (PM, BA, FE, BE)",
  description:
    "Website giới thiệu thông tin tổng quan đội ngũ và hồ sơ chi tiết từng thành viên PM, BA, FE, BE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
