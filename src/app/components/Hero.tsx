import Link from "next/link";
import HeroSlideshow from "./HeroSlideshow";

export default function Hero() {
  return (
    <section className="relative flex min-h-[34rem] w-full items-center overflow-hidden text-white md:min-h-[40rem] lg:min-h-0 lg:flex-1">
      <HeroSlideshow />

      <div className="shell relative z-10 py-16 md:py-24 lg:py-12">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--deep-teal)]">
            NSF IUCRC BRAIN Center
          </p>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Building Reliable Advances and Innovations in Neurotechnology
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
            Connecting academia, industry, and government to advance neurotechnology.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/join"
              className="inline-flex h-12 items-center rounded-full bg-teal-ink px-7 text-base font-semibold text-white transition-colors hover:bg-teal-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Join the Center
            </Link>
            <Link
              href="/research/thrusts"
              className="inline-flex h-12 items-center rounded-full border-2 border-white px-7 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore the research
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
