import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { AccountNav } from "@/components/auth/AccountNav";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import { VoicePicker } from "@/components/ui/VoicePicker";
import { BackToTop } from "@/components/ui/BackToTop";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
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
    default: "Lern Deutsch A1-A2",
    template: "%s | Lern Deutsch A1-A2",
  },
  description:
    "Interactive German course covering the complete A1 and A2 syllabus: grammar, vocabulary, and exercises.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("lern-deutsch:theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <AuthProvider>
          <header className="border-b border-stone-200 bg-white">
            <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/"
                className="whitespace-nowrap text-lg font-semibold tracking-tight text-stone-900"
              >
                Lern Deutsch <span className="text-amber-700">A1-A2</span>
              </Link>
              <nav
                aria-label="Main"
                className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 sm:w-auto sm:justify-end sm:gap-x-4"
              >
                <VoicePicker />
                <ThemeToggle />
                <AccountNav />
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-amber-700 hover:text-amber-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/search"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Search
                </Link>
                <Link
                  href="/review"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Review
                </Link>
                <Link
                  href="/survival"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Survival
                </Link>
                <Link
                  href="/sentence-construction"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Sentences
                </Link>
                <Link
                  href="/exam"
                  className="text-sm font-medium text-amber-700 hover:text-amber-900"
                >
                  Prüfung
                </Link>
                <Link
                  href="/practice"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Sprechen
                </Link>
                <Link
                  href="/resources/word-categories"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Words
                </Link>
                <Link
                  href="/games"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Games
                </Link>
                <Link
                  href="/culture"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Culture
                </Link>
                <Link
                  href="/facts"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Facts
                </Link>
                <Link
                  href="/"
                  className="text-sm text-stone-600 hover:text-stone-900"
                >
                  Course
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            <ProgressProvider>{children}</ProgressProvider>
          </main>
          <footer className="border-t border-stone-200 bg-white">
            <div className="mx-auto max-w-5xl px-4 py-4 text-sm text-stone-500">
              Lern Deutsch A1-A2: complete courses, exam training, vocabulary
              review, survival phrases, and sentence tools.
            </div>
          </footer>
          <BackToTop />
        </AuthProvider>
      </body>
    </html>
  );
}