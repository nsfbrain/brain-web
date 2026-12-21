'use client';

import type { ReactNode, Ref } from 'react';
import { type Institution, INSTITUTION_NAMES } from '@/data/people';

export const INSTITUTION_ORDER: Institution[] = ['UH', 'ASU', 'GT', 'WVU', 'UMBC', 'UMH', 'TEC', 'UAB', 'NEU'];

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

type Props = {
  active: 'all' | Institution;
  onChange: (next: 'all' | Institution) => void;
  total: number;
  countByInstitution: Partial<Record<Institution, number>>;
  groupRef?: Ref<HTMLDivElement>;
};

// One filter chip row for every page that filters by institution. Institutions with no results are hidden.
export default function InstitutionFilter({ active, onChange, total, countByInstitution, groupRef }: Props) {
  const visible = INSTITUTION_ORDER.filter((id) => countByInstitution[id]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label="Filter by institution"
      className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-slate-200"
    >
      <FilterChip active={active === 'all'} count={total} onClick={() => onChange('all')}>
        <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 16 16">
          <rect x="1" y="1" width="6" height="6" rx="1" />
          <rect x="9" y="1" width="6" height="6" rx="1" />
          <rect x="1" y="9" width="6" height="6" rx="1" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
        </svg>
        All
      </FilterChip>

      {visible.map((id) => (
        <FilterChip
          key={id}
          active={active === id}
          count={countByInstitution[id] ?? 0}
          title={INSTITUTION_NAMES[id]}
          onClick={() => onChange(id)}
        >
          {id}
        </FilterChip>
      ))}
    </div>
  );
}
