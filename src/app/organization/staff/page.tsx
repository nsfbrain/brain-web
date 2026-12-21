import type { Metadata } from "next";
import { people } from "../../../data/people";
import PageHeader from "@/app/components/PageHeader";
import PeopleGrid from "@/app/components/PeopleGrid";

export const metadata: Metadata = {
  title: "Staff",
  description: "Meet the BRAIN Center staff supporting our mission and operations.",
  alternates: { canonical: "/organization/staff" },
};

const staffMembers = people
  .filter((person) => person.group.includes("Staff"))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function StaffPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader
        eyebrow="Organization"
        title="Staff"
        description="Supporting the BRAIN Center's mission and day-to-day operations."
      />

      <section className="shell py-12 md:py-16">
        <PeopleGrid people={staffMembers} variant="staff" showControls={false} />
      </section>
    </div>
  );
}
