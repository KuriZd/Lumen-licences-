/**
 * Estilos compartidos de los campos de formulario (TextField, TextAreaField).
 * Clases literales: Tailwind no detecta clases armadas con plantillas.
 *
 * - Fondo translúcido: funciona sobre `bg` (páginas de cuenta) y sobre `surface` (contacto).
 * - Foco: borde violeta y anillo suave.
 * - Error: `user-invalid` (navegador) o `aria-invalid` (validación propia en línea).
 */
export const FIELD_CONTROL_CLASSES = [
  'field-control w-full rounded-xl border border-border/10 bg-border/[0.03] px-4 text-[15px] text-text outline-none placeholder:text-muted',
  'transition-[border-color,box-shadow,background-color] duration-200 ease-out',
  'hover:border-border/20 hover:bg-border/[0.05]',
  'focus:border-accent/70 focus:bg-border/[0.04] focus:ring-4 focus:ring-accent/15',
  'user-invalid:border-danger/70 user-invalid:focus:ring-danger/15',
  'aria-invalid:border-danger/70 aria-invalid:focus:ring-danger/15',
] as const;

/** Une los ids de ayuda y error para `aria-describedby`. */
export const describedBy = (...ids: (string | undefined)[]): string | undefined =>
  ids.filter(Boolean).join(' ') || undefined;
