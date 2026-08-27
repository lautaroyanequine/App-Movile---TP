// "Providers" globales, adaptado a TS puro (sin framework de componentes):
// acá inicializás cosas que necesita TODA la app antes de renderizar,
// por ejemplo: tema (dark/light), contexto de sesión en memoria,
// configuración del cliente HTTP (baseURL, headers default), i18n, etc.
// Pensalo como el lugar de "setup de estado/servicios globales".

export function setupProviders(): void {
  // TODO: configurar httpClient con VITE_API_BASE_URL
  // TODO: cargar tema guardado, idioma, etc.
}
