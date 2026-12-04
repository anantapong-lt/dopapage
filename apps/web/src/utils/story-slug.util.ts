// Story URLs use lowercase words joined by "-" (e.g. "when-the-phone-rings").
// Keep this identical to apps/api/src/modules/writer/content/story-slug.ts: the API normalizes saved slugs
// with it, and the pages use it to redirect old links (spaces, capitals) to the canonical URL.
export function normalizeStorySlug(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/['’‘`]/g, '')
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 200)
    .replace(/-+$/g, '')
}
