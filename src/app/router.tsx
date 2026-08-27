/**
 * router.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - La definición de rutas de toda la app (react-router-dom, TanStack Router, etc).
 * - Cada ruta importa el componente de PÁGINA desde el index.ts público de su feature.
 *   Ej: import { LoginPage } from "@/features/auth"
 * - Acá también se aplican los guards de ruta (AuthGuard, RoleGuard) envolviendo
 *   los elementos protegidos.
 *
 * QUÉ NO VA ACÁ:
 * - Lógica de negocio o fetching de datos: eso vive en la feature correspondiente.
 * - Componentes de UI puros: esos van en shared/ui.
 *
 * SE IMPORTA EN:
 * - main.tsx, para pasarle el router a <RouterProvider router={router} />
 */

import { createBrowserRouter } from "react-router-dom";
// import { AuthGuard } from "@/features/auth";
// import { DashboardPage } from "@/features/dashboard";
// import { LoginPage } from "@/features/auth";
// import { BillingPage } from "@/features/billing";

export const router = createBrowserRouter([
  {
    path: "/",
    // element: <RootLayout />, // ver rootLayout.tsx
    children: [
      // { path: "login", element: <LoginPage /> },
      // {
      //   path: "dashboard",
      //   element: <AuthGuard><DashboardPage /></AuthGuard>,
      // },
      // {
      //   path: "billing",
      //   element: <AuthGuard><BillingPage /></AuthGuard>,
      // },
    ],
  },
]);
