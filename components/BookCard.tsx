import type { Book } from "@/types/book";
import Link from "next/link";
import Image from "next/image";

interface BookCardProps {
  book: Book;
  variant?: "compact" | "detailed";
}

export default function BookCard({ book, variant = "compact" }: BookCardProps) {
  if (variant === "compact") {
    return (
      <Link href={`/books/${book.isbn}`} className="min-w-0">
        <div className="relative mb-2 aspect-2/3 overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={book.cover}
            alt={book.title}
            fill
            sizes="(max-width: 768px) 40vw, 18vw"
            className="object-cover"
          />
        </div>

        <h3 className="truncate text-sm font-semibold">{book.title}</h3>
      </Link>
    );
  }

  return (
    <Link href={`/books/${book.isbn}`} className="flex gap-4 border-b border-gray-200 pb-4">
      <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <Image src={book.cover} alt={book.title} fill sizes="96px" className="object-cover" />
      </div>

      <div className="flex flex-col justify-center gap-2">
        <h3 className="font-semibold">{book.title}</h3>
        <p className="text-sm text-gray-600">{book.author}</p>
        <p className="text-xs text-gray-500">{book.publisher}</p>
      </div>
    </Link>
  );
}
