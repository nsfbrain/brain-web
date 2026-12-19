import type { Metadata } from "next";
import { ProseSection } from "@/app/components/ProseSection";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Making an impact",
  description:
    "How demographic change, chronic disease, and emerging neurotechnologies shape the BRAIN Center's broader impacts.",
  alternates: { canonical: "/impacts/making-an-impact" },
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader eyebrow="Impacts" title="Making an impact" description="As neurological disability rises with global aging, BRAIN Center develops neurotechnologies to restore mobility, sensation, and cognition." />

      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          <ProseSection title="An aging population">
            <p>
              Worldwide, the number of people aged 65 and above is projected to grow
              dramatically in the coming decades. In the U.S., the ratio of adults
              aged 65+ to people 20-64 will increase by roughly 80% in the next four
              decades, and life expectancy is projected to reach 84.5 years by 2050.
              By 2050, about 1.5 billion people worldwide will be 65 or older, about 1
              in 5 Americans will be 65 or older, and the U.S. will have more than
              400,000 centenarians.
            </p>
            <p>
              Medical advances of the twentieth century have contributed
              significantly to this dramatic rise in life expectancy. However, this
              increase has also triggered a shift in the leading causes of disease
              and death, emphasizing the emergence of chronic and degenerative
              diseases and the need for developing innovative neurotechnologies to
              address disabilities and health care costs.
            </p>
          </ProseSection>

          <ProseSection title="Disease and disability">
            <p>
              Many diseases and traumas can significantly decrease or remove
              mobility, such as stroke, spinal cord injury, and Parkinson&apos;s
              disease. Similarly, these and other diseases and injuries, such as
              Retinitis pigmentosa and other forms of blindness, can decrease or
              block sensation. Diseases that directly affect sensory and motor
              function also often have comorbid effects on cognition and emotion.
            </p>
            <p>
              Chronic pathologies that span the hierarchy from basic physiological
              function to thought and emotion, including hypertension,
              epilepsy, and depression, may be ameliorated through neural
              technological approaches.
            </p>
          </ProseSection>

          <ProseSection title="The Center&apos;s response">
            <p>
              The population of individuals living with disability is expanding,
              and the current medical standard of care will need to be augmented
              in order to reduce the significant impact on the national economy in
              the coming decades. Through convergent research and translation into
              practice, the BRAIN Center aims to help shape this transition toward
              more effective and sustainable neurotechnologies for
              society.
            </p>
          </ProseSection>
        </div>
      </section>
    </>
  );
}
