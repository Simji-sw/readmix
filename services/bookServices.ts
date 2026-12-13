import type { Book } from "@/types/book";

// 목업 도서 데이터
export const mockBooks: Book[] = [
  {
    isbn: "9788936434120",
    title: "소년이 온다",
    author: "한강",
    publisher: "창비",
    pubDate: "2014-05-19",
    cover: "/images/book_default.png",
    description:
      "1980년 5월 광주의 이야기를 통해 인간의 존엄성과 폭력, 기억에 대해 깊이 있게 다루는 소설.",
    categoryName: "소설",
  },
  {
    isbn: "9788937460449",
    title: "데미안",
    author: "헤르만 헤세",
    publisher: "민음사",
    pubDate: "2000-12-20",
    cover: "/images/book_default.png",
    description:
      "자아를 찾아가는 한 소년의 성장 과정을 그린 작품으로, 내면의 세계와 자기 발견을 이야기한다.",
    categoryName: "세계문학",
  },
  {
    isbn: "9788936434595",
    title: "채식주의자",
    author: "한강",
    publisher: "창비",
    pubDate: "2007-10-30",
    cover: "/images/book_default.png",
    description:
      "어느 날 갑자기 육식을 거부하기 시작한 여성과 그녀를 둘러싼 가족의 이야기를 통해 인간의 욕망과 폭력성을 그려낸 소설.",
    categoryName: "소설",
  },
  {
    isbn: "9788934972464",
    title: "미움받을 용기",
    author: "기시미 이치로, 고가 후미타케",
    publisher: "인플루엔셜",
    pubDate: "2014-11-17",
    cover: "/images/book_default.png",
    description:
      "아들러 심리학을 바탕으로 타인의 시선에서 벗어나 자기 삶을 주체적으로 살아가는 방법을 대화 형식으로 풀어낸 책.",
    categoryName: "인문",
  },
];

// 베스트셀러 조회
export async function getBestsellerBooks(): Promise<Book[]> {
  // API 호출 및 데이터 변환
  return mockBooks;
}

// 스테디셀러 조회
export async function getSteadySellerBooks(): Promise<Book[]> {
  // API 호출 및 데이터 변환
  return mockBooks;
}

// 도서 검색
export async function searchBooks(keyword: string): Promise<Book[]> {
  // 검색어를 이용한 API 호출
  return [];
}

// 도서 상세 조회
export async function getBookDetail(isbn: string): Promise<Book | null> {
  // ISBN을 이용한 상세 정보 조회(도서 정보 전부 다 출력)
  const book = mockBooks.find((book) => book.isbn === isbn);

  return book ?? null;
}
