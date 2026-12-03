import { CATALOG_CONFIG } from './catalog-config.js';

export function createWhatsAppUrl(message) {
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${CATALOG_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}
