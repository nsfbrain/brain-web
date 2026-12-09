// src/data/labs.ts
import type { ThrustSlug } from "./thrusts";

export type Lab = {
  name: string;
  thrusts: ThrustSlug[];
};

export type SiteLabs = {
  /** Matches a `Site.id` in sites.ts, which supplies the name and logo. */
  siteId: string;
  labs: Lab[];
};

// Partial lists, extend as labs are transcribed from the old site.
// A lab with an empty `thrusts` array is shown with no checkmarks.
export const siteLabs: SiteLabs[] = [
  {
    siteId: "uh",
    labs: [
      {
        name: "Biomedical Imaging",
        thrusts: ["big-data", "neural-activity-measurement"],
      },
      {
        name: "Center for Neuromotor and Biomechanics Research (CNBR)",
        thrusts: [
          "big-data",
          "neuromodulation",
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
        ],
      },
      {
        name: "Computational Medicine Laboratory",
        thrusts: [
          "neural-activity-measurement",
          "clinical-trial",
          "device-development",
        ],
      },
      {
        name: "Noninvasive BMI Systems",
        thrusts: [
          "big-data",
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
          "clinical-trial",
        ],
      },
      {
        name: "Neuroaesthetics Laboratory",
        thrusts: [
          "neurotechnologies-for-art",
          "ethical-trustworthy-artificial-intelligence",
        ],
      },
      {
        name: "Neurorobotics Laboratory",
        thrusts: [
          "neurorehabilitation-and-assistive-devices",
          "neurotechnologies-for-smart-factories",
        ],
      },
    ],
  },
  {
    siteId: "asu",
    labs: [
      { name: "BioElectrical Systems and Technology (BEST)", thrusts: [] },
      {
        name: "Center for Adaptive Neural Systems",
        thrusts: [
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
        ],
      },
      {
        name: "Motor Rehabilitation and Learning Laboratory",
        thrusts: [
          "neuromodulation",
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
        ],
      },
      {
        name: "Neural Microsystem",
        thrusts: ["neural-activity-measurement", "device-development"],
      },
      {
        name: "Neural Plasticity and Neurorehabilitation",
        thrusts: ["neurorehabilitation-and-assistive-devices", "clinical-trial"],
      },
      { name: "Visuomotor Learning", thrusts: ["neural-activity-measurement"] },
    ],
  },
  {
    siteId: "umh",
    labs: [
      { name: "Behavior Analysis", thrusts: [] },
      {
        name: "Brain-Machine Interface Systems",
        thrusts: [
          "big-data",
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
        ],
      },
      {
        name: "Group of Design and Development of Bioactive Molecules",
        thrusts: ["device-development"],
      },
      {
        name: "Motor Control and Learning",
        thrusts: [
          "neuromodulation",
          "neurorehabilitation-and-assistive-devices",
          "neural-activity-measurement",
        ],
      },
      { name: "Ocular Neurobiology Group", thrusts: ["clinical-trial"] },
    ],
  },
];
