import type { Book } from "@/types/book";
import BookCard from "./BookCard";

interface BookListProps {
  books: Book[];
  layout?: "horizontal" | "vertical";
  variant?: "compact" | "detailed";
}

export default function BookList({
  books,
  layout = "horizontal",
  variant = "compact",
}: BookListProps) {
  return (
    <div
      className={
        layout === "horizontal"
          ? "grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5"
          : "flex flex-col gap-4"
      }
    >
      {books.map((book) => (
        <BookCard key={book.isbn} book={book} variant={variant} />
      ))}
    </div>
  );
}
