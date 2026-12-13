import MainHeader from "@/components/layout/MainHeader";
import BookListHeader from "@/components/BookListHeader";
import BookList from "@/components/BookList";

import { getSteadySellerBooks } from "@/services/bookServices";

export default async function SteadySellerPage() {
  const books = await getSteadySellerBooks();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#292824]">
      <MainHeader />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <BookListHeader
          title="STEADYSELLER"
          description="시간이 지나도 꾸준히 사랑받는 책들을 만나보세요."
          count={books.length}
        />

        <BookList books={books} layout="vertical" variant="detailed" />
      </main>
    </div>
  );
}
