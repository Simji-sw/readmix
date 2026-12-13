import MainHeader from "@/components/layout/MainHeader";
import BookListHeader from "@/components/BookListHeader";
import BookList from "@/components/BookList";

import { getBestsellerBooks } from "@/services/bookServices";

export default async function BestSellerPage() {
  const books = await getBestsellerBooks();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#292824]">
      <MainHeader />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <BookListHeader
          title="BESTSELLER"
          description="지금 가장 많은 사랑을 받고 있는 책들을 만나보세요."
          count={books.length}
        />

        <BookList books={books} layout="vertical" variant="detailed" />
      </main>
    </div>
  );
}
