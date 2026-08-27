// Función/wrapper que llama al endpoint externo de login.
// Usa el httpClient de shared/lib/httpClient.ts (nunca fetch crudo repetido en cada archivo).
// Devuelve la data ya tipada con los tipos de ../types/auth.types.ts
// Ejemplo de forma: login(credentials): Promise<Session>

import { httpClient } from "@shared/lib/httpClient";
import type { LoginCredentials, Session } from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  // TODO: POST a la API externa de auth (VITE_API_BASE_URL + "/login")
  throw new Error("not implemented");
}
