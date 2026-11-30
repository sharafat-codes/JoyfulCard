import type * as React from "react";

/**
 * A design preview image: the WebP sibling for browsers that take it (about
 * half the bytes), the JPG otherwise. Link previews keep using the JPG.
 * Every JPG in public/previews has a WebP beside it (scripts/previews-webp.mjs,
 * enforced by tests/previews.test.ts). `display: contents` keeps <picture>
 * out of layout, so the <img> sizes exactly as it did on its own.
 */
export function PreviewImg({ src, alt, ...img }: Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & { src: string; alt: string }) {
  const webp = src.endsWith(".jpg") ? `${src.slice(0, -4)}.webp` : null;
  // eslint-disable-next-line @next/next/no-img-element -- static preview; next/image is disabled on this site
  const el = <img src={src} alt={alt} {...img} />;
  if (!webp) return el;
  return (
    <picture className="contents">
      <source srcSet={webp} type="image/webp" />
      {el}
    </picture>
  );
}
