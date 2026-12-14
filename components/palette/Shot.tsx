'use client';

import Image, { getImageProps } from 'next/image';
import { useState } from 'react';
import { projects } from '@/lib/projects';

/** The pane at its widest beside the list, or the phone's column less its padding. */
export const SHOT_SIZES = '(min-width: 768px) 566px, calc(100vw - 64px)';

export function Shot({ src, alt, preload }: { src: string; alt: string; preload?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={SHOT_SIZES}
      preload={preload}
      className="shot"
      data-loaded={loaded || undefined}
      onLoad={() => setLoaded(true)}
    />
  );
}

/**
 * Fetches every screenshot once the page is idle, through the same `sizes` the
 * pane renders with so the browser picks the same file and arrowing through
 * the list never waits on one. Returns a cancel.
 */
export function preloadShots() {
  const load = () => {
    for (const { image } of projects) {
      if (!image) continue;
      const { props } = getImageProps({ src: image, alt: '', fill: true, sizes: SHOT_SIZES });
      const img = new window.Image();
      img.decoding = 'async';
      img.sizes = props.sizes ?? '';
      img.srcset = props.srcSet ?? '';
      img.src = props.src;
    }
  };
  // Safari has no requestIdleCallback.
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(load);
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(load, 1000);
  return () => clearTimeout(id);
}
