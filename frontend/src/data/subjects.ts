import { ALL_MODULES, QUICK_FORMULAS, STUDENT_NOTE_METADATA, TOPICS_DATA_REGISTRY } from "./curriculumData";
import type { CurriculumModule } from "./curriculumData";
import { MODULE_QUIZ_REGISTRY, type QuizQuestionItem } from "./quizDatabase";
import {
  DL_MODULES,
  DL_TOPICS_BY_SLUG,
  DL_QUIZ_REGISTRY,
  DL_COURSE_METADATA,
  DL_QUICK_FORMULAS,
} from "./dlmdaData";
import type { TopicPayload } from "@/components/topic/DualPanelViewer";

export interface SubjectInfo {
  id: string;
  slug: string;
  course_code: string;
  name: string;
  short_name: string;
  description: string;
  teaching_hours: number;
  modules_count: number;
  icon: string;
}

export const DEFAULT_SUBJECT_ID = "subj-mtip";

export const SUBJECT_CATALOG: SubjectInfo[] = [
  {
    id: "subj-mtip",
    slug: "mtip",
    course_code: "AIDS 12605.1",
    name: "Medical Text and Image Processing",
    short_name: "MTIP",
    description:
      "Radiology modalities, DICOM/PACS standards, filtering, segmentation, and 3D bioimage visualization.",
    teaching_hours: 45,
    modules_count: 6,
    icon: "Activity",
  },
  {
    id: "subj-dlmda",
    slug: "dlmda",
    course_code: "AIDS 12804.1",
    name: "Deep Learning in Medical Data Analytics",
    short_name: "DL Medical Analytics",
    description:
      "Deep learning in healthcare systems, CNN/RNN/GAN models, X-ray & MRI segmentation, EHR analytics, and smart IIoT monitoring.",
    teaching_hours: 45,
    modules_count: 6,
    icon: "Brain",
  },
];

export function getSubjectById(subjectId: string): SubjectInfo {
  return SUBJECT_CATALOG.find((s) => s.id === subjectId || s.slug === subjectId) || SUBJECT_CATALOG[0];
}

export function getModulesForSubject(subjectId: string): CurriculumModule[] {
  if (subjectId === "subj-dlmda" || subjectId === "dlmda") {
    return DL_MODULES;
  }
  return ALL_MODULES;
}

export function getCourseMetadataForSubject(subjectId: string) {
  if (subjectId === "subj-dlmda" || subjectId === "dlmda") {
    return DL_COURSE_METADATA;
  }
  return {
    ...STUDENT_NOTE_METADATA,
    subject_id: "subj-mtip",
    official_eqb_published: true,
    official_eqb_empty_message: "",
  };
}

export function getQuickFormulasForSubject(subjectId: string) {
  if (subjectId === "subj-dlmda" || subjectId === "dlmda") {
    return DL_QUICK_FORMULAS;
  }
  return QUICK_FORMULAS;
}

export function getTopicBySlugForSubject(slug: string, subjectId?: string): TopicPayload | null {
  if (DL_TOPICS_BY_SLUG[slug]) {
    return DL_TOPICS_BY_SLUG[slug];
  }
  if (subjectId === "subj-dlmda") {
    return DL_TOPICS_BY_SLUG[slug] || null;
  }
  return TOPICS_DATA_REGISTRY[slug] || null;
}

export function getQuizForModuleAndSubject(moduleId: string, subjectId?: string): QuizQuestionItem[] {
  if (moduleId.startsWith("dl-mod-") || subjectId === "subj-dlmda") {
    return DL_QUIZ_REGISTRY[moduleId] || DL_QUIZ_REGISTRY["dl-mod-1"] || [];
  }
  return MODULE_QUIZ_REGISTRY[moduleId] || MODULE_QUIZ_REGISTRY["mod-1"] || [];
}
