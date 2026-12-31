import type { ImageLoaderProps } from "next/image";

// Responsive previews are generated on Sanity. Keep full originals for zoom.
export function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  url.searchParams.set("q", String(quality || 84));
  return url.href;
}
