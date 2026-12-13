import Link from "next/link";
import type { Book } from "@/types/book";
import BookList from "@/components/BookList";

interface BookSectionProps {
  title: string;
  subtitle: string;
  books: Book[];
  href: string;
}

export default function BookSection({ title, subtitle, books, href }: BookSectionProps) {
  return (
    <section>
      {/* Section Header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">{title}</h2>

          <p className="mt-2 text-sm text-[#88847C]">{subtitle}</p>
        </div>

        <Link href={href} className="text-sm font-semibold text-[#9A6A4E] hover:text-[#C16E43]">
          더보기 →
        </Link>
      </div>

      {/* Book List */}
      <BookList books={books.slice(0, 5)} layout="horizontal" variant="compact" />
    </section>
  );
}
