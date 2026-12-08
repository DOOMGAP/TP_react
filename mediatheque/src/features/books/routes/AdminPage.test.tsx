import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { admin, lea } from "@/test/handlers";
import { renderApp } from "@/test/render-app";

type User = ReturnType<typeof userEvent.setup>;

async function openForm(user: User) {
  await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
}

async function enterValidBook(
  user: User,
  isbn = "9782253063339",
) {
  await user.type(screen.getByRole("textbox", { name: /^Titre/ }), "Les Fourmis");
  await user.type(screen.getByRole("textbox", { name: /^Auteur/ }), "Bernard Werber");
  await user.type(screen.getByRole("textbox", { name: /^ISBN/ }), isbn);
  await user.type(screen.getByRole("spinbutton", { name: /^Année/ }), "1991");
}

describe("admin route", () => {
  it("redirects a member away from administration", async () => {
    const { router } = renderApp("/admin", { user: lea });
    expect(await screen.findByRole("heading", { name: "Catalogue" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/catalogue");
  });

  it("validates fields and displays the duplicate ISBN error", async () => {
    const { user } = renderApp("/admin", { user: admin });
    await openForm(user);
    await user.click(screen.getByRole("button", { name: "Ajouter le livre" }));
    expect(await screen.findByText("Titre obligatoire")).toBeInTheDocument();
    expect(screen.getByText("Auteur obligatoire")).toBeInTheDocument();
    expect(screen.getByText("L'ISBN compte 13 chiffres")).toBeInTheDocument();
    expect(screen.getByText("Année obligatoire")).toBeInTheDocument();

    await enterValidBook(user, "9782526018158");
    await user.click(screen.getByRole("button", { name: "Ajouter le livre" }));
    expect(
      await screen.findByText("Cet ISBN est déjà au catalogue"),
    ).toBeInTheDocument();
  });

  it("creates a book and navigates to its detail page", async () => {
    const { user, router } = renderApp("/admin", { user: admin });
    await openForm(user);
    await enterValidBook(user);
    await user.click(screen.getByRole("button", { name: "Ajouter le livre" }));
    expect(await screen.findByRole("heading", { name: "Les Fourmis" })).toBeInTheDocument();
    expect(router.state.location.pathname).toMatch(/^\/catalogue\//);
  });
});
