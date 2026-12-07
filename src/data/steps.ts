export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: readonly Step[] = [
  {
    number: '01',
    title: 'Elige tu plan',
    description: 'Una app, todas las apps o una licencia para tu equipo. Mensual o anual.',
  },
  {
    number: '02',
    title: 'Paga como prefieras',
    description: 'Tarjeta, transferencia SPEI u OXXO. Recibe tu factura automáticamente.',
  },
  {
    number: '03',
    title: 'Activa y crea',
    description: 'Inicia sesión con tu Adobe ID, instala tus apps y empieza a crear.',
  },
];
