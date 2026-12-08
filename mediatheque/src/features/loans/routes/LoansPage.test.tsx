import { delay, http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { server } from "@/test/server";
import { lea } from "@/test/handlers";
import { renderApp } from "@/test/render-app";

describe("loan returns", () => {
  it("removes a returned loan optimistically while the server is pending", async () => {
    server.use(
      http.patch("*/api/books/:id", async () => {
        await delay("infinite");
        return HttpResponse.json({});
      }),
    );
    const { user } = renderApp("/emprunts", { user: lea });
    await screen.findByRole("link", { name: "Vingt mille lieues sous les mers" });
    await user.click(screen.getAllByRole("button", { name: "Rendre" })[0]);
    await waitFor(() => {
      expect(
        screen.queryByRole("link", { name: "Vingt mille lieues sous les mers" }),
      ).not.toBeInTheDocument();
    });
  });

  it("restores a loan after the server rejects the return", async () => {
    server.use(
      http.patch("*/api/books/:id", () =>
        HttpResponse.json({ error: "server_error" }, { status: 500 }),
      ),
    );
    const { user } = renderApp("/emprunts", { user: lea });
    await screen.findByRole("link", { name: "Vingt mille lieues sous les mers" });
    await user.click(screen.getAllByRole("button", { name: "Rendre" })[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Le retour a échoué : le livre est revenu dans la liste.",
    );
    expect(
      screen.getByRole("link", { name: "Vingt mille lieues sous les mers" }),
    ).toBeInTheDocument();
  });
});
