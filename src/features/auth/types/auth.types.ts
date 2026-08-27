/**
 * auth.types.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Todos los tipos/interfaces TypeScript específicos de la feature auth:
 *   requests, responses, modelos de dominio (Empleado, Permiso, Sesion).
 * - Estos tipos deben reflejar el contrato con el backend .NET (los DTOs).
 *   Si tenés Swagger/OpenAPI en el backend, lo ideal es generarlos automáticamente.
 *
 * QUÉ NO VA ACÁ:
 * - Tipos genéricos/reusables por toda la app (esos van en shared/types).
 * - Lógica (funciones, hooks, componentes).
 *
 * SE IMPORTA EN:
 * - features/auth/api/*.ts
 * - features/auth/hooks/useAuth.ts
 * - features/auth/components/*.tsx
 */

export type LoginRequest = {
  usuario: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  empleado: Empleado;
};

export type SessionResponse = {
  empleado: Empleado;
  permisos: string[]; // ej: ["ventas.crear", "productos.*"]
};

export type Empleado = {
  id: string;
  nombre: string;
  usuario: string;
  rol: string;
};
