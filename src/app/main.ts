// Punto de arranque real de la app (lo que <script> en index.html ejecuta).
// Acá:
//  - Montás el layout raíz (rootLayout.ts) dentro de <div id="app">.
//  - Inicializás el router.
//  - Ejecutás setup global una sola vez (ej: leer sesión guardada, listeners globales).
// NO metas lógica de negocio ni fetch de features acá: solo orquestación de arranque.

import { initRouter } from "./router";
import { renderRootLayout } from "./rootLayout";

const appRoot = document.getElementById("app")!;
renderRootLayout(appRoot);
initRouter(appRoot);


/* RAMA DEVELOP/*