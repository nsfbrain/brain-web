import Link from "next/link";

export default function MissionSummary() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="shell grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div className="max-w-[65ch]">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-ink">Our mission</p>
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Neurotechnology that is safe, effective, and affordable
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            The BRAIN Center develops safe, effective, and affordable personalized neurotechnologies to
            diagnose, restore, enhance, and rehabilitate sensory, motor, affective, and cognitive functions.
            Through interdisciplinary research on brain function and behavior, the Center aims to improve
            human health and quality of life.
          </p>
        </div>

        <div className="rounded-xl bg-surface-tint p-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-teal-ink">How it works</p>
          <h3 className="text-xl font-bold leading-snug text-ink">
            A U.S. National Science Foundation (NSF) Industry-University Cooperative Research Center
          </h3>
          <p className="mb-4 mt-3 leading-relaxed text-ink-muted">
            Industry members pool funds with universities and government to carry out pre-competitive research.
          </p>
          <Link href="/about/iucrc" className="font-semibold text-teal-ink underline underline-offset-2 hover:text-teal-ink-hover">
            About the IUCRC program <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
