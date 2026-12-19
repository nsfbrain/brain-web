import type { Metadata } from "next";
import { ProseSection } from "@/app/components/ProseSection";
import PageHeader from "@/app/components/PageHeader";
import { sites } from "@/data/sites";
import { people } from "@/data/people";
import { members } from "@/data/members";

export const metadata: Metadata = {
  title: "Broader impacts",
  description:
    "How the BRAIN Center advances education, innovation, and regulatory science through its broader impacts.",
  alternates: { canonical: "/impacts/broader-impacts" },
};

const impactStatistics = [
  { label: "Member sites", figure: sites.length },
  { label: "Faculty", figure: people.filter((person) => person.group.includes("Faculty")).length },
  { label: "Students", figure: people.filter((person) => person.group.includes("Student")).length },
  { label: "Member organizations", figure: new Set(members.map((member) => member.name)).size },
];

export default function BroaderImpactsPage() {
  return (
    <>
      <PageHeader eyebrow="Impacts" title="Broader impacts" description="The BRAIN Center trains the next generation, expands institutional access, and bridges neurotechnology with entrepreneurial and regulatory ecosystems." />

      <section className="shell py-12 md:py-16">
        <ProseSection title="Education" className="max-w-[65ch]">
          <p>
            The BRAIN Center leverages engineering, neuroscience, and innovation
            ecosystems, and is structured specifically to advance training of
            students and mentoring of postdoctoral and graduate fellows.
          </p>
          <p>
            The Center enhances institutional infrastructures and improves our
            capabilities for research that will have a substantive impact on
            education, training, technological development, and deployment of
            innovative neurotechnologies.
          </p>
        </ProseSection>
      </section>

      <section aria-label="The Center in numbers" className="bg-navy py-16 md:py-24">
        <div className="shell">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
            {impactStatistics.map(({ label, figure }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-4 text-base font-medium text-[var(--luminous-mint)]">{label}</dt>
                <dd className="text-5xl font-semibold tabular-nums leading-none tracking-tight text-white md:text-6xl">{figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          <ProseSection title="Opportunity">
            <p>
              All of our sites are committed to excellence in research and
              education. The Center fosters relationships with programs across
              institutions, expanding access and opportunity for students and
              faculty in our research.
            </p>
          </ProseSection>

          <ProseSection title="Innovation">
            <p>
              Moreover, the BRAIN Center contributes to the local, regional, and
              national economies, serving as an attractor for innovation start-ups
              and bridging with local and state entrepreneurial and accelerator
              sites.
            </p>
          </ProseSection>

          <ProseSection title="Regulatory science" className="rounded-xl border border-[var(--deep-teal)]/30 bg-surface-tint p-6">
            <p>
              The Center works closely with regulatory agencies, including the
              FDA, to help develop basic regulatory science in support of
              translating emergent neurotechnologies to end users.
            </p>
          </ProseSection>
        </div>
      </section>
    </>
  );
}
