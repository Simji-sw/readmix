import { Suspense } from "react";
import BookList from "@/components/BookList";
import { searchBooks } from "@/services/bookServices";

interface SearchPageProps {
  searchParams: Promise<{
    keyword?: string;
  }>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10">
      <h1 className="mb-8 text-2xl font-bold">검색 결과</h1>

      <Suspense
        fallback={
          <p className="py-16 text-center text-gray-500">검색 결과를 불러오는 중입니다...</p>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchResults({ searchParams }: SearchPageProps) {
  const { keyword } = await searchParams;
  const trimmedKeyword = keyword?.trim() ?? "";

  if (!trimmedKeyword) {
    return <p className="py-16 text-center text-gray-500">검색어를 입력해주세요.</p>;
  }

  const books = await searchBooks(trimmedKeyword);

  return (
    <>
      <p className="mb-8 text-gray-500">
        &apos;{trimmedKeyword}&apos; 검색 결과 {books.length}권
      </p>

      {books.length > 0 ? (
        <BookList books={books} layout="vertical" variant="detailed" />
      ) : (
        <p className="py-16 text-center text-gray-500">검색 결과가 없습니다.</p>
      )}
    </>
  );
}
