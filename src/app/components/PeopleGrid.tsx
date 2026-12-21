'use client';

import { useState } from 'react';
import PersonCard from './cards/PersonCard';
import InstitutionFilter, { INSTITUTION_ORDER } from './InstitutionFilter';
import { type Person, type Institution, INSTITUTION_NAMES } from '@/data/people';
import { personListKey, personProfileHref } from '@/lib/slug';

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

  const filtered = people.filter((p) => {
    const matchesInstitution = activeFilter === 'all' || p.affiliation.includes(activeFilter);
    const matchesQuery = query === '' || p.name.toLowerCase().includes(query.toLowerCase());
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
              type="search"
              placeholder="Search by name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-base text-ink placeholder:text-ink-subtle focus:outline-hidden"
              aria-label="Search by name"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="flex size-11 -my-3 -mr-3 shrink-0 items-center justify-center rounded-full text-ink-subtle hover:text-ink focus-visible:ring-2 focus-visible:ring-teal-ink"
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
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <svg aria-hidden="true" className="w-12 h-12 text-ink-subtle mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
          <p className="text-ink-subtle text-sm">No results found.</p>
          <button
            onClick={() => { setActiveFilter('all'); setQuery(''); }}
            className="mt-3 inline-flex min-h-11 items-center rounded-md px-4 text-[0.9375rem] font-semibold text-teal-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-5 gap-y-8">
          {filtered.map((person) => (
            <PersonCard
              key={personListKey(person)}
              name={person.name}
              role={person.tags[0]}
              university={person.affiliation[0] ? INSTITUTION_NAMES[person.affiliation[0]] : undefined}
              src={person.src}
              href={variant === 'faculty' ? personProfileHref(person, profileSlugs) : person.href}
              ratio={variant === 'faculty' ? '3/4' : '4/5'}
            />
          ))}
        </div>
      )}
    </div>
  );
}
