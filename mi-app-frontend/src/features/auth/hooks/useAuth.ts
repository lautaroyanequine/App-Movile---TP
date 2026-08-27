// Estado de sesión "en memoria" de la feature auth (adaptado de un hook de React a TS puro).
// Guarda el usuario actual, expone getCurrentSession/setSession/clearSession.
// Es el ÚNICO lugar de la feature que mantiene el estado de auth.

import type { Session } from "../types/auth.types";

let currentSession: Session | null = null;

export function getCurrentSession(): Session | null {
  return currentSession;
}

export function setSession(session: Session): void {
  currentSession = session;
}

export function clearSession(): void {
  currentSession = null;
}
