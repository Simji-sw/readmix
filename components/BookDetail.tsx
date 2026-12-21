import Image from "next/image";

import type { Book } from "@/types/book";
import AddToLibraryButton from "@/components/AddToLibraryButton";

interface Props {
  book: Book;
}

export default function BookDetail({ book }: Props) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* 1. 책 기본 정보 */}
      <section className="flex flex-col sm:flex-row gap-8 mb-10">
        {/* 책 표지 */}
        <div className="shrink-0 w-48 mx-auto sm:mx-0">
          <Image
            src={book.cover}
            alt={`${book.title} 표지`}
            width={300}
            height={450}
            className="w-full rounded-lg shadow-md"
          />
        </div>

        {/* 책 정보 */}
        <div className="flex flex-col justify-center gap-4">
          <h1 className="text-2xl font-bold">{book.title}</h1>

          <div className="space-y-3 text-gray-600">
            <p>
              <span className="font-semibold text-gray-800">저자</span> {book.author}
            </p>

            <p>
              <span className="font-semibold text-gray-800">출판사</span> {book.publisher}
            </p>

            <p>
              <span className="font-semibold text-gray-800">출간일</span> {book.pubDate}
            </p>
          </div>
        </div>
      </section>

      {/* 2. My Library 담기 버튼 */}
      <section className="flex justify-center mb-12">
        <AddToLibraryButton book={book} />
      </section>

      {/* 3. 책 소개 */}
      <section className="border-t pt-8">
        <h2 className="text-xl font-bold mb-5">책 소개</h2>

        <p className="text-gray-600 leading-8 whitespace-pre-line">
          {book.description || "등록된 책 소개가 없습니다."}
        </p>
      </section>
    </div>
  );
}
