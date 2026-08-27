// Tipos de la feature billing: forma de una factura, plan, método de pago, etc.
// según lo que devuelva tu API externa de billing.

export interface Invoice {
  id: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
}
