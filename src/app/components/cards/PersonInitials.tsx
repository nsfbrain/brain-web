/**
 * Missing-photo tile for people cards: initials on a tinted tile (design guide B6.9),
 * not a silhouette. Decorative, the card's name already labels the link.
 */
export function initialsOf(name: string): string {
  // Drop suffixes like ", PhD (F'21)" and parenthetical notes, then take first and last word.
  const words = name
    .split(",")[0]
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w));
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export default function PersonInitials({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-surface-tint text-2xl font-semibold text-teal-ink"
    >
      {initialsOf(name)}
    </div>
  );
}
