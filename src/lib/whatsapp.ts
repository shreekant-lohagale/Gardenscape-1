import type { CartItem, InquiryFormData } from '@/types';

export function buildWhatsAppMessage(
  formData: InquiryFormData,
  clientType: string,
  selectedOfferings: string[],
  cartItems: CartItem[]
): string {
  const lines = [
    '*New Inquiry — GARDENSCAPE AGRITECH*',
    '',
    '*Client Details:*',
    `• Name: ${formData.name?.trim() || 'Website Visitor'}`,
    `• Phone: ${formData.phone?.trim() || 'Not provided'}`,
    `• Email: ${formData.email?.trim() || 'Not provided'}`,
    `• Client Type: ${clientType || 'Homeowner'}`,
    `• Location: ${formData.city?.trim() || 'Not provided'}`,
  ];

  if (selectedOfferings && selectedOfferings.length > 0) {
    lines.push('', '*Selected Services / Interests:*');
    selectedOfferings.forEach((item) => lines.push(`• ${item}`));
  }

  if (cartItems && cartItems.length > 0) {
    lines.push('', '*Itemized Inquiry Bag:*');
    cartItems.forEach((item) => {
      lines.push(`• ${item.name} (${item.variant}) × ${item.qty}`);
    });
  }

  if (formData.notes && formData.notes.trim()) {
    lines.push('', '*Additional Project Notes:*', formData.notes.trim());
  }

  return lines.join('\n');
}

export function getWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
