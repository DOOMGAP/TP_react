import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { bookQueries } from "../api/queries";
import type { Book } from "../api/schemas";
import { Availability } from "./Availability";
import { GenreBadge } from "./GenreBadge";
import { Button } from "@/shared/ui/button";

export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();
  const location = useLocation();
  const prefetch = () => {
    void queryClient.prefetchQuery(bookQueries.detail(book.id));
  };

  return (
    <article className="grid gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-lg font-semibold">{book.title}</h2>
      <GenreBadge genre={book.genre} />
      <p className="text-sm text-slate-600 dark:text-slate-300">{book.author}</p>
      <Availability book={book} />
      <Button
        variant="ghost"
        className="w-fit px-0"
        aria-expanded={showDetails}
        onClick={() => setShowDetails((value) => !value)}
      >
        {showDetails ? "Moins d'infos" : "Plus d'infos"}
      </Button>
      {showDetails && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 text-sm">
          <dt>Année</dt>
          <dd>{book.year}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
        </dl>
      )}
      <Link
        to={`/catalogue/${book.id}${location.search}`}
        onMouseEnter={prefetch}
        onFocus={prefetch}
        className="text-sm font-medium text-blue-700 underline dark:text-blue-300"
      >
        Voir la fiche
      </Link>
    </article>
  );
}
