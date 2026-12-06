/**
 * Crown Point Glass — build-time helpers shared by the layout and pages:
 * content loading, phone/WhatsApp/map links and structured data.
 */
import { getEntry } from 'astro:content';
import { ogCopy } from './img';

export async function getSettings() {
  const entry = await getEntry('settings', 'main');
  if (!entry) throw new Error('content/settings.yml is missing');
  return entry.data;
}
export type Settings = Awaited<ReturnType<typeof getSettings>>;

export async function getServices() {
  const entry = await getEntry('services', 'main');
  if (!entry) throw new Error('content/services.yml is missing');
  return entry.data.services;
}
export type Service = Awaited<ReturnType<typeof getServices>>[number];

export async function getGallery() {
  const entry = await getEntry('gallery', 'main');
  if (!entry) throw new Error('content/gallery.yml is missing');
  return entry.data;
}

/** "0161 943 5424" → "tel:+441619435424" — the form a phone will dial. */
export function telHref(number: string) {
  const digits = number.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return `tel:${digits}`;
  if (digits.startsWith('0')) return `tel:+44${digits.slice(1)}`;
  return `tel:${digits}`;
}

/** WhatsApp chat link, optionally with a message already typed. */
export function waHref(number: string, text = '') {
  let d = number.replace(/\D/g, '');
  if (d.startsWith('0')) d = '44' + d.slice(1);
  return `https://wa.me/${d}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function hasAddress(s: Settings) {
  return Boolean(s.street && s.postcode);
}

export function addressLine(s: Settings) {
  return [s.street, s.locality, s.postcode].filter(Boolean).join(', ');
}

export function mapsUrl(s: Settings) {
  const q = encodeURIComponent(hasAddress(s) ? addressLine(s) : `${s.name}, ${s.locality}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

/** Absolute URL for a site path. */
export const abs = (s: Settings, p: string) => s.url.replace(/\/$/, '') + p;

/** The 1200×630 link-preview copy of the chosen share photo. */
export const shareImage = (s: Settings) => abs(s, ogCopy(s.previewImage));

/**
 * LocalBusiness structured data (what Google Search and Maps read).
 * With no street published this describes a service-area business: town and
 * region only, with `areaServed` carrying the coverage.
 */
export function businessLd(s: Settings, services: Service[]) {
  return {
    '@context': 'https://schema.org',
    '@type': ['HomeAndConstructionBusiness', 'Locksmith'],
    '@id': `${s.url}#business`,
    name: s.name,
    legalName: s.legalName,
    description: s.description,
    url: s.url,
    telephone: s.phone,
    ...(s.email ? { email: s.email } : {}),
    image: shareImage(s),
    logo: abs(s, '/assets/icon-512.png'),
    address: {
      '@type': 'PostalAddress',
      ...(s.street ? { streetAddress: s.street } : {}),
      ...(s.postcode ? { postalCode: s.postcode } : {}),
      addressLocality: s.locality,
      addressRegion: s.region,
      addressCountry: s.country,
    },
    areaServed: s.areas.map((a) => ({ '@type': 'Place', name: a })),
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'emergency',
      telephone: s.emergencyPhone,
      availableLanguage: 'English',
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00', closes: '23:59',
      },
    }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.map((sv) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: sv.title, url: abs(s, `/${sv.slug}/`) },
      })),
    },
    sameAs: [s.facebook, s.instagram].filter(Boolean),
  };
}

/** JSON for a <script type="application/ld+json">, safe to inline. */
export const ldJson = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
