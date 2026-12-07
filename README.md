# Lumen Licencias — Landing

Landing de licencias de Adobe, construida con **Astro 5 + Tailwind CSS v4**.
Diseño: Figma "Landing — Licencias Adobe" (desktop 1440).

## Comandos

| Comando           | Acción                                 |
| ----------------- | -------------------------------------- |
| `npm install`     | Instala dependencias                   |
| `npm run dev`     | Servidor local en `localhost:4321`     |
| `npm run build`   | Build estático en `./dist/`            |
| `npm run preview` | Sirve el build                         |

## Estructura

- `src/styles/global.css`: tokens del Figma (`@theme`), fuentes y utilidades
- `src/data/`: todo el contenido (planes, precios, FAQ, apps, navegación)
- `src/components/ui/`: Button, Badge, AppChip, CheckItem, Logo, SectionHeader, Icon
- `src/components/sections/`: una sección de la landing por archivo
- `src/pages/proximamente.astro`: destino temporal de los CTA (`COMING_SOON_PATH`)

## Analítica

Umami Cloud. Copia `.env.example` a `.env` y define `PUBLIC_UMAMI_WEBSITE_ID`.
Los CTA envían eventos con `data-umami-event`.

Pendientes: ver [`TODO.md`](./TODO.md).
