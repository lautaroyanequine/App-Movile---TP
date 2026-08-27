// API PÚBLICA de la feature auth.
// Solo lo que se exporta ACÁ puede ser importado por otras features o por app/.
// Nada de "features/auth/hooks/useAuth" importado directo desde otro lado: siempre pasa por acá.

export { login } from "./api/useLoginMutation";
export { fetchSession } from "./api/fetchSession";
export { renderLoginForm } from "./components/LoginForm";
export { canActivate } from "./components/AuthGuard";
export { getCurrentSession, setSession, clearSession } from "./hooks/useAuth";
export type { LoginCredentials, Session } from "./types/auth.types";
