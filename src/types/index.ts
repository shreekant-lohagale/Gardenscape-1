export interface InquiryFormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  notes: string;
}

export interface CartItem {
  id: string;
  name: string;
  variant: string;
  price?: number | null;
  image: string;
  qty: number;
}

export interface CatalogItemBase {
  id: string;
  slug: string;
  name: string;
  category: string;
  badge: string;
  price?: number | null;
  priceLabel: string;
  unit: string;
  image: string;
  description: string;
  variants: string[];
  specs: string[];
}

export type CatalogItem =
  | (CatalogItemBase & { type: 'service' })
  | (CatalogItemBase & { type: 'product' });

export type ProductItem = Extract<CatalogItem, { type: 'product' }>;
export type ServiceItem = Extract<CatalogItem, { type: 'service' }>;

export interface BentoSpace {
  id: string;
  title: string;
  clientType: string;
  span: string;
  height: string;
  tags: string[];
  image: string;
  desc: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  timeline: string;
  partner: string;
  headline: string;
  image: string;
  description: string;
  deliverables: string[];
}

export type WhatsAppRecipient = 'primary' | 'secondary' | 'both';

export interface WhatsAppRecipientOption {
  id: WhatsAppRecipient;
  title: string;
  sub: string;
}
