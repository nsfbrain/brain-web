// src/data/thrusts.ts

export type ResearchThrust = {
  slug: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  /** CSS object-position for the square card crop. Only matters for non-square photos. */
  imagePosition: string;
};

// `as const satisfies` keeps each slug as a literal type, so ThrustSlug below
// is a union of the real slugs and a typo in labs.ts is a type error.
export const researchThrusts = [
  {
    slug: "big-data",
    title: "Big Data",
    imageSrc: "/images/thrusts/big-data.png",
    imageAlt: "Visualization representing big data in neurotechnology research.",
    imagePosition: "50% 50%",
  },
  {
    slug: "clinical-trial",
    title: "Clinical Trials",
    imageSrc: "/images/thrusts/clinical-trial.jpg",
    imageAlt: "Clinical neurotechnology trial in progress.",
    imagePosition: "50% 50%",
  },
  {
    slug: "device-development",
    title: "Device Development",
    imageSrc: "/images/thrusts/device-development.jpg",
    imageAlt: "Neurotechnology device development in a lab setting.",
    imagePosition: "50% 50%",
  },
  {
    slug: "device-interoperability",
    title: "Device Interoperability",
    imageSrc: "/images/thrusts/device-interoperability.png",
    imageAlt: "Connected neurotechnology devices demonstrating interoperability.",
    imagePosition: "50% 50%",
  },
  {
    slug: "neuromodulation",
    title: "Neuromodulation",
    imageSrc: "/images/thrusts/neuromodulation.jpg",
    imageAlt: "Representation of neuromodulation techniques.",
    imagePosition: "50% 50%",
  },
  {
    slug: "neural-activity-measurement",
    title: "Neural Activity Measurement",
    imageSrc: "/images/thrusts/neural-activity-measurement.jpg",
    imageAlt: "Visualization of neural activity measurement.",
    imagePosition: "50% 10%",
  },
  {
    slug: "neurorehabilitation-and-assistive-devices",
    title: "Neurorehabilitation and Assistive Devices",
    imageSrc: "/images/thrusts/neurorehab-and-assistive-devices.jpg",
    imageAlt: "Assistive devices used in neurorehabilitation.",
    imagePosition: "70% 50%",
  },
  {
    slug: "regulatory-science",
    title: "Regulatory Science",
    imageSrc: "/images/thrusts/regulatory-science.jpg",
    imageAlt: "Conceptual illustration of regulatory science for neurotechnology.",
    imagePosition: "50% 50%",
  },
  {
    slug: "neurotechnologies-for-sports",
    title: "Neurotechnologies for Sports",
    imageSrc: "/images/thrusts/neurotechnologies-for-sports.jpg",
    imageAlt: "Athlete using neurotechnology in a sports context.",
    imagePosition: "50% 50%",
  },
  {
    slug: "neurotechnologies-for-smart-factories",
    title: "Neurotechnologies for Smart Factories",
    imageSrc: "/images/thrusts/neurotechnologies-for-smart-factories.jpg",
    imageAlt: "Smart factory environment with neurotechnology integration.",
    imagePosition: "100% 50%",
  },
  {
    slug: "neurotechnologies-for-art",
    title: "Neurotechnologies for Art",
    imageSrc: "/images/thrusts/neurotechnologies-for-art.jpg",
    imageAlt: "Artistic performance involving neurotechnology.",
    imagePosition: "28% 50%",
  },
  {
    slug: "ethical-trustworthy-artificial-intelligence",
    title: "Ethical and Trustworthy Artificial Intelligence",
    imageSrc: "/images/thrusts/ethical-ai.png",
    imageAlt: "Abstract representation of ethical, trustworthy AI.",
    imagePosition: "85% 50%",
  },
] as const satisfies readonly ResearchThrust[];

export type ThrustSlug = (typeof researchThrusts)[number]["slug"];
