import type { Metadata } from "next";
import Card from "../../components/cards/primitives/Card";
import { exampleProjects } from "@/data/projects";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Example projects",
  description:
    "Examples of research projects funded through the BRAIN Center.",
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
        <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exampleProjects.map((project) => (
            <li key={project.title}>
              <Card className="h-full">
                <Card.Body>
                  <Card.Title as="h2" className="text-base">
                    {project.title}
                  </Card.Title>
                  <Card.Meta>
                    <span className="font-semibold text-ink">
                      Project leaders:
                    </span>{" "}
                    {project.leaders}
                  </Card.Meta>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
