// Igual que en auth: si es TS puro, este archivo renderiza una lista de facturas
// manipulando el DOM directamente (o con un <template> en HTML), no JSX real.
// Renombrar a .ts si no vas a usar React/JSX.

import { fetchInvoices } from "../api/fetchInvoices";

export async function renderInvoiceList(container: HTMLElement): Promise<void> {
  // TODO: pedir invoices y pintarlas en el DOM
}
