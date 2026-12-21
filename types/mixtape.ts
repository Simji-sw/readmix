import type { Book } from "@/types/book";

export interface Mixtape {
  id: string;
  title: string;
  creator: string;

  keywords: string[];
  description: string;
  color: string;
  books: Book[];
}
