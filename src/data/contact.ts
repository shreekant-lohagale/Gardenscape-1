import type { WhatsAppRecipientOption } from '@/types';

export const CONTACT = {
  email: 'shreekantlohagale@gmail.com',
  phone1Raw: '9284619573',
  phone1Display: '+91 92846 19573',
  wa1: '919284619573',
  phone2Raw: '8459197397',
  phone2Display: '+91 84591 97397',
  wa2: '918459197397',
  instagramHandle: '@gardenscape.agritech',
  instagramUrl: 'https://www.instagram.com/gardenscape.agritech/',
  location: 'Pune, Maharashtra, India',
} as const;

export const WA_RECIPIENT_OPTIONS: WhatsAppRecipientOption[] = [
  { id: 'primary', title: 'Primary Desk', sub: '+91 92846 19573' },
  { id: 'secondary', title: 'Secondary Desk', sub: '+91 84591 97397' },
  { id: 'both', title: 'Both Numbers', sub: 'Primary + 1-Tap 2nd' },
];
