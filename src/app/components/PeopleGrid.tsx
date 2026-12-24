'use client';

import { useRef, useState } from 'react';
import PeopleCardGrid from './PeopleCardGrid';
import InstitutionFilter, { INSTITUTION_ORDER } from './InstitutionFilter';
import { type Person, type Institution } from '@/data/people';
import { foldText } from '@/lib/slug';

type Props = {
  people: Person[];
  /** 'staff' uses the student card layout (4/5 portrait). */
  variant?: 'faculty' | 'student' | 'staff';
  profileSlugs?: Set<string>;
  /** Search box and institution chips. Turn off for short lists. */
  showControls?: boolean;
};

export default function PeopleGrid({ people, variant = 'student', profileSlugs, showControls = true }: Props) {
  const [activeFilter, setActiveFilter] = useState<'all' | Institution>('all');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = people.filter((p) => {
    const matchesInstitution = activeFilter === 'all' || p.affiliation.includes(activeFilter);
    const matchesQuery = query === '' || foldText(p.name).includes(foldText(query));
    return matchesInstitution && matchesQuery;
  });

  const countByInstitution = Object.fromEntries(
    INSTITUTION_ORDER.map((id) => [id, people.filter((p) => p.affiliation.includes(id)).length])
  );

  return (
    <div>
      {showControls && (
        <>
          {/* Search bar — focus ring on wrapper so outline-none on input is safe */}
          <div className="flex items-center gap-2 mb-4 h-11 px-4 rounded-full border border-slate-300 bg-white w-full max-w-[480px] focus-within:ring-2 focus-within:ring-teal-ink focus-within:ring-offset-2 focus-within:outline-2 focus-within:outline-transparent focus-within:border-transparent motion-safe:transition-shadow">
            <svg className="w-4 h-4 text-ink-subtle shrink-0" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              placeholder="Search by name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-base text-ink placeholder:text-ink-subtle focus:outline-hidden"
              aria-label="Search by name"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); searchRef.current?.focus(); }}
                aria-label="Clear search"
                className="flex size-11 -my-3 -mr-3 shrink-0 items-center justify-center rounded-full text-ink-subtle hover:text-ink focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
              >
                <svg className="w-4 h-4" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <InstitutionFilter
            active={activeFilter}
            onChange={setActiveFilter}
            total={people.length}
            countByInstitution={countByInstitution}
          />
        </>
      )}

      {/* Live region announces result count to screen readers */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {filtered.length === 0
          ? 'No results found.'
          : `${filtered.length} ${filtered.length === 1 ? 'person' : 'people'} shown.`}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-ink-subtle text-sm">No results found.</p>
          <button
            onClick={() => { setActiveFilter('all'); setQuery(''); searchRef.current?.focus(); }}
            className="mt-3 inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-semibold text-teal-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <PeopleCardGrid
          people={filtered}
          ratio={variant === 'faculty' ? '3/4' : '4/5'}
          profileSlugs={variant === 'faculty' ? profileSlugs : undefined}
        />
      )}
    </div>
  );
}
