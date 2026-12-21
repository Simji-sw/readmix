"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function MainHeader() {
  const router = useRouter();

  const [keyword, setKeyword] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedKeyword = keyword.trim();

    if (!trimmedKeyword) return;

    router.push(`/search?keyword=${encodeURIComponent(trimmedKeyword)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAE7E0] bg-[#FAF9F6]/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <span className="text-2xl font-black tracking-tight text-[#C16E43]">READMIX</span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-xl items-center rounded-full border border-[#DEDAD1] bg-white px-5 py-3"
        >
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="어떤 책을 찾고 있나요?"
            className="w-full bg-transparent text-sm outline-none"
          />
          <button type="submit" aria-label="검색">
            <span className="text-lg">⌕</span>
          </button>
        </form>

        {/* My Menu */}
        <div className="relative shrink-0">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 text-sm font-semibold"
            aria-expanded={isMenuOpen}
          >
            MY
            <span className="text-xl">☰</span>
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-12 w-48 rounded-xl border border-[#EAE7E0] bg-white p-2 shadow-lg">
              <Link
                href="/my-library"
                className="block rounded-lg px-4 py-3 text-sm hover:bg-[#F5F2EC]"
                onClick={() => setIsMenuOpen(false)}
              >
                My Library
              </Link>

              <Link
                href="/my-mixtape"
                className="block rounded-lg px-4 py-3 text-sm hover:bg-[#F5F2EC]"
                onClick={() => setIsMenuOpen(false)}
              >
                My Mixtape
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
