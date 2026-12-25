"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/types";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  if (images.length === 0) return <div className="aspect-square bg-soft" />;
  const img = images[active];
  return (
    <div>
      <button
        type="button"
        className="relative block aspect-square w-full overflow-hidden bg-soft"
        onClick={() => setZoom(true)}
        aria-label={`Enlarge image of ${name}`}
      >
        <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        <span className="absolute bottom-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-text shadow-md">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((im, idx) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setActive(idx)}
              className={`relative aspect-square overflow-hidden border-2 ${idx === active ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}
              aria-label={`Show image ${idx + 1}`}
            >
              <Image src={im.src} alt="" fill sizes="110px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      {zoom && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setZoom(false)}
          role="dialog"
          aria-label={name}
        >
          <div className="relative h-[85vh] w-full max-w-5xl">
            <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <button className="absolute right-5 top-4 text-4xl text-white" aria-label="Close">
            ×
          </button>
        </div>
      )}
    </div>
  );
}
