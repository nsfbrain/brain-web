import type { Metadata } from "next";
import { ProseSection, ProseList } from "@/app/components/ProseSection";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Economic impact",
  description:
    "How BRAIN Center research improves national economic health by addressing disability, chronic disease, and neurotechnology innovation.",
  alternates: { canonical: "/impacts/economic-impact" },
};

export default function EconomicImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impacts"
        title="Economic impact"
        description="The BRAIN Center's research is improving national economic health. It targets the hundreds-of-billions annual burden of neurological disability through advances in treatment, diagnosis, and rehabilitation."
      />

      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          <ProseSection title="The cost of disability">
            <p>
              Increases in life expectancy have shifted the leading causes of
              disease and death toward chronic and degenerative conditions. This
              trend, combined with population aging, has major implications for
              health care costs and workforce participation, and it underscores the
              need for innovative neurotechnologies that can reduce disability and
              improve quality of life.
            </p>
            <p>
              Many of these conditions affect mobility, sensation, and cognition
              at the same time. Damage to the brain, spinal cord, or peripheral
              nerves can limit movement, block or distort sensory information, and
              alter mood and decision-making. As people live longer with these
              conditions, the cumulative economic impact on individuals, families,
              and health systems continues to grow.
            </p>
            <p>
              The BRAIN Center focuses on engineering human-machine systems, tools
              and devices that can reduce this burden of disability. By improving
              diagnosis, treatment, rehabilitation, and long-term support, these
              technologies have the potential to reduce health care costs and help
              people maintain independence and participation in the workforce.
            </p>
          </ProseSection>

          <ProseSection title="What BRAIN aims to do">
            <ProseList>
              <li>
                <strong>Revolutionize the treatment of brain disorders</strong>{" "}
                that limit mobility, cognition, and communication, enabling
                people to live more independently.
              </li>
              <li>
                <strong>
                  Change the way scientists and engineers design human-machine
                  systems
                </strong>{" "}
                by using rich data from the brain and body to personalize
                interventions.
              </li>
              <li>
                <strong>
                  Interpret brain function from the molecular to network levels
                </strong>{" "}
                to better understand disease mechanisms and treatment targets.
              </li>
              <li>
                <strong>
                  Harness neuroplasticity across multiple time scales
                </strong>{" "}
                to enhance the effectiveness of assistive and rehabilitative
                technologies.
              </li>
            </ProseList>
            <p>
              Examples of BRAIN&apos;s engineered systems include closed-loop
              neuromodulation interfaces; engaging and reliable stimulation,
              sensing, and imaging tools for treatment of neurological disorders;
              high-throughput virtual and physical human-machine interfaces; and
              integrated diagnostic, assistive, and therapeutic platforms.
            </p>
          </ProseSection>

          <ProseSection title="Research interests">
            <p>
              The Center&apos;s research portfolio reflects clinical and societal
              needs identified by our partners. Medical devices that interface
              with the nervous system for monitoring, diagnosis, therapy, or
              restoration are poised to be a major source of innovation and
              economic growth in the coming years.
            </p>
            <p>
              BRAIN investigators use a synergistic and interdisciplinary approach
              to develop and validate patient-centered neurotechnologies that
              address disability and reduce long-term costs. Specifically, the
              research focuses on technologies and interventions that:
            </p>
            <ProseList>
              <li>
                <strong>Enhance mobility and balance</strong> to prevent falls
                in older adults and in people living with stroke,
                Parkinson&apos;s disease, and related conditions.
              </li>
              <li>
                <strong>
                  Alleviate age- and disease-related degradation of sensory and
                  motor function
                </strong>{" "}
                through advanced brain-machine interfaces and rehabilitative
                tools.
              </li>
              <li>
                <strong>Improve upper- and lower-extremity function</strong> in
                individuals recovering from stroke and other neurological
                injuries.
              </li>
              <li>
                <strong>Advance regulatory science and standards</strong> to
                support safe, effective translation of neurotechnologies into
                clinical and everyday settings.
              </li>
            </ProseList>
          </ProseSection>
        </div>
      </section>
    </>
  );
}
