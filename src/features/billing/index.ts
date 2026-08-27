/**
 * index.ts (Public API de la feature "billing")
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Solo lo que el resto de la app puede consumir de esta feature.
 *   Misma regla que features/auth/index.ts: nada de imports "profundos"
 *   desde afuera de esta carpeta.
 *
 * SE IMPORTA EN:
 * - app/router.tsx (si billing expone una página)
 * - features/dashboard (si el dashboard embebe CierreTurnoResumen)
 */

export { CierreTurnoResumen } from "./components/CierreTurnoResumen";
export { useMetodosPagoQuery, useCerrarTurnoMutation } from "./api/billing.api";
export type { CierreTurno, MetodoPago } from "./types/billing.types";
