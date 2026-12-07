export interface FaqItem {
  question: string;
  answer: string;
}

// TODO: respuestas pendientes de validar (ver TODO.md)
export const FAQ: readonly FaqItem[] = [
  {
    question: '¿Las licencias son originales?',
    answer:
      'Sí. Cada licencia se activa en tu cuenta oficial de Adobe (Adobe ID) y recibes actualizaciones como cualquier suscriptor. [Ajusta este texto a tu modelo de distribución.]',
  },
  { question: '¿Cuánto tarda la activación?', answer: '[Respuesta pendiente]' },
  { question: '¿Puedo pedir factura?', answer: '[Respuesta pendiente]' },
  { question: '¿Qué métodos de pago aceptan?', answer: '[Respuesta pendiente]' },
  { question: '¿Puedo cambiar o cancelar mi plan?', answer: '[Respuesta pendiente]' },
];
