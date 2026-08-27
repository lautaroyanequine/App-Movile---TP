/**
 * index.ts (barril de shared/ui)
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Re-export de todos los componentes puros del design system, para poder
 *   hacer `import { Button, Input, Modal } from "@/shared/ui"` en vez de
 *   importar archivo por archivo.
 *
 * A diferencia de features/*\/index.ts, esta carpeta NO tiene restricción de
 * "API pública" estricta porque shared/ui no tiene estado interno que ocultar,
 * pero mantener el barril prolijo igual ayuda al autocompletado.
 */

export { Button } from "./Button";
export { Input } from "./Input";
export { Modal } from "./Modal";
