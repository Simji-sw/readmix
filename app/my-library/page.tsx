"use client";

import { useEffect, useState } from "react";
import type { Book } from "@/types/book";
import BookList from "@/components/BookList";

export default function MyLibraryPage() {
  const [myBooks, setMyBooks] = useState<Book[]>([]);

  useEffect(() => {
    const savedBooks: Book[] = JSON.parse(localStorage.getItem("myLibrary") || "[]");

    setMyBooks(savedBooks);
  }, []);

  return (
    <main className="w-full max-w-360 mx-auto px-6 lg:px-12 py-12">
      {/* 페이지 타이틀 */}
      <section className="flex items-center justify-between mb-12">
        <div>
          <p className="text-sm font-semibold text-gray-400 tracking-widest mb-3">MY COLLECTION</p>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">My Library</h1>

          <p className="text-gray-500">나만의 책장을 채우고, 읽고 싶은 책들을 모아보세요.</p>
        </div>
      </section>

      {/* 책 목록 */}
      <section>
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-800">내가 담은 책</h2>

          <span className="text-sm text-gray-400">총 {myBooks.length}권</span>
        </div>

        {myBooks.length > 0 ? (
          <BookList books={myBooks} layout="vertical" variant="detailed" />
        ) : (
          <div className="py-24 text-center">
            <p className="text-4xl mb-5">📚</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">아직 담긴 책이 없어요.</h3>
            <p className="text-sm text-gray-400">마음에 드는 책을 찾아 나만의 책장에 담아보세요.</p>
          </div>
        )}
      </section>
    </main>
  );
}
