import { getCollection, type CollectionEntry } from 'astro:content';

export type Editie = CollectionEntry<'edities'>;

/**
 * Alle edities, nieuwste eerst.
 * Conceptedities (concept: true) worden NIET gepubliceerd. Tijdens `npm run dev`
 * zie je ze wel, zodat je een nieuwe editie eerst lokaal kunt bekijken.
 */
export async function getEdities(): Promise<Editie[]> {
  const edities = await getCollection('edities', ({ data }) => import.meta.env.DEV || !data.concept);
  return edities.sort((a, b) => b.data.jaar - a.data.jaar);
}

/** De winnaar = het team op plaats 1 in de uitslag (als die er is). */
export function winnaar(editie: Editie): string | undefined {
  return editie.data.uitslag.find((r) => r.plaats === 1)?.team;
}
