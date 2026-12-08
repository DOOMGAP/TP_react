import { http, HttpResponse } from "msw";
import type { Book } from "@/features/books";
import type { User } from "@/features/auth";

type TestUser = User & { password: string };

const initialBooks: Book[] = [
  {
    id: "1",
    title: "Vingt mille lieues sous les mers",
    author: "Jules Verne",
    isbn: "9782526018158",
    genre: "roman",
    year: 1870,
    borrowedBy: "u2",
    dueDate: "2026-01-01",
  },
  {
    id: "2",
    title: "Madame Bovary",
    author: "Gustave Flaubert",
    isbn: "9782908301663",
    genre: "roman",
    year: 1857,
    borrowedBy: "u2",
    dueDate: "2099-12-15",
  },
  {
    id: "12",
    title: "Fondation",
    author: "Isaac Asimov",
    isbn: "9782895559795",
    genre: "sf",
    year: 1951,
    borrowedBy: null,
    dueDate: null,
  },
  {
    id: "13",
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    isbn: "9782711471041",
    genre: "sf",
    year: 1953,
    borrowedBy: null,
    dueDate: null,
  },
];

export const lea: TestUser = {
  id: "u2",
  name: "Léa Martin",
  email: "lea@mediatheque.fr",
  role: "member",
  password: "lea",
};

export const admin: TestUser = {
  id: "u1",
  name: "Camille Admin",
  email: "admin@mediatheque.fr",
  role: "admin",
  password: "admin",
};

const users = [lea, admin];
let books: Book[] = [];

export function resetBooks() {
  books = structuredClone(initialBooks);
}

resetBooks();

export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const url = new URL(request.url);
    const borrowedBy = url.searchParams.get("borrowedBy");
    const genre = url.searchParams.get("genre");
    const title = url.searchParams.get("title:contains")?.toLocaleLowerCase();
    const sort = url.searchParams.get("_sort") ?? "title";
    const page = Number(url.searchParams.get("_page") ?? "1");
    const perPage = Number(url.searchParams.get("_per_page") ?? String(books.length));

    let results = books.filter((book) => {
      if (borrowedBy && book.borrowedBy !== borrowedBy) return false;
      if (genre && book.genre !== genre) return false;
      if (title && !book.title.toLocaleLowerCase().includes(title)) return false;
      return true;
    });
    results = results.toSorted((a, b) => {
      const descending = sort.startsWith("-");
      const field = descending ? sort.slice(1) : sort;
      const order =
        field === "year"
          ? a.year - b.year
          : field === "dueDate"
            ? String(a.dueDate).localeCompare(String(b.dueDate))
            : a.title.localeCompare(b.title, "fr");
      return descending ? -order : order;
    });

    if (url.searchParams.has("_page") || url.searchParams.has("_per_page")) {
      const start = (page - 1) * perPage;
      return HttpResponse.json({
        data: results.slice(start, start + perPage),
        items: results.length,
        pages: Math.ceil(results.length / perPage),
      });
    }
    return HttpResponse.json(results);
  }),
  http.get("*/api/books/:id", ({ params }) => {
    const book = books.find((item) => item.id === params.id);
    return book
      ? HttpResponse.json(book)
      : HttpResponse.json({ error: "not_found" }, { status: 404 });
  }),
  http.post("*/api/books", async ({ request }) => {
    const input = (await request.json()) as Omit<Book, "id" | "borrowedBy" | "dueDate">;
    if (books.some((book) => book.isbn === input.isbn)) {
      return HttpResponse.json({ error: "isbn_taken" }, { status: 409 });
    }
    const book: Book = {
      ...input,
      id: String(Date.now()),
      borrowedBy: null,
      dueDate: null,
    };
    books.push(book);
    return HttpResponse.json(book, { status: 201 });
  }),
  http.patch("*/api/books/:id", async ({ params, request }) => {
    const book = books.find((item) => item.id === params.id);
    if (!book) return HttpResponse.json({ error: "not_found" }, { status: 404 });
    const update = (await request.json()) as Partial<Book>;
    Object.assign(book, update);
    return HttpResponse.json(book);
  }),
  http.post("*/api/login", async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string };
    const user = users.find(
      (candidate) =>
        candidate.email === body.email && candidate.password === body.password,
    );
    if (!user) {
      return HttpResponse.json({ error: "invalid_credentials" }, { status: 401 });
    }
    const { password: _password, ...publicUser } = user;
    return HttpResponse.json(publicUser);
  }),
];
