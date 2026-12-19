import type { Metadata } from "next";
import FilteredPublicationList from "@/app/components/FilteredPublicationList";
import { publications } from "@/data/publications";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Publications",
  description: "Publications from BRAIN Center research across member institutions.",
  alternates: { canonical: "/publications" },
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impacts"
        title="Publications"
        description="Peer-reviewed articles, conference papers, and other publications from BRAIN Center research across member institutions."
      />

      {/* Publications List */}
      <section className="shell py-12 md:py-16">
        <FilteredPublicationList publications={publications} />
      </section>
    </>
  );
}