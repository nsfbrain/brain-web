import Image from "next/image";
import Link from "next/link";
import Card from "./cards/primitives/Card";
import { researchThrusts, type ThrustSlug } from "@/data/thrusts";

// A short, varied selection. The full set lives on the thrusts page.
const FEATURED: readonly ThrustSlug[] = [
  "neuromodulation",
  "neurorehabilitation-and-assistive-devices",
  "device-development",
  "neural-activity-measurement",
  "clinical-trial",
  "neurotechnologies-for-art",
];

export default function ResearchThrusts() {
  const featured = FEATURED.map((slug) => {
    const thrust = researchThrusts.find((t) => t.slug === slug);
    if (!thrust) throw new Error(`ResearchThrusts: no thrust with slug "${slug}"`);
    return thrust;
  });

  return (
    <section className="bg-white pb-12 md:pb-16">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-ink">Research</p>
            <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Research thrusts, from devices to ethics
            </h2>
          </div>
          <Link href="/research/thrusts" className="py-3 text-sm font-semibold text-teal-ink hover:underline">
            See all {researchThrusts.length} thrusts <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((thrust) => (
            <li key={thrust.slug}>
              <Card className="h-full">
                <Card.Media ratio="16/9">
                  <Image
                    src={thrust.imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                    style={{ objectPosition: thrust.imagePosition }}
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Card.Media>
                <Card.Body>
                  <Card.Title as="h3">{thrust.title}</Card.Title>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
