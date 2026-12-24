"use client";

import { useRouter } from "next/navigation";

// The only client piece of the 404 page, so not-found.tsx can stay a server component and export metadata.
export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      // A dead link opened in a fresh tab has no history to go back to, so fall back to the home page.
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
      className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-[var(--midnight-blue)] hover:bg-black/5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
    >
      Go back
    </button>
  );
}
