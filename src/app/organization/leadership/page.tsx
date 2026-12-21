import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import PersonCard from "@/app/components/cards/PersonCard";

import { people, type Person, INSTITUTION_NAMES } from "../../../data/people";
import { getAllFacultyProfileSlugs } from "@/lib/faculty-profile";
import { personListKey, personProfileHref } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the leadership team driving innovation and guiding the BRAIN Center's research direction.",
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

      <section className="py-12 md:py-16">
        <div className="shell space-y-12">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-ink mb-8 lg:mb-10">
              Center and site directors
            </h2>
            <PersonGrid people={leadership} />
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-ink mb-8 lg:mb-10">
              Co-investigators
            </h2>
            <PersonGrid people={coInvestigators} />
          </section>

        </div>
      </section>
    </div>
  );
}

function PersonGrid({ people }: { people: Person[] }) {
  return (
    <div className="grid gap-x-5 gap-y-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {people.map((person) => (
        <PersonCard
          key={personListKey(person)}
          name={person.name}
          role={person.tags[0]}
          university={person.affiliation[0] ? INSTITUTION_NAMES[person.affiliation[0]] : undefined}
          src={person.src}
          href={personProfileHref(person, profileSlugs)}
          ratio="3/4"
          titleAs="h3"
        />
      ))}
    </div>
  );
}
