import { Link, useLocation, useParams } from "react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { HttpError } from "@/shared/api/http";
import { formatDate, formatDueIn } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { ErrorView } from "@/shared/ui/ErrorView";
import { useAuthStore } from "@/features/auth";
import { bookQueries } from "../api/queries";
import { useBorrowBook } from "../api/mutations";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";

export function BookPage() {
  const { bookId } = useParams();
  const location = useLocation();
  if (!bookId) throw new Error("Identifiant de livre manquant");
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));
  const user = useAuthStore((state) => state.user);
  const borrow = useBorrowBook();

  const borrowedByCurrentUser = Boolean(user && book.borrowedBy === user.id);
  const borrowError =
    borrow.error instanceof HttpError && borrow.error.status === 409
      ? borrow.error.code === "already_borrowed"
        ? "Quelqu'un vient d'emprunter ce livre."
        : borrow.error.code === "loan_limit"
          ? "Vous avez déjà 3 emprunts : rendez un livre d'abord."
          : "L'emprunt a échoué."
      : borrow.error
        ? "L'emprunt a échoué, réessayez."
        : null;

  return (
    <article className="mx-auto grid w-full max-w-3xl gap-5">
      <Link
        to={`/catalogue${location.search}`}
        className="text-sm text-blue-700 underline dark:text-blue-300"
      >
        ← Retour au catalogue
      </Link>
      <h1 className="text-3xl font-bold">{book.title}</h1>
      <GenreBadge genre={book.genre} />
      <p>{book.author}</p>
      <p>Publié en {book.year}</p>
      <p className="text-sm">ISBN : {book.isbn}</p>
      <Availability book={book} />
      {borrowedByCurrentUser && book.dueDate && (
        <p>
          Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)} (
          {formatDate(book.dueDate)}).
        </p>
      )}
      {!book.borrowedBy &&
        (user ? (
          <Button
            disabled={borrow.isPending}
            onClick={() => borrow.mutate({ id: book.id, userId: user.id })}
          >
            {borrow.isPending ? "Emprunt…" : "Emprunter"}
          </Button>
        ) : (
          <Link
            to={`/login?redirect=${encodeURIComponent(`/catalogue/${book.id}`)}`}
            className="text-blue-700 underline dark:text-blue-300"
          >
            Se connecter pour emprunter
          </Link>
        ))}
      {borrowError && <ErrorView message={borrowError} />}
    </article>
  );
}
