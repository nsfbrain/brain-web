// src/app/components/thrusts/ResearchThrustMatrix.tsx
import Image from "next/image";
import type { Lab } from "@/data/labs";
import type { ThrustSlug } from "@/data/thrusts";

type ResearchThrustMatrixProps = {
  siteName: string;
  logoSrc: string;
  columns: readonly { slug: ThrustSlug; title: string }[];
  labs: Lab[];
};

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
          />
        </div>
        <h2 className="text-xl font-semibold text-ink">{siteName}</h2>
      </div>

      {/* Scrolls sideways on narrow screens, and is focusable so keyboard users can scroll it. */}
      <div
        className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-ink"
        role="region"
        aria-label={`${siteName} laboratories by research thrust`}
        tabIndex={0}
      >
        <table className="w-full min-w-[56rem] table-fixed border-collapse">
          <caption className="sr-only">
            Research thrusts each laboratory at {siteName} works in
          </caption>
          <colgroup>
            <col className="w-[18rem]" />
            {columns.map((col) => (
              <col key={col.slug} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b-2 border-slate-300 px-4 py-3 text-left align-bottom text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                Laboratory
              </th>
              {columns.map((col) => (
                <th
                  key={col.slug}
                  scope="col"
                  className="border-b-2 border-l border-slate-300 border-l-slate-200 px-1 py-2 align-bottom font-medium"
                >
                  <span className="mx-auto block max-h-44 text-xs leading-tight text-slate-700 [writing-mode:vertical-rl] rotate-180">
                    {col.title}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labs.map((lab) => (
              <tr key={lab.name} className="border-t border-slate-200">
                <th
                  scope="row"
                  className="px-4 py-3 text-left text-sm font-semibold leading-snug text-ink"
                >
                  {lab.name}
                </th>
                {columns.map((col) => (
                  <td
                    key={col.slug}
                    className="border-l border-slate-200 px-0 py-2 text-center"
                  >
                    {lab.thrusts.includes(col.slug) && (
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
