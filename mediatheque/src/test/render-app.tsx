import { QueryClient } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "@/app/App";
import { createTestRouter } from "@/app/router";
import { useAuthStore } from "@/features/auth";
import type { User } from "@/features/auth";

export function renderApp(url: string, options: { user?: User } = {}) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const router = createTestRouter(queryClient, [url]);
  if (options.user) useAuthStore.getState().login(options.user);
  render(<App queryClient={queryClient} router={router} />);
  return { router, queryClient, user: userEvent.setup() };
}
