import { defaultLang, languages, routes, ui, type Lang, type RouteKey, type UiKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first && first in languages ? (first as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function localizedPath(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);

/** Finds the route key for a pathname, e.g. "/es/sobre-nosotros" -> "about". */
export function routeKeyFromPath(pathname: string): RouteKey | undefined {
  const target = normalize(pathname);
  return (Object.keys(routes) as RouteKey[]).find((key) =>
    Object.values(routes[key]).some((path) => normalize(path) === target),
  );
}

/**
 * Alternate URLs for hreflang and the language switch.
 * Only languages that have a dedicated page are returned.
 */
export function alternatesFor(pathname: string): Partial<Record<Lang, string>> {
  const key = routeKeyFromPath(pathname);
  if (!key) return {};
  const entry = routes[key];
  if (normalize(entry.en) === normalize(entry.es)) return { en: entry.en };
  return { en: entry.en, es: entry.es };
}
