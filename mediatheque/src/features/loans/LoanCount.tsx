import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { bookQueries } from "@/features/books";

export function LoanCount({ userId }: { userId: string }) {
  const { data } = useQuery(bookQueries.borrowedBy(userId));
  return (
    <Link to="/emprunts" className="text-sm font-medium hover:underline">
      Mes emprunts{data ? ` (${data.length})` : ""}
    </Link>
  );
}
