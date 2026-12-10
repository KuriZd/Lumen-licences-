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
- [x] Iniciar sesión → `/iniciar-sesion` (solo interfaz; ver "Cuentas")
- [ ] Hablar con un asesor / Escríbenos por WhatsApp / Contactar soporte → número de WhatsApp
- [ ] Cotizar para mi empresa / Solicitar cotización → formulario de cotización
- [ ] Ver Acrobat → página o checkout de Acrobat
- [ ] Footer: Nosotros, Contacto, Distribuidores, Facturación, Términos, Privacidad

## Diseño
- [x] Versión mobile / tablet: propuesta implementada sin Figma (breakpoints `md` 768, `lg` 1024, `xl` 1280; desktop del Figma a partir de 1280)
- [ ] Validar la versión mobile contra el diseño de Figma cuando esté listo
- [x] Logos de las apps de Adobe en `AppChip` → `src/data/apps.ts`
- [ ] Confirmar tipografías contra el Figma (se usó Geist + Instrument Serif itálica)
- [ ] Comparación pixel a pixel por sección contra el Figma (se cortó por el límite de llamadas MCP del plan Starter de Figma)
- [x] Animaciones (`src/styles/motion.css`): entrada del hero + activación de la tarjeta, flujo de Beneficios, FAQ, selector de facturación, menú móvil y feedback de botones; con `prefers-reduced-motion`
- [x] Navbar flotante (`Nav.astro` + `src/scripts/nav.ts`): cristal, píldora de sección activa, compactación al scroll, luz de borde, menú móvil con resorte (tokens `--ease-spring-*` en `motion.css`)
- [x] Botón "Volver al inicio" (`src/components/ui/BackToTop.astro`): aparece tras 120% del viewport, despegue de la flecha al hacer clic, evento `volver-al-inicio`
- [x] Sección de contacto (`Contact.astro` + `src/scripts/contact.ts`): validación en línea, copiar correo/teléfono, tarjeta de ubicación oscura en lugar del mapa embebido
- [ ] Confirmar la zona horaria del horario de contacto: dice "hora de la montaña", pero Guadalajara usa la hora del centro
- [ ] Imagen Open Graph y favicon de marca

## Cuentas (solo interfaz, sin backend)
Pantallas: `/iniciar-sesion`, `/crear-cuenta`, `/recuperar-contrasena`, `/mi-cuenta` (rutas en `ROUTES`, `src/config/site.ts`).
Los formularios validan y muestran un aviso de "próximamente" (`src/scripts/auth.ts`); no envían datos.
- [ ] Elegir proveedor de autenticación (Supabase, Clerk, Firebase…) y conectar los formularios
- [ ] Métodos: correo + contraseña, enlace mágico, Google, Adobe ID (este último requiere alta en Adobe Developer)
- [ ] Logotipo oficial de Adobe en el botón "Continuar con Adobe ID" → `src/components/auth/SocialButtons.astro`
- [ ] Reemplazar los datos de ejemplo de "Mi cuenta" (`src/data/account.ts`) por los reales y quitar la franja de vista previa
- [ ] Destinos pendientes en "Mi cuenta": descargar PDF/XML, administrar renovación, editar datos, soporte
- [ ] Diseño de estas pantallas en Figma (hoy derivadas del sistema de la landing)

## Analítica (Umami Cloud, gratis)
- [ ] Crear cuenta en https://cloud.umami.is y el sitio
- [ ] Poner `PUBLIC_UMAMI_WEBSITE_ID` en `.env` y en el hosting (ver `.env.example`)
- Los clics de CTA ya envían eventos vía `data-umami-event` (p. ej. `hero-ver-planes`, `plan-cc-pro`)

## Deploy
- [ ] Elegir hosting (Vercel / Netlify / Cloudflare Pages) y conectar el repo
