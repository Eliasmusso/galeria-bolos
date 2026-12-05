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
    'home.model.1.alt':
      'Three-dimensional papier-mâché devil mask with red and white striped horns, green wings and long blue fabric',
    'home.model.2.alt':
      'Three-dimensional painted sculpture of a banana tree on a pedestal: green leaves with red and yellow marks, a bunch of yellow bananas and a red blossom on a dark trunk',
    'home.model.3.alt':
      'Three-dimensional collage fish: a flat pink body with a yellow dorsal fin and a blue-grey tail, red and orange fins hung on wire rings, a metal gear as the eye and a hinge with a blue patch on its side',
    'home.model.pending': '3D model follows',
    'garden.title': 'Step into the garden',
    'garden.text':
      'Inside the villa lies a lush garden: ferns, hanging terracotta pots on the whitewashed wall and white iron chairs on a floor of pebbles and brick.',
    'garden.image.alt':
      'Inner garden of Galería Bolós: ferns and potted plants hang on a white wall under a bamboo pergola, three white cast-iron chairs stand around a small table on a pebble and brick floor.',
    'footer.location': 'Zona Colonial, Santo Domingo, Dominican Republic',
    'location.map': 'Open in Google Maps',
    'footer.shipping': 'We ship worldwide',
    'footer.hours': 'Opening hours',
    'footer.localtime': 'Local time in Santo Domingo',
    'wall.title': '200+ works from both sides of the island',
    'wall.text':
      'The newest arrivals: paintings from Haiti and the Dominican Republic, papier-mâché, hammered metal and furniture from recycled tap-tap wood. Open any piece on the wall to see its details.',
    'wall.all': 'All works in the gallery',
    'gallery.title': 'Gallery',
    'gallery.intro':
      'Art, craft and design from Haiti and the Dominican Republic. Every piece can be reserved by inquiry and shipped worldwide.',
    'gallery.count': 'works',
    'gallery.description':
      'Buy Haitian and Dominican art online: naive painting, papier-mâché, Croix-des-Bouquets metal art and recycled wood furniture from Studio Santa Barbara. Worldwide shipping.',
    'work.photoPending': 'Photo follows',
    'work.priceOnRequest': 'Price on request',
    'work.category': 'Category',
    'work.origin': 'Origin',
    'work.medium': 'Material',
    'work.dimensions': 'Dimensions',
    'work.price': 'Price',
    'work.inventory': 'Inventory number',
    'work.toBeConfirmed': 'To be confirmed',
    'work.inquire': 'Ask about this piece',
    'work.inquireLater': 'Contact details for inquiries follow shortly.',
    'work.shipping': 'Shipped worldwide from Santo Domingo.',
    'work.back': 'Back to the gallery',
    'work.more': 'More from the gallery',
    'origin.Haiti': 'Haiti',
    'origin.Dominican Republic': 'Dominican Republic',
    'category.painting': 'Painting',
    'category.sculpture': 'Sculpture',
    'category.papier-mache': 'Papier-mâché',
    'category.metal-art': 'Metal art',
    'category.furniture': 'Furniture',
    'category.wood-fish': 'Wooden fish',
    'category.jewelry': 'Jewelry',
    'category.accessories': 'Accessories',
    'category.books': 'Books',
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
    'home.model.1.alt':
      'Máscara de diablo de papel maché en tres dimensiones, con cuernos a rayas rojas y blancas, alas verdes y una larga tela azul',
    'home.model.2.alt':
      'Escultura pintada de un banano sobre un pedestal, en tres dimensiones: hojas verdes con marcas rojas y amarillas, un racimo de guineos amarillos y una flor roja sobre un tronco oscuro',
    'home.model.3.alt':
      'Pez de collage en tres dimensiones: un cuerpo plano rosado con aleta dorsal amarilla y cola gris azulada, aletas roja y naranja colgadas de anillos de alambre, un engranaje de metal como ojo y una bisagra con un parche azul en el costado',
    'home.model.pending': 'Modelo 3D en camino',
    'garden.title': 'Entra al jardín',
    'garden.text':
      'Dentro de la villa hay un jardín frondoso: helechos, macetas de barro colgadas en la pared encalada y sillas blancas de hierro sobre un suelo de piedras y ladrillo.',
    'garden.image.alt':
      'Jardín interior de Galería Bolós: helechos y plantas en macetas cuelgan de una pared blanca bajo una pérgola de bambú, tres sillas blancas de hierro fundido rodean una mesita sobre un suelo de piedras y ladrillo.',
    'footer.location': 'Zona Colonial, Santo Domingo, República Dominicana',
    'location.map': 'Abrir en Google Maps',
    'footer.shipping': 'Enviamos a todo el mundo',
    'footer.hours': 'Horario',
    'footer.localtime': 'Hora local en Santo Domingo',
    'wall.title': 'Más de 200 obras de ambos lados de la isla',
    'wall.text':
      'Lo más reciente: pinturas de Haití y de la República Dominicana, papel maché, metal martillado y muebles de madera reciclada de tap-tap. Abre cualquier pieza de la pared para ver sus detalles.',
    'wall.all': 'Todas las obras de la galería',
    'gallery.title': 'Galería',
    'gallery.intro':
      'Arte, artesanía y diseño de Haití y de la República Dominicana. Cada pieza se puede reservar por consulta y se envía a todo el mundo.',
    'gallery.count': 'obras',
    'gallery.description':
      'Compra arte haitiano y dominicano en línea: pintura naïf, papel maché, arte en metal de Croix-des-Bouquets y muebles de madera reciclada del Studio Santa Barbara. Envíos a todo el mundo.',
    'work.photoPending': 'Foto próximamente',
    'work.priceOnRequest': 'Precio a consultar',
    'work.category': 'Categoría',
    'work.origin': 'Origen',
    'work.medium': 'Material',
    'work.dimensions': 'Medidas',
    'work.price': 'Precio',
    'work.inventory': 'Número de inventario',
    'work.toBeConfirmed': 'Por confirmar',
    'work.inquire': 'Consultar por esta pieza',
    'work.inquireLater': 'Los datos de contacto para consultas se publicarán pronto.',
    'work.shipping': 'Envío a todo el mundo desde Santo Domingo.',
    'work.back': 'Volver a la galería',
    'work.more': 'Más de la galería',
    'origin.Haiti': 'Haití',
    'origin.Dominican Republic': 'República Dominicana',
    'category.painting': 'Pintura',
    'category.sculpture': 'Escultura',
    'category.papier-mache': 'Papel maché',
    'category.metal-art': 'Arte en metal',
    'category.furniture': 'Muebles',
    'category.wood-fish': 'Peces de madera',
    'category.jewelry': 'Joyería',
    'category.accessories': 'Accesorios',
    'category.books': 'Libros',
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
