export type Billing = 'monthly' | 'annual';

export interface Plan {
  id: string;
  name: string;
  description: string;
  /** Precio en MXN por mes. `null` = aún sin definir (TODO.md). */
  price: Record<Billing, number | null> | null;
  /** Texto en lugar de precio (p. ej. "Cotiza"). */
  priceLabel?: string;
  priceNote?: string;
  cta: string;
  isFeatured: boolean;
  features: readonly string[];
}

/** Porcentaje de ahorro del plan anual. `null` = pendiente (TODO.md). */
export const ANNUAL_SAVINGS_PERCENT: number | null = null;

/** Precio de Acrobat Pro en MXN/mes. `null` = pendiente (TODO.md). */
export const ACROBAT_PRICE: number | null = null;

export const PLANS: readonly Plan[] = [
  {
    id: 'single-app',
    name: 'Una sola app',
    description: 'Photoshop, Illustrator, Premiere Pro u otra app que elijas.',
    price: { monthly: null, annual: null },
    cta: 'Elegir mi app',
    isFeatured: false,
    features: [
      '1 app de tu elección',
      'Almacenamiento en la nube',
      'Actualizaciones incluidas',
      'Activación en minutos',
    ],
  },
  {
    id: 'cc-pro',
    name: 'Creative Cloud Pro',
    description: 'Todas las apps creativas en un solo plan. El favorito de diseñadores y creadores.',
    price: { monthly: null, annual: null },
    cta: 'Comprar ahora',
    isFeatured: true,
    features: [
      '+20 apps creativas',
      'Funciones de IA generativa',
      'Almacenamiento en la nube',
      'Factura CFDI incluida',
      'Soporte prioritario',
    ],
  },
  {
    id: 'teams',
    name: 'Equipos y empresas',
    description: 'Licencias para tu equipo con administración centralizada.',
    price: null,
    priceLabel: 'Cotiza',
    priceNote: 'Desde 2 usuarios',
    cta: 'Solicitar cotización',
    isFeatured: false,
    features: [
      'Consola de administración',
      'Reasigna licencias',
      'Asesor dedicado',
      'Facturación consolidada',
    ],
  },
];

const PRICE_PLACEHOLDER = '$[PRECIO]';
const mxn = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number | null): string =>
  value === null ? PRICE_PLACEHOLDER : mxn.format(value);

export const BILLING_NOTE: Record<Billing, string> = {
  monthly: 'MXN / mes · plan mensual',
  annual: 'MXN / mes · plan anual',
};
