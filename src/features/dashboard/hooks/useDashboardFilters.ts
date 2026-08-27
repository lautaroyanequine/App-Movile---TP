/**
 * useDashboardFilters.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Hooks de estado LOCAL a la feature dashboard que no requieren llamadas HTTP.
 *   Ej: filtros de fecha/rango que se le pasan luego a useDashboardResumenQuery,
 *   estado de qué widgets están expandidos/colapsados, etc.
 *
 * QUÉ NO VA ACÁ:
 * - Fetching (eso es api/dashboard.api.ts).
 * - JSX.
 *
 * SE IMPORTA EN:
 * - features/dashboard/components/DashboardPage.tsx
 */

import { useState } from "react";

export function useDashboardFilters() {
  const [rango, setRango] = useState<"hoy" | "semana" | "mes">("hoy");
  return { rango, setRango };
}
