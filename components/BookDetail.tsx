import type { Book } from "@/types/book";
import Image from "next/image";

interface BookDetailProps {
  book: Book;
}

export default function BookDetail({ book }: BookDetailProps) {
  return (
    <div>
      <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <Image src={book.cover} alt={book.title} fill sizes="96px" className="object-cover" />
      </div>

      <div className="flex flex-col justify-center gap-2">
        <h3 className="font-semibold">{book.title}</h3>
        <p className="text-sm text-gray-600">{book.author}</p>
        <p className="text-xs text-gray-500">{book.publisher}</p>
        <p className="text-xs text-gray-500">{book.pubDate}</p>
        <p className="text-xs text-gray-500">{book.description}</p>
        <p className="text-xs text-gray-500">{book.categoryName}</p>
      </div>
    </div>
  );
}

/**
 * isbn: string;
  title: string;
  author: string;
  publisher: string;
  pubDate: string;
  cover: string;
  description: string;
  categoryName: string;
 */
