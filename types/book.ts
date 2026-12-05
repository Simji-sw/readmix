// 기본 도서 정보
export interface Book {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  pubDate: string;
  cover: string;
  description: string;
  categoryName: string;
}

// 개인 도서 목록
export interface MyBook extends Book {
  addedAt: string;
}

// 추천 리스트에 포함되는 도서
export interface RecommendedBook {
  isbn: string;
  order: number;
}

// 추천 리스트
export interface BookRecommendation {
  id: string;
  title: string;
  keywords: string[];
  description?: string;
  books: RecommendedBook[];
  createdAt: string;
}
