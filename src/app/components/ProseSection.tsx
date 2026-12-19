import type { ReactNode } from "react";

const PARAGRAPH_STYLES = "[&>p]:text-base [&>p]:leading-relaxed [&>p]:text-ink-muted";

export function ProseSection({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`space-y-4 ${PARAGRAPH_STYLES} ${className}`.trim()}>
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      {children}
    </div>
  );
}

export function ProseList({ children }: { children: ReactNode }) {
  return (
    <ul className="divide-y divide-slate-200 text-base leading-relaxed text-ink-muted [&>li]:py-4 [&>li:first-child]:pt-0 [&>li:last-child]:pb-0 [&_strong]:font-semibold [&_strong]:text-ink">
      {children}
    </ul>
  );
}
