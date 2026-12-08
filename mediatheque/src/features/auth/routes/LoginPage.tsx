import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { Button } from "@/shared/ui/button";
import { login } from "../api";
import { useAuthStore } from "../store";

type ActionState = { error: string | null; email: string };
const initialState: ActionState = { error: null, email: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </Button>
  );
}

function safeRedirect(value: string | null): string {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/catalogue";
}

export function LoginPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const saveUser = useAuthStore((state) => state.login);
  const redirect = safeRedirect(params.get("redirect"));

  const [state, formAction] = useActionState(
    async (_previous: ActionState, formData: FormData): Promise<ActionState> => {
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");
      try {
        const user = await login(email, password);
        saveUser(user);
        navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        return {
          error:
            error instanceof HttpError && error.status === 401
              ? "E-mail ou mot de passe incorrect."
              : "La connexion a échoué, réessayez.",
          email,
        };
      }
    },
    initialState,
  );

  return (
    <section className="mx-auto grid w-full max-w-md gap-5">
      <h1 className="text-3xl font-bold">Connexion</h1>
      <form action={formAction} className="grid gap-4">
        <Field
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.email}
        />
        <Field
          label="Mot de passe"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
        <SubmitButton />
      </form>
    </section>
  );
}
