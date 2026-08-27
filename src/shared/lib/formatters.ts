// Utilidades genéricas de formateo (fechas, moneda, texto, etc.)
// que puede usar CUALQUIER feature. Nada específico de negocio acá.

export function formatCurrency(amount: number, currency = "ARS"): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency }).format(amount);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR");
}
