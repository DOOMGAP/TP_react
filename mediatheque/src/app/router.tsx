import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  createMemoryRouter,
  data,
  Navigate,
  type RouteObject,
} from "react-router";
import type { QueryClient } from "@tanstack/react-query";
import { LoginPage, RequireAuth } from "@/features/auth";
import { CatalogPage, BookPage, bookLoader, loadAdminPage } from "@/features/books";
import { LoansPage } from "@/features/loans";
import { Spinner } from "@/shared/ui/Spinner";
import { RootLayout } from "./RootLayout";
import { RouteError } from "./RouteError";

const AdminPage = lazy(loadAdminPage);

export function createRoutes(queryClient: QueryClient): RouteObject[] {
  return [
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <RouteError />,
      children: [
        { index: true, element: <Navigate to="/catalogue" replace /> },
        {
          errorElement: <RouteError />,
          children: [
            { path: "login", element: <LoginPage /> },
            { path: "catalogue", element: <CatalogPage /> },
            {
              path: "catalogue/:bookId",
              loader: bookLoader(queryClient),
              element: <BookPage />,
            },
            {
              element: <RequireAuth />,
              children: [{ path: "emprunts", element: <LoansPage /> }],
            },
            {
              element: <RequireAuth role="admin" />,
              children: [
                {
                  path: "admin",
                  element: (
                    <Suspense fallback={<Spinner />}>
                      <AdminPage />
                    </Suspense>
                  ),
                },
              ],
            },
            {
              path: "*",
              loader: () => {
                throw data("Cette adresse ne mène nulle part.", { status: 404 });
              },
            },
          ],
        },
      ],
    },
  ];
}

export function createAppRouter(queryClient: QueryClient) {
  return createBrowserRouter(createRoutes(queryClient));
}

export function createTestRouter(
  queryClient: QueryClient,
  initialEntries: string[],
) {
  return createMemoryRouter(createRoutes(queryClient), { initialEntries });
}
