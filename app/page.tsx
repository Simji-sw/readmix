//import Image from "next/image";
import MainHeader from "@/components/layout/MainHeader";
import HeroSection from "@/components/main/HeroSection";
import BookSection from "@/components/main/BookSection";
import HotMixSection from "@/components/main/HotMixSection";

import { getBestsellerBooks, getSteadySellerBooks } from "@/services/bookServices";

export default async function Home() {
  const steadyBooks = await getSteadySellerBooks();
  const bestBooks = await getBestsellerBooks();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#292824]">
      <MainHeader />

      <main className="mx-auto max-w-7xl px-6">
        <HeroSection />

        <div className="space-y-16 pb-24">
          <BookSection
            title="BESTSELLER"
            subtitle="지금 가장 많은 사랑을 받고 있는 책"
            books={bestBooks}
            href="/books/bestsellers"
          />
          <BookSection
            title="STEADYSELLER"
            subtitle="시간이 지나도 꾸준히 사랑받는 책"
            books={steadyBooks}
            href="/books/steadysellers"
          />

          <HotMixSection />
        </div>
      </main>
    </div>
  );
}
