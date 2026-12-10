export interface Plan {
  id: string;
  name: string;
  description: string;
  cta: string;
  isFeatured: boolean;
  features: readonly string[];
}

export const PLANS: readonly Plan[] = [
  {
    id: 'single-app',
    name: 'Una sola app',
    description: 'Photoshop, Illustrator, Premiere Pro u otra app que elijas.',
    cta: 'Consultar por una app',
    isFeatured: false,
    features: [
      '1 app de tu elección',
      'Almacenamiento en la nube',
      'Actualizaciones incluidas',
      'Acceso con tu Adobe ID',
    ],
  },
  {
    id: 'cc-pro',
    name: 'Creative Cloud Pro',
    description: 'Todas las apps creativas en un solo plan. El favorito de diseñadores y creadores.',
    cta: 'Consultar por Creative Cloud',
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
