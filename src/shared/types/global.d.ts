/**
 * global.d.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Tipos AMBIENTALES/globales de toda la app: tipado de variables de entorno
 *   de Vite (import.meta.env.VITE_API_URL), tipos utilitarios genéricos
 *   (ej: Nullable<T>, PaginatedResponse<T>), o declaraciones de módulos sin tipos.
 *
 * QUÉ NO VA ACÁ:
 * - Tipos de negocio de una feature específica (esos van en
 *   features/<feature>/types/<feature>.types.ts).
 *
 * SE IMPORTA:
 * - No requiere import explícito, TypeScript lo toma automáticamente si está
 *   en el tsconfig "include" (los .d.ts son "ambient").
 */

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

type Nullable<T> = T | null;

type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
