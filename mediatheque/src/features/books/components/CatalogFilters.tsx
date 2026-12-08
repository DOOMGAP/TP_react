import { GENRES, GENRE_LABELS } from "../api/schemas";
import type { CatalogSearch } from "../search";
import { Field } from "@/shared/ui/Field";

export function CatalogFilters({
  search,
  onChange,
}: {
  search: CatalogSearch;
  onChange: (
    changes: Partial<Record<keyof CatalogSearch, string>>,
    options?: { replace?: boolean },
  ) => void;
}) {
  return (
    <div className="grid gap-4 rounded-xl border bg-white p-4 sm:grid-cols-3 dark:bg-slate-900">
      <Field
        label="Titre"
        value={search.q}
        onChange={(event) =>
          onChange({ q: event.currentTarget.value, page: "1" }, { replace: true })
        }
      />
      <label className="grid gap-1 text-sm font-medium">
        Genre
        <select
          className="rounded-md border bg-background px-3 py-2"
          value={search.genre}
          onChange={(event) => {
            const value = event.currentTarget.value;
            const genre = GENRES.find((candidate) => candidate === value) ?? "tous";
            onChange({ genre, page: "1" }, { replace: false });
          }}
        >
          <option value="tous">Tous les genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Tri
        <select
          className="rounded-md border bg-background px-3 py-2"
          value={search.sort}
          onChange={(event) =>
            onChange({ sort: event.currentTarget.value, page: "1" })
          }
        >
          <option value="title">Titre (A → Z)</option>
          <option value="-year">Plus récents</option>
        </select>
      </label>
    </div>
  );
}
