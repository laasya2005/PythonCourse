"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { modules } from "@/data/modules";
import { totalDoneTopics, PROGRESS_EVENT } from "@/lib/progress";

const STATIC_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/modules", label: "Modules" },
  { href: "/cheatsheet", label: "Cheat sheet" },
  { href: "/interview", label: "Interview Q&A" },
  { href: "/reference", label: "Reference" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => {
    setDone(totalDoneTopics());
    const handler = () => setDone(totalDoneTopics());
    window.addEventListener(PROGRESS_EVENT, handler);
    return () => window.removeEventListener(PROGRESS_EVENT, handler);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const totalTopics = modules.reduce((acc, m) => acc + m.topics.length, 0);
  const pct = totalTopics === 0 ? 0 : Math.round((done / totalTopics) * 100);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-3 left-3 z-40 border border-ink bg-cream px-3 py-1.5 text-xs font-semibold uppercase tracking-wider"
        aria-label="Open menu"
      >
        Menu
      </button>

      {open && (
        <button
          aria-label="Close menu"
          className="lg:hidden fixed inset-0 z-40 bg-ink/30"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[19rem] shrink-0 border-r border-ink-rule bg-cream transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full overflow-y-auto px-7 py-9">
          {/* Wordmark */}
          <Link href="/" className="block mb-9 group">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[28px] font-bold leading-none tracking-tightest text-ink">
                Py
              </span>
              <span className="font-display text-[28px] font-light leading-none tracking-tightest text-ink-mute italic">
                /course
              </span>
            </div>
            <div className="mt-2 ratio text-ink-fade">
              Edition 01 · {modules.length} modules
            </div>
          </Link>

          {/* Static nav */}
          <nav className="mb-9">
            <ul className="space-y-px">
              {STATIC_LINKS.map((l) => {
                const active =
                  l.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`group flex items-baseline justify-between gap-3 py-1.5 transition-colors ${
                        active
                          ? "text-forest"
                          : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      <span className="font-display text-[15.5px] font-medium tracking-tight">
                        {l.label}
                      </span>
                      <span
                        className={`block h-px transition-all ${
                          active
                            ? "w-6 bg-forest"
                            : "w-3 bg-ink-rule group-hover:w-5 group-hover:bg-ink"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Progress block */}
          <div className="mb-9 pb-7 border-b border-ink-rule">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-mute">
                Progress
              </span>
              <span className="ratio text-ink-soft">
                {done.toString().padStart(2, "0")}/
                {totalTopics.toString().padStart(2, "0")}
              </span>
            </div>
            <div className="h-[3px] w-full bg-cream-edge relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-forest transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-ink-mute">
              {pct === 0
                ? "Tick topics off as you finish."
                : pct === 100
                ? "Course complete. Well done."
                : `${pct}% reviewed.`}
            </div>
          </div>

          {/* Module list */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-mute mb-3">
              Modules
            </div>
            <ol className="space-y-px">
              {modules.map((m) => {
                const active = pathname === `/modules/${m.slug}`;
                return (
                  <li key={m.slug}>
                    <Link
                      href={`/modules/${m.slug}`}
                      className={`group grid grid-cols-[2.5rem_1fr] items-baseline gap-2 py-1 transition-colors ${
                        active
                          ? "text-forest"
                          : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      <span
                        className={`ratio text-right ${
                          active ? "text-forest" : "text-ink-fade"
                        }`}
                      >
                        {m.number.toString().padStart(2, "0")}/
                      </span>
                      <span className="font-display text-[14px] font-medium leading-snug tracking-tight truncate">
                        {m.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </aside>
    </>
  );
}
