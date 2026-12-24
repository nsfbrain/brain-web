import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProfileBySlug, getAllFacultyProfileSlugs, type FacultyFrontmatter } from "@/lib/faculty-profile";
import { INSTITUTION_NAMES } from "@/data/people";
import PersonInitials from "@/app/components/cards/PersonInitials";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllFacultyProfileSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = getProfileBySlug(slug);
  if (!profile) return { title: "Page not found" };
  const { person, frontmatter } = profile;
  const role = frontmatter.title ?? frontmatter.positions?.[0];
  const institution = person.affiliation[0] ? INSTITUTION_NAMES[person.affiliation[0]] : undefined;
  const summary = [role, institution].filter(Boolean).join(", ");
  return {
    title: person.name,
    description: summary ? `${summary}. Faculty profile at the NSF BRAIN Center.` : "Faculty profile at the NSF BRAIN Center.",
    alternates: { canonical: `/organization/faculty/${slug}` },
  };
}

// ── Small reusable atoms ──────────────────────────────────────────────────────

function ExternalArrow() {
  return (
    <svg
      className="w-3 h-3 opacity-60 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

// Contact info block, rendered in the card under the hero band
function ContactBlock({ contact }: { contact: FacultyFrontmatter["contact"] }) {
  if (!contact) return null;
  return (
    <dl className="space-y-3 text-sm">
      {contact.email && (
        <div>
          <dt className="font-semibold text-ink-muted">Email</dt>
          <dd>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-11 items-center text-teal-ink underline underline-offset-2 break-all"
            >
              {contact.email}
            </a>
          </dd>
        </div>
      )}
      {contact.office && (
        <div>
          <dt className="font-semibold text-ink-muted">Office</dt>
          <dd className="text-ink-subtle leading-relaxed">{contact.office}</dd>
        </div>
      )}
    </dl>
  );
}

// Label above a plain list in the navy band (honors, leadership)
function BandList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--deep-teal)] mb-2">{label}</h2>
      <ul role="list" className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-[0.9375rem] leading-snug text-white">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ctaBase =
  "inline-flex justify-center items-center gap-1.5 h-11 px-5 rounded-full text-[0.9375rem] font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy";

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function FacultyProfilePage({ params }: Props) {
  const { slug } = await params;
  const profile = getProfileBySlug(slug);
  if (!profile) notFound();

  const { person, frontmatter, contentHtml } = profile;
  const institutionKey = person.affiliation[0];
  const institution = institutionKey ? INSTITUTION_NAMES[institutionKey] : null;
  const hasContact = Boolean(frontmatter.contact?.email || frontmatter.contact?.office);
  const interests = frontmatter.researchInterests ?? [];
  const hasCard = hasContact || interests.length > 0;

  return (
    <div className="bg-white">

      {/* ── Navy summary band ────────────────────────────────────────────── */}
      <section className="bg-navy text-white">
        <div className="shell pt-6 pb-9 md:pt-8 md:pb-14">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 md:mb-7">
            <ol className="flex items-center gap-1.5 text-sm">
              <li>
                <Link
                  href="/organization/faculty"
                  className="inline-flex min-h-11 items-center text-[var(--deep-teal)] hover:underline motion-safe:transition-colors"
                >
                  Faculty
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-300">›</li>
              <li>
                <span aria-current="page" className="text-slate-300">{person.name}</span>
              </li>
            </ol>
          </nav>

          {/* Phone: photo beside the name, rest below. lg: photo column on the left, text column on the right. */}
          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-12 lg:gap-y-0">

            {/* Photo */}
            <div className="relative col-start-1 row-start-1 aspect-[3/4] w-full self-start overflow-hidden rounded-xl bg-slate-100 lg:row-span-3">
              {person.src ? (
                <Image
                  src={person.src}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 256px, 88px"
                  className="object-cover object-top"
                  priority
                />
              ) : (
                <PersonInitials name={person.name} />
              )}
            </div>

            {/* Name */}
            <h1 className="col-start-2 row-start-1 min-w-0 text-[1.75rem] font-semibold leading-tight tracking-tight text-white sm:text-[2.5rem] lg:text-[2.75rem]">
              {person.name}
            </h1>

            {/* Title and department */}
            <div className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:mt-1">
              {frontmatter.title && (
                <p className="text-base font-medium leading-snug text-slate-200 md:text-lg">
                  {frontmatter.title}
                </p>
              )}
              {frontmatter.department ? (
                <p className="mt-1 text-[0.9375rem] text-slate-300 md:text-base">{frontmatter.department}</p>
              ) : institution ? (
                <p className="mt-1 text-[0.9375rem] text-slate-300 md:text-base">{institution}</p>
              ) : null}

              {/* Fallback: legacy flat positions */}
              {!frontmatter.title && frontmatter.positions && frontmatter.positions.length > 0 && (
                <div className="space-y-1.5">
                  {frontmatter.positions.map((pos, i) => (
                    <p key={pos} className={i === 0 ? "text-lg text-slate-200" : "text-[0.9375rem] text-slate-300"}>
                      {pos}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Honors, leadership, links */}
            <div className="col-span-2 row-start-3 mt-2 space-y-6 lg:col-span-1 lg:col-start-2 lg:mt-6">
              {frontmatter.honors && frontmatter.honors.length > 0 && (
                <BandList label="Honors" items={frontmatter.honors} />
              )}
              {frontmatter.leadership && frontmatter.leadership.length > 0 && (
                <BandList label="Leadership" items={frontmatter.leadership} />
              )}

              {/* CTA links: first is teal ink with white text, the rest are outlined */}
              {frontmatter.links && frontmatter.links.length > 0 && (
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  {frontmatter.links.map((link, i) => (
                    <a
                      key={`${link.href}-${i}`}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        i === 0
                          ? `${ctaBase} border border-transparent bg-teal-ink text-white hover:bg-teal-ink-hover`
                          : `${ctaBase} border border-white/50 text-white hover:bg-white/10`
                      }
                    >
                      {link.label}
                      <ExternalArrow />
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Content body ─────────────────────────────────────────────────── */}
      <section className="py-12 md:py-16">
        <div
          className={`shell grid grid-cols-1 gap-12 ${hasCard ? "lg:grid-cols-[16rem_minmax(0,1fr)]" : ""}`}
        >
          {/* Biography (after the card on lg, before it on phones) */}
          <div className={`min-w-0 lg:col-start-2 lg:row-start-1 ${hasCard ? "lg:pt-[calc(1.25rem+1px)]" : ""}`}>
            <h2 className="text-2xl font-semibold text-ink mb-6">Biography</h2>
            {contentHtml ? (
              /*
                Safe: contentHtml is produced at build time by marked.parse() from
                repository-committed MDX files, not user input. If this ever changes
                to pull content at request time from a CMS or user-supplied source,
                sanitize with DOMPurify before passing to dangerouslySetInnerHTML.
              */
              <div
                className="max-w-prose [&_p]:leading-relaxed [&_p]:mb-5 [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-ink [&_a]:text-teal-ink [&_a]:underline [&_a]:underline-offset-2"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />
            ) : (
              <p className="max-w-prose text-ink-subtle">
                No biography has been added for this profile yet.
              </p>
            )}
          </div>

          {/* Contact and research interests card */}
          {hasCard && (
            <aside className="min-w-0 self-start rounded-xl border border-slate-200 bg-white p-5 space-y-6 lg:col-start-1 lg:row-start-1">
              {hasContact && (
                <div>
                  <h2 className="text-2xl font-semibold text-ink mb-4">Contact</h2>
                  <ContactBlock contact={frontmatter.contact} />
                </div>
              )}
              {hasContact && interests.length > 0 && <hr className="border-slate-200" />}
              {interests.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-ink mb-4">Research interests</h2>
                  <ul role="list" className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <li
                        key={interest}
                        className="rounded-full bg-navy px-3 py-1.5 text-sm leading-snug text-white"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          )}
        </div>
      </section>

    </div>
  );
}
