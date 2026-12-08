import { useId, type InputHTMLAttributes } from "react";

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  error?: string;
};

export function Field({ label, error, ...inputProps }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <label htmlFor={id} className="grid gap-1 text-sm font-medium">
      {label}
      <input
        id={id}
        className="w-full rounded-md border border-slate-300 bg-background px-3 py-2 font-normal dark:border-slate-700"
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <span id={errorId} className="text-sm font-normal text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}
