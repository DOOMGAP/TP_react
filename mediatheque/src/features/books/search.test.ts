import { describe, expect, it } from "vitest";
import { parseCatalogSearch } from "./search";

describe("catalog URL parsing", () => {
  it("uses defaults for an empty or invalid URL", () => {
    expect(parseCatalogSearch(new URLSearchParams())).toEqual({
      q: "",
      genre: "tous",
      sort: "title",
      page: 1,
    });
    expect(
      parseCatalogSearch(
        new URLSearchParams("genre=poesie&page=-3&sort=prix&q=%20"),
      ),
    ).toEqual({ q: "", genre: "tous", sort: "title", page: 1 });
  });

  it("converts a valid page value to a number", () => {
    expect(parseCatalogSearch(new URLSearchParams("page=2")).page).toBe(2);
  });
});
