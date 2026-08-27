// Llama a la(s) API(s) externa(s) que alimentan el dashboard
// (puede combinar datos de auth/billing importados vía sus index.ts, o pedir a otra API externa).

import { httpClient } from "@shared/lib/httpClient";
import type { DashboardSummary } from "../types/dashboard.types";

export async function fetchDashboardData(): Promise<DashboardSummary> {
  // TODO: GET a la API externa correspondiente
  throw new Error("not implemented");
}
