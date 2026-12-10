"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/TravelImage";
import { X } from "lucide-react";
import type { GalleryItem, Locale } from "@/lib/types";
import { getMessages } from "@/messages";

interface GalleryGridProps {
  images: GalleryItem[];
  locale: Locale;
  showFilters?: boolean;
}

export function GalleryGrid({
  images,
  locale,
  showFilters = true,
}: GalleryGridProps) {
  const t = getMessages(locale);
  const [activeCat, setActiveCat] = useState("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!lightbox) return;
    dialogRef.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [lightbox]);

  const categories = ["all", ...Array.from(new Set(images.map((i) => i.category)))];
  const filtered =
    activeCat === "all"
      ? images
      : images.filter((i) => i.category === activeCat);

  return (
    <div>
      {showFilters && categories.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              aria-pressed={activeCat === cat}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition ${
                activeCat === cat
                  ? "bg-plum text-white"
                  : "bg-white text-charcoal border border-plum/25 hover:border-plum"
              }`}
            >
              {cat === "all" ? t.gallery.all : cat}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-layout">
        {filtered.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setLightbox(img)}
            className="gallery-postcard group text-left transition-transform duration-200"
          >
            <Image
              src={img.image}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {img.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                <p className="text-xs text-white font-medium">{img.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      {lightbox && (
        <dialog
          ref={dialogRef}
          aria-label={lightbox.caption || lightbox.alt}
          className="gallery-dialog"
          onCancel={() => setLightbox(null)}
          onClick={(event) => { if (event.target === event.currentTarget) setLightbox(null); }}
        >
          <button
            type="button"
            autoFocus
            aria-label={locale === "hi" ? "बंद करें" : "Cerrar imagen"}
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white bg-black/50 p-2 rounded-full hover:bg-plum transition"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-4xl w-full h-[75vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.image}
              alt={lightbox.alt}
              fill
              sizes="100vw"
              className="object-contain rounded-xl"
            />
            {lightbox.caption && (
              <p className="absolute inset-x-0 bottom-0 text-center text-white text-sm bg-black/60 p-3">
                {lightbox.caption}
              </p>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
