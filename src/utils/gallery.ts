import type { Lang } from '../i18n/ui';
import { breadcrumbSchema } from './seo';
import { getWorks, workPath, type Work } from './works';

const labels: Record<Lang, { home: string; gallery: string; galleryPath: string }> = {
  en: { home: 'Home', gallery: 'Gallery', galleryPath: '/gallery' },
  es: { home: 'Inicio', gallery: 'Galería', galleryPath: '/es/galeria' },
};

export async function workStaticPaths() {
  const works = await getWorks();
  return works.map((work, index) => ({
    params: { slug: work.id },
    props: {
      work,
      more: [1, 2, 3, 4].map((step) => works[(index + step) % works.length]).filter(Boolean),
    },
  }));
}

export function galleryBreadcrumb(siteUrl: URL, lang: Lang) {
  const l = labels[lang];
  return breadcrumbSchema(siteUrl, [
    { name: l.home, path: lang === 'es' ? '/es/' : '/' },
    { name: l.gallery, path: l.galleryPath },
  ]);
}

export function workBreadcrumb(siteUrl: URL, lang: Lang, work: Work) {
  const l = labels[lang];
  return breadcrumbSchema(siteUrl, [
    { name: l.home, path: lang === 'es' ? '/es/' : '/' },
    { name: l.gallery, path: l.galleryPath },
    { name: work.data.title[lang], path: workPath(work.id, lang) },
  ]);
}
