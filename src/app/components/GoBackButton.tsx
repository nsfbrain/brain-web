"use client";

// The only client piece of the 404 page, so not-found.tsx can stay a server component and export metadata.
export default function GoBackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-[var(--midnight-blue)] hover:bg-black/5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
    >
      Go back
    </button>
  );
}
