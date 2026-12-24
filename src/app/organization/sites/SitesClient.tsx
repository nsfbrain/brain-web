/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from "@vnedyalk0v/react19-simple-maps";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { sites, Site } from "@/data/sites";
import { isSvg } from "@/lib/image";

// Same-origin copies of world-atlas 2.0.2 and us-atlas 3.0.0.
const geoUrl = "/geo/countries-110m.json";
const usGeoUrl = "/geo/states-10m.json";

type PopoverPosition = "above" | "below";

const POPOVER_ID = "site-popover";
const MAP_DATA_TIMEOUT_MS = 8000;
const MAP_DRAW_TIMEOUT_MS = 3000;

/** Renders nothing. Tells the map that the layer it sits in has been drawn. */
function LayerReady({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

function SitesMap() {
  const [mounted, setMounted] = useState(false);
  // The map data is fetched here, and the map draws only once both files are in, so the land,
  // the lines and the markers appear together. Left to the map library, each layer loaded on
  // its own and the markers and lines showed up over an empty frame. "error" draws the markers
  // alone, which still works because the list below is the same content.
  const [topology, setTopology] = useState<{ world: any; us: any } | "error" | null>(null);
  // The map library draws each layer a moment after it receives the data. The lines and markers
  // wait until both layers are on screen.
  const [worldDrawn, setWorldDrawn] = useState(false);
  const [usDrawn, setUsDrawn] = useState(false);
  const markWorldDrawn = useCallback(() => setWorldDrawn(true), []);
  const markUsDrawn = useCallback(() => setUsDrawn(true), []);
  const overlayReady = topology === "error" || (worldDrawn && usDrawn);
  // activeId is the site whose popover is showing. pinnedId is set by a click, tap or
  // Enter/Space, and keeps the popover open until the user dismisses it. Plain mouse
  // hover shows the popover without pinning it.
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [popoverPos, setPopoverPos] = useState<{ x: number; y: number; position: PopoverPosition; offsetX: number; width: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusPopoverOnOpen = useRef(false);
  const reduceMotion = useReducedMotion();

  // Phones get a tighter projection. The wide one puts Arizona State off the left edge
  // below about 460px, so that marker could not be seen or tapped.
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // A stalled request must not leave the map blank: give up after a few seconds and show the markers alone.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), MAP_DATA_TIMEOUT_MS);
    const load = (url: string) =>
      fetch(url, { signal: controller.signal }).then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.json();
      });
    Promise.all([load(geoUrl), load(usGeoUrl)])
      .then(([world, us]) => !cancelled && setTopology({ world, us }))
      .catch((err) => {
        // Leaving the page aborts the requests on purpose. Only a real failure or the timeout is an error.
        if (cancelled) return;
        console.error("Map Load Error:", err);
        setTopology("error");
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  // If the land never reports as drawn (for example a layer with no shapes), show the markers anyway.
  useEffect(() => {
    if (!topology || topology === "error") return;
    const timeout = setTimeout(() => {
      setWorldDrawn(true);
      setUsDrawn(true);
    }, MAP_DRAW_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [topology]);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const validSites = sites.filter(s => s.coordinates && s.coordinates.length === 2);
  const leadSite = validSites.find((s) => s.id === "uh");
  const activeSiteData = validSites.find((s) => s.id === activeId);

  const clearLeaveTimeout = useCallback(() => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
  }, []);

  const closePopover = useCallback(() => {
    clearLeaveTimeout();
    setActiveId(null);
    setPinnedId(null);
    setPopoverPos(null);
  }, [clearLeaveTimeout]);

  const showPopover = useCallback((site: Site) => {
    clearLeaveTimeout();
    setActiveId(site.id);
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerW = containerRect.width;
    const containerH = containerRect.height;

    // Find the actual <circle> element for this marker via data attribute
    const circle = container.querySelector(`[data-marker-id="${site.id}"]`);
    if (!circle) return;

    const circleRect = circle.getBoundingClientRect();
    const markerX = circleRect.left + circleRect.width / 2 - containerRect.left;
    const markerY = circleRect.top + circleRect.height / 2 - containerRect.top;

    const MARGIN = 16;
    // Size the popover in rem so it grows with the user's text size, but never past the map.
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const POPOVER_WIDTH = Math.min(15 * rem, containerW - 2 * MARGIN);
    const POPOVER_HEIGHT = 200 * (rem / 16);

    // Prefer above; fall back to below only if not enough room above
    const position: PopoverPosition =
      markerY < POPOVER_HEIGHT + MARGIN && containerH - markerY >= POPOVER_HEIGHT + MARGIN
        ? "below"
        : "above";

    // Horizontal offset to keep popover within container bounds
    const halfW = POPOVER_WIDTH / 2;
    let offsetX = 0;
    if (markerX - halfW < MARGIN) {
      offsetX = MARGIN - (markerX - halfW); // shift right
    } else if (markerX + halfW > containerW - MARGIN) {
      offsetX = (containerW - MARGIN) - (markerX + halfW); // shift left (negative)
    }

    setPopoverPos({ x: markerX, y: markerY, position, offsetX, width: POPOVER_WIDTH });
  }, [clearLeaveTimeout]);

  // Mouse hover previews a site. Touch and pen skip this: their synthetic pointerenter and
  // pointerleave fire around a tap, which used to close the popover before it could be used.
  const handleMarkerPointerEnter = useCallback((e: React.PointerEvent, site: Site) => {
    if (e.pointerType !== "mouse") return;
    if (pinnedId && pinnedId !== site.id) setPinnedId(null);
    showPopover(site);
  }, [pinnedId, showPopover]);

  const handleMarkerPointerLeave = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || pinnedId) return;
    leaveTimeoutRef.current = setTimeout(closePopover, 150);
  }, [pinnedId, closePopover]);

  const handlePopoverMouseLeave = useCallback(() => {
    if (!pinnedId) closePopover();
  }, [pinnedId, closePopover]);

  // Click, tap, Enter and Space toggle a site. A keyboard open moves focus into the popover.
  const toggleSite = useCallback((site: Site, fromKeyboard: boolean) => {
    if (pinnedId === site.id) {
      closePopover();
      return;
    }
    focusPopoverOnOpen.current = fromKeyboard;
    setPinnedId(site.id);
    showPopover(site);
  }, [pinnedId, closePopover, showPopover]);

  // Escape closes the popover and, if focus was inside it, returns focus to its marker.
  // A click outside the markers and popover closes it too.
  useEffect(() => {
    if (!activeId) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const popover = document.getElementById(POPOVER_ID);
      const hadFocusInside = popover?.contains(document.activeElement);
      closePopover();
      if (hadFocusInside) {
        containerRef.current?.querySelector<SVGGElement>(`[data-marker-btn="${activeId}"]`)?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest("[data-marker-btn], [data-site-popover]")) return;
      closePopover();
    };

    // The popover is placed once, in pixels. If the map changes size (rotating a phone,
    // resizing the window, crossing the compact breakpoint) it would point at the wrong spot.
    const container = containerRef.current;
    const initialWidth = container?.offsetWidth;
    const observer = container
      ? new ResizeObserver(() => {
          if (container.offsetWidth !== initialWidth) closePopover();
        })
      : null;
    observer?.observe(container!);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      observer?.disconnect();
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [activeId, closePopover]);

  return (
    <section id="map" className="bg-[var(--midnight-blue)] py-16 md:py-24 relative overflow-x-clip">

      <div className="shell relative z-10 mb-8 sm:mb-12">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Our global <span className="text-[var(--deep-teal)]">neuro-network</span>
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Select a marker on the map, or use the list below, to explore the BRAIN Center&apos;s worldwide ecosystem.
          </p>
        </div>
      </div>

      <div ref={containerRef} className="relative w-full max-w-7xl mx-auto" style={compact ? { aspectRatio: "800/575" } : { aspectRatio: "2/1", minHeight: "280px", maxHeight: "700px" }}>
        {!mounted || !topology ? null : <ComposableMap
          projection="geoMercator"
          width={800}
          height={compact ? 575 : 600}
          projectionConfig={
            compact
              ? { scale: 351, center: [-56.4, 33.7] as any } // every site inside the frame, with margin
              : { scale: 450, center: [-50, 38] as any }
          }
          className="w-full h-full"
          role="group"
          aria-label="Map of BRAIN Center sites"
        >
          {/* LAYER 1: World Countries */}
          {topology !== "error" && <Geographies geography={topology.world}>
            {({ geographies }) => (
              <>
              <LayerReady onReady={markWorldDrawn} />
              {geographies.map((geo, index) => (
                <Geography
                  key={(geo as any).rsmKey ?? `world-geo-${index}`}
                  geography={geo}
                  tabIndex={-1}
                  aria-hidden="true"
                  fill="rgba(255,255,255,0.2)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth={0.7}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "rgba(255,255,255,0.3)", outline: "none", transition: reduceMotion ? "none" : "all 0.3s" },
                    pressed: { outline: "none" },
                  }}
                />
              ))}
              </>
            )}
          </Geographies>}

          {/* LAYER 2: US States Overlay */}
          {topology !== "error" && <Geographies geography={topology.us}>
            {({ geographies }) => (
              <>
              <LayerReady onReady={markUsDrawn} />
              {geographies.map((geo, index) => (
                <Geography
                  key={(geo as any).rsmKey ?? `us-geo-${index}`}
                  geography={geo}
                  tabIndex={-1}
                  aria-hidden="true"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none", pointerEvents: "none" },
                    hover: { outline: "none", pointerEvents: "none" },
                    pressed: { outline: "none", pointerEvents: "none" },
                  }}
                />
              ))}
              </>
            )}
          </Geographies>}

          {/* CONNECTION LINES */}
          {overlayReady && leadSite &&
            validSites.map((site) => {
              if (site.id === leadSite.id) return null;
              const isHoveredPath = activeId === site.id || activeId === leadSite.id;

              return (
                <Line
                  key={`line-${site.id}`}
                  from={leadSite.coordinates as any}
                  to={site.coordinates as any}
                  stroke={isHoveredPath ? "#FFFFFF" : "var(--deep-teal)"}
                  strokeWidth={isHoveredPath ? 2.5 : 1}
                  strokeOpacity={isHoveredPath ? 0.9 : 0.3}
                  strokeLinecap="round"
                  style={{ transition: reduceMotion ? "none" : "all 0.3s ease-in-out" }}
                />
              );
            })}

          {/* MARKERS */}
          {overlayReady && validSites.map((site) => {
            const isActive = activeId === site.id;
            const isLead = site.id === "uh";
            const baseColor = isLead ? "var(--deep-teal)" : "#E2E8F0";

            return (
              <Marker
                key={site.id}
                coordinates={site.coordinates as any}
              >
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${site.name}, ${isLead ? "lead site" : site.category}`}
                  aria-haspopup="dialog"
                  aria-expanded={isActive}
                  aria-controls={isActive ? POPOVER_ID : undefined}
                  data-marker-btn={site.id}
                  className="group/marker cursor-pointer outline-none"
                  onPointerEnter={(e) => handleMarkerPointerEnter(e, site)}
                  onPointerLeave={handleMarkerPointerLeave}
                  onClick={() => toggleSite(site, false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleSite(site, true);
                    }
                  }}
                  onBlur={(e) => {
                    // Focus moving to something outside the popover dismisses it. A null
                    // relatedTarget is the keyboard open, where focus is about to enter the popover.
                    const next = e.relatedTarget as Element | null;
                    if (next && !next.closest("[data-site-popover]") && pinnedId === site.id) closePopover();
                  }}
                >
                  {/* Keyboard focus ring */}
                  <circle
                    r={isLead ? 17 : 14}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    className="opacity-0 group-focus-visible/marker:opacity-100"
                  />

                  {/* Hit area */}
                  <circle r={14} fill="rgba(0,0,0,0.001)" style={{ pointerEvents: "all" }} />

                  {/* Anchor circle for position measurement — tiny, invisible, but has geometry Safari can measure */}
                  <circle
                    data-marker-id={site.id}
                    r={1}
                    fill="none"
                    stroke="none"
                  />

                  {/* Pulsing effect. Skipped under prefers-reduced-motion, since it loops forever. */}
                  {!reduceMotion && (
                    <motion.circle
                      r={isLead ? 10 : 6}
                      fill="none"
                      stroke={baseColor}
                      strokeWidth={1.5}
                      initial={{ scale: 1, opacity: 0.3 }}
                      animate={{
                        scale: isActive ? 1.4 : [1, 1.3, 1],
                        opacity: isActive ? 0 : [0.3, 0, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Center Dot */}
                  <motion.circle
                    r={isLead ? 5 : 3}
                    fill={baseColor}
                    animate={{
                      opacity: isActive ? 0 : 1,
                      scale: isActive ? 0.8 : 1,
                    }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                    style={{
                      filter: isActive ? "none" : `drop-shadow(0 0 8px ${baseColor})`,
                    }}
                  />
                </g>
              </Marker>
            );
          })}
        </ComposableMap>}

        {/* Popover rendered as HTML overlay outside SVG */}
        <AnimatePresence>
          {activeSiteData && popoverPos && (
            <motion.div
              key={activeSiteData.id}
              id={POPOVER_ID}
              role="dialog"
              aria-label={activeSiteData.name}
              data-site-popover
              // Lets a click on the popover text keep focus inside it, instead of falling to <main>.
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="absolute z-20 focus:outline-hidden"
              onMouseEnter={clearLeaveTimeout}
              onMouseLeave={handlePopoverMouseLeave}
              onBlur={(e) => {
                // A null relatedTarget is a click on non-focusable popover text. Outside clicks
                // are handled by the document pointerdown listener.
                const next = e.relatedTarget as Node | null;
                if (next && !e.currentTarget.contains(next)) closePopover();
              }}
              style={{
                left: popoverPos.x + popoverPos.offsetX,
                top: popoverPos.y,
                x: "-50%",
                y: popoverPos.position === "above" ? "calc(-100% - 12px)" : "12px",
              } as any}
            >
              <div style={{ width: popoverPos.width }} className="p-4 rounded-xl bg-slate-900/95 border border-[var(--deep-teal)] shadow-2xl relative">
                {/* Dynamic Arrow — offset so it always points at the marker */}
                <div
                  className={`absolute w-3 h-3 bg-slate-900 ${
                    popoverPos.position === "above"
                      ? "-bottom-1.5 border-r border-b border-[var(--deep-teal)]"
                      : "-top-1.5 border-l border-t border-[var(--deep-teal)]"
                  }`}
                  style={{
                    left: `calc(50% - ${popoverPos.offsetX}px)`,
                    transform: "translateX(-50%) rotate(45deg)",
                  }}
                />

                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full shrink-0 overflow-hidden shadow-inner">
                    <Image
                      src={activeSiteData.logos.small}
                      alt={activeSiteData.abbreviation}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain p-1.5"
                      unoptimized={isSvg(activeSiteData.logos.small)}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider font-bold text-[var(--deep-teal)] mb-0.5 [overflow-wrap:anywhere]">
                      {activeSiteData.category}
                    </p>
                    <h3 className="text-white font-bold text-sm leading-tight [overflow-wrap:anywhere]">
                      {activeSiteData.name}
                    </h3>
                  </div>
                </div>

                <p className="text-white/80 text-xs mb-3 leading-relaxed border-t border-white/10 pt-2">
                  {activeSiteData.description}
                </p>

                <a
                  href={activeSiteData.link}
                  target="_blank" rel="noopener noreferrer"
                  aria-describedby="site-popover-hint"
                  ref={(el) => {
                    if (el && focusPopoverOnOpen.current) {
                      focusPopoverOnOpen.current = false;
                      el.focus();
                    }
                  }}
                  className="flex w-full h-11 items-center justify-center rounded-full bg-teal-ink hover:bg-teal-ink-hover text-white text-sm font-semibold motion-safe:transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  Visit website
                  <span className="sr-only"> for {activeSiteData.name} (opens in new tab)</span>
                </a>
                {/* Read as the link's description when focus moves in. Tab leaves the map and closes the popover. */}
                <span id="site-popover-hint" className="sr-only">
                  Press Escape to close and return to the map.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default SitesMap;
