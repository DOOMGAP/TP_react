import { useMutation, useQueryClient } from "@tanstack/react-query";
import { borrowBook, createBook, returnBook } from "./books";
import { bookQueries } from "./queries";
import type { Book, BookInput } from "./schemas";

export function useBorrowBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      borrowBook(id, userId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

export function useReturnBook(userId: string) {
  const queryClient = useQueryClient();
  const queryKey = bookQueries.borrowedBy(userId).queryKey;
  return useMutation({
    mutationFn: (id: string) => returnBook(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Book[]>(queryKey);
      queryClient.setQueryData(
        queryKey,
        (books: Book[] | undefined) => books?.filter((book) => book.id !== id),
      );
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: BookInput) => createBook(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}
