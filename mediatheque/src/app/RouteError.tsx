import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";

export function RouteError() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <section className="grid gap-3">
        <h1 className="text-2xl font-bold">Page introuvable</h1>
        <p>{String(error.data)}</p>
        <Link className="text-blue-700 underline" to="/catalogue">
          Retour au catalogue
        </Link>
      </section>
    );
  }
  const message =
    error instanceof Error ? error.message : "Une erreur inattendue est survenue.";
  return <ErrorView message={message} />;
}
