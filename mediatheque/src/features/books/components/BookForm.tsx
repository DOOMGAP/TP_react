import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { Button } from "@/shared/ui/button";
import { useCreateBook } from "../api/mutations";
import { BookInputSchema, GENRES, GENRE_LABELS, type Book, type BookInput } from "../api/schemas";

export function BookForm({ onCreated }: { onCreated: (book: Book) => void }) {
  const create = useCreateBook();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookInput>({
    resolver: zodResolver(BookInputSchema),
    defaultValues: { genre: "roman" },
  });

  const onSubmit = async (input: BookInput) => {
    try {
      const book = await create.mutateAsync(input);
      onCreated(book);
    } catch (error) {
      if (error instanceof HttpError && error.code === "isbn_taken") {
        setError("isbn", { message: "Cet ISBN est déjà au catalogue" });
      } else {
        setError("root", {
          message: "L'enregistrement a échoué, réessayez.",
        });
      }
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="Titre" error={errors.title?.message} {...register("title")} />
      <Field label="Auteur" error={errors.author?.message} {...register("author")} />
      <Field
        label="ISBN"
        inputMode="numeric"
        error={errors.isbn?.message}
        {...register("isbn")}
      />
      <Field
        label="Année"
        type="number"
        error={errors.year?.message}
        {...register("year", { valueAsNumber: true })}
      />
      <label className="grid gap-1 text-sm font-medium">
        Genre
        <select
          className="rounded-md border bg-background px-3 py-2"
          {...register("genre")}
        >
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>
      {errors.root?.message && (
        <p role="alert" className="text-sm text-red-700">{errors.root.message}</p>
      )}
      <Button type="submit" disabled={isSubmitting || create.isPending}>
        {isSubmitting || create.isPending ? "Enregistrement…" : "Ajouter le livre"}
      </Button>
    </form>
  );
}
