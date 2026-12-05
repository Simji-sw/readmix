import type { Book } from "@/types/book";
import Image from "next/image";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="flex gap-3 cursor-pointer">
      {/* 도서 표지 */}
      <Image
        src={book.cover}
        alt={`${book.title} 표지`}
        width={96}
        height={144}
        className="object-cover rounded"
      />

      {/* 도서 정보 */}
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold">{book.title}</h3>

        <p className="text-sm text-gray-600">{book.author}</p>
      </div>
    </div>
  );
}
