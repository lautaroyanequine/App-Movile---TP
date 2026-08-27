/**
 * AuthGuard.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El componente wrapper que protege rutas privadas. Equivalente a tu
 *   "PrivateRoute" que ya implementaste en Kiosconeta.
 * - Usa useAuth() (../hooks/useAuth.ts) para saber si hay sesión activa y,
 *   opcionalmente, si el empleado tiene el permiso requerido (prop `requiredPermission`).
 * - Si no hay sesión → redirige a /login. Si no tiene el permiso → redirige o
 *   muestra un componente de "sin acceso" de shared/ui.
 *
 * QUÉ NO VA ACÁ:
 * - Definición de qué permisos existen (eso va en types/auth.types.ts).
 * - Fetching directo (usa el hook useAuth).
 *
 * SE IMPORTA EN:
 * - app/router.tsx, envolviendo los elementos de rutas privadas.
 * - features/auth/index.ts (para exportarlo como parte de la API pública)
 */

import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

type AuthGuardProps = {
  children: React.ReactNode;
  requiredPermission?: string; // ej: "productos.editar"
};

export function AuthGuard({ children, requiredPermission }: AuthGuardProps) {
  const { isAuthenticated, isLoading, hasPermission } = useAuth();

  if (isLoading) return null; // o un <Spinner /> de shared/ui

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Navigate to="/sin-acceso" replace />;
  }

  return <>{children}</>;
}
