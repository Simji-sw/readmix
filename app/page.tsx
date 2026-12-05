//import Image from "next/image";
import { getBestsellerBooks, getSteadySellerBooks } from "@/services/bookServices";
import BookCard from "@/components/BookCard";

export default async function Home() {
  const steadyBooks = await getSteadySellerBooks();
  const bestBooks = await getBestsellerBooks();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>React CoP toy project 준비</div>
        <section>
          <h2>베스트셀러</h2>

          <div className="flex gap-4">
            {bestBooks.map((book) => (
              <BookCard key={book.isbn} book={book} />
            ))}
          </div>
        </section>
        <section>
          <h2>스테디셀러</h2>

          <div className="flex gap-4">
            {steadyBooks.map((book) => (
              <BookCard key={book.isbn} book={book} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
