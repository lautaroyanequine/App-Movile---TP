// Router de la app (podés usar uno mínimo hecho a mano con history API,
// o una lib chica). Acá van:
//  - Definición de rutas -> qué feature/página se renderiza en cada una.
//  - Guards de ruta que usan AuthGuard de features/auth (importado desde su index.ts).
// NO pongas acá el markup de las páginas: eso vive en cada feature.

export function initRouter(root: HTMLElement): void {
  // TODO: mapear window.location.pathname a la página correspondiente
  // TODO: usar AuthGuard (features/auth) para rutas protegidas
}
