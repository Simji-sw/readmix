"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import type { Mixtape } from "@/types/mixtape";
import MixtapeList from "@/components/MixtapeList";

export default function MyMixtapePage() {
  const [mixtapes, setMixtapes] = useState<Mixtape[]>([]);

  useEffect(() => {
    const savedMixtapes = localStorage.getItem("myMixtape");

    if (savedMixtapes) {
      setMixtapes(JSON.parse(savedMixtapes));
    }
  }, []);

  return (
    <main className="w-full max-w-360 mx-auto px-6 lg:px-12 py-12">
      {/* 페이지 헤더 */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-sm font-semibold text-gray-400 tracking-widest mb-3">MY PLAYLIST</p>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">My Mixtape</h1>

          <p className="text-gray-500">
            나만의 취향과 이야기를 담은 책 플레이리스트를 만들어보세요.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/my-mixtape/new"
            className="px-5 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition-colors"
          >
            + Mixtape 만들기
          </Link>
        </div>
      </section>

      {/* 내가 만든 Mixtape */}
      <section>
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-8">
          <h2 className="text-lg font-semibold text-gray-800">내가 만든 Mixtape</h2>

          <span className="text-sm text-gray-400">총 {mixtapes.length}개</span>
        </div>

        {mixtapes.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            <MixtapeList mixtapes={mixtapes} />
          </div>
        ) : (
          /* 빈 화면 */
          <div className="py-28 text-center">
            <p className="text-5xl mb-6">🎧</p>

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              아직 만든 Mixtape가 없어요.
            </h3>

            <p className="text-sm text-gray-400 mb-7">
              좋아하는 책들을 모아 나만의 책 플레이리스트를 만들어보세요.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
