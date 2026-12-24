import Image from "next/image";
import Link from "next/link";
import Card from "./cards/primitives/Card";
import {
  SITE_CATEGORY_LABELS,
  sites,
  type Site,
  type SiteCategory,
} from "@/data/sites";
import { isSvg } from "@/lib/image";

// Wrapping flex rather than a grid, so an incomplete last row stays centred.
const LAYOUT = "flex flex-wrap justify-center gap-6";

const GROUP_ENTRIES = Object.entries(SITE_CATEGORY_LABELS) as [
  SiteCategory,
  string,
][];

export default function Partners({ showMapLink = false }: { showMapLink?: boolean }) {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="shell text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--teal-ink)] mb-2">
          Our Network
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--midnight-blue)] mb-12">
          BRAIN sites &amp; partners
        </h2>

        <div className="space-y-12">
          {GROUP_ENTRIES.map(([category, label]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600 mb-6">
                {label}
              </h3>
              <ul role="list" className={LAYOUT}>
                {sites
                  .filter((site) => site.category === category)
                  .map((site) => (
                    <Logo key={site.id} site={site} />
                  ))}
              </ul>
            </div>
          ))}
        </div>

        {showMapLink && (
          <Link
            href="/organization/sites#map"
            className="mt-12 inline-flex h-12 items-center rounded-full border-2 border-[var(--midnight-blue)] px-7 text-base font-semibold text-[var(--midnight-blue)] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--teal-ink)]"
          >
            Open the interactive map <span aria-hidden="true" className="ml-2">&rarr;</span>
          </Link>
        )}
      </div>
    </section>
  );
}

function Logo({ site }: { site: Site }) {
  return (
    <li className="w-[calc(50%-0.75rem)] sm:w-56">
      <Card
        href={site.link}
        external
        className="flex h-full w-full items-center justify-center p-4"
      >
        {/* The Card primitive guarantees the white background: partner marks always sit on white, never
            a teal or navy panel. Hover feedback lives on the tile, not the image. */}
        <div className="relative h-24 w-full">
          <Image
            src={site.logos.full}
            alt={site.name}
            fill
            className="object-contain"
            sizes="224px"
            unoptimized={isSvg(site.logos.full)}
          />
        </div>
      </Card>
    </li>
  );
}
