import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { LearningShell } from "@/components/learning/LearningShell";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import { BackToTop } from "@/components/ui/BackToTop";
import { buildSidebarLevels } from "@/lib/navigation/course-data";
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
    default: "Lern Deutsch A1-B1",
    template: "%s | Lern Deutsch A1-B1",
  },
  description:
    "Interactive German course with complete A1 and A2 syllabuses plus the first B1 unit: grammar, vocabulary, and exercises.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const sidebarLevels = buildSidebarLevels();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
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
          <SiteHeader />
          <main className="flex-1">
            <ProgressProvider>
              <LearningShell levels={sidebarLevels}>{children}</LearningShell>
            </ProgressProvider>
          </main>
          <footer className="border-t border-stone-200 bg-white pb-16 lg:pb-0">
            <div className="mx-auto max-w-5xl px-4 py-4 text-sm text-stone-500">
              Lern Deutsch A1-B1: complete A1 and A2 courses, the first B1
              unit, exam training, vocabulary review, survival phrases, and
              sentence tools.
            </div>
          </footer>
          <BackToTop />
        </AuthProvider>
      </body>
    </html>
  );
}