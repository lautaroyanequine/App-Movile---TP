/**
 * formatting.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Funciones utilitarias GENÉRICAS, sin estado, sin dependencias de negocio.
 *   Ej: formatCurrency (para mostrar precios en ARS), formatDate, capitalize.
 * - Regla simple: si la función podría copiarse a otro proyecto sin cambiar
 *   una línea, va acá. Si depende de un concepto de Kiosconeta (ej: cómo se
 *   arma el nombre de un combo), va en la feature correspondiente.
 *
 * SE IMPORTA EN:
 * - Cualquier componente de cualquier feature que necesite formatear datos.
 */

export function formatCurrency(value: number, currency = "ARS"): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency }).format(
    value
  );
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}
