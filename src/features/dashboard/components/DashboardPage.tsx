/**
 * DashboardPage.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El componente de PÁGINA completa del dashboard (lo que el router monta
 *   directamente en la ruta "/dashboard").
 * - Compone widgets/cards más chicos (podés crear DashboardCard.tsx,
 *   VentasHoyWidget.tsx, etc. acá mismo en components/ si crece).
 * - Puede importar y embeber piezas de OTRAS features vía su index.ts público,
 *   ej: import { CierreTurnoResumen } from "@/features/billing"
 * - Debe respetar permisos: envolver secciones sensibles con chequeos de
 *   hasPermission() de "@/features/auth" (o dejar que AuthGuard filtre a nivel ruta).
 *
 * QUÉ NO VA ACÁ:
 * - Fetching directo con fetch()/axios — usar useDashboardResumenQuery.
 *
 * SE IMPORTA EN:
 * - features/dashboard/index.ts
 * - app/router.tsx (indirectamente vía el index.ts)
 */

import { useDashboardResumenQuery } from "../api/dashboard.api";
// import { useAuth } from "@/features/auth";
// import { CierreTurnoResumen } from "@/features/billing";

export function DashboardPage() {
  const { data, isLoading } = useDashboardResumenQuery();
  // const { hasPermission } = useAuth();

  if (isLoading) return <p>Cargando...</p>;

  return (
    <div className="p-6 grid gap-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Ventas de hoy: ${data?.ventasHoy ?? 0}</p>
      {/* {hasPermission("ventas.*") && <CierreTurnoResumen ... />} */}
    </div>
  );
}
