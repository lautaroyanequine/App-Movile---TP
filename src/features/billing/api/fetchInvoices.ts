// Llamada a la API externa de facturación (ej: Stripe, o tu proveedor de billing).
// Usa httpClient de shared/lib. Devuelve datos tipados con billing.types.ts

import { httpClient } from "@shared/lib/httpClient";
import type { Invoice } from "../types/billing.types";

export async function fetchInvoices(): Promise<Invoice[]> {
  // TODO: GET a la API externa de billing
  return [];
}
