"use client";

import Image from "next/image";
import { useState } from "react";
import type { BeforeAfterPair, GalleryImage } from "@/lib/site";
import Lightbox, { type LightboxImage } from "./Lightbox";

function ProjectComparison({ pair }: { pair: BeforeAfterPair }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const before = [pair.before, ...(pair.additionalBefore ?? [])];
  const after = [pair.after, ...(pair.additionalAfter ?? [])];
  const photos: LightboxImage[] = [
    ...before.map((photo) => ({ ...photo, label: "Before" })),
    ...after.map((photo) => ({ ...photo, label: "After" })),
  ];
  const columns: { label: "Before" | "After"; images: GalleryImage[]; offset: number }[] = [
    { label: "Before", images: before, offset: 0 },
    { label: "After", images: after, offset: before.length },
  ];

  return (
    <li className="w-full rounded-3xl bg-white p-4 shadow-sm ring-1 ring-forest/10 sm:p-5 lg:w-[calc(50%-1rem)]">
      <h3 className="text-lg font-semibold text-forest">{pair.title}</h3>
      <p className="mt-1 leading-relaxed text-neutral-600">{pair.text}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {columns.map(({ label, images, offset }) => (
          <div key={label} className="grid min-w-0 auto-rows-min grid-cols-2 gap-2">
            <h4 className="col-span-2 text-sm font-semibold text-forest">{label}</h4>
            {images.map((photo, index) => (
              <button
                key={photo.src.src}
                type="button"
                onClick={() => setOpenIndex(offset + index)}
                aria-label={`View ${label.toLowerCase()} photo: ${photo.alt}`}
                className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-gold-light focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold sm:rounded-2xl ${index === 0 ? "col-span-2 aspect-4/5" : "aspect-square"}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder={photo.src.blurDataURL ? "blur" : "empty"}
                  sizes={index === 0 ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 12vw, 25vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      <Lightbox images={photos} index={openIndex} onIndexChange={setOpenIndex} />
    </li>
  );
}

export default function BeforeAfter({ pairs }: { pairs: BeforeAfterPair[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-8">
      {pairs.map((pair) => <ProjectComparison key={pair.title} pair={pair} />)}
    </ul>
  );
}
