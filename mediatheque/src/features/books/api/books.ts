import { z } from "zod";
import { addDays, toIsoDate } from "@/shared/lib/format";
import { http } from "@/shared/api/http";
import { BookPageSchema, BookSchema, type Book, type BookInput } from "./schemas";
import type { CatalogSearch } from "../search";

const BooksSchema = z.array(BookSchema);
const BorrowedBySchema = z.string();

export async function fetchBooks(filters: CatalogSearch) {
  const search = new URLSearchParams({
    _page: String(filters.page),
    _per_page: import.meta.env.VITE_PAGE_SIZE,
    _sort: filters.sort,
  });
  if (filters.q) search.set("title:contains", filters.q);
  if (filters.genre !== "tous") search.set("genre", filters.genre);
  return http(`/books?${search}`, BookPageSchema);
}

export function fetchBook(id: string): Promise<Book> {
  return http(`/books/${encodeURIComponent(id)}`, BookSchema);
}

export function fetchBorrowedBy(userId: string): Promise<Book[]> {
  const search = new URLSearchParams({ borrowedBy: userId, _sort: "dueDate" });
  return http(`/books?${search}`, BooksSchema);
}

export function borrowBook(id: string, userId: string): Promise<Book> {
  return http(`/books/${encodeURIComponent(id)}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({
      borrowedBy: userId,
      dueDate: toIsoDate(addDays(new Date(), 21)),
    }),
  });
}

export function returnBook(id: string): Promise<Book> {
  return http(`/books/${encodeURIComponent(id)}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({ borrowedBy: null, dueDate: null }),
  });
}

export function createBook(input: BookInput): Promise<Book> {
  return http("/books", BookSchema, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export { BorrowedBySchema };
