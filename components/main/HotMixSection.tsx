import Link from "next/link";

const hotMixes = [
  {
    id: 1,
    title: "퇴근 후, 나를 위한 시간",
    creator: "reader01",
    trackCount: 5,
    description: "하루를 마무리하며 읽기 좋은 책",
    color: "bg-[#E8D8C5]",
  },
  {
    id: 2,
    title: "마음이 복잡한 날",
    creator: "reader02",
    trackCount: 4,
    description: "생각을 정리하고 싶을 때",
    color: "bg-[#D9E0D9]",
  },
  {
    id: 3,
    title: "새로운 시작을 위한 책",
    creator: "reader03",
    trackCount: 5,
    description: "다시 시작할 용기가 필요할 때",
    color: "bg-[#E8D7D5]",
  },
];

export default function HotMixSection() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[#C16E43]">DISCOVER</span>

          <h2 className="mt-2 text-2xl font-bold tracking-wide">HOT MIX</h2>

          <p className="mt-2 text-sm text-[#88847C]">다른 사람들은 어떤 책을 믹싱했을까요?</p>
        </div>

        <Link href="/mixes" className="text-sm font-semibold text-[#9A6A4E] hover:text-[#C16E43]">
          더보기 →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hotMixes.map((mix) => (
          <Link
            key={mix.id}
            href={`/mixes/${mix.id}`}
            className="group rounded-xl border border-[#EAE5DC] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
          >
            {/* 앨범 커버 영역 */}
            <div className={`mb-5 flex h-36 items-center justify-center rounded-lg ${mix.color}`}>
              <div className="flex -space-x-5">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-20 w-14 rounded-sm border border-white/70 bg-white/70 shadow-md transition group-hover:-rotate-3"
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest text-[#C16E43]">HOT MIX</span>
              <span className="text-xs text-[#99958D]">TRACK {mix.trackCount}</span>
            </div>

            <h3 className="mt-3 font-bold">{mix.title}</h3>

            <p className="mt-2 text-sm text-[#89857D]">{mix.description}</p>

            <div className="mt-4 border-t border-[#F0EDE7] pt-3 text-xs text-[#89857D]">
              MIXED BY @{mix.creator}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
