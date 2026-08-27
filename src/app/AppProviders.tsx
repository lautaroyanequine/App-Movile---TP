/**
 * AppProviders.tsx
 * ─────────────────────────────────────────────────────────────
 * QUÉ VA ACÁ:
 * - Todos los "Context Providers" globales de la app envueltos en un solo componente.
 *   Ej: QueryClientProvider (React Query / TanStack Query), ThemeProvider, ToastProvider,
 *   y el AuthProvider si tu feature "auth" expone uno.
 * - Este componente NO debe tener lógica de negocio. Solo composición de providers.
 *
 * QUÉ NO VA ACÁ:
 * - Lógica de fetching, estado de negocio, componentes visuales.
 *
 * EJEMPLO DE USO:
 *   <AppProviders>
 *     <RouterProvider router={router} />
 *   </AppProviders>
 *
 * SE IMPORTA EN:
 * - main.tsx (el entrypoint de Vite), envolviendo el <App />.
 */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { AuthProvider } from "@/features/auth"; // ejemplo de import desde el index.ts público de la feature

const queryClient = new QueryClient();

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {/* <AuthProvider> */}
      {children}
      {/* </AuthProvider> */}
    </QueryClientProvider>
  );
}
