"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}

function ChevronDown({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .94 1.16l-4.24 3.36a.75.75 0 0 1-.94 0L5.21 8.39a.75.75 0 0 1 .02-1.18z" />
    </svg>
  );
}

function ExternalArrow({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

// Arrow for links that open in a new tab, with the same cue for screen readers.
function ExternalMark({ className }: { className?: string }) {
  return (
    <>
      <ExternalArrow className={className} />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

function MenuIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );
}

function CloseIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

// Shared by the wordmark and the seal so the two cannot drift. 36px only below 360px, where 44px would
// collide with the menu button. The sm step matches --header-h in globals.css.
const logoHeight = "h-9 min-[22.5rem]:h-11 sm:h-[52px] w-auto object-contain";

function LogoGroup() {
  return (
    <Link
      href="/"
      className="flex items-center gap-4 sm:gap-5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--luminous-mint)] rounded-md"
    >
      <Image
        src="/brain-center.png"
        alt="BRAIN, Building Reliable Advances and Innovations in Neurotechnology"
        width={470}
        height={137}
        priority
        className={logoHeight}
      />

      {/* Divider and NSF seal. The funding acknowledgment text lives in the footer. */}
      <span aria-hidden="true" className="h-8 sm:h-10 w-px shrink-0 bg-white/25" />
      <Image
        src="/nsf-logo.png"
        alt="U.S. National Science Foundation"
        width={48}
        height={48}
        className={logoHeight}
      />
    </Link>
  );
}

type NavSubItem = { label: string; href: string };
type NavSection = { heading?: string; items: NavSubItem[] };
// Every group uses sections (a single unnamed section when it has no headings), so each panel has one render path.
type NavGroup = { label: string; sections: NavSection[] };
type NavSingle = { label: string; href: string };
type NavItem = NavGroup | NavSingle;

function isNavGroup(item: NavItem): item is NavGroup {
  return "sections" in item;
}

function isCurrent(pathname: string, href: string) {
  return !isExternal(href) && pathname === href;
}

// Donate is a button, not a nav link, so it is rendered separately.
const MAIN_NAV: NavItem[] = [
  {
    label: "About",
    sections: [
      {
        items: [
          { label: "NSF IUCRC", href: "/about/iucrc" },
          { label: "Uniqueness", href: "/about/uniqueness" },
          { label: "Intellectual property", href: "/about/intellectual-property" },
          { label: "FAQ", href: "/faq" },
          { label: "Media", href: "/media" },
        ],
      },
    ],
  },
  {
    label: "Research",
    sections: [
      {
        items: [
          { label: "Thrusts", href: "/research/thrusts" },
          { label: "Example projects", href: "/research/example-projects" },
          { label: "Facilities", href: "/research/facilities" },
        ],
      },
    ],
  },
  {
    label: "Impacts",
    sections: [
      {
        items: [
          { label: "Making an impact", href: "/impacts/making-an-impact" },
          { label: "Economic impact", href: "/impacts/economic-impact" },
          { label: "Broader impacts", href: "/impacts/broader-impacts" },
          { label: "Academic assessments", href: "/impacts/academic-assessments" },
          { label: "Publications", href: "/publications" },
        ],
      },
    ],
  },
  {
    label: "Organization",
    sections: [
      {
        heading: "Structure",
        items: [
          { label: "BRAIN sites", href: "/organization/sites" },
          { label: "Industry members", href: "/organization/industry-members" },
          { label: "Industry advisory board", href: "/organization/iab" },
        ],
      },
      {
        heading: "People",
        items: [
          { label: "Leadership", href: "/organization/leadership" },
          { label: "Faculty", href: "/organization/faculty" },
          { label: "Students", href: "/organization/students" },
          { label: "Staff", href: "/organization/staff" },
        ],
      },
    ],
  },
  {
    label: "Membership",
    sections: [
      {
        items: [
          { label: "Benefits", href: "/membership/benefits" },
          { label: "Member roles", href: "/membership/member-roles" },
          { label: "Join", href: "/join" },
        ],
      },
    ],
  },
  {
    label: "Workforce",
    sections: [
      {
        heading: "Information",
        items: [
          { label: "Workforce development", href: "/workforce/development" },
          { label: "REU students", href: "/workforce/reu-students" },
          {
            label: "BRAIN student network",
            href: "/workforce/brain-student-network",
          },
          { label: "Training", href: "/workforce/training" },
        ],
      },
      {
        heading: "External programs",
        items: [
          { label: "REU program", href: "https://reu.egr.uh.edu/overview" },
          {
            label: "REU regulatory science",
            href: "https://reu.egr.uh.edu/regulatory-science",
          },
          { label: "NSAP (post-baccalaureate)", href: "https://www.egr.uh.edu/nsap/about" },
          { label: "REM (research mentoring)", href: "https://reu.egr.uh.edu/rem" },
        ],
      },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
];

const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--luminous-mint)]";

// Inside a dropdown panel the ring sits inside the link so the panel edge does not clip it.
const panelLinkFocus =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--luminous-mint)]";

// Donate keeps a solid teal-ink fill (the owner chose it over the guide's outlined B6.4 variant).
// Shared by the header bar and the phone menu. The ring offset keeps the mint focus ring off the teal.
const donateButton = `inline-flex h-11 items-center justify-center rounded-md bg-teal-ink px-5 text-[0.9375rem] font-semibold text-white hover:bg-teal-ink-hover motion-safe:transition-colors ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--midnight-blue)]`;

// Sub-link styles: desktop dropdown panels and the mobile accordion.
// The link fills the whole row, highlight included, so there is no dead space beside it.
// Section headings and dividers use the same 20px inset so they line up with the link text.
const panelLink = `flex min-h-11 items-center justify-between gap-2 px-5 text-[15px] motion-safe:transition-colors hover:bg-white/5 hover:text-white ${panelLinkFocus}`;
const accordionLink = `-mx-2 flex min-h-11 items-center gap-2 rounded-md px-2 text-[15px] hover:text-[var(--luminous-mint)] ${focusRing}`;

function SubLink({
  item,
  pathname,
  className,
  textColor,
  onClick,
}: {
  item: NavSubItem;
  pathname: string;
  className: string;
  textColor: string;
  onClick: () => void;
}) {
  const external = isExternal(item.href);
  return (
    <Link
      href={item.href}
      className={`${className} ${textColor}`}
      aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      <span>{item.label}</span>
      {external && <ExternalMark className="w-3.5 h-3.5 opacity-60" />}
    </Link>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close the open dropdown. If keyboard focus is inside it, move focus to its button first so it is not lost.
  function closeDropdown() {
    const trigger = navRef.current?.querySelector<HTMLElement>('[aria-expanded="true"]');
    if (trigger?.closest("li")?.contains(document.activeElement)) trigger.focus();
    setOpenMenu(null);
  }

  // Donate closes everything itself, because on /donate the route does not change.
  function closeMenus() {
    closeDropdown();
    setMobileOpen(false);
  }

  // Close menus when the route changes, including browser Back and Forward.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      if (openMenu !== null) closeDropdown();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, openMenu]);

  // Dismiss an open dropdown when the pointer goes down anywhere outside the desktop nav.
  useEffect(() => {
    if (openMenu === null) return;
    function onPointerDown(e: PointerEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  // Crossing the desktop breakpoint resets both menus, so nothing stale reappears on the way back.
  // The control that had focus is about to be hidden, so hand focus to its counterpart.
  // 80rem must match Tailwind's xl, where the desktop nav replaces the menu button.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onChange = () => {
      const focusInHeader = headerRef.current?.contains(document.activeElement);
      setOpenMenu(null);
      if (desktop.matches) setMobileOpen(false);
      if (focusInHeader) {
        const target = desktop.matches
          ? headerRef.current?.querySelector<HTMLElement>('a[href="/"]')
          : menuButtonRef.current;
        target?.focus();
      }
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // While the mobile menu is open: start from the top of the page, lock page scroll and make
  // the page behind the menu inert so Tab cannot reach it.
  useEffect(() => {
    if (!mobileOpen) return;
    window.scrollTo({ top: 0, behavior: "instant" });

    const behind = Array.from(document.body.children).filter(
      (el) =>
        el !== headerRef.current &&
        !el.tagName.startsWith("NEXT") &&
        !el.hasAttribute("inert"),
    );
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";

    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="relative z-50 text-white bg-[var(--midnight-blue)] border-b border-white/10 shadow-xl">
      <div className="shell flex h-[calc(var(--header-h)-1px)] items-center gap-3 xl:gap-8">
        <LogoGroup />

        {/* The nav takes the free width and spreads its items evenly, so spare room is shared by every
            gap instead of pooling between the seal and the first link. */}
        <nav ref={navRef} aria-label="Primary" className="hidden xl:block h-full flex-1">
          <ul className="flex h-full items-center justify-between gap-5 text-sm font-medium">
            {MAIN_NAV.map((item) => (
              <li
                key={item.label}
                className="relative h-full flex items-center"
                onBlur={(e) => {
                  // Keyboard focus moved to something outside this item, so close its dropdown.
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) {
                    setOpenMenu((v) => (v === item.label ? null : v));
                  }
                }}
              >
                {isNavGroup(item) ? (
                  <>
                    <button
                      className="-mx-2 flex min-h-11 items-center gap-1 px-2 py-2 group motion-safe:transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--luminous-mint)] rounded-md"
                      aria-expanded={openMenu === item.label}
                      aria-controls={`nav-menu-${item.label.toLowerCase()}`}
                      onClick={() => setOpenMenu((v) => (v === item.label ? null : item.label))}
                    >
                      <span
                        className={
                          openMenu === item.label
                            ? "text-[var(--luminous-mint)]"
                            : "text-white/90 group-hover:text-[var(--luminous-mint)]"
                        }
                      >
                        {item.label}
                      </span>
                      <ChevronDown
                        className={`w-[0.7em] h-[0.7em] motion-safe:transition-transform ${openMenu === item.label ? "rotate-180" : ""} ${
                          openMenu === item.label
                            ? "text-[var(--luminous-mint)]"
                            : "text-white/90 group-hover:text-[var(--luminous-mint)]"
                        }`}
                      />
                    </button>

                    {/* No side, top or bottom padding, so every link runs edge to edge and the whole row is clickable.
                        overflow-hidden rounds the last link's hover tint to the panel corners.
                        -left-5 cancels the link's own padding so its text lines up under the trigger. */}
                    <div
                      id={`nav-menu-${item.label.toLowerCase()}`}
                      className={`absolute -left-5 top-full w-64 overflow-hidden rounded-b-xl border border-t-0 border-white/10 bg-[var(--midnight-blue)] shadow-2xl motion-safe:transition-[opacity,scale,translate,visibility] origin-top ${
                        openMenu === item.label
                          ? "motion-safe:duration-200 visible opacity-100 scale-100 translate-y-0"
                          : `invisible opacity-0 scale-95 -translate-y-2 pointer-events-none ${
                              // Another panel is opening, so this one leaves at once instead of ghosting over it.
                              openMenu !== null ? "motion-safe:duration-0" : "motion-safe:duration-200"
                            }`
                      }`}
                      // A closed panel is inert so Tab cannot land in it while it fades out.
                      inert={openMenu !== item.label}
                    >
                      {item.sections.map((section, sIdx) => (
                        <div key={sIdx}>
                          {sIdx > 0 && <div className="mx-5 my-1 h-px bg-white/[0.15]" />}
                          {section.heading && (
                            <p className="px-5 pt-2 pb-1 text-xs uppercase tracking-widest font-semibold text-white/70">
                              {section.heading}
                            </p>
                          )}
                          <ul>
                            {section.items.map((sub) => (
                              <li key={sub.href}>
                                <SubLink
                                  item={sub}
                                  pathname={pathname}
                                  className={panelLink}
                                  textColor="text-white/85"
                                  onClick={closeDropdown}
                                />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    className={`-mx-2 min-h-11 px-2 py-2 group motion-safe:transition-colors flex items-center gap-1.5 rounded-md ${focusRing}`}
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    target={isExternal(item.href) ? "_blank" : undefined}
                    rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
                    onClick={closeDropdown}
                  >
                    <span className="text-white/90 group-hover:text-[var(--luminous-mint)]">
                      {item.label}
                    </span>
                    {isExternal(item.href) && (
                      <ExternalMark className="w-3 h-3 text-white/60 group-hover:text-[var(--luminous-mint)] motion-safe:transition-colors" />
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* One Donate from sm up, the same element on both sides of the xl switch. Phones get it in the menu. */}
        <div className="ml-auto flex items-center gap-3">
          <Link href="/donate" className={`${donateButton} max-sm:hidden`} onClick={closeMenus}>
            Donate
          </Link>
          <button
            ref={menuButtonRef}
            className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-md border border-white/20 text-white hover:bg-white/10 xl:hidden ${focusRing}`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls={mobileOpen ? "mobile-nav" : undefined}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Primary" className="xl:hidden absolute top-full left-0 w-full bg-[var(--midnight-blue)] border-t border-white/10 shadow-2xl h-[calc(100dvh-var(--header-h)+1px)] overflow-y-auto">
          {/* Top of the panel so it stays in view when an accordion section is open. */}
          <div className="shell pt-4 sm:hidden">
            <Link href="/donate" className={`${donateButton} w-full`} onClick={closeMenus}>
              Donate
            </Link>
          </div>
          <ul className="shell flex flex-col pt-2 pb-8">
            {MAIN_NAV.map((item) => (
              <li key={item.label} className="border-b border-white/5 last:border-0">
                {isNavGroup(item) ? (
                  <details
                    name="mobile-nav-group"
                    className="group"
                    onToggle={(e) => {
                      if (e.currentTarget.open) e.currentTarget.scrollIntoView({ block: "nearest" });
                    }}
                  >
                    <summary className={`-mx-2 flex min-h-11 cursor-pointer items-center justify-between rounded-md px-2 py-2 sm:py-3 text-lg font-semibold text-white/90 hover:text-[var(--luminous-mint)] active:text-[var(--luminous-mint)] motion-safe:transition-colors ${focusRing}`}>
                      {item.label}
                      <ChevronDown className="w-5 h-5 motion-safe:transition-transform group-open:rotate-180 text-white/60" />
                    </summary>
                    <div className="mb-3 ml-2 border-l border-white/10 pl-5">
                      {item.sections.map((section, sIdx) => (
                        <div key={sIdx}>
                          {sIdx > 0 && <div className="my-3 h-px bg-white/[0.15]" />}
                          {section.heading && (
                            <p className="mb-1 text-xs uppercase tracking-widest font-semibold text-white/70">
                              {section.heading}
                            </p>
                          )}
                          <ul>
                            {section.items.map((sub) => (
                              <li key={sub.href}>
                                <SubLink
                                  item={sub}
                                  pathname={pathname}
                                  className={accordionLink}
                                  textColor="text-white/70"
                                  onClick={() => setMobileOpen(false)}
                                />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    className={`-mx-2 flex min-h-11 items-center gap-2 rounded-md px-2 py-2 sm:py-3 text-lg font-semibold text-white/90 ${focusRing}`}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    target={isExternal(item.href) ? "_blank" : undefined}
                    rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
                  >
                    <span>{item.label}</span>
                    {isExternal(item.href) && (
                      <ExternalMark className="w-4 h-4 opacity-60" />
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
