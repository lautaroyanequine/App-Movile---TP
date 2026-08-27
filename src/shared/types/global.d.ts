// Tipos globales/ambient de toda la app (no específicos de ninguna feature).
// Ejemplo: tipar las variables de entorno de Vite.

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
