/**
 * Central facts about the gallery.
 * Every value marked `TODO:` is unknown and must be supplied by the gallery.
 * Never replace a TODO with a guess.
 */

export interface OpeningHours {
  /** schema.org day names, e.g. ["Monday", "Tuesday"] */
  days: string[];
  opens: string;
  closes: string;
}

export const site = {
  name: 'Galería Bolós',
  claim: 'CARIBBEAN ART. CRAFT. DESIGN',
  positioning: 'A curated selection of the finest art & craft from the island.',
  shipping: 'Worldwide Shipping',
  timeZone: 'America/Santo_Domingo',
  founder: 'Manuel Bolós',
  manager: 'Theresa', // TODO: surname and spelling

  location: {
    district: 'Zona Colonial',
    city: 'Santo Domingo',
    country: 'Dominican Republic',
    countryCode: 'DO',
    streetAddress: 'TODO: street address',
    postalCode: 'TODO: postal code',
    mapUrl: 'https://share.google/NIaHruHNHRqQqWR97',
    /** TODO: exact coordinates of the gallery */
    geo: null as { latitude: number; longitude: number } | null,
  },

  /** TODO: opening hours */
  openingHours: [] as OpeningHours[],

  contact: {
    phone: 'TODO: phone',
    email: 'TODO: email',
    whatsapp: 'TODO: WhatsApp number in international format',
  },

  social: {
    instagram: 'TODO: Instagram URL',
    facebook: 'TODO: Facebook URL',
  },
} as const;

export const isTodo = (value: unknown): boolean =>
  typeof value === 'string' && value.startsWith('TODO');
