// Vista principal del dashboard. Si es TS puro: función que arma el DOM de la página
// combinando otros componentes de shared/ui (Button, Modal, etc.).
// Renombrar a .ts si no usás JSX/React.

import { fetchDashboardData } from "../api/fetchDashboardData";

export async function renderDashboard(container: HTMLElement): Promise<void> {
  // TODO: pedir data y pintar el dashboard
}
