/**
 * RootLayout.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El "esqueleto" visual que envuelve todas las páginas: Header, Sidebar, Footer,
 *   contenedor de Toasts/Notifications, y el <Outlet /> de react-router donde se
 *   renderizan las páginas hijas.
 * - Puede usar componentes de shared/ui (Ej: <Sidebar />, <Navbar />) pero armados
 *   acá porque es composición específica de layout, no un componente reusable puro.
 *
 * QUÉ NO VA ACÁ:
 * - Lógica de autenticación (usar AuthGuard de features/auth en el router).
 * - Fetching de datos de negocio.
 *
 * SE IMPORTA EN:
 * - router.tsx, como elemento raíz de las rutas.
 */

import { Outlet } from "react-router-dom";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <Navbar /> */}
      <main className="flex-1">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
