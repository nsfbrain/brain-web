// src/data/thrusts.ts

export type ResearchThrust = {
  slug: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  /** CSS object-position for the card crop. Omit to center; set only where a photo needs a different focal point. */
  imagePosition?: string;
};

// `as const satisfies` keeps each slug as a literal type, so ThrustSlug below
// is a union of the real slugs and a typo in labs.ts is a type error.
const thrustData = [
  {
    slug: "big-data",
    title: "Big data",
    imageSrc: "/images/thrusts/big-data.png",
    imageAlt: "Visualization representing big data in neurotechnology research.",
  },
  {
    slug: "clinical-trial",
    title: "Clinical trials",
    imageSrc: "/images/thrusts/clinical-trial.jpg",
    imageAlt: "Clinical neurotechnology trial in progress.",
  },
  {
    slug: "device-development",
    title: "Device development",
    imageSrc: "/images/thrusts/device-development.jpg",
    imageAlt: "Neurotechnology device development in a lab setting.",
  },
  {
    slug: "device-interoperability",
    title: "Device interoperability",
    imageSrc: "/images/thrusts/device-interoperability.png",
    imageAlt: "Connected neurotechnology devices demonstrating interoperability.",
  },
  {
    slug: "neuromodulation",
    title: "Neuromodulation",
    imageSrc: "/images/thrusts/neuromodulation.jpg",
    imageAlt: "Representation of neuromodulation techniques.",
  },
  {
    slug: "neural-activity-measurement",
    title: "Neural activity measurement",
    imageSrc: "/images/thrusts/neural-activity-measurement.jpg",
    imageAlt: "Visualization of neural activity measurement.",
    imagePosition: "50% 10%",
  },
  {
    slug: "neurorehabilitation-and-assistive-devices",
    title: "Neurorehabilitation and assistive devices",
    imageSrc: "/images/thrusts/neurorehab-and-assistive-devices.jpg",
    imageAlt: "Assistive devices used in neurorehabilitation.",
    imagePosition: "70% 50%",
  },
  {
    slug: "regulatory-science",
    title: "Regulatory science",
    imageSrc: "/images/thrusts/regulatory-science.jpg",
    imageAlt: "Conceptual illustration of regulatory science for neurotechnology.",
  },
  {
    slug: "neurotechnologies-for-sports",
    title: "Neurotechnologies for sports",
    imageSrc: "/images/thrusts/neurotechnologies-for-sports.jpg",
    imageAlt: "Athlete using neurotechnology in a sports context.",
  },
  {
    slug: "neurotechnologies-for-smart-factories",
    title: "Neurotechnologies for smart factories",
    imageSrc: "/images/thrusts/neurotechnologies-for-smart-factories.jpg",
    imageAlt: "Smart factory environment with neurotechnology integration.",
    imagePosition: "100% 50%",
  },
  {
    slug: "neurotechnologies-for-art",
    title: "Neurotechnologies for art",
    imageSrc: "/images/thrusts/neurotechnologies-for-art.jpg",
    imageAlt: "Artistic performance involving neurotechnology.",
    imagePosition: "28% 50%",
  },
  {
    slug: "ethical-trustworthy-artificial-intelligence",
    title: "Ethical and trustworthy artificial intelligence",
    imageSrc: "/images/thrusts/ethical-ai.png",
    imageAlt: "Abstract representation of ethical, trustworthy AI.",
    imagePosition: "85% 50%",
  },
] as const satisfies readonly ResearchThrust[];

export type ThrustSlug = (typeof thrustData)[number]["slug"];

// Widened so every entry exposes the optional imagePosition, while slugs stay checked.
export const researchThrusts: readonly (ResearchThrust & { slug: ThrustSlug })[] = thrustData;
