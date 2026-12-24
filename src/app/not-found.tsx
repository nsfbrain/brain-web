import type { Metadata } from "next";
import Link from "next/link";
import GoBackButton from "./components/GoBackButton";

export const metadata: Metadata = {
  title: "Page not found",
};

// A div, not main: the root layout already provides the page's one main landmark.
export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center bg-white text-[var(--midnight-blue)] px-6 py-24">
      <div className="text-center">
        <p className="text-2xl font-semibold opacity-70">404</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-2 opacity-80">
          The page you’re looking for doesn’t exist or has moved.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <GoBackButton />

          <Link
            href="/"
            className="rounded-full bg-teal-ink px-4 py-2 font-semibold text-white hover:bg-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
