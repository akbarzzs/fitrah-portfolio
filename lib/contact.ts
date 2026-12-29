export const contactDetails = {
  whatsapp: '62881025860970',
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`;
}
