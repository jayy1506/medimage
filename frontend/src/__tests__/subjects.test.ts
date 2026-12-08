import { describe, it, expect } from "vitest";
import {
  SUBJECT_CATALOG,
  getModulesForSubject,
  getTopicBySlugForSubject,
  getQuizForModuleAndSubject,
  getCourseMetadataForSubject,
} from "../data/subjects";
import { DL_SIMULATIONS, DL_PRACTICALS, DL_PRACTICE_COUNTS } from "../data/dlmdaData";

describe("Multi-Subject & Deep Learning Integration (AIDS 12804.1)", () => {
  it("registers both MTIP and Deep Learning in Medical Data Analytics", () => {
    expect(SUBJECT_CATALOG.length).toBeGreaterThanOrEqual(2);
    expect(SUBJECT_CATALOG.some((s) => s.id === "subj-mtip" && s.course_code === "AIDS 12605.1")).toBe(true);
    expect(SUBJECT_CATALOG.some((s) => s.id === "subj-dlmda" && s.course_code === "AIDS 12804.1")).toBe(true);
  });

  it("preserves MTIP 6 modules and provides 6 modules / 64 lessons for Deep Learning", () => {
    const mtipMods = getModulesForSubject("subj-mtip");
    const dlMods = getModulesForSubject("subj-dlmda");
    expect(mtipMods.length).toBe(6);
    expect(dlMods.length).toBe(6);
    const dlLessonCount = dlMods.reduce((acc, m) => acc + m.topics.length, 0);
    expect(dlLessonCount).toBe(64);
  });

  it("resolves Deep Learning topic payloads, quizzes, 18 simulations, 12 practicals, and practice counts", () => {
    const topic = getTopicBySlugForSubject("dl-m4-l06-densenet-mri-segmentation", "subj-dlmda");
    expect(topic).not.toBeNull();
    expect(topic?.sections.length).toBeGreaterThanOrEqual(3);
    const quiz = getQuizForModuleAndSubject("dl-mod-1", "subj-dlmda");
    expect(quiz.length).toBeGreaterThan(0);
    expect(DL_SIMULATIONS.length).toBe(18);
    expect(DL_PRACTICALS.length).toBe(12);
    expect(DL_PRACTICE_COUNTS.mcqs).toBe(640);
  });

  it("keeps Official EQB unpublished for Deep Learning with the required empty-state message", () => {
    const meta = getCourseMetadataForSubject("subj-dlmda");
    expect(meta.official_eqb_published).toBe(false);
    expect(meta.official_eqb_empty_message).toBe("Official EQB has not been published for this subject yet.");
  });
});
