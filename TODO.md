# TODO — Landing Lumen Licencias

Figma: Landing — Licencias Adobe (`EOYOKcUeQnhSn3VSD419ne`, frame `3:2`)

## Contenido pendiente
- [ ] Precios de los planes → `src/data/plans.ts` (`PLANS[].price`, hoy muestran `$[PRECIO]`)
- [ ] Porcentaje de ahorro anual → `ANNUAL_SAVINGS_PERCENT` (hoy `Ahorra [X]%`)
- [ ] Precio de Acrobat Pro → `ACROBAT_PRICE`
- [ ] Texto legal de la FAQ "¿Las licencias son originales?" (quitar `[Ajusta este texto…]`) → `src/data/faq.ts`
- [ ] Respuestas de las FAQ 2–5 → `src/data/faq.ts`
- [ ] Dominio final → `site` en `astro.config.mjs`

## Destinos de botones
Todos apuntan temporalmente a `/proximamente` (`COMING_SOON_PATH` en `src/config/site.ts`):
- [ ] Comprar / Comprar ahora / Elegir mi app → checkout
- [ ] Iniciar sesión → login
- [ ] Hablar con un asesor / Escríbenos por WhatsApp / Contactar soporte → número de WhatsApp
- [ ] Cotizar para mi empresa / Solicitar cotización → formulario de cotización
- [ ] Ver Acrobat → página o checkout de Acrobat
- [ ] Footer: Nosotros, Contacto, Distribuidores, Facturación, Términos, Privacidad

## Diseño
- [x] Versión mobile / tablet: propuesta implementada sin Figma (breakpoints `md` 768, `lg` 1024, `xl` 1280; desktop del Figma a partir de 1280)
- [ ] Validar la versión mobile contra el diseño de Figma cuando esté listo
- [ ] Logos oficiales de las apps de Adobe en `AppChip` (hoy cuadros de color) → `src/data/apps.ts`
- [ ] Confirmar tipografías contra el Figma (se usó Geist + Instrument Serif itálica)
- [ ] Comparación pixel a pixel por sección contra el Figma (se cortó por el límite de llamadas MCP del plan Starter de Figma)
- [x] Animaciones (`src/styles/motion.css`): entrada del hero + activación de la tarjeta, flujo de Beneficios, FAQ, selector de facturación, menú móvil y feedback de botones; con `prefers-reduced-motion`
- [ ] Imagen Open Graph y favicon de marca

## Analítica (Umami Cloud, gratis)
- [ ] Crear cuenta en https://cloud.umami.is y el sitio
- [ ] Poner `PUBLIC_UMAMI_WEBSITE_ID` en `.env` y en el hosting (ver `.env.example`)
- Los clics de CTA ya envían eventos vía `data-umami-event` (p. ej. `hero-ver-planes`, `plan-cc-pro`)

## Deploy
- [ ] Elegir hosting (Vercel / Netlify / Cloudflare Pages) y conectar el repo
