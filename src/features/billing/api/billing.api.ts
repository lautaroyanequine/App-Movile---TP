/**
 * billing.api.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Todos los hooks de React Query (useQuery / useMutation) relacionados a
 *   facturación / cierres de turno / cobros: ej. useCierreTurnoMutation,
 *   useFacturasQuery, useMetodosPagoQuery.
 * - Dado que ya resolviste el bug de cierre de turno (efectivo vs virtual),
 *   este archivo es un buen lugar para centralizar esa lógica de fetching,
 *   separado en funciones chicas: fetchCierreActual, postCerrarTurno, etc.
 * - Si crece mucho, se puede partir en varios archivos dentro de api/
 *   (ej: cierreTurno.api.ts, facturas.api.ts) — la carpeta api/ admite varios.
 *
 * QUÉ NO VA ACÁ:
 * - JSX.
 * - Cálculos de negocio puros que no dependen de HTTP (esos podrían ir en
 *   un archivo utils.ts dentro de la misma feature, o en shared/lib si son
 *   genéricos de verdad).
 *
 * SE IMPORTA EN:
 * - features/billing/components/*.tsx
 * - features/billing/index.ts
 */

import { useMutation, useQuery } from "@tanstack/react-query";
import { httpClient } from "@/shared/lib/httpClient";
import type { CierreTurno, MetodoPago } from "../types/billing.types";

async function fetchMetodosPago(): Promise<MetodoPago[]> {
  const { data } = await httpClient.get<MetodoPago[]>("/metodos-pago");
  return data;
}

export function useMetodosPagoQuery() {
  return useQuery({ queryKey: ["billing", "metodos-pago"], queryFn: fetchMetodosPago });
}

async function cerrarTurno(payload: { turnoId: string }): Promise<CierreTurno> {
  const { data } = await httpClient.post<CierreTurno>(
    `/turnos/${payload.turnoId}/cerrar`
  );
  return data;
}

export function useCerrarTurnoMutation() {
  return useMutation({ mutationFn: cerrarTurno });
}
