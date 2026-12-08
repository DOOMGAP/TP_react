import { Navigate, Outlet, useLocation } from "react-router";
import type { ReactNode } from "react";
import { useAuthStore } from "./store";

export function RequireAuth({
  role,
  children,
}: {
  role?: "admin";
  children?: ReactNode;
}) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();
  const redirect = `${location.pathname}${location.search}`;
  if (!user) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(redirect)}`}
        replace
      />
    );
  }
  if (role && user.role !== role) {
    return <Navigate to="/catalogue" replace />;
  }
  return children ?? <Outlet />;
}
