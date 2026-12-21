//import Image from "next/image";
import Link from "next/link";
import type { Mixtape } from "@/types/mixtape";

interface Props {
  mixtape: Mixtape;
}

export default function MixtapeCard({ mixtape }: Props) {
  return (
    <Link href={`/mixes/${mixtape.id}`} className="group block">
      {/* 대표 이미지
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 mb-4">
        {mixtape.image ? (
          <Image
            src={mixtape.image}
            alt={`${mixtape.title} 대표 이미지`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">📚</div>
        )}
      </div> */}
      {/* 이미지 대신 */}
      <div className={`mb-5 flex h-36 items-center justify-center rounded-lg ${mixtape.color}`}>
        <div className="flex -space-x-5">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-20 w-14 rounded-sm border border-white/70 bg-white/70 shadow-md transition group-hover:-rotate-3"
            />
          ))}
        </div>
      </div>

      {/* 제목 */}
      <h3 className="font-semibold text-gray-900 mb-2 truncate group-hover:text-gray-500 transition-colors">
        {mixtape.title}
      </h3>

      {/* 키워드 */}
      <div className="flex flex-wrap gap-x-2 gap-y-1 mb-2">
        {mixtape.keywords.map((keyword) => (
          <span key={keyword} className="text-xs text-gray-500">
            #{keyword}
          </span>
        ))}
      </div>

      {/* 포함된 책 개수 */}
      <p className="text-sm text-gray-400">{mixtape.books.length}권의 책</p>
    </Link>
  );
}
