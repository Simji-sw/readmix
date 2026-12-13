import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative my-10 min-h-95 overflow-hidden rounded-2xl bg-[#292824]">
      <Image
        src="/images/readmix-hero.jpg"
        alt="READMIX 책과 음악의 믹스"
        fill
        priority
        className="object-cover opacity-45"
      />

      <div className="relative z-10 flex min-h-95 flex-col justify-center px-10 py-12 md:px-16">
        <span className="mb-5 text-xs font-bold tracking-[0.3em] text-[#E7A77C]">
          YOUR BOOK PLAYLIST
        </span>

        <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
          오늘은 어떤 책을
          <br />
          믹싱할까요?
        </h1>

        <p className="mt-5 text-sm leading-7 text-white/80 md:text-base">
          책으로 만드는 나만의 플레이리스트.
          <br />
          마음에 드는 책을 모아 나만의 MIXTAPE를 만들어보세요.
        </p>

        <Link
          href="/my-mixtape/create"
          className="mt-8 w-fit rounded-full bg-[#C16E43] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#A95B35]"
        >
          + 나만의 믹스 만들기
        </Link>
      </div>
    </section>
  );
}
