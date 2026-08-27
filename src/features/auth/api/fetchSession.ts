/**
 * fetchSession.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Función (y opcionalmente un hook useQuery) que consulta al backend quién es
 *   el usuario/empleado actualmente autenticado (ej: GET /api/auth/session o /me).
 * - Útil para revalidar el JWT al recargar la página y poblar el contexto de
 *   EmpleadoActivoContext con los permisos del empleado.
 *
 * QUÉ NO VA ACÁ:
 * - Guardado del token (eso es en useLoginMutation.ts).
 * - Componentes visuales.
 *
 * SE IMPORTA EN:
 * - features/auth/hooks/useAuth.ts
 * - features/auth/components/AuthGuard.tsx (para validar sesión antes de renderizar rutas)
 */

import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/shared/lib/httpClient";
import type { SessionResponse } from "../types/auth.types";

async function fetchSession(): Promise<SessionResponse> {
  const { data } = await httpClient.get<SessionResponse>("/auth/session");
  return data;
}

export function useSessionQuery() {
  return useQuery({
    queryKey: ["auth", "session"],
    queryFn: fetchSession,
    retry: false,
  });
}
