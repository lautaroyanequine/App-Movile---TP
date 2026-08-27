/**
 * CierreTurnoResumen.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Componente visual que muestra el resumen de cierre de turno: totales de
 *   efectivo vs. medios virtuales, diferencias, y el botón para confirmar cierre.
 * - Consume useCerrarTurnoMutation de ../api/billing.api.ts
 * - Usa componentes de shared/ui (Button, Modal si hace falta confirmación).
 *
 * QUÉ NO VA ACÁ:
 * - Cálculo de las diferencias de caja (eso debería resolverlo el backend y
 *   venir ya calculado en la response, dado el bug que ya corregiste ahí).
 * - Llamadas HTTP directas.
 *
 * SE IMPORTA EN:
 * - features/billing/index.ts
 * - features/dashboard (si el dashboard muestra un resumen del turno actual)
 */

import { useCerrarTurnoMutation } from "../api/billing.api";
import { Button } from "@/shared/ui/Button";

type Props = {
  turnoId: string;
  totalEfectivo: number;
  totalVirtual: number;
  diferencia: number;
};

export function CierreTurnoResumen({
  turnoId,
  totalEfectivo,
  totalVirtual,
  diferencia,
}: Props) {
  const cerrarTurno = useCerrarTurnoMutation();

  return (
    <div className="rounded-lg border p-4 flex flex-col gap-2">
      <p>Efectivo: ${totalEfectivo.toFixed(2)}</p>
      <p>Virtual: ${totalVirtual.toFixed(2)}</p>
      <p className={diferencia !== 0 ? "text-red-500" : "text-green-600"}>
        Diferencia: ${diferencia.toFixed(2)}
      </p>
      <Button
        onClick={() => cerrarTurno.mutate({ turnoId })}
        loading={cerrarTurno.isPending}
      >
        Confirmar cierre
      </Button>
    </div>
  );
}
