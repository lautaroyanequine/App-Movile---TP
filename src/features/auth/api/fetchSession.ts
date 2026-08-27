// Llama a la API externa para validar/traer la sesión actual (ej: /me).
// Se usa al arrancar la app para saber si el usuario sigue logueado.

import { httpClient } from "@shared/lib/httpClient";
import type { Session } from "../types/auth.types";

export async function fetchSession(): Promise<Session | null> {
  // TODO: GET a la API externa, manejar 401 devolviendo null
  return null;
}
