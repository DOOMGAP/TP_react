import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "../api/queries";
import { CatalogFilters } from "../components/CatalogFilters";
import { BookGrid } from "../components/BookGrid";
import { Pagination } from "../components/Pagination";
import {
  DEFAULT_PARAMS,
  parseCatalogSearch,
  type CatalogSearch,
} from "../search";
import { Panel } from "@/shared/ui/Panel";
import { Spinner } from "@/shared/ui/Spinner";
import { ErrorView } from "@/shared/ui/ErrorView";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);
  const query = useQuery(bookQueries.list(search));

  function changeSearch(
    changes: Partial<Record<keyof CatalogSearch, string>>,
    options?: { replace?: boolean },
  ) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        for (const [key, value] of Object.entries(changes)) {
          if (!value || value === DEFAULT_PARAMS[key]) next.delete(key);
          else next.set(key, value);
        }
        return next;
      },
      { replace: options?.replace ?? false },
    );
  }

  if (query.isPending) return <Spinner />;
  if (query.isError) {
    return (
      <ErrorView
        message="Impossible de charger le catalogue."
        onRetry={() => void query.refetch()}
      />
    );
  }

  const { data } = query;
  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />
      <p aria-live="polite">
        {data.items} {data.items === 1 ? "livre" : "livres"}
      </p>
      <div className={query.isPlaceholderData ? "opacity-50" : undefined}>
        <BookGrid books={data.data} />
      </div>
      <Pagination
        page={search.page}
        pages={data.pages}
        onPageChange={(page) => changeSearch({ page: String(page) })}
      />
    </Panel>
  );
}
