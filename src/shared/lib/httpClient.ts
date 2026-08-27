/**
 * httpClient.ts
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - La instancia ÚNICA de cliente HTTP (axios recomendado) usada por TODA la app
 *   para hablar con el backend .NET.
 * - Configuración de baseURL (ej: import.meta.env.VITE_API_URL), interceptor que
 *   agrega el JWT en el header Authorization, e interceptor de manejo de 401
 *   (redirigir a /login, como ya resolviste en el backend).
 *
 * QUÉ NO VA ACÁ:
 * - Llamadas a endpoints específicos (eso va en features/*/api/*.ts).
 * - Nunca loguear el token acá (recordá que ya sacaste el token logging del backend;
 *   mantené la misma disciplina en frontend).
 *
 * SE IMPORTA EN:
 * - Todos los archivos features/*\/api/*.ts
 */

import axios from "axios";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "https://localhost:5001/api",
});

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("kiosconeta_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("kiosconeta_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
