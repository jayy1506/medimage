// Scalable Practical Learning Hub subject registry built on top of SUBJECT_CATALOG & lab registries.
import { SUBJECT_CATALOG, type SubjectInfo } from "./subjects";
import { DLMDA_LAB_CATEGORIES, DLMDA_VIRTUAL_LABS } from "./dlmdaLabsData";
import { DL_PRACTICALS } from "./dlmdaData";
import { AIN_VIRTUAL_LABS, AIN_PLAYGROUNDS } from "./ainLabsData";

export interface PracticalSubjectConfig {
  subjectId: string;
  abbreviation: string;
  fullName: string;
  courseCode: string;
  description: string;
  illustration: string;
  illustrationAlt: string;
  enterRoute: string;
  virtualLabRoute: string;
  playgroundRoute: string;
  badgeClasses: string;
  accentBorderClasses: string;
  buttonClasses: string;
  metrics: {
    virtualLabsCount: number;
    virtualLabsLabel: string;
    experimentsCount: number;
    experimentsLabel: string;
    categoriesCount?: number;
  };
}

// MTIP original catalog count: 9 interactive clinical labs/workstations in PLAYGROUNDS_CATALOG
export const MTIP_ORIGINAL_VIRTUAL_LABS_COUNT = 6; // Windowing, Convolution, Fourier, DICOM, Segmentation, Pipeline
export const MTIP_ORIGINAL_PLAYGROUNDS_COUNT = 3;   // Clinical Missions, Mini-Games Studio, Plus 6 workstations = 9 total

export const PRACTICAL_HUB_REGISTRY: PracticalSubjectConfig[] = [
  {
    subjectId: "subj-mtip",
    abbreviation: "MTIP",
    fullName: "Medical Text & Image Processing",
    courseCode: "AIDS 12605.1",
    description:
      "Explore medical imaging fundamentals, image processing techniques, clinical imaging simulations and practical coding experiments.",
    illustration: "/diagrams/dlmda/mri-sequences-segmentation.svg",
    illustrationAlt: "Medical imaging pixel processing and radiological workstation schematic",
    enterRoute: "/playground?subject=subj-mtip",
    virtualLabRoute: "/playground?subject=subj-mtip",
    playgroundRoute: "/playground/missions",
    badgeClasses: "bg-sky-100 text-adani-navy border-sky-200",
    accentBorderClasses: "border-slate-200 hover:border-adani-cyan focus-within:ring-adani-cyan",
    buttonClasses: "bg-adani-navy hover:bg-slate-800 text-white",
    metrics: {
      virtualLabsCount: MTIP_ORIGINAL_VIRTUAL_LABS_COUNT,
      virtualLabsLabel: "Clinical Workstations",
      experimentsCount: MTIP_ORIGINAL_PLAYGROUNDS_COUNT,
      experimentsLabel: "Interactive Studios & Missions",
    },
  },
  {
    subjectId: "subj-dlmda",
    abbreviation: "DLMDA",
    fullName: "Deep Learning in Medical Data Analytics",
    courseCode: "AIDS 12804.1",
    description:
      "Explore neural networks, medical AI, MRI segmentation, electronic health records and intelligent healthcare monitoring.",
    illustration: "/diagrams/dlmda/deep-neural-network.svg",
    illustrationAlt: "Neural network architecture and healthcare AI research schematic",
    enterRoute: "/playground?subject=subj-dlmda",
    virtualLabRoute: "/playground/dl-labs",
    playgroundRoute: "/playground/dl-experiments",
    badgeClasses: "bg-purple-100 text-adani-purple border-purple-200",
    accentBorderClasses: "border-slate-200 hover:border-adani-purple focus-within:ring-adani-purple",
    buttonClasses: "bg-adani-purple hover:bg-purple-900 text-white",
    metrics: {
      virtualLabsCount: DLMDA_VIRTUAL_LABS.length,
      virtualLabsLabel: "Virtual Labs",
      experimentsCount: DL_PRACTICALS.length,
      experimentsLabel: "Playground Experiments",
      categoriesCount: DLMDA_LAB_CATEGORIES.length,
    },
  },
  {
    subjectId: "subj-ain",
    abbreviation: "AIN",
    fullName: "AI for Neurology",
    courseCode: "CSME 15809.1",
    description:
      "Explore stroke triage, Alzheimer's & Parkinson's analytics, EEG seizure detection, MRI tumor segmentation, XAI, and clinical fairness.",
    illustration: "/diagrams/ain/brain-anatomy-lobes.svg",
    illustrationAlt: "AI for Neurology brain imaging, EEG and clinical AI schematic",
    enterRoute: "/playground/ain-labs",
    virtualLabRoute: "/playground/ain-labs",
    playgroundRoute: "/playground/ain-playgrounds",
    badgeClasses: "bg-indigo-100 text-indigo-800 border-indigo-200",
    accentBorderClasses: "border-slate-200 hover:border-indigo-500 focus-within:ring-indigo-500",
    buttonClasses: "bg-indigo-600 hover:bg-indigo-700 text-white",
    metrics: {
      virtualLabsCount: AIN_VIRTUAL_LABS.length,
      virtualLabsLabel: "Virtual Labs",
      experimentsCount: AIN_PLAYGROUNDS.length,
      experimentsLabel: "Interactive Playgrounds",
    },
  },
];

export function getPracticalSubjectsWithAccess(authorizedSubjects: SubjectInfo[]) {
  const authIds = new Set(authorizedSubjects.map((s) => s.id));
  return PRACTICAL_HUB_REGISTRY.map((cfg) => {
    const catalogMatch = SUBJECT_CATALOG.find((s) => s.id === cfg.subjectId);
    return {
      ...cfg,
      isAuthorized: authIds.has(cfg.subjectId),
      catalog: catalogMatch,
    };
  });
}
