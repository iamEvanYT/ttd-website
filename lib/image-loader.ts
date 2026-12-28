/**
 * The site is a static export, so there is no server to resize images on. Production URLs point to
 * copies that `scripts/resize-images.mjs` generates after `next build`. Development uses the originals.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/")) return src;
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_img/${width}${src}.webp`;
}
