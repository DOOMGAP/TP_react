import { z } from "zod";

const ErrorBodySchema = z.object({ error: z.string() }).partial();

export class HttpError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(
    message: string,
    status: number,
    code: string | undefined,
  ) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
  }
}

export async function http<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  const text = await response.text();
  let body: unknown;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch (error) {
      throw new Error("Réponse JSON invalide du serveur", { cause: error });
    }
  }

  if (!response.ok) {
    const parsedError = ErrorBodySchema.safeParse(body);
    throw new HttpError(
      `Erreur HTTP ${response.status}`,
      response.status,
      parsedError.success ? parsedError.data.error : undefined,
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    console.error(z.prettifyError(parsed.error));
    throw new Error("Réponse inattendue du serveur");
  }
  return parsed.data;
}
