export const HOME_PATH = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;

/** Destino temporal de todos los CTA mientras no existan checkout, login, etc. */
export const COMING_SOON_PATH = `${HOME_PATH}proximamente/`;

/** Pantallas de cuenta (solo interfaz por ahora; ver TODO.md). */
export const ROUTES = {
  login: `${HOME_PATH}iniciar-sesion/`,
  register: `${HOME_PATH}crear-cuenta/`,
  recover: `${HOME_PATH}recuperar-contrasena/`,
  account: `${HOME_PATH}mi-cuenta/`,
} as const;

export const SITE = {
  name: 'Lumen Licencias',
  description:
    'Licencias de Creative Cloud, Acrobat Pro y apps de Adobe con pago en pesos, factura CFDI y activación inmediata.',
  locale: 'es_MX',
} as const;

export const UMAMI_WEBSITE_ID: string = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';
