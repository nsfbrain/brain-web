import { people } from "@/data/people";
import { members } from "@/data/members";
import { sites } from "@/data/sites";
import { researchThrusts } from "@/data/thrusts";

// Counted from the same data the pages use, so the numbers cannot drift from the site.
// Unique by name, because a few people and members are listed under more than one entry.
const countPeople = (group: string) =>
  new Set(people.filter((p) => p.group.includes(group as never)).map((p) => p.name)).size;

const STATS = [
  { value: sites.length, label: "research sites" },
  { value: countPeople("Faculty"), label: "faculty" },
  { value: countPeople("Student"), label: "students" },
  { value: new Set(members.map((m) => m.name)).size, label: "industry and government members" },
  { value: researchThrusts.length, label: "research thrusts" },
];

export default function StatsStrip() {
  return (
    <section aria-label="The Center in numbers" className="border-b border-slate-200 bg-white">
      <div className="shell py-10">
        <ul role="list" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0">
          {STATS.map((stat) => (
            <li key={stat.label} className="lg:border-l lg:border-slate-200 lg:px-6 lg:first:border-l-0 lg:first:pl-0">
              <p className="text-4xl font-bold leading-none tracking-tight text-ink md:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm text-ink-muted md:text-base">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
