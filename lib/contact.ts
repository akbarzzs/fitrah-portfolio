export const contactDetails = {
  whatsapp: '62881025860970',
  email: 'siwan3435@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iwansetiawans/',
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`;
}
