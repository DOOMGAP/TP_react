import { formatDate } from "@/shared/lib/format";
import type { Book } from "../api/schemas";

export function Availability({
  book,
}: {
  book: Pick<Book, "borrowedBy" | "dueDate">;
}) {
  return book.borrowedBy && book.dueDate ? (
    <p className="text-sm text-muted-foreground">
      Emprunté, retour prévu le {formatDate(book.dueDate)}
    </p>
  ) : (
    <p className="text-sm text-emerald-700">Disponible</p>
  );
}
