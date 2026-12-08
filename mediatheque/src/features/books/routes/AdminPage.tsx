import { useState } from "react";
import { useNavigate } from "react-router";
import { BookForm } from "../components/BookForm";
import type { Book } from "../api/schemas";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";

export default function AdminPage() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function onCreated(book: Book) {
    setOpen(false);
    void navigate(`/catalogue/${book.id}`);
  }

  return (
    <section className="grid gap-5">
      <h1 className="text-3xl font-bold">Administration</h1>
      <p>Ajoutez un ouvrage au catalogue de la médiathèque.</p>
      <Dialog open={open} onOpenChange={setOpen}>
        <Button onClick={() => setOpen(true)}>Nouveau livre</Button>
        <DialogContent>
          <DialogTitle>Nouveau livre</DialogTitle>
          <DialogDescription>Renseignez les informations du livre.</DialogDescription>
          <div className="mt-5">
            <BookForm onCreated={onCreated} />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
