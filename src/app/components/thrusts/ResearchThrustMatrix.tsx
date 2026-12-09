// src/app/components/thrusts/ResearchThrustMatrix.tsx
import type { CSSProperties } from "react";
import Image from "next/image";
import type { Lab } from "@/data/labs";
import type { ThrustSlug } from "@/data/thrusts";
import { isSvg } from "@/lib/image";

type ResearchThrustMatrixProps = {
  siteName: string;
  logoSrc: string;
  thrusts: readonly { slug: ThrustSlug; title: string }[];
  labs: readonly Lab[];
};

// The table is as wide as its pinned name column plus one minimum-width column per lab, and
// never narrower than its card, so extra room is shared equally by the lab columns. Both
// widths are CSS variables so each breakpoint sets them once. The name column is narrow on
// phones so at least one lab column stays visible beside it while the rest scroll.
const TABLE_WIDTHS =
  "[--name-col:9rem] [--lab-col:8rem] md:[--name-col:18rem] md:[--lab-col:9.5rem]";

// Applied to every pinned cell. The inset shadow draws the pinned edge, because borders
// do not travel with a sticky cell under border-collapse.
const PINNED_CELL =
  "sticky left-0 z-10 px-3 md:px-4 text-left shadow-[inset_-1px_0_0_var(--color-slate-300)]";

function Checkmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mx-auto h-5 w-5 text-teal-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ResearchThrustMatrix({
  siteName,
  logoSrc,
  thrusts,
  labs,
}: ResearchThrustMatrixProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* White backing keeps the partner logo in its official colors. */}
      <div className="flex items-center gap-4 border-b border-slate-200 bg-white px-6 py-4">
        <div className="relative h-12 w-12 shrink-0">
          <Image
            src={logoSrc}
            alt=""
            fill
            sizes="48px"
            className="object-contain"
            unoptimized={isSvg(logoSrc)}
          />
        </div>
        <h2 className="text-xl font-semibold text-ink">{siteName}</h2>
      </div>

      {/* Scrolls sideways on narrow screens, and is focusable so keyboard users can scroll it.
          Positioned so the absolutely positioned sr-only spans stay clipped inside it.
          Isolated so the sticky cells (z-10) never stack above anything outside the card. */}
      <div
        className="relative isolate overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-ink"
        role="region"
        aria-label={`${siteName} laboratories and research thrusts`}
        tabIndex={0}
      >
        <table
          className={`${TABLE_WIDTHS} w-full min-w-[calc(var(--name-col)+var(--lab-count)*var(--lab-col))] table-fixed border-collapse`}
          style={{ "--lab-count": labs.length } as CSSProperties}
        >
          <caption className="sr-only">
            Laboratories at {siteName} and the research thrusts they work in
          </caption>
          <colgroup>
            <col className="w-(--name-col)" />
            {labs.map((lab) => (
              <col key={lab.name} />
            ))}
          </colgroup>
          <thead>
            <tr className="bg-white">
              <th
                scope="col"
                className={`${PINNED_CELL} border-b-2 border-slate-300 bg-inherit py-3 align-bottom text-xs font-bold uppercase tracking-wide text-slate-700`}
              >
                Research thrust
              </th>
              {labs.map((lab) => (
                <th
                  key={lab.name}
                  scope="col"
                  className="border-b-2 border-l border-slate-300 border-l-slate-200 px-3 py-3 text-left align-bottom text-sm font-semibold leading-snug text-ink"
                >
                  {lab.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {thrusts.map((thrust) => (
              <tr key={thrust.slug} className="border-t border-slate-200 bg-white odd:bg-slate-50">
                <th
                  scope="row"
                  className={`${PINNED_CELL} bg-inherit py-3 text-sm font-medium leading-snug text-slate-800`}
                >
                  {thrust.title}
                </th>
                {labs.map((lab) => (
                  <td
                    key={lab.name}
                    className="border-l border-slate-200 px-3 py-3 text-center"
                  >
                    {lab.thrusts.includes(thrust.slug) ? (
                      <>
                        <Checkmark />
                        <span className="sr-only">Yes</span>
                      </>
                    ) : (
                      <span className="sr-only">No</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
