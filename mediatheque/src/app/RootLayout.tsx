import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { useAuthStore } from "@/features/auth";
import { UserMenu } from "@/features/auth";
import { ThemeToggle } from "@/features/theme";
import { LoanCount } from "@/features/loans";
import { Spinner } from "@/shared/ui/Spinner";
import { cn } from "@/shared/lib/utils";

export function RootLayout() {
  const navigation = useNavigation();
  const user = useAuthStore((state) => state.user);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {navigation.state === "loading" && (
        <div className="h-0.5 bg-blue-600" aria-label="Navigation en cours" />
      )}
      <header className="border-b bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link to="/" className="text-xl font-bold">
            Médiathèque
          </Link>
          <nav aria-label="Navigation principale" className="flex flex-wrap items-center gap-4">
            <NavLink
              to="/catalogue"
              className={({ isActive }) =>
                cn(
                  "text-sm hover:underline",
                  isActive && "font-bold text-blue-700 dark:text-blue-300",
                )
              }
            >
              Catalogue
            </NavLink>
            {user && <LoanCount userId={user.id} />}
            {user?.role === "admin" && (
              <NavLink to="/admin" className="text-sm hover:underline">
                Administration
              </NavLink>
            )}
            <ThemeToggle />
            <UserMenu />
          </nav>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
