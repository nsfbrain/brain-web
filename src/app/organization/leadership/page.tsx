import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import PeopleCardGrid from "@/app/components/PeopleCardGrid";

import { people } from "../../../data/people";
import { getAllFacultyProfileSlugs } from "@/lib/faculty-profile";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "BRAIN Center directors and co-investigators, with their institutions and research profiles.",
  alternates: { canonical: "/organization/leadership" },
};

const profileSlugs = new Set(getAllFacultyProfileSlugs());

const leadership = people.filter((person) => person.group.includes("Leadership"));

const coInvestigators = people.filter(
  (person) => person.group.includes("Associate Professor") || person.group.includes("Professor")
);

export default function LeadershipPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Organization"
        title="Leadership"
        description="Meet the directors and co-investigators leading the BRAIN Center across its partner institutions."
      />

      <section className="shell space-y-12 py-12 md:py-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight text-ink mb-8 lg:mb-10">
            Center and site directors
          </h2>
          <PeopleCardGrid people={leadership} ratio="3/4" profileSlugs={profileSlugs} titleAs="h3" />
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight text-ink mb-8 lg:mb-10">
            Co-investigators
          </h2>
          <PeopleCardGrid people={coInvestigators} ratio="3/4" profileSlugs={profileSlugs} titleAs="h3" preloadFirstRow={false} />
        </section>
      </section>
    </div>
  );
}
