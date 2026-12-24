'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { type Institution } from '@/data/people';
import InstitutionFilter from './InstitutionFilter';
import PublicationCard from './cards/PublicationCard';
import { type Publication } from '@/data/publications';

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
      <InstitutionFilter
        active={activeFilter}
        onChange={setActiveFilter}
        total={publications.length}
        countByInstitution={countByInstitution}
        groupRef={chipGroupRef}
      />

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
            onClick={() => {
              setActiveFilter('all');
              // This button unmounts when the list refills, so hand focus to the first chip (All).
              chipGroupRef.current?.querySelector('button')?.focus();
            }}
            className="inline-flex h-11 items-center rounded-full px-4 text-[0.9375rem] font-semibold text-teal-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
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
