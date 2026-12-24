import Link from "next/link";

export default function JoinBand() {
  return (
    <section className="bg-[var(--midnight-blue)] py-16 text-white md:py-24">
      <div className="shell flex flex-wrap items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Partner with the Center</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-100">
            Join our mission to bridge academia, industry, and innovation for a better future.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/join"
            className="inline-flex h-12 items-center rounded-full bg-teal-ink px-7 text-base font-semibold text-white transition-colors hover:bg-teal-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Join the Center
          </Link>
          <Link
            href="/donate"
            className="inline-flex h-12 items-center rounded-full border-2 border-white px-7 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Support the Center
          </Link>
        </div>
      </div>
    </section>
  );
}
