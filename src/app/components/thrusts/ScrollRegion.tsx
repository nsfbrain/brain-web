"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollRegionProps = {
  label: string;
  children: ReactNode;
};

// A sideways-scrolling area that shows a white fade on its right edge while content is
// cut off, so people can see there is more to scroll to. The fade is an overlay, so it
// never changes the layout, and it hides when everything fits or the end is reached.
// Focusable so keyboard users can scroll it with the arrow keys.
// Positioned so absolutely positioned sr-only spans stay clipped inside it, and isolated
// so sticky cells (z-10) never stack above anything outside the card.
export function ScrollRegion({ label, children }: ScrollRegionProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;

    const update = () => {
      setOverflows(region.scrollWidth > region.clientWidth + 1);
      setAtEnd(region.scrollLeft + region.clientWidth >= region.scrollWidth - 1);
    };

    update();
    region.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(region);
    if (region.firstElementChild) observer.observe(region.firstElementChild);

    return () => {
      region.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative isolate">
      <div
        ref={regionRef}
        className="relative isolate overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-ink"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      {overflows && !atEnd && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-9 bg-linear-to-l from-white to-transparent"
        />
      )}
    </div>
  );
}
