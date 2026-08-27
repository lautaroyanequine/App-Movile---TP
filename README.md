# Kiosconeta Frontend — Arquitectura Vertical Slice

Este scaffold implementa una arquitectura de **Vertical Slices** (feature-based)
sobre Vite + React + TypeScript + Tailwind, pensado para conectar con el
backend .NET de Kiosconeta.

## Regla de oro

**Cada feature es una isla.** Solo se comunica con el resto de la app a
través de su `index.ts` (API pública). Nunca importes un archivo interno de
otra feature directamente (ej: NO hagas
`import { useAuth } from "@/features/auth/hooks/useAuth"` desde `billing`;
hacé `import { useAuth } from "@/features/auth"`).

## Estructura

```
src/
├── app/            → Setup global: providers, router, layout raíz, main.tsx
├── features/       → Una carpeta por feature de negocio (auth, billing, dashboard...)
│   └── <feature>/
│       ├── api/        → hooks de React Query (fetching/mutations)
│       ├── components/ → JSX específico de la feature
│       ├── hooks/       → hooks de estado local (sin HTTP)
│       ├── types/       → tipos TS específicos de la feature
│       └── index.ts     → API PÚBLICA (lo único importable desde afuera)
└── shared/          → Código transversal, sin negocio
    ├── ui/          → Design system puro (Button, Input, Modal)
    ├── lib/         → Utilidades genéricas (httpClient, formatting)
    └── types/       → Tipos globales/ambientales
```

## Cómo agregar una feature nueva

1. `mkdir -p src/features/mi-feature/{api,components,hooks,types}`
2. Armá tu lógica adentro.
3. Exportá SOLO lo necesario en `src/features/mi-feature/index.ts`.
4. Conectala en `src/app/router.tsx`.

## Cada archivo de este scaffold tiene, en su comentario superior:

- **QUÉ VA ACÁ**: qué tipo de código pertenece a ese archivo.
- **QUÉ NO VA ACÁ**: errores comunes a evitar.
- **SE IMPORTA EN**: quién debería importar este archivo.

## Setup rápido (una vez que descomprimas)

```bash
npm create vite@latest . -- --template react-ts   # si no tenés el vite.config aún
npm install react-router-dom @tanstack/react-query axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Luego copiá el contenido de este `src/` sobre el que genera Vite (o mergealos
a mano), configurá el alias `@` → `src` en `vite.config.ts` y `tsconfig.json`,
y seteá `VITE_API_URL` en un `.env` apuntando a tu backend .NET.

### Alias `@` (vite.config.ts)
```ts
resolve: {
  alias: { "@": path.resolve(__dirname, "./src") }
}
```

### Alias `@` (tsconfig.json)
```json
"paths": { "@/*": ["./src/*"] }
```
