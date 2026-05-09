"use client";

import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-rule bg-cream/85 backdrop-blur-sm">
      <div className="px-6 sm:px-12 max-w-[68rem] w-full mx-auto py-3.5 flex items-center gap-6">
        <div className="hidden sm:block flex-1 min-w-0">
          <span className="ratio text-ink-mute">
            Python 3.x · Interview revision
          </span>
        </div>
        <div className="flex-1 sm:flex-none sm:w-[24rem] pl-12 sm:pl-0">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
