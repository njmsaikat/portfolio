// next/image loader for the static export (there is no image server).
// Project screenshots have a 480 px copy ("<name>-480.webp", made by
// scripts/make-thumbs.mjs); small widths get it, everything else is served as is.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (width <= 480 && src.startsWith("/images/projects/") && src.endsWith(".webp")) {
    return src.replace(/\.webp$/, "-480.webp");
  }
  return src;
}
