// src/app/components/thrusts/ResearchThrustMatrix.tsx
import Image from "next/image";
import type { Lab } from "@/data/labs";
import type { ThrustSlug } from "@/data/thrusts";
import { isSvg } from "@/lib/image";

type ResearchThrustMatrixProps = {
  siteName: string;
  logoSrc: string;
  columns: readonly { slug: ThrustSlug; title: string }[];
  labs: Lab[];
};

// Thrust name column is 18rem. Each lab column needs at least 9.5rem, so a 6-lab table
// is 75rem (1200px) and fits the 1214px inside the card at the 1440px desktop width.
const THRUST_NAME_COLUMN_REM = 18;
const MINIMUM_LAB_COLUMN_REM = 9.5;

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
  columns,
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
          className="w-full table-fixed border-collapse"
          style={{ minWidth: `${THRUST_NAME_COLUMN_REM + labs.length * MINIMUM_LAB_COLUMN_REM}rem` }}
        >
          <caption className="sr-only">
            Laboratories at {siteName} and the research thrusts they work in
          </caption>
          <colgroup>
            <col style={{ width: `${THRUST_NAME_COLUMN_REM}rem` }} />
            {labs.map((lab) => (
              <col key={lab.name} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-10 border-b-2 border-slate-300 bg-white px-4 py-3 text-left align-bottom shadow-[inset_-1px_0_0_var(--color-slate-300)] text-xs font-bold uppercase tracking-wide text-slate-700"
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
            {columns.map((thrust) => (
              <tr key={thrust.slug} className="group border-t border-slate-200 odd:bg-slate-50">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-white px-4 py-3 text-left text-sm font-medium leading-snug text-slate-800 shadow-[inset_-1px_0_0_var(--color-slate-300)] group-odd:bg-slate-50"
                >
                  {thrust.title}
                </th>
                {labs.map((lab) => (
                  <td
                    key={lab.name}
                    className="border-l border-slate-200 px-3 py-3 text-center"
                  >
                    {lab.thrusts.includes(thrust.slug) && (
                      <>
                        <Checkmark />
                        <span className="sr-only">Yes</span>
                      </>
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
