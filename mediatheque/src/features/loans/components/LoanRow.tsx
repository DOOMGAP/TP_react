import { Link } from "react-router";
import { formatDate, formatDueIn, daysUntil } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { GenreBadge } from "@/features/books";
import type { Book } from "@/features/books";

export function LoanRow({
  book,
  onReturn,
  pending,
}: {
  book: Book;
  onReturn: () => void;
  pending: boolean;
}) {
  if (!book.dueDate) return null;
  const overdue = daysUntil(book.dueDate) < 0;
  return (
    <li className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-white p-4 dark:bg-slate-900">
      <div className="grid gap-2">
        <Link to={`/catalogue/${book.id}`} className="font-semibold underline">
          {book.title}
        </Link>
        <GenreBadge genre={book.genre} />
        <p className={cn("text-sm", overdue && "font-medium text-red-700")}>
          {overdue
            ? `En retard : ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})`
            : `À rendre ${formatDueIn(book.dueDate)} (${formatDate(book.dueDate)})`}
        </p>
      </div>
      <Button variant="outline" disabled={pending} onClick={onReturn}>
        {pending ? "Retour…" : "Rendre"}
      </Button>
    </li>
  );
}
