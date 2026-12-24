const partnershipRoles = [
  {
    name: "Government",
    description:
      "NSF catalyzes partnership. Other government entities fund research relevant to their needs.",
    ringPatternClasses: "border-solid border-white text-white",
    iconPathData: "M3 10 12 4l9 6H3Z M6 10v8 M10 10v8 M14 10v8 M18 10v8 M4 20h16",
  },
  {
    name: "University",
    description:
      "Provides research infrastructure, human capital, and technical expertise.",
    ringPatternClasses:
      "border-dashed border-[var(--teal)] text-[var(--teal)]",
    iconPathData: "M2 9l10-5 10 5-10 5L2 9Z M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5 M22 9v6",
  },
  {
    name: "Industry",
    description:
      "Provides funding for research and insight for industrially relevant projects.",
    ringPatternClasses:
      "border-dotted border-[var(--deep-teal)] text-[var(--deep-teal)]",
    iconPathData:
      "M6 20V4h12v16 M3 20h18 M9.5 8h1 M13.5 8h1 M9.5 12h1 M13.5 12h1 M10.5 20v-3h3v3",
  },
] as const;

export default function IucrcPartnershipDiagram() {
  return (
    <figure aria-label="The IUCRC partnership">
      <figcaption className="sr-only">
        Diagram of the IUCRC partnership. Government, university, and industry
        are shown as three overlapping circles, and the area where all three
        overlap is the IUCRC, marked with a star. Below, a technology readiness
        scale runs from early stage research on the left to commercial
        deployment on the right. The IUCRC focus is a highlighted span on that
        scale, starting a quarter of the way along and ending halfway.
      </figcaption>

      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,34rem)_minmax(17.5rem,1fr)] lg:gap-16">
        <ul role="list" className="space-y-8">
          {partnershipRoles.map((role) => (
            <li key={role.name} className="flex gap-4">
              <div
                aria-hidden="true"
                className={`flex size-12 shrink-0 items-center justify-center rounded-full border-[3px] ${role.ringPatternClasses}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6"
                >
                  <path d={role.iconPathData} />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug text-white">
                  {role.name}
                </h3>
                <p className="mt-1 text-[0.9375rem] text-white/80">
                  {role.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <svg
          viewBox="0 0 320 304"
          aria-hidden="true"
          className="h-auto w-full max-w-[22.5rem] lg:max-w-[24rem] lg:justify-self-end"
        >
          <circle
            cx="160"
            cy="108"
            r="100"
            pathLength="640"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="3"
            className="text-white"
          />
          <circle
            cx="110"
            cy="195"
            r="100"
            pathLength="640"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="12 8"
            className="text-[var(--teal)]"
          />
          <circle
            cx="210"
            cy="195"
            r="100"
            pathLength="640"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="0.01 7.99"
            strokeLinecap="round"
            className="text-[var(--deep-teal)]"
          />

          <path
            fill="currentColor"
            className="text-[var(--deep-teal)]"
            d="M160 135 L164.41 145.93 L176.17 146.75 L167.13 154.32 L169.99 165.75 L160 159.5 L150.01 165.75 L152.87 154.32 L143.83 146.75 L155.59 145.93 Z"
          />

          <text
            x="160"
            y="66"
            textAnchor="middle"
            className="fill-current font-sans text-[1.0625rem] font-semibold text-white"
          >
            Government
          </text>
          <text
            x="63"
            y="222"
            textAnchor="middle"
            className="fill-current font-sans text-[1.0625rem] font-semibold text-white"
          >
            University
          </text>
          <text
            x="256"
            y="222"
            textAnchor="middle"
            className="fill-current font-sans text-[1.0625rem] font-semibold text-white"
          >
            Industry
          </text>
          <text
            x="160"
            y="190"
            textAnchor="middle"
            className="fill-current font-sans text-[1.0625rem] font-semibold text-[var(--deep-teal)]"
          >
            IUCRC
          </text>
        </svg>
      </div>

      <p className="mt-12 max-w-[40ch] text-lg text-white/90 md:text-xl">
        IUCRCs are focused on bridging the gap between early academic research
        and commercial readiness.
      </p>

      <div className="mt-10">
        <div className="relative pt-8">
          <p className="absolute left-1/4 top-0 flex items-center gap-2 whitespace-nowrap text-base font-semibold text-[var(--deep-teal)]">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              className="size-4 shrink-0"
            >
              <path d="M12 2l2.94 6.07 6.67.9-4.84 4.7 1.2 6.63L12 17.1l-5.97 3.2 1.2-6.63-4.84-4.7 6.67-.9L12 2Z" />
            </svg>
            IUCRC focus
          </p>

          <div aria-hidden="true" className="relative h-5">
            <div className="absolute left-0 top-1/2 w-1/4 -translate-y-1/2 border-t-2 border-dashed border-white/50 forced-colors:border-[CanvasText]" />
            <div className="absolute right-0 top-1/2 w-1/2 -translate-y-1/2 border-t-2 border-dashed border-white/50 forced-colors:border-[CanvasText]" />
            <div className="absolute left-1/4 top-1/2 h-5 w-1/4 -translate-y-1/2 rounded-md bg-[var(--deep-teal)] forced-colors:bg-[CanvasText]" />
            <div className="absolute left-0 top-1/2 size-4 -translate-y-1/2 rounded-full bg-white forced-colors:bg-[CanvasText]" />
            <div className="absolute right-0 top-1/2 size-4 -translate-y-1/2 rounded-full bg-white forced-colors:bg-[CanvasText]" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-[1fr_auto_1fr]">
          <p className="text-[0.9375rem] font-medium text-white/80">
            Early stage research
          </p>
          <p className="order-last col-span-2 text-base font-semibold text-[var(--deep-teal)] md:order-none md:col-span-1 md:text-center">
            Technology readiness
          </p>
          <p className="text-right text-[0.9375rem] font-medium text-white/80">
            Commercial deployment
          </p>
        </div>
      </div>
    </figure>
  );
}
