import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { useAuthStore } from "@/features/auth";
import { useThemeStore } from "@/features/theme";
import { resetBooks } from "./handlers";
import { server } from "./server";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetBooks();
  useAuthStore.getState().logout();
  useThemeStore.setState({ theme: "light" });
  localStorage.clear();
});

afterAll(() => server.close());
