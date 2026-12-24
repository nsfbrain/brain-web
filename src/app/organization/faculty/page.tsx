import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import PeopleGrid from "@/app/components/PeopleGrid";
import { people } from "@/data/people";
import { getAllFacultyProfileSlugs } from "@/lib/faculty-profile";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Browse BRAIN Center faculty by name or partner institution and read their research profiles.",
  alternates: { canonical: "/organization/faculty" },
};

const facultyPeople = people
  .filter((p) => p.group.includes("Faculty"))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function FacultyPage() {
  const profileSlugs = new Set(getAllFacultyProfileSlugs());

  return (
    <div className="bg-white">
      <PageHeader eyebrow="Organization" title="Faculty" description="Researchers and investigators working on neurotechnology across BRAIN Center sites." />
      <section className="shell py-12 md:py-16">
        <PeopleGrid people={facultyPeople} variant="faculty" profileSlugs={profileSlugs} />
      </section>
    </div>
  );
}
