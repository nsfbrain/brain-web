'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { type Institution, INSTITUTION_NAMES } from '@/data/people';
import PublicationCard from './cards/PublicationCard';
import { type Publication } from '@/data/publications';

const INSTITUTION_ORDER: Institution[] = ['UH', 'ASU', 'GT', 'WVU', 'UMBC', 'UMH', 'TEC', 'UAB', 'NEU'];

const CHIP_CLASSES =
  'inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.9375rem] font-medium motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2';

function FilterChip({
  active,
  count,
  title,
  onClick,
  children,
}: {
  active: boolean;
  count: number;
  title?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      title={title}
      className={`${CHIP_CLASSES} ${
        active ? 'bg-navy text-white' : 'bg-slate-100 text-ink-subtle hover:bg-slate-200'
      }`}
    >
      {children}
      <span aria-hidden="true" className={`text-xs font-normal ${active ? 'text-white/90' : 'text-ink-subtle'}`}>
        {count}
      </span>
      <span className="sr-only">({count} results)</span>
    </button>
  );
}

export default function FilteredPublicationList({ publications }: { publications: Publication[] }) {
  const [activeFilter, setActiveFilter] = useState<'all' | Institution>('all');
  const chipGroupRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  // A shorter list clamps the scroll position to the page bottom. If the chips were pushed above the viewport, bring them back (instant, no motion).
  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const chipGroup = chipGroupRef.current;
    if (chipGroup && chipGroup.getBoundingClientRect().top < 0) {
      chipGroup.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [activeFilter]);

  const countByInstitution = publications.reduce<Partial<Record<Institution, number>>>(
    (acc, p) => {
      p.institution?.forEach((id) => {
        acc[id] = (acc[id] ?? 0) + 1;
      });
      return acc;
    },
    {}
  );

  const activeInstitutions = INSTITUTION_ORDER.filter((id) => countByInstitution[id]);

  const filtered = (
    activeFilter === 'all'
      ? publications
      : publications.filter((p) => p.institution?.includes(activeFilter))
  ).slice().sort((a, b) => b.year - a.year);

  const publicationsByYear = filtered.reduce<Map<number, Publication[]>>((groups, pub) => {
    groups.set(pub.year, [...(groups.get(pub.year) ?? []), pub]);
    return groups;
  }, new Map());

  return (
    <div>
      {/* Filter chips */}
      <div
        ref={chipGroupRef}
        role="group"
        aria-label="Filter by institution"
        className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-slate-200"
      >
        <FilterChip
          active={activeFilter === 'all'}
          count={publications.length}
          onClick={() => setActiveFilter('all')}
        >
          <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 16 16">
            <rect x="1" y="1" width="6" height="6" rx="1" />
            <rect x="9" y="1" width="6" height="6" rx="1" />
            <rect x="1" y="9" width="6" height="6" rx="1" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
          </svg>
          All
        </FilterChip>

        {activeInstitutions.map((id) => (
          <FilterChip
            key={id}
            active={activeFilter === id}
            count={countByInstitution[id] ?? 0}
            title={INSTITUTION_NAMES[id]}
            onClick={() => setActiveFilter(id)}
          >
            {id}
          </FilterChip>
        ))}
      </div>

      {/* Live region for screen readers */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {filtered.length === 0
          ? 'No results found.'
          : `${filtered.length} ${filtered.length === 1 ? 'publication' : 'publications'} shown.`}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-wrap items-center gap-2 py-8">
          <p className="text-sm text-ink-subtle">No publications match this filter.</p>
          <button
            onClick={() => setActiveFilter('all')}
            className="inline-flex h-11 items-center rounded-md px-4 text-[0.9375rem] font-semibold text-teal-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
          >
            Show all
          </button>
        </div>
      ) : (
        <div className="max-w-[75ch] space-y-12">
          {[...publicationsByYear].map(([year, yearPublications]) => (
            <section key={year} className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">{year}</h2>
              <div className="flex flex-col gap-6">
                {yearPublications.map((pub) => (
                  <PublicationCard key={pub.id} publication={pub} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
