"use client";

import { useEffect, useState } from "react";
import { Book } from "@/types/book";

interface Props {
  book: Book;
}

export default function AddToLibraryButton({ book }: Props) {
  const [isAdded, setIsAdded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedBooks: Book[] = JSON.parse(localStorage.getItem("myLibrary") || "[]");

    const exists = savedBooks.some((savedBook) => savedBook.isbn === book.isbn);

    // 이미 담긴 책인지 확인하는 용도로 사용
    if (exists) {
      setIsAdded(true);
    }

    setIsLoaded(true);
  }, [book.isbn]);

  const handleAdd = () => {
    const savedBooks: Book[] = JSON.parse(localStorage.getItem("myLibrary") || "[]");

    if (isAdded) return;

    localStorage.setItem("myLibrary", JSON.stringify([...savedBooks, book]));

    setIsAdded(true);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={isAdded}
      className={`
      w-full max-w-sm py-3.5 px-6
      rounded-lg font-semibold text-sm
      transition-all duration-200
      ${
        isAdded
          ? "bg-green-50 text-green-700 border border-green-200 cursor-default"
          : "bg-gray-900 text-white hover:bg-gray-700 active:scale-[0.98] shadow-sm"
      }
    `}
    >
      {isAdded ? (
        <span className="flex items-center justify-center gap-2">
          <span>✓</span>
          My Library에 담기 완료
        </span>
      ) : (
        "＋ My Library에 담기"
      )}
    </button>
  );
}
