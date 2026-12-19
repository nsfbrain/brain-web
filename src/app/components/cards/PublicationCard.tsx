import Card from "./primitives/Card";
import { type Publication, type PublicationType } from "@/data/publications";

const TYPE_LABELS: Record<PublicationType, string> = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  "book-chapter": "Book chapter",
};

export default function PublicationCard({ publication }: { publication: Publication }) {
  const { title, authors, citation, type, href } = publication;
  const hasLink = Boolean(href);

  const titleClasses = [
    "text-ink mb-2 motion-safe:transition-colors",
    hasLink && "group-hover:text-teal-ink",
  ].filter(Boolean).join(" ");

  // Same hover and focus look as linked cards in Card.tsx, but driven by the title link inside, so the card itself is not a link.
  const cardClasses = [
    "relative flex flex-col",
    hasLink &&
      "group hover:shadow-md hover:border-slate-300 motion-safe:transition-[box-shadow,border-color] duration-150 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-[var(--teal-ink)]",
  ].filter(Boolean).join(" ");

  return (
    <Card as="article" className={cardClasses}>
      <Card.Body className="flex-1 flex flex-col justify-start">

        {/* Type badge */}
        <div className="mb-3">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-ink-subtle">
            {TYPE_LABELS[type]}
          </span>
        </div>

        {/* Title: the only link, stretched over the whole card so the link name is just the title */}
        <Card.Title as="h3" className={titleClasses}>
          {hasLink ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 focus:outline-hidden"
            >
              &ldquo;{title}&rdquo;
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : (
            <>&ldquo;{title}&rdquo;</>
          )}
        </Card.Title>

        {/* Authors */}
        <p className="text-sm text-ink-subtle mb-3 leading-relaxed">
          {authors}
        </p>

        {/* Footer: citation + external link arrow */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <span className="text-sm text-ink-subtle font-medium leading-snug">
            {citation}
          </span>
          {hasLink && (
            <svg className="w-4 h-4 shrink-0 text-teal-ink" aria-hidden="true" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 9.5l7-7M4 2.5h5.5V8" />
            </svg>
          )}
        </div>

      </Card.Body>
    </Card>
  );
}
