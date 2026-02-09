import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "개발자 포트폴리오",
    template: "%s | 개발자 포트폴리오",
  },
  description: "내 코딩 결과물(프로젝트)을 정리하고 게시하는 개발자 포트폴리오.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh bg-[var(--background)] text-[var(--foreground)] antialiased`}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-900 focus:shadow dark:focus:bg-zinc-950 dark:focus:text-zinc-50"
        >
          본문으로 건너뛰기
        </a>

        <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 sm:px-6">
          <header className="sticky top-0 z-40 -mx-4 border-b border-black/10 bg-[var(--background)]/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/60 dark:border-white/10 sm:-mx-6 sm:px-6">
            <div className="flex h-16 items-center justify-between gap-4">
              <a href="/" className="font-semibold tracking-tight">
                개발자 포트폴리오
              </a>
              <nav className="hidden items-center gap-6 text-sm text-zinc-600 dark:text-zinc-300 sm:flex">
                <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  프로젝트
                </a>
                <a href="#skills" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  스킬
                </a>
                <a href="#about" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  소개
                </a>
                <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                  연락
                </a>
              </nav>
            </div>
          </header>

          <main id="content" className="flex-1 py-10 sm:py-14">
            {children}
          </main>

          <footer className="border-t border-black/10 py-10 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-300">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} 내 포트폴리오</p>
              <p className="text-zinc-500 dark:text-zinc-400">
                Tailwind CSS + Next.js (App Router)
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
