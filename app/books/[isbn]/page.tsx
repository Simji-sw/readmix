import MainHeader from "@/components/layout/MainHeader";
import BookDetail from "@/components/BookDetail";

import { getBookDetail } from "@/services/bookServices";

interface BookDetailPageProps {
  params: Promise<{
    isbn: string;
  }>;
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { isbn } = await params;

  // ISBN으로 도서 정보 조회
  const book = await getBookDetail(isbn);

  if (!book) {
    return <div>책 정보를 찾을 수 없습니다.</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#292824]">
      <MainHeader />

      <BookDetail book={book} />
    </div>
  );
}
