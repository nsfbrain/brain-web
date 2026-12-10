import type { Metadata } from "next";
import Card from "@/app/components/cards/primitives/Card";
import { exampleProjects } from "@/data/projects";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Example projects",
  description:
    "Examples of IUCRC-funded projects that contribute to the development of neurotechnologies and regulatory science through the BRAIN Center.",
  alternates: { canonical: "/research/example-projects" },
};

export default function ExampleProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Example projects"
        description="Examples of IUCRC-funded projects that contribute to the development of neurotechnologies and regulatory science through the BRAIN Center."
      />
      <section className="shell py-12 md:py-16">
        <ul role="list" className="border-b border-slate-200">
          {exampleProjects.map((project) => (
            <li key={project.title} className="border-t border-slate-200 py-5">
              <div className="max-w-[75ch]">
                <Card.Title as="h2">{project.title}</Card.Title>
                <Card.Meta>
                  <span className="font-semibold text-ink">
                    Project leaders:
                  </span>{" "}
                  {project.leaders}
                </Card.Meta>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
