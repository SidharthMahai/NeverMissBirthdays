export function normalizeWhatsAppNumber(value = '') {
  const number = value.replace(/[\s().-]/g, '');
  return /^\+[1-9]\d{6,14}$/.test(number) ? number : '';
}

export function whatsAppLink(message: string, number?: string) {
  const digits = normalizeWhatsAppNumber(number).slice(1);
  const text = message.trim();
  if (!text) return undefined;
  const recipient = digits ? 'phone=' + digits + '&' : '';
  return 'https://api.whatsapp.com/send?' + recipient + 'text=' + encodeURIComponent(text);
}
