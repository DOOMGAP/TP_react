import { readFileSync } from "node:fs";
import { BookSchema } from "../src/features/books/api/schemas.ts";
import { z } from "zod";

const file = process.argv[2] ?? "db.json";
const contents: unknown = JSON.parse(readFileSync(file, "utf8"));
const database = z.object({ books: z.array(z.unknown()) }).parse(contents);
let invalid = 0;

for (const [index, rawBook] of database.books.entries()) {
  const result = BookSchema.safeParse(rawBook);
  if (!result.success) {
    invalid += 1;
    console.error(`Livre n°${index + 1} refusé :`);
    console.error(z.prettifyError(result.error));
  }
}

if (invalid === 0) {
  console.log(`${database.books.length} livres valides.`);
} else {
  console.log(`${invalid} livre(s) refusé(s) sur ${database.books.length}.`);
}
