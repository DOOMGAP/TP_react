import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/features/auth";
import { bookQueries, useReturnBook } from "@/features/books";
import { ErrorView } from "@/shared/ui/ErrorView";
import { Panel } from "@/shared/ui/Panel";
import { LoanRow } from "../components/LoanRow";

export function LoansPage() {
  const user = useCurrentUser();
  const { data: loans } = useSuspenseQuery(bookQueries.borrowedBy(user.id));
  const returnMutation = useReturnBook(user.id);
  const [failedIds, setFailedIds] = useState<string[]>([]);

  function returnLoan(id: string) {
    setFailedIds((ids) => ids.filter((failedId) => failedId !== id));
    returnMutation.mutate(id, {
      onError: () => setFailedIds((ids) => [...ids, id]),
    });
  }

  return (
    <Panel title="Mes emprunts">
      {failedIds.length > 0 && (
        <ErrorView message="Le retour a échoué : le livre est revenu dans la liste." />
      )}
      {loans.length === 0 ? (
        <p>Vous n'avez aucun emprunt en cours.</p>
      ) : (
        <ul className="grid gap-3">
          {loans.map((book) => (
            <LoanRow
              key={book.id}
              book={book}
              onReturn={() => returnLoan(book.id)}
              pending={returnMutation.isPending && returnMutation.variables === book.id}
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}
