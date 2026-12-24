"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [
  "/images/hero/dancers-orange.webp",
  "/images/hero/dancers-green.webp",
  "/images/hero/stage-group.webp",
  "/images/hero/piano-eeg.webp",
];

const SLIDE_MS = 6000;

/**
 * Photo slideshow behind the hero text. It has a pause control (WCAG 2.2.2) and starts
 * paused for visitors who ask their device to reduce motion.
 */
export default function HeroSlideshow({ overlayOpacity = 0.7 }: { overlayOpacity?: number }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setPaused(true);
    const onChange = (e: MediaQueryListEvent) => setPaused(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {SLIDES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            preload={i === 0}
            sizes="100vw"
            className={`object-cover motion-safe:transition-opacity motion-safe:duration-[1500ms] ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div
          className="hero-scrim absolute inset-0"
          style={{ "--scrim-opacity": overlayOpacity } as React.CSSProperties}
        />
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:right-8"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
          {paused ? (
            <path d="M4 2.5v11a.5.5 0 0 0 .76.43l9-5.5a.5.5 0 0 0 0-.86l-9-5.5A.5.5 0 0 0 4 2.5Z" />
          ) : (
            <>
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}
