/**
 * Lógica pura del formulario de consulta (sin DOM), cubierta por `npm test`.
 * El componente Contact.astro la usa para redactar el mensaje y decidir el canal.
 */

export interface Inquiry {
  name: string;
  interests: string[];
  people: string;
  dates: string;
  message: string;
}

export interface Channels {
  whatsapp?: string;
  email?: string;
}

/** Redacta el texto que el visitante enviaría al negocio; omite los campos vacíos. */
export function composeInquiry(inquiry: Inquiry, brand: string): string {
  const lines = [`Hola, ${brand}. Soy ${inquiry.name.trim()}.`];
  if (inquiry.interests.length) lines.push(`Me interesa: ${inquiry.interests.join(', ')}.`);
  lines.push(`Personas: ${inquiry.people.trim()}.`);
  if (inquiry.dates.trim()) lines.push(`Fechas aproximadas: ${inquiry.dates.trim()}.`);
  if (inquiry.message.trim()) lines.push('', inquiry.message.trim());
  return lines.join('\n');
}

/**
 * Enlace que abre la conversación con el texto listo: WhatsApp si hay un número válido,
 * si no, correo. Devuelve `null` sin canales configurados: modo demostración, nada se envía.
 */
export function contactLink(channels: Channels, text: string, subject: string): string | null {
  const phone = (channels.whatsapp ?? '').replace(/\D/g, '');
  if (phone.length >= 8 && phone.length <= 15) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }
  const email = (channels.email ?? '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }
  return null;
}
