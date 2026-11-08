'use client';

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { Button } from "@/components/ui/button";
import electrical from "@/components/site/original-services/electrical-work.json";
import busduct from "@/components/site/original-services/bus-duct-work.json";
import drywall from "@/components/site/original-services/drywall-partition-work.json";
import painting from "@/components/site/original-services/painting-work.json";

const groups = [
  {
    title: "Reinstatement Work",
    images: [
      { url: "/__l5e/assets-v1/8a99f077-2800-4c04-aef6-d71090d84ae5/reinstatement-0.png", alt: "Reinstatement work in Singapore" },
      { url: "/__l5e/assets-v1/cb2cc43b-d890-4b52-866c-e5af843a879e/reinstatement-2.jpg", alt: "Office reinstatement project" },
    ],
  },
  {
    title: "Awning & Canopy Work",
    images: [
      { url: "/__l5e/assets-v1/a6315ab1-eca1-483a-ad7e-24e775b3e04e/awning-canvas.jpg", alt: "Canvas awning installation Singapore" },
      { url: "/__l5e/assets-v1/d6eba95c-9f20-40ec-bdd1-ea7a33143b6c/awning-glass.jpg", alt: "Glass canopy roof installation Singapore" },
      { url: "/__l5e/assets-v1/393d1611-987a-4b18-83fa-e6ebcdf3d62a/awning-poly.jpg", alt: "Polycarbonate awning installation Singapore" },
    ],
  },
  { title: "Electrical Installation Work", images: electrical.images },
  { title: "Renovation Work", images: [...drywall.images, ...painting.images] },
  { title: "Bus Duct Installation Work", images: busduct.images },
];

const images = groups.flatMap((group) =>
  group.images.map((image) => ({ ...image, category: group.title }))
);

export function GalleryView() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);

  const active = selected === null ? undefined : images[selected];
  const filtered = images.filter((image) => category === "All" || image.category === category);

  return (
    <>
      <PageBanner title="Work Gallery" />
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <p className="eyebrow">BSM Engineering Projects</p>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          Our work, in pictures.
        </h2>
        <div
          aria-label="Gallery categories"
          className="mb-7 mt-7 flex flex-wrap gap-2 border-b border-border pb-5"
        >
          {["All", ...groups.map((group) => group.title)].map((title) => (
            <Button
              key={title}
              variant={category === title ? "default" : "outline"}
              size="sm"
              aria-pressed={category === title}
              onClick={() => setCategory(title)}
              className={category === title ? "bg-brand text-on-dark hover:bg-brand-accent" : ""}
            >
              {title}
            </Button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((image) => (
            <button
              type="button"
              key={image.url}
              className="group relative block w-full overflow-hidden rounded-md border border-border p-0 text-left transition hover:shadow-lg"
              aria-label={`View ${image.alt}`}
              onClick={() => setSelected(images.indexOf(image))}
            >
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 bg-background/95 px-4 py-3 text-xs font-bold text-navy">
                {image.category}
                <Expand className="h-4 w-4 shrink-0 text-brand" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-lg border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-display text-xl font-bold text-navy">{active.category}</h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-sm p-1 text-muted-foreground hover:bg-offwhite hover:text-navy"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex max-h-[65vh] items-center justify-center overflow-hidden rounded-md bg-navy/5">
              <img src={active.url} alt={active.alt} className="max-h-[65vh] w-full object-contain" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous photo"
                onClick={() =>
                  setSelected((i) => (i === null ? null : (i - 1 + images.length) % images.length))
                }
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="text-xs font-semibold text-muted-foreground">
                {selected === null ? 0 : selected + 1} / {images.length}
              </span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next photo"
                onClick={() =>
                  setSelected((i) => (i === null ? null : (i + 1) % images.length))
                }
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
