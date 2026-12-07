// app/media/page.tsx
import type { Metadata } from "next";
import MediaGrid from "../components/MediaGrid";
import PageHeader from "../components/PageHeader";
import { sortedMediaItems as mediaItems } from "@/data/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Press coverage of the BRAIN Center and its research.",
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Media"
        description="Press coverage of the BRAIN Center and its research."
      />
      <section className="shell py-12 md:py-16">
        <h2 className="sr-only">Media coverage</h2>
        <MediaGrid items={mediaItems} />
      </section>
    </>
  );
}
