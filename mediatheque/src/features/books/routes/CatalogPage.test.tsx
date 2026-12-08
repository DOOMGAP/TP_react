import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { server } from "@/test/server";
import { renderApp } from "@/test/render-app";

describe("catalog routes", () => {
  it("shows the catalogue", async () => {
    renderApp("/catalogue");
    expect(
      await screen.findByRole("heading", { name: "Fondation" }),
    ).toBeInTheDocument();
    expect(screen.getByText("4 livres")).toBeInTheDocument();
  });

  it("filters by genre and writes the filter to the URL", async () => {
    const { user, router } = renderApp("/catalogue");
    await screen.findByRole("heading", { name: "Fondation" });
    await user.selectOptions(screen.getByLabelText("Genre"), "sf");
    expect(await screen.findByText("2 livres")).toBeInTheDocument();
    expect(router.state.location.search).toBe("?genre=sf");
    expect(screen.queryByRole("heading", { name: "Madame Bovary" })).toBeNull();
  });

  it("reads filters from the initial URL", async () => {
    renderApp("/catalogue?genre=sf");
    expect(await screen.findByLabelText("Genre")).toHaveValue("sf");
    expect(screen.getByRole("heading", { name: "Fahrenheit 451" })).toBeInTheDocument();
  });

  it("preserves catalog filters when returning from a book", async () => {
    const { user, router } = renderApp("/catalogue?genre=sf");
    await screen.findByRole("heading", { name: "Fondation" });
    await user.click(screen.getAllByRole("link", { name: "Voir la fiche" })[0]);
    await screen.findByRole("heading", { name: "Fahrenheit 451" });
    await user.click(screen.getByRole("link", { name: /Retour au catalogue/ }));
    expect(await screen.findByLabelText("Genre")).toHaveValue("sf");
    expect(router.state.location.search).toBe("?genre=sf");
  });

  it("displays an API error", async () => {
    server.use(
      http.get("*/api/books", () =>
        HttpResponse.json({ error: "server_error" }, { status: 500 }),
      ),
    );
    renderApp("/catalogue");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Impossible de charger le catalogue.",
    );
  });

  it("shows the not-found route message for a missing book", async () => {
    renderApp("/catalogue/999");
    expect(await screen.findByText("Ce livre n'existe pas.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Page introuvable" })).toBeInTheDocument();
  });
});
