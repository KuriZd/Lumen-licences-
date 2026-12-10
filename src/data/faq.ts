export interface FaqItem {
  question: string;
  answer: string;
}

// TODO: respuestas pendientes de validar (ver TODO.md)
export const FAQ: readonly FaqItem[] = [
  {
    question: '¿Cómo se calcula el costo?',
    answer:
      'El costo se cotiza por paquete. Revisamos tus licencias actuales y las necesidades de tu equipo para recomendarte una opción de Adobe.',
  },
  {
    question: '¿Las licencias son originales?',
    answer:
      'Sí. Somos partner oficial de Adobe y las licencias se activan en tu cuenta de Adobe.',
  },
  { question: '¿Cuánto tarda la activación?', answer: '[Respuesta pendiente]' },
  { question: '¿Puedo pedir factura?', answer: '[Respuesta pendiente]' },
  { question: '¿Qué métodos de pago aceptan?', answer: '[Respuesta pendiente]' },
  { question: '¿Puedo cambiar o cancelar mi plan?', answer: '[Respuesta pendiente]' },
];
