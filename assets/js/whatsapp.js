export const WHATSAPP_NUMBER = '6285113138805';

export function createWhatsAppUrl(message) {
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
