/**
 * useLoginMutation.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Un hook de mutación (React Query useMutation) que llama al endpoint de login
 *   del backend .NET (ej: POST /api/auth/login) usando el http client de shared/lib.
 * - Maneja el guardado del token JWT devuelto (localStorage/cookie) al tener éxito.
 * - Tipa el request/response usando los tipos de ../types/auth.types.ts
 *
 * QUÉ NO VA ACÁ:
 * - JSX / componentes visuales (eso va en ../components/LoginForm.tsx).
 * - Lógica de qué hacer al loguearse (redirección) — eso se orquesta en el componente
 *   o en el hook ../hooks/useAuth.ts que consume esta mutación.
 *
 * SE IMPORTA EN:
 * - features/auth/components/LoginForm.tsx
 * - features/auth/hooks/useAuth.ts
 */

import { useMutation } from "@tanstack/react-query";
import { httpClient } from "@/shared/lib/httpClient";
import type { LoginRequest, LoginResponse } from "../types/auth.types";

async function login(payload: LoginRequest): Promise<LoginResponse> {
  const { data } = await httpClient.post<LoginResponse>("/auth/login", payload);
  return data;
}

export function useLoginMutation() {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      // Guardar el JWT. Ojo: en Kiosconeta ya resolviste el manejo seguro del
      // JWT secret en el backend — acá del lado frontend, evitar loguear el token.
      localStorage.setItem("kiosconeta_token", data.token);
    },
  });
}
