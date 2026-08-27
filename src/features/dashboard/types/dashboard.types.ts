/**
 * dashboard.types.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Tipos del resumen agregado que devuelve el backend para el dashboard.
 *
 * SE IMPORTA EN:
 * - features/dashboard/api/dashboard.api.ts
 * - features/dashboard/components/DashboardPage.tsx
 */

export type DashboardResumen = {
  ventasHoy: number;
  turnoActivoId: string | null;
  productosStockBajo: number;
};
