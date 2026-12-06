/**
 * Crown Point Glass — content collections.
 *
 * Each YAML file in /content is one collection with a single entry ("main"),
 * checked against a schema below when the site builds. A bad edit (missing
 * field, broken indentation, wrong type) fails the build with a clear message
 * and the live site stays as it was — a mistake never ships.
 */
import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';
import { load, CORE_SCHEMA } from 'js-yaml';

// Wrap a whole YAML file as one entry so `getEntry(name, 'main')` returns it.
// CORE_SCHEMA keeps phone-like numbers and dates as plain strings.
const single = (path: string) =>
  file(path, { parser: (text) => [{ id: 'main', ...(load(text, { schema: CORE_SCHEMA }) as Record<string, unknown>) }] });

// Image paths are written "/assets/…" (the form the /admin editor uses).
const image = z.string().regex(/^\/assets\//, 'image paths start with /assets/');

const TAG = z.enum(['windows', 'doors', 'bifolds', 'balustrades', 'commercial', 'works', 'emergency']);
const ICON = z.enum(['emergency', 'window', 'repair', 'glass', 'factory', 'stair', 'lock']);
const titled = z.object({ title: z.string(), body: z.string() });

const settings = defineCollection({
  loader: single('content/settings.yml'),
  schema: z.object({
    url: z.string().url(),
    name: z.string().min(1),
    legalName: z.string().min(1),
    description: z.string().min(1),

    phone: z.string().min(1),
    emergencyPhone: z.string().min(1),
    whatsapp: z.string().default(''),
    email: z.union([z.string().email(), z.literal('')]).default(''),
    formEndpoint: z.union([z.string().url(), z.literal('')]).default(''),

    street: z.string().default(''),
    postcode: z.string().default(''),
    locality: z.string().min(1),
    region: z.string(),
    country: z.string().default('GB'),
    companyNumber: z.string().default(''),

    areasIntro: z.string(),
    areas: z.array(z.string()).min(1),

    facebook: z.string().url().optional(),
    instagram: z.string().url().optional(),
    instagramHandle: z.string().optional(),
    previewImage: image,
    goatcounter: z.string().regex(/^[a-z0-9-]*$/, 'just the site code, e.g. "crownpointglass"').default(''),
    googleTag: z.string().regex(/^((G|GT|AW)-[A-Z0-9]+)?$/, 'a Google tag ID such as GT-ABC123, G-ABC123 or AW-123456').default(''),
    starReviewsId: z.string().regex(/^[a-f0-9]*$/).default(''),

    guarantee: z.string(),
    response: z.string(),
    credentials: z.array(z.object({ name: z.string(), url: z.string().url(), image: image.optional() })).default([]),
  }),
});

const home = defineCollection({
  loader: single('content/home.yml'),
  schema: z.object({
    hero: z.object({
      emergency: z.object({ kicker: z.string(), heading: z.string(), body: z.string() }),
      quote: z.object({ kicker: z.string(), heading: z.string(), body: z.string() }),
    }),
    proof: z.array(z.object({ big: z.string(), label: z.string() })).min(2).max(4),
    intro: z.object({
      kicker: z.string(), heading: z.string(), body: z.array(z.string()).min(1),
      image, imageAlt: z.string(), labelTop: z.string().default(''), labelSide: z.string().default(''),
    }),
    servicesKicker: z.string(),
    servicesHeading: z.string(),
    works: z.object({
      kicker: z.string(), heading: z.string(), body: z.array(z.string()).min(1),
      image, imageAlt: z.string(), image2: image, image2Alt: z.string(),
    }),
    sectors: z.array(z.object({ name: z.string(), body: z.string() })).min(1),
    why: z.object({ heading: z.string(), body: z.array(z.string()).min(1) }),
    galleryHeading: z.string(),
    reviewsHeading: z.string(),
    areasHeading: z.string(),
    cta: z.object({ heading: z.string(), body: z.string() }),
  }),
});

const services = defineCollection({
  loader: single('content/services.yml'),
  schema: z.object({
    services: z.array(z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, numbers and dashes only'),
      navLabel: z.string(),
      title: z.string(),
      icon: ICON,
      emergency: z.boolean().default(false),
      card: z.string(),
      image,
      kicker: z.string(),
      heading: z.string(),
      seoTitle: z.string(),
      seoDescription: z.string().default(''),
      intro: z.array(z.string()).min(1),
      includes: z.array(z.string()).default([]),
      cards: z.array(titled).default([]),
      features: z.array(titled).default([]),
      why: z.string(),
      photos: z.array(TAG).default([]),
    })).min(1),
  }),
});

const gallery = defineCollection({
  loader: single('content/gallery.yml'),
  schema: z.object({
    intro: z.string(),
    photos: z.array(z.object({ src: image, caption: z.string(), tags: z.array(TAG).default([]) })).min(1),
  }),
});

const faq = defineCollection({
  loader: single('content/faq.yml'),
  schema: z.object({
    intro: z.string(),
    groups: z.array(z.object({
      title: z.string(),
      questions: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
    })).min(1),
  }),
});

const contact = defineCollection({
  loader: single('content/contact.yml'),
  schema: z.object({
    heading: z.string(),
    intro: z.string(),
    formHeading: z.string(),
    formNote: z.string(),
    needs: z.array(z.string()).min(1),
    checklist: z.array(z.string()).min(1),
  }),
});

export const collections = { settings, home, services, gallery, faq, contact };
