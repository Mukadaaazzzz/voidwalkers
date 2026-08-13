"use client";

import Image from "next/image";
import { useRef } from "react";

const walkers = [
  {
    src: "/collection/walker-01.jpg",
    name: "GNOMI",
    title: "The Spearbearer",
  },
  {
    src: "/collection/walker-02.jpg",
    name: "PIX",
    title: "The Glitchwalker",
  },
  {
    src: "/collection/walker-03.jpg",
    name: "ZYHR",
    title: "The Void Shaman",
  },
];

export default function Collection() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scroller.current?.scrollBy({
      left: dir * 280,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="collection"
      className="relative border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label mb-4">Collection</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Interactive gallery.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-dim sm:text-base">
              Pixel faces. Different personalities. 3456 Walkers—and some unique
              handcrafted 1/1s.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white transition hover:border-lime/50 hover:text-lime"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white transition hover:border-lime/50 hover:text-lime"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="gallery-scroll flex gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
      >
        {walkers.map((walker, i) => (
          <article
            key={walker.src}
            className="walker-card group relative w-[min(78vw,280px)] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-elevated sm:w-[300px]"
          >
            <div className="relative aspect-square overflow-hidden bg-surface">
              <Image
                src={walker.src}
                alt={`${walker.name} — ${walker.title}`}
                fill
                sizes="300px"
                className="object-cover transition duration-500 group-hover:scale-105"
                priority={i < 2}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/60 to-transparent p-4 sm:p-5">
                <p className="font-display text-base font-semibold tracking-wide text-white">
                  {walker.name}
                </p>
                <p className="mt-0.5 text-xs tracking-wide text-lime">
                  {walker.title}
                </p>
              </div>
            </div>
          </article>
        ))}

        <article className="walker-card flex w-[min(78vw,280px)] shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-lime/25 bg-lime/5 px-6 py-16 text-center sm:w-[300px]">
          <Image
            src="/brand/logo-mark.jpg"
            alt=""
            width={56}
            height={56}
            className="mb-5 rounded-sm opacity-80"
          />
          <p className="font-display text-lg font-semibold text-white">
            3456 Walkers
          </p>
          <p className="mt-2 text-sm text-dim">
            The full collection lives in the void.
            <br />
            Mint begins with The Rituals.
          </p>
        </article>
      </div>
    </section>
  );
}
