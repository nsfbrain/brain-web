import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import DetailList from "@/app/components/DetailList";
import { SITE_CATEGORY_LABELS, sites, type SiteCategory } from "@/data/sites";

export const metadata: Metadata = {
  title: "Uniqueness",
  description:
    "How the BRAIN Center differs: clinical integration, regulatory partnerships, data collection, biomarker discovery, ethics, and workforce development.",
  alternates: { canonical: "/about/uniqueness" },
};

const siteRows = (
  Object.entries(SITE_CATEGORY_LABELS) as [SiteCategory, string][]
).map(([category, label]) => ({
  label,
  content: sites
    .filter((site) => site.category === category)
    .map((site) => site.name)
    .join("; "),
}));

const differentiators = [
  {
    title: "Clinical integration",
    body: "The BRAIN Center partners with institutions from the Texas Medical Center to conduct clinical trials and validate technologies in real-world settings.",
  },
  {
    title: "Regulatory strategy",
    body: "The BRAIN Center has a Cooperative Research and Development Agreement with the U.S. Food and Drug Administration to collaborate on human interaction with medical devices.",
  },
  {
    title: "Advanced data collection",
    body: "The BRAIN Center develops context-aware mobile brain-body imaging technologies for larger, smarter, distributed clinical trials.",
  },
  {
    title: "Biomarker discovery",
    body: "The BRAIN Center assays the population variability of EEG biomarkers with potential diagnostic utility.",
  },
  {
    title: "Ethics and policy",
    body: "The BRAIN Center is actively engaged in the study of ethical, legal, and regulatory aspects of neurotechnologies. It focuses on developing standards for emergent technologies such as closed-loop brain-machine interfaces, electronic tattoos for health monitoring, and convergent research at the intersection of science, engineering, and the humanities.",
  },
  {
    title: "Workforce development",
    body: "The BRAIN Center’s workforce development program includes an NSF Research Experiences for Undergraduates (REU) Site, “Neurotechnologies to Help the Body Move, Heal, and Feel Again.” It also offers graduate courses focusing on the development of new tools, standards, and regulatory approaches to assess the safety, reliability, efficacy, quality, and performance of biomedical products.",
  },
];

export default function UniquenessPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Uniqueness"
        description="What sets the BRAIN Center apart, from clinical integration and regulatory partnerships to ethics, workforce development, and a globally connected research network."
      />
      <section className="shell space-y-12 py-12 md:py-16">
        <div className="space-y-4">
          <p className="max-w-[65ch] text-lg leading-relaxed text-slate-700">
            The BRAIN Center is a Phase II center of the U.S. National Science
            Foundation (NSF) Industry-University Cooperative Research Centers
            (IUCRC) program.
          </p>
          <p className="max-w-[65ch] text-slate-700 leading-relaxed">
            It is a partnership of {sites.length} sites. Its Industry Advisory
            Board is made up of national and international companies,
            start-ups, hospitals, and foundations.
          </p>
          <div className="max-w-[65ch]">
            <DetailList rows={siteRows} />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold leading-tight text-ink mb-6">
            What sets the BRAIN Center apart
          </h2>
          <ul role="list" className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {differentiators.map(({ title, body }) => (
              <li key={title}>
                <h3 className="text-lg font-semibold text-navy mb-1">{title}</h3>
                <p className="text-slate-700 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
