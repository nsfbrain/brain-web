import type { Metadata } from "next";
import Image from "next/image";
import { people, type Person, INSTITUTION_NAMES } from "../../../data/people"; // Note the extra ../ to find the data
import PageHeader from "@/app/components/PageHeader";
import Card from "@/app/components/cards/primitives/Card";

export const metadata: Metadata = {
  title: "Staff",
  description: "Meet the BRAIN Center staff supporting our mission and operations.",
  alternates: { canonical: "/organization/staff" },
};

// CHANGE: This now filters for "Staff"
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
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {staffMembers.map((person: Person) => (
            <Card
              key={person.href ?? person.name}
              href={person.href}
              className="flex flex-col"
            >
              {person.src ? (
                <Card.Media ratio="4/5" className="bg-white">
                  <Image
                    src={person.src}
                    alt={person.name}
                    fill
                    className="object-cover motion-safe:transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                  />
                </Card.Media>
              ) : (
                <Card.Media ratio="4/5" className="bg-slate-100 flex items-center justify-center text-slate-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </Card.Media>
              )}
              <Card.Body className="flex flex-col flex-1">
                <h2 className="text-sm font-bold line-clamp-2 leading-tight group-hover:text-teal-ink motion-safe:transition-colors">
                  {person.name}
                </h2>
                {person.tags[0] && (
                  <p className="mt-2 text-xs text-slate-600 line-clamp-2 font-medium">
                    {person.tags[0]}
                  </p>
                )}
                {person.affiliation[0] && (
                  <p className="text-[10px] text-slate-500 leading-snug mt-1 line-clamp-2">
                    {INSTITUTION_NAMES[person.affiliation[0]]}
                  </p>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}