/**
 * DATOS DE EJEMPLO para la vista previa de "Mi cuenta".
 * No representan a ningún cliente real; se reemplazan al conectar la autenticación (TODO.md).
 */

export type InvoiceStatus = 'Pagada' | 'Pendiente';

export interface Invoice {
  folio: string;
  /** Fecha ISO (AAAA-MM-DD). */
  date: string;
  concept: string;
  /** MXN. `null` mientras no haya precios definidos. */
  total: number | null;
  status: InvoiceStatus;
}

export interface AccountLicense {
  planName: string;
  details: string;
  storagePercent: number;
  renewsOn: string;
}

export interface Account {
  firstName: string;
  fullName: string;
  email: string;
  adobeId: string;
  paymentMethod: string;
  billingRfc: string;
  license: AccountLicense;
  invoices: readonly Invoice[];
}

export const SAMPLE_ACCOUNT: Account = {
  firstName: 'Mariana',
  fullName: 'Mariana Ejemplo',
  email: 'mariana@ejemplo.com',
  adobeId: 'mariana@ejemplo.com',
  paymentMethod: 'Tarjeta terminada en 4242',
  billingRfc: 'XAXX010101000',
  license: {
    planName: 'Creative Cloud Pro',
    details: 'Todas las apps · 1 usuario · Plan anual',
    storagePercent: 38,
    renewsOn: '2027-03-14',
  },
  invoices: [
    { folio: 'A-1042', date: '2026-03-14', concept: 'Creative Cloud Pro · Plan anual', total: null, status: 'Pagada' },
    { folio: 'A-0871', date: '2025-11-02', concept: 'Acrobat Pro · Plan mensual', total: null, status: 'Pagada' },
    { folio: 'A-0612', date: '2025-06-20', concept: 'Photoshop · Plan mensual', total: null, status: 'Pagada' },
  ],
};

const dateFormatter = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (isoDate: string): string => dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
