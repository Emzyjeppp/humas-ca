import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Humas Hub — HIMAFORKA Kuliah Umum 2026",
  description:
    "Workspace Divisi Humas HIMAFORKA untuk manajemen task, SOP rapat, dan generator template komunikasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#050505] text-[#FFFFFF] antialiased selection:bg-[#800000] selection:text-white">
        {children}
      </body>
    </html>
  );
}
