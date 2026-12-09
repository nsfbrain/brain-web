import type { Metadata } from "next";
import Image from "next/image";
import Card from "../../components/cards/primitives/Card";
import { researchThrusts } from "@/data/thrusts";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Thrusts",
  description:
    "The BRAIN Center research thrusts, each targeting a distinct technical challenge in neurotechnology.",
  alternates: { canonical: "/research/thrusts" },
};

export default function ResearchThrustsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Thrusts"
        description="BRAIN Center research is organized into thrusts, each targeting a distinct technical challenge in developing reliable, clinically translatable neurotechnology."
      />
      <section className="shell py-12 md:py-16">
        <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {researchThrusts.map((thrust) => (
            <li key={thrust.slug}>
              <Card className="h-full">
                <Card.Media ratio="16/9">
                  <Image
                    src={thrust.imageSrc}
                    alt={thrust.imageAlt}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: thrust.imagePosition }}
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    fill
                  />
                </Card.Media>
                <Card.Body>
                  <Card.Title as="h2">{thrust.title}</Card.Title>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
