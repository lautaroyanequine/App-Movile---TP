// Guard de rutas: función que decide si el usuario puede entrar a una ruta protegida.
// La usa app/router.ts antes de renderizar una página que requiere sesión.
// En TS puro: una función que devuelve boolean o redirige.

import { getCurrentSession } from "../hooks/useAuth";

export function canActivate(): boolean {
  // TODO: chequear sesión en memoria/localStorage y devolver true/false
  return !!getCurrentSession();
}
