/**
 * dashboard.api.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Queries de datos agregados para el dashboard: ventas del día, turno activo,
 *   productos con bajo stock (incluyendo combos, dado el tracking a nivel
 *   ingrediente que ya implementaste), últimas alertas de auditoría.
 * - Cada query debe pedir SOLO lo que el dashboard necesita (evitar over-fetching).
 *
 * QUÉ NO VA ACÁ:
 * - Lógica específica de otra feature (ej: no reimplementar cierre de turno acá,
 *   importar useMetodosPagoQuery desde "@/features/billing" si hace falta).
 *
 * SE IMPORTA EN:
 * - features/dashboard/components/*.tsx
 */

import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/shared/lib/httpClient";
import type { DashboardResumen } from "../types/dashboard.types";

async function fetchResumen(): Promise<DashboardResumen> {
  const { data } = await httpClient.get<DashboardResumen>("/dashboard/resumen");
  return data;
}

export function useDashboardResumenQuery() {
  return useQuery({
    queryKey: ["dashboard", "resumen"],
    queryFn: fetchResumen,
    refetchInterval: 60_000, // refresco cada minuto, ajustar según necesidad
  });
}
