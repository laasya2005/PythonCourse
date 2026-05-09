import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Python — A focused course for interview revision",
  description:
    "A clear, premium Python course for interview prep. Modules, examples, common mistakes, real interview questions, a cheat sheet, and quizzes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 px-6 sm:px-12 py-10 sm:py-14 max-w-[68rem] w-full mx-auto">
              {children}
            </main>
            <footer className="border-t border-ink-rule mt-16 py-10 px-6">
              <div className="max-w-[68rem] mx-auto flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-ink-mute">
                <div>
                  <span className="text-ink font-medium">Python interview revision</span>
                  <span className="ratio ml-3 text-ink-fade">Edition 01</span>
                </div>
                <div>
                  Sourced from{" "}
                  <a
                    className="link"
                    href="https://www.python.org/doc/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    python.org/doc
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
