// src/app/research/facilities/page.tsx
import type { Metadata } from "next";
import { ResearchThrustMatrix } from "../../components/thrusts/ResearchThrustMatrix";
import PageHeader from "@/app/components/PageHeader";
import { siteLabs } from "@/data/labs";
import { sites } from "@/data/sites";
import { researchThrusts } from "@/data/thrusts";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Laboratories at BRAIN Center partner institutions and the research thrusts each one works in.",
  alternates: { canonical: "/research/facilities" },
};

const matrices = siteLabs.map(({ siteId, labs }) => {
  const site = sites.find((s) => s.id === siteId);
  if (!site) throw new Error(`labs.ts references unknown site id "${siteId}"`);
  return { site, labs };
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Facilities"
        description="Laboratories and shared facilities across BRAIN Center partner institutions support neurotechnology research, clinical translation, and broader impacts activities."
      />
      <section className="shell space-y-12 py-12 md:py-16">
        <p className="max-w-[65ch] text-slate-700 leading-relaxed">
          A checkmark means the laboratory works in that research thrust.
        </p>

        <div className="space-y-12">
          {matrices.map(({ site, labs }) => (
            <ResearchThrustMatrix
              key={site.id}
              siteName={site.name}
              logoSrc={site.logos.small}
              columns={researchThrusts}
              labs={labs}
            />
          ))}
        </div>
      </section>
    </>
  );
}
