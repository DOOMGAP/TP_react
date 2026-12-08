import { Button } from "./button";

export function ErrorView({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="grid gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-900">
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" className="w-fit" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
