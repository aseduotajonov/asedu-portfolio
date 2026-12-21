"use client";

import { useState } from "react";

/** A screenshot, or a blueprint-style placeholder when there is none or it fails to load. */
export default function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className="image-placeholder">
        <svg viewBox="0 0 160 100" aria-hidden="true" className="h-full w-full">
          <rect x="4" y="4" width="152" height="92" />
          <line x1="4" y1="4" x2="156" y2="96" />
          <line x1="156" y1="4" x2="4" y2="96" />
        </svg>
      </div>
    );
  }
  // Plain <img>: screenshots are already sized, and the site is fully static.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className="project-image" onError={() => setFailed(true)} />;
}
