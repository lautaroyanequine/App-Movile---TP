/**
 * main.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - El entrypoint real de la aplicación (el que referencia index.html vía <script>).
 * - Monta React en el DOM, envuelve todo con <AppProviders> y le pasa el <router />.
 * - Import de estilos globales (Tailwind base) SOLO acá, una vez.
 *
 * QUÉ NO VA ACÁ:
 * - Cualquier lógica de negocio, componentes, o definición de rutas (eso es router.tsx).
 *
 * NOTA: Si tu Vite genera src/main.tsx por defecto en la raíz de src/, podés mover
 * este archivo a src/main.tsx y que importe { AppProviders, router } desde "./app".
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AppProviders } from "./AppProviders";
import { router } from "./router";
import "../index.css"; // Tailwind directives (@tailwind base/components/utilities)

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </React.StrictMode>
);
