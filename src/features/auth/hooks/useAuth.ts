/**
 * useAuth.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El hook central de autenticación/autorización de la feature.
 * - Combina el resultado de fetchSession (../api/fetchSession.ts) con helpers
 *   de permisos (equivalente a tu EmpleadoActivoContext + permission helpers).
 * - Expone: { isAuthenticated, isLoading, empleado, hasPermission, logout }
 * - Los checks de permisos deben usar el mismo naming que el backend:
 *   "ventas.*", "productos.*", "promociones.*", "metodos_pago.*"
 *
 * QUÉ NO VA ACÁ:
 * - JSX.
 * - La llamada HTTP cruda (delega en fetchSession.ts / useLoginMutation.ts).
 *
 * SE IMPORTA EN:
 * - features/auth/components/AuthGuard.tsx
 * - Cualquier componente de cualquier feature que necesite saber el usuario actual
 *   o chequear un permiso (SIEMPRE importando desde "@/features/auth", nunca
 *   directo desde este archivo, para respetar el límite de la vertical slice).
 */

import { useSessionQuery } from "../api/fetchSession";

export function useAuth() {
  const { data: session, isLoading } = useSessionQuery();

  const hasPermission = (permission: string): boolean => {
    if (!session) return false;
    // Soporta wildcard, ej: "productos.*" cubre "productos.crear", "productos.editar", etc.
    return session.permisos.some((p) => {
      if (p.endsWith(".*")) {
        const prefix = p.slice(0, -1);
        return permission.startsWith(prefix);
      }
      return p === permission;
    });
  };

  const logout = () => {
    localStorage.removeItem("kiosconeta_token");
    window.location.href = "/login";
  };

  return {
    isAuthenticated: !!session,
    isLoading,
    empleado: session?.empleado ?? null,
    hasPermission,
    logout,
  };
}
