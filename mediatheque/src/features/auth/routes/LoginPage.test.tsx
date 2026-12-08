import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "@/test/render-app";

describe("login route", () => {
  it("returns to the originally requested private page", async () => {
    const { user, router } = renderApp("/emprunts");
    expect(await screen.findByRole("heading", { name: "Connexion" })).toBeInTheDocument();
    await user.type(screen.getByLabelText("E-mail"), "lea@mediatheque.fr");
    await user.type(screen.getByLabelText("Mot de passe"), "lea");
    await user.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByRole("heading", { name: "Mes emprunts" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/emprunts");
  });

  it("shows a bad-password error and preserves the email", async () => {
    const { user } = renderApp("/login");
    const email = screen.getByLabelText("E-mail");
    await user.type(email, "lea@mediatheque.fr");
    await user.type(screen.getByLabelText("Mot de passe"), "incorrect");
    await user.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "E-mail ou mot de passe incorrect.",
    );
    expect(email).toHaveValue("lea@mediatheque.fr");
  });
});
