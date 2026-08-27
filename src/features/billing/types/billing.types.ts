/**
 * billing.types.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Tipos de dominio de facturación/cierre de turno: CierreTurno, MetodoPago, etc.
 *   Deben reflejar los DTOs que devuelve el backend .NET.
 *
 * QUÉ NO VA ACÁ:
 * - Tipos genéricos de toda la app (shared/types).
 *
 * SE IMPORTA EN:
 * - features/billing/api/billing.api.ts
 * - features/billing/components/*.tsx
 */

export type MetodoPago = {
  id: string;
  nombre: string;
  esVirtual: boolean;
};

export type CierreTurno = {
  turnoId: string;
  totalEfectivo: number;
  totalVirtual: number;
  diferencia: number;
  cerradoEn: string; // ISO date
};
