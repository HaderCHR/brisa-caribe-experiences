import { contact } from './site';

/** Último segmento de una URL de perfil («instagram.com/negocio/» → «negocio»). */
const handle = (url: string) => url.replace(/\/+$/, '').split('/').pop() ?? url;

/**
 * Canales listos para mostrar en Contacto y en el pie. Los principales aparecen siempre
 * (como «pendiente» si están vacíos); Facebook y TikTok solo si se configuran.
 */
export const channels = [
  {
    label: 'WhatsApp',
    value: contact.whatsapp,
    href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '',
    core: true,
  },
  { label: 'Correo', value: contact.email, href: contact.email ? `mailto:${contact.email}` : '', core: true },
  { label: 'Instagram', value: contact.instagram && `@${handle(contact.instagram)}`, href: contact.instagram, core: true },
  { label: 'Facebook', value: contact.facebook && handle(contact.facebook), href: contact.facebook, core: false },
  { label: 'TikTok', value: contact.tiktok && `@${handle(contact.tiktok).replace(/^@/, '')}`, href: contact.tiktok, core: false },
  { label: 'Zona', value: contact.address, href: '', core: true },
].filter((channel) => channel.core || channel.value);
