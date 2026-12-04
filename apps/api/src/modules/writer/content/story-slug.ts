// Story URLs use lowercase words joined by "-" (e.g. "when-the-phone-rings").
// Keep this identical to apps/web/src/utils/story-slug.util.ts: the web app uses it to redirect old links.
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
