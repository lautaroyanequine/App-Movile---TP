/**
 * index.ts (Public API de la feature "auth")
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - SOLO los exports que el RESTO de la app tiene permitido usar.
 * - Esta es la regla de oro de la arquitectura vertical-slice:
 *   NINGÚN otro archivo fuera de features/auth/** puede hacer
 *   `import ... from "@/features/auth/hooks/useAuth"` directo.
 *   Todo el mundo debe importar `from "@/features/auth"` (este archivo).
 * - Esto te permite refactorizar todo lo interno de la feature sin romper
 *   nada afuera, mientras el "contrato público" (lo exportado acá) no cambie.
 *
 * QUÉ NO VA ACÁ:
 * - Implementación. Este archivo es solo un barril de re-exports.
 *
 * SE IMPORTA EN:
 * - app/router.tsx
 * - app/AppProviders.tsx (si exportás un AuthProvider)
 * - Cualquier otra feature que necesite saber si hay un usuario logueado o
 *   chequear un permiso (ej: features/billing puede usar hasPermission).
 */

export { LoginForm } from "./components/LoginForm";
export { AuthGuard } from "./components/AuthGuard";
export { useAuth } from "./hooks/useAuth";
export type { Empleado, SessionResponse } from "./types/auth.types";
