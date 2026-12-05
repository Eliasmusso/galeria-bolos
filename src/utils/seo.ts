import { isTodo, site } from '../data/site';

type JsonLd = Record<string, unknown>;

const BRAND_SUFFIX = {
  en: 'Galería Bolós, Haitian and Dominican Art in Santo Domingo',
  es: 'Galería Bolós, arte haitiano y dominicano en Santo Domingo',
} as const;

export function pageTitle(title: string | undefined, lang: keyof typeof BRAND_SUFFIX): string {
  const suffix = BRAND_SUFFIX[lang];
  return title ? `${title} | ${suffix}` : suffix;
}

/** Drops keys whose value is a TODO placeholder, empty or undefined. */
function clean<T extends JsonLd>(data: T): T {
  return Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        !isTodo(value) &&
        !(Array.isArray(value) && value.length === 0),
    ),
  ) as T;
}

const absolute = (path: string, siteUrl: URL) => new URL(path, siteUrl).href;

export function galleryId(siteUrl: URL): string {
  return `${absolute('/', siteUrl)}#gallery`;
}

export function websiteSchema(siteUrl: URL, lang: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${absolute('/', siteUrl)}#website`,
    name: site.name,
    url: absolute('/', siteUrl),
    inLanguage: lang,
    publisher: { '@id': galleryId(siteUrl) },
  };
}

export function personSchema(
  siteUrl: URL,
  person: { name: string; jobTitle?: string; description?: string; image?: string },
): JsonLd {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.description,
    image: person.image ? absolute(person.image, siteUrl) : undefined,
    worksFor: { '@id': galleryId(siteUrl) },
  });
}

export function gallerySchema(siteUrl: URL, options: { image?: string } = {}): JsonLd {
  const { location, contact, social } = site;

  const address = clean({
    '@type': 'PostalAddress',
    streetAddress: location.streetAddress,
    postalCode: location.postalCode,
    addressLocality: `${location.district}, ${location.city}`,
    addressCountry: location.countryCode,
  });

  const openingHoursSpecification = site.openingHours.map((entry) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: entry.days,
    opens: entry.opens,
    closes: entry.closes,
  }));

  return clean({
    '@context': 'https://schema.org',
    '@type': ['ArtGallery', 'Store'],
    '@id': galleryId(siteUrl),
    name: site.name,
    slogan: site.claim,
    description: site.positioning,
    url: absolute('/', siteUrl),
    image: options.image ? absolute(options.image, siteUrl) : undefined,
    address,
    geo: location.geo ? { '@type': 'GeoCoordinates', ...location.geo } : undefined,
    hasMap: location.mapUrl,
    openingHoursSpecification,
    telephone: contact.phone,
    email: contact.email,
    sameAs: Object.values(social).filter((url) => !isTodo(url)),
    founder: { '@type': 'Person', name: site.founder },
    employee: { '@type': 'Person', name: site.manager, jobTitle: 'Gallery Manager' },
    areaServed: 'Worldwide',
  });
}

export function breadcrumbSchema(siteUrl: URL, items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path, siteUrl),
    })),
  };
}
