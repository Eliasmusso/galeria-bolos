export const languages = {
  en: 'English',
  es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Open Graph / hreflang locale codes */
export const locales: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_DO',
};

export const ui = {
  en: {
    'site.description':
      'Haitian and Dominican art, craft and design in a colonial villa in the Zona Colonial of Santo Domingo. Over 200 works, recycled wood furniture from Studio Santa Barbara and worldwide shipping.',
    'skip.link': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.gallery': 'Gallery',
    'nav.impressions': 'Impressions',
    'nav.about': 'About',
    'nav.visit': 'Visit',
    'lang.label': 'Language',
    'lang.switch': 'Ver en español',
    'home.title': 'Haitian and Dominican art in Santo Domingo',
    'home.intro':
      'A gallery for contemporary art, a furniture studio and a craft shop under one roof. Works from Haiti and the Dominican Republic meet here, in a colonial villa from the early 1900s.',
    'home.image.alt':
      'Entrance of Galería Bolós in the Zona Colonial: a whitewashed wall hung with colourful cubist paintings on both sides of the doorway, a pebble and brick floor in front.',
    'footer.location': 'Zona Colonial, Santo Domingo, Dominican Republic',
    'footer.shipping': 'We ship worldwide',
    'footer.hours': 'Opening hours',
    'footer.localtime': 'Local time in Santo Domingo',
  },
  es: {
    'site.description':
      'Arte, artesanía y diseño haitiano y dominicano en una villa colonial de la Zona Colonial de Santo Domingo. Más de 200 obras, muebles de madera reciclada del Studio Santa Barbara y envíos a todo el mundo.',
    'skip.link': 'Saltar al contenido',
    'nav.label': 'Navegación principal',
    'nav.gallery': 'Galería',
    'nav.impressions': 'Impresiones',
    'nav.about': 'Nosotros',
    'nav.visit': 'Visítanos',
    'lang.label': 'Idioma',
    'lang.switch': 'View in English',
    'home.title': 'Arte haitiano y dominicano en Santo Domingo',
    'home.intro':
      'Una galería de arte contemporáneo, un estudio de muebles y una tienda de artesanía bajo un mismo techo. Aquí se encuentran obras de Haití y de la República Dominicana, en una villa colonial de principios del siglo XX.',
    'home.image.alt':
      'Entrada de la Galería Bolós en la Zona Colonial: una pared encalada con coloridas pinturas cubistas a ambos lados de la puerta y un suelo de guijarros y ladrillo delante.',
    'footer.location': 'Zona Colonial, Santo Domingo, República Dominicana',
    'footer.shipping': 'Enviamos a todo el mundo',
    'footer.hours': 'Horario',
    'footer.localtime': 'Hora local en Santo Domingo',
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

/**
 * Route keys and their localized paths. Spanish slugs are translated.
 * Pages without a Spanish version map to the English path.
 */
export const routes = {
  home: { en: '/', es: '/es/' },
  about: { en: '/about', es: '/es/sobre-nosotros' },
  impressions: { en: '/impressions', es: '/es/impresiones' },
  gallery: { en: '/gallery', es: '/es/galeria' },
  visit: { en: '/visit', es: '/visit' },
  shipping: { en: '/shipping', es: '/shipping' },
  contact: { en: '/contact', es: '/contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
