export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: readonly Step[] = [
  {
    number: '01',
    title: 'Revisamos tus licencias',
    description: 'Cuéntanos qué licencias tienes y cuáles son las apps que usa tu equipo.',
  },
  {
    number: '02',
    title: 'Recibe una propuesta',
    description: 'Te recomendamos un paquete de Adobe y preparamos una cotización para tu organización.',
  },
  {
    number: '03',
    title: 'Activa y capacita a tu equipo',
    description: 'Te acompañamos en la activación y capacitamos a tu equipo en las herramientas de Adobe.',
  },
];
