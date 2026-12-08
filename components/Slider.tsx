"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/types";

type Props = {
  slides: Slide[];
  label: string;
  /** Load the first photo eagerly (use for a slider at the top of the page). */
  priority?: boolean;
  intervalMs?: number;
};

export default function Slider({ slides, label, priority = false, intervalMs = 5000 }: Props) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  const go = useCallback((target: number) => setIndex(((target % n) + n) % n), [n]);

  // Autoplay. Depending on `index` restarts the timer after any manual change.
  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % n), intervalMs);
    return () => clearInterval(timer);
  }, [paused, n, index, intervalMs]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="my-3 overflow-hidden rounded-xl border border-line bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchStart.current !== null) {
          const dx = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
          touchStart.current = null;
        }
        setPaused(false);
      }}
    >
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, k) => (
            <figure
              key={slide.src}
              className="relative m-0 min-w-full"
              aria-hidden={k !== index}
              aria-label={`Photo ${k + 1} of ${n}`}
            >
              <div className="relative aspect-[4/3] w-full bg-black sm:aspect-video">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1024px) 960px, 100vw"
                  priority={priority && k === 0}
                  className={slide.fit ? "object-contain" : "object-cover"}
                  style={slide.position ? { objectPosition: slide.position } : undefined}
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-black/60 px-3.5 py-2 text-sm text-white">
                {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => go(index - 1)}
          className="absolute left-2.5 top-1/2 h-[34px] w-[34px] -translate-y-1/2 rounded-full bg-black/55 text-2xl leading-none text-white sm:h-10 sm:w-10"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => go(index + 1)}
          className="absolute right-2.5 top-1/2 h-[34px] w-[34px] -translate-y-1/2 rounded-full bg-black/55 text-2xl leading-none text-white sm:h-10 sm:w-10"
        >
          ›
        </button>
      </div>

      <div className="flex justify-center gap-2 py-2.5">
        {slides.map((slide, k) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to photo ${k + 1}`}
            aria-current={k === index}
            onClick={() => go(k)}
            className={`h-2.5 w-2.5 rounded-full border border-accent ${
              k === index ? "bg-accent" : "bg-transparent"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
