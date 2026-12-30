const DEFAULT_SITE_URL = 'https://gardenscapeagritech.vercel.app';

function resolveSiteUrl(raw?: string): string {
  const cleaned = raw
    ?.trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/\/+$/, '');

  if (!cleaned) return DEFAULT_SITE_URL;

  const candidate = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;

  try {
    return new URL(candidate).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_NAME = 'GARDENSCAPE AGRITECH';

export const SITE_TITLE = 'GARDENSCAPE AGRITECH — Where Nature Meets Innovation';

export const SITE_DESCRIPTION =
  'Turnkey landscape architecture, garden execution, monthly AMC, wholesale & retail plant nursery, designer planters, and organic growing media in Pune & across India.';

export const PUNE_SERVICE_AREAS = [
  'Pune',
  'Baner',
  'Balewadi',
  'Hinjawadi',
  'Wakad',
  'Aundh',
  'Pimple Saudagar',
  'Pimpri-Chinchwad',
  'Ravet',
  'Bavdhan',
] as const;

// Fill in streetAddress and postalCode once you want an exact office/nursery pin in Google Schema.
// Leaving them blank omits them cleanly from JSON-LD (service-area business mode).
export const SITE_ADDRESS = {
  streetAddress: '',
  postalCode: '',
  addressLocality: 'Pune',
  addressRegion: 'MH',
  addressCountry: 'IN',
} as const;