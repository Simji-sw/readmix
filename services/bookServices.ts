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

const YES24_BASE_URL = "https://apis.yes24.com/v1";

// YES24 API 응답의 도서 정보 타입
interface Yes24Book {
  itemId: number;
  title: string;
  author: string;
  publisher: string;
  isbn13: string;
  isbn10: string;
  publishDate: string;
  cover: string;
  goodsSortNm: string;
  contentDetail?: {
    bookIntroduction?: string | null;
  } | null;
}

// YES24 API 공통 응답 타입
interface Yes24ApiResponse {
  success: boolean;
  message: string;
  errorCode: string | null;
  data: {
    items: Yes24Book[];
    currentPage: number;
    pageSize: number;
    totalCount: number;
  } | null;
}

// 공통 도서 목록 조회 함수
async function fetchBooks(endpoint: string, pageSize: number): Promise<Book[]> {
  const apiKey = process.env.YES24_API_KEY;

  if (!apiKey) {
    throw new Error("YES24_API_KEY가 설정되지 않았습니다.");
  }

  const params = new URLSearchParams({
    categoryId: "001",
    page: "1",
    pageSize: String(pageSize),
    detail: "N",
  });

  const response = await fetch(`${YES24_BASE_URL}${endpoint}?${params.toString()}`, {
    headers: {
      "X-Api-Key": apiKey,
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(`YES24 API 호출 실패: ${response.status}`);
  }

  const result: Yes24ApiResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(`YES24 API 오류: ${result.message}`);
  }

  // YES24 응답 데이터를 READMIX Book 타입으로 변환
  return result.data.items.map((item) => ({
    isbn: item.isbn13 || item.isbn10 || String(item.itemId),
    title: item.title,
    author: item.author,
    publisher: item.publisher,
    pubDate: item.publishDate,
    cover: item.cover,
    description: item.contentDetail?.bookIntroduction ?? "",
    categoryName: item.goodsSortNm,
  }));
}

// 베스트셀러 조회
export async function getBestsellerBooks(pageSize: number = 5): Promise<Book[]> {
  return fetchBooks("/category/bestseller", pageSize);
}

// 스테디셀러 조회
export async function getSteadySellerBooks(pageSize: number = 5): Promise<Book[]> {
  return fetchBooks("/category/bestsellerSteady", pageSize);
}

// 도서 상세 조회

export async function getBookDetail(isbn: string): Promise<Book | null> {
  const apiKey = process.env.YES24_API_KEY;

  if (!apiKey) {
    throw new Error("YES24_API_KEY가 설정되지 않았습니다.");
  }

  const params = new URLSearchParams({
    searchType: "ISBN13",
    query: isbn,
    detail: "Y",
  });

  const response = await fetch(`${YES24_BASE_URL}/goods/itemDetail?${params.toString()}`, {
    headers: {
      "X-Api-Key": apiKey,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`YES24 API 요청 실패: ${response.status}`);
  }

  const result: Yes24ApiResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(result.message || "도서 상세 조회에 실패했습니다.");
  }

  const item = result.data.items[0];

  // 조회 결과가 없는 경우
  if (!item) {
    return null;
  }

  // YES24 응답 데이터를 프로젝트 Book 타입으로 변환
  return {
    isbn: item.isbn13 || item.isbn10 || String(item.itemId),
    title: item.title,
    author: item.author,
    publisher: item.publisher,
    pubDate: item.publishDate,
    cover: item.cover,
    description: item.contentDetail?.bookIntroduction ?? "",
    categoryName: item.goodsSortNm,
  };
}

// 도서 검색
export async function searchBooks(
  keyword: string,
  pageSize: number = 20,
  page: number = 1,
): Promise<Book[]> {
  const apiKey = process.env.YES24_API_KEY;

  if (!apiKey) {
    throw new Error("YES24_API_KEY가 설정되지 않았습니다.");
  }

  const trimmedKeyword = keyword.trim();

  if (!trimmedKeyword) {
    return [];
  }

  const params = new URLSearchParams({
    query: trimmedKeyword,
    category: "BOOK",
    page: String(page),
    pageSize: String(pageSize),
    detail: "N",
  });

  const response = await fetch(`${YES24_BASE_URL}/goods/itemList?${params.toString()}`, {
    headers: {
      "X-Api-Key": apiKey,
    },
    cache: "no-store",
  });

  const result: Yes24ApiResponse = await response.json();

  if (response.status === 404 && result.errorCode === "SEARCH_001") {
    return [];
  }

  if (!response.ok) {
    throw new Error(`YES24 도서 검색 실패: ${response.status}`);
  }

  if (!result.success || !result.data) {
    throw new Error(`YES24 API 오류: ${result.message}`);
  }

  return result.data.items.map((item) => ({
    isbn: item.isbn13 || item.isbn10 || String(item.itemId),
    title: item.title,
    author: item.author,
    publisher: item.publisher,
    pubDate: item.publishDate,
    cover: item.cover,
    description: item.contentDetail?.bookIntroduction ?? "",
    categoryName: item.goodsSortNm,
  }));
}
