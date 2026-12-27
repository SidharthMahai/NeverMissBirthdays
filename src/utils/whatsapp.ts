export function normalizeWhatsAppNumber(value = '') {
  const number = value.replace(/[\s().-]/g, '');
  return /^\+[1-9]\d{6,14}$/.test(number) ? number : '';
}

export function whatsAppLink(message: string, number?: string) {
  const digits = normalizeWhatsAppNumber(number).slice(1);
  return message.trim() ? 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message.trim()) : undefined;
}
