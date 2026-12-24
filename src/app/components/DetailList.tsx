import type { ReactNode } from "react";

export type DetailRow = { label: string; content: ReactNode };

export default function DetailList({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="divide-y divide-slate-200 text-ink-muted">
      {rows.map(({ label, content }) => (
        <div
          key={label}
          className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:gap-4"
        >
          <dt className="font-semibold text-ink">{label}</dt>
          <dd>{content}</dd>
        </div>
      ))}
    </dl>
  );
}
