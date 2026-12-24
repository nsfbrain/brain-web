/** Lowercases and strips diacritics, so "José" and "jose" compare equal. */
export function foldText(text: string): string {
  return text
    .normalize("NFD")                   // decompose accented chars (é → e + ́)
    .replace(/[\u0300-\u036f]/g, "")    // strip combining diacritics
    .toLowerCase();
}

/**
 * Derives a URL-safe slug from a person's name.
 * Normalizes unicode, strips diacritics, lowercases, and kebab-cases.
 * Never stored in data — always derived at runtime/build time.
 */
export function toSlug(name: string): string {
  return foldText(name)
    .replace(/[^a-z0-9\s-]/g, "")       // remove non-alphanumeric (except spaces/hyphens)
    .trim()
    .replace(/[\s]+/g, "-")             // spaces → hyphens
    .replace(/-+/g, "-");               // collapse multiple hyphens
}

/**
 * Stable React list key for a person. Slug plus affiliation keeps keys unique
 * when two people share a slug-derived name.
 */
export function personListKey(person: { name: string; slugOverride?: string; affiliation: string[] }): string {
  return `${person.slugOverride ?? toSlug(person.name)}-${person.affiliation.join("-")}`;
}

/**
 * Where a roster person's card should link: their internal faculty profile when one
 * exists, else their external href, else nowhere.
 */
export function personProfileHref(
  person: { name: string; slugOverride?: string; href?: string },
  profileSlugs?: Set<string>,
): string | undefined {
  const slug = person.slugOverride ?? toSlug(person.name);
  return profileSlugs?.has(slug) ? `/organization/faculty/${slug}` : person.href;
}
