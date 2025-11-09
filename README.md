# tRPC Monorepo

Turborepo monorepo con tRPC, Vue 3, y Fastify.

## Estructura del Proyecto

```
.
├── apps/
│   ├── client/          # Frontend Vue 3 + Vite
│   └── server/          # Backend Fastify + tRPC
├── packages/            # Paquetes compartidos (futuro)
├── turbo.json           # Configuración de Turborepo
├── pnpm-workspace.yaml  # Configuración del workspace
└── package.json         # Dependencias raíz
```

## Requisitos

- Node.js >= 20.19.0
- pnpm >= 9.15.0

## Comandos Disponibles

### Desarrollo

```bash
pnpm dev        # Inicia client y server en paralelo
```

- **Client**: http://localhost:5173
- **Server**: http://localhost:3000

### Build

```bash
pnpm build      # Construye todas las apps
```

### Otros

```bash
pnpm lint       # Ejecuta linter en todos los proyectos
pnpm format     # Formatea código
pnpm clean      # Limpia node_modules, dist, .turbo
```

## Apps

### Client (`@trpc-monorepo/client`)

Frontend Vue 3 con:
- Vite
- Vue Router
- tRPC Client
- TypeScript

### Server (`@trpc-monorepo/server`)

Backend Fastify con:
- tRPC Server
- Fastify
- Zod para validación
- TypeScript

## Ventajas de Turborepo

- **Ejecución en paralelo**: Dev servers arrancan simultáneamente
- **Caché inteligente**: Builds y tareas se cachean automáticamente
- **Dependencias de tareas**: Las tareas se ejecutan en el orden correcto
- **Monorepo simplificado**: Un solo comando para todo el proyecto
