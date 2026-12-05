import type { ImageMetadata } from 'astro';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

/**
 * Work photos are picked up by file name: src/assets/images/works/<work-id>.<ext>
 * A work without a file shows a placeholder.
 */
const photos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/works/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const photoById = new Map(
  Object.entries(photos).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

export interface Work {
  id: string;
  data: CollectionEntry<'works'>['data'];
  artist?: CollectionEntry<'artists'>['data'];
  image?: ImageMetadata;
}

export async function getWorks(): Promise<Work[]> {
  const entries = await getCollection('works');
  const works = await Promise.all(
    entries.map(async (entry) => {
      const artist = entry.data.artist ? await getEntry(entry.data.artist) : undefined;
      return {
        id: entry.id,
        data: entry.data,
        artist: artist?.data,
        image: photoById.get(entry.id),
      };
    }),
  );
  return works.sort((a, b) => a.data.order - b.data.order);
}

/** Newest works first by `added`; works without a date follow in their `order`. */
export async function getLatestWorks(limit = 15): Promise<Work[]> {
  const works = await getWorks();
  return works
    .map((work, index) => ({ work, index }))
    .sort((a, b) => {
      const aTime = a.work.data.added?.getTime() ?? -Infinity;
      const bTime = b.work.data.added?.getTime() ?? -Infinity;
      return aTime === bTime ? a.index - b.index : bTime - aTime;
    })
    .slice(0, limit)
    .map(({ work }) => work);
}

export function workPath(id: string, lang: Lang): string {
  return lang === 'es' ? `/es/galeria/${id}` : `/gallery/${id}`;
}

export function artistName(work: Work, lang: Lang): string {
  return work.artist?.name ?? (lang === 'es' ? 'Autor por confirmar' : 'Artist to be confirmed');
}
