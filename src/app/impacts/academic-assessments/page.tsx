import type { Metadata } from "next";
import { ProseSection } from "@/app/components/ProseSection";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Academic assessments",
  description:
    "Kirkpatrick-aligned assessment across Center sites: Reaction, Learning, and Outcomes, plus the Center's evaluation process.",
  alternates: { canonical: "/impacts/academic-assessments" },
};

const kirkpatrickLevels = [
  { title: "Reaction", blurb: "What students thought and felt about the training." },
  { title: "Learning", blurb: "The resulting increase in knowledge or capability." },
  {
    title: "Outcomes",
    blurb: "Behavior change, capability improvement, and institutional impact resulting from trainee performance.",
  },
];

export default function AcademicAssessmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impacts"
        title="Academic assessments"
        description="Each Center site evaluates education plans and participant impact semi-annually using the Kirkpatrick Evaluation Model across three levels: Reaction, Learning, and Outcomes."
      />

      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          <ProseSection title="Three levels of evaluation">
            <ol role="list" className="space-y-6">
              {kirkpatrickLevels.map(({ title, blurb }, levelIndex) => (
                <li key={title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white"
                  >
                    {levelIndex + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-ink-muted">{blurb}</p>
                  </div>
                </li>
              ))}
            </ol>
          </ProseSection>

          <ProseSection title="How the assessment works">
            <p>
              The Education/Outreach coordinator consolidates site data and conducts internal
              reviews semi-annually with input from the Academic Advisory Board (AAB). The AAB
              compiles an annual assessment report and convenes a Center-wide review meeting.
              Longitudinal analyses use annual datasets from each partner university.
            </p>
            <p>
              Center Directors and Evaluator develop shared instruments and common rubrics so that
              surveys, interviews, and course-embedded assessments are comparable across sites. The
              process includes pre/post semester surveys and post-implementation reviews for new
              programs.
            </p>
            <p>
              Graduates engaged in BRAIN activities are invited to report career outcomes and
              reflect on skill development to inform continuous improvement. Students also
              participate in a mandatory course on <span className="font-semibold">Ethics in
              Science and Engineering</span>.
            </p>
          </ProseSection>
        </div>
      </section>
    </>
  );
}
