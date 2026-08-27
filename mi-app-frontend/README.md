# Mi App Frontend — Vertical Slice Architecture

Stack: TypeScript puro + HTML + CSS puro (sin frameworks de UI).
Sin backend propio: toda la data viene de APIs externas consumidas desde `shared/lib/httpClient.ts`.

## Estructura
- `app/` → setup global (router, layout raíz, arranque de la app)
- `features/` → una carpeta por feature (auth, billing, dashboard...), cada una con su api/components/hooks/types
- `shared/` → lo que se comparte entre features (UI genérica, utils, tipos globales)

## Regla de oro
Una feature NUNCA importa directamente archivos internos de otra feature.
Solo puede importar lo que esa otra feature expone en su `index.ts`.
