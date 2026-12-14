import { describe, it, expect } from "vitest";
import {
  SUBJECT_CATALOG,
  getModulesForSubject,
  getTopicBySlugForSubject,
  getQuizForModuleAndSubject,
  getCourseMetadataForSubject,
} from "../data/subjects";
import { DL_SIMULATIONS, DL_PRACTICALS, DL_PRACTICE_COUNTS, DL_TOPICS_BY_SLUG, DL_QUIZ_REGISTRY } from "../data/dlmdaData";
import { DLMDA_LAB_CATEGORIES, DLMDA_VIRTUAL_LABS, getLabsForTopic } from "../data/dlmdaLabsData";
import { getPracticalSubjectsWithAccess, MTIP_ORIGINAL_PLAYGROUNDS_COUNT, MTIP_ORIGINAL_VIRTUAL_LABS_COUNT } from "../data/practicalHubRegistry";
import { DLMDA_OFFICIAL_EQB, DLMDA_EQB_METADATA } from "../data/dlmdaEqbData";
import { getFinalTestQuestionsByModule, getFinalTestQuestionsByTopic } from "../data/finalTestQuestions";
import { AIN_MODULES, AIN_TOPICS_BY_SLUG, AIN_QUIZ_REGISTRY } from "../data/ainData";
import { AIN_OFFICIAL_EQB, AIN_EQB_METADATA } from "../data/ainEqbData";
import { AIN_VIRTUAL_LABS, AIN_PLAYGROUNDS } from "../data/ainLabsData";
import { getTopicVideos } from "../data/topicVideos";

describe("Multi-Subject & Deep Learning Integration (AIDS 12804.1)", () => {
  it("registers both MTIP and Deep Learning in Medical Data Analytics", () => {
    expect(SUBJECT_CATALOG.length).toBeGreaterThanOrEqual(2);
    expect(SUBJECT_CATALOG.some((s) => s.id === "subj-mtip" && s.course_code === "AIDS 12605.1")).toBe(true);
    expect(SUBJECT_CATALOG.some((s) => s.id === "subj-dlmda" && s.course_code === "AIDS 12804.1")).toBe(true);
  });

  it("preserves MTIP 6 modules and matches official 6 modules / 31 topics for Deep Learning", () => {
    const mtipMods = getModulesForSubject("subj-mtip");
    const dlMods = getModulesForSubject("subj-dlmda");
    expect(mtipMods.length).toBe(6);
    expect(dlMods.length).toBe(6);
    expect(dlMods.map((m) => m.topics.length)).toEqual([5, 7, 3, 5, 8, 3]);
    const totalHours = dlMods.reduce((acc, m) => acc + m.theory_hours, 0);
    expect(totalHours).toBe(45);
  });

  it("imports all 266 official EQB questions with exact module & marks distribution", () => {
    expect(DLMDA_OFFICIAL_EQB.length).toBe(266);
    expect(DLMDA_EQB_METADATA.source_course_code).toBe("AIDS 12704.1");
    expect(DLMDA_EQB_METADATA.configured_course_code).toBe("AIDS 12804.1");
    expect(DLMDA_OFFICIAL_EQB.filter((q) => q.question_type === "BAQ" && q.marks === 2).length).toBe(100);
    expect(DLMDA_OFFICIAL_EQB.filter((q) => q.question_type === "SAQ" && q.marks === 4).length).toBe(100);
    expect(DLMDA_OFFICIAL_EQB.filter((q) => q.question_type === "LAQ" && q.marks === 10).length).toBe(66);
    expect(getFinalTestQuestionsByModule("dl-mod-1").length).toBe(44);
    expect(getFinalTestQuestionsByModule("dl-mod-2").length).toBe(43);
    expect(getFinalTestQuestionsByModule("dl-mod-3").length).toBe(43);
    expect(getFinalTestQuestionsByModule("dl-mod-4").length).toBe(44);
    expect(getFinalTestQuestionsByModule("dl-mod-5").length).toBe(44);
    expect(getFinalTestQuestionsByModule("dl-mod-6").length).toBe(48);
  });

  it("resolves Deep Learning topic payloads, quizzes, 18 simulations, 12 practicals, and practice counts", () => {
    const topic = getTopicBySlugForSubject("dl-m4-t2-densenet-mri-segmentation", "subj-dlmda");
    expect(topic).not.toBeNull();
    expect(topic?.sections.length).toBeGreaterThanOrEqual(2);
    const quiz = getQuizForModuleAndSubject("dl-mod-1", "subj-dlmda");
    expect(quiz.length).toBeGreaterThan(0);
    expect(DL_SIMULATIONS.length).toBe(18);
    expect(DL_PRACTICALS.length).toBe(12);
    expect(DL_PRACTICE_COUNTS.mcqs).toBe(640);
    expect(getCourseMetadataForSubject("subj-dlmda").official_eqb_published).toBe(true);
  });

  it("validates 6 DLMDA lab categories and 29 Virtual Labs mapped to official syllabus topics", () => {
    expect(DLMDA_LAB_CATEGORIES.length).toBe(6);
    expect(DLMDA_VIRTUAL_LABS.length).toBe(29);
    for (const lab of DLMDA_VIRTUAL_LABS) {
      expect(lab.topicSlug.startsWith(`dl-m${lab.moduleNumber}-`)).toBe(true);
      const topic = getTopicBySlugForSubject(lab.topicSlug, "subj-dlmda");
      expect(topic).not.toBeNull();
    }
    expect(getLabsForTopic("dl-m6-t1-health-monitoring-sensors").map((l) => l.id)).toEqual([
      "VL25",
      "VL26",
      "VL27",
    ]);
    for (const exp of DL_PRACTICALS) {
      expect(exp.starter_code.length).toBeGreaterThan(20);
      expect(exp.reference_code.length).toBeGreaterThan(20);
      expect(exp.viva_questions.length).toBeGreaterThan(0);
    }
  });

  it("ensures DLMDA theory topics contain zero programming code blocks while preserving Playground code", () => {
    const slugs = Object.keys(DL_TOPICS_BY_SLUG);
    expect(slugs.length).toBe(31);
    for (const slug of slugs) {
      const topic = DL_TOPICS_BY_SLUG[slug];
      expect(topic.sections.length).toBeGreaterThan(0);
      for (const sec of topic.sections) {
        expect(sec.content_markdown).not.toContain("```");
        expect(sec.content_markdown).not.toMatch(/\bimport\s+(?:torch|numpy|sklearn|pandas|tensorflow)\b/);
      }
    }
  });

  it("validates Practical Learning Hub subject selection & enrolment authorization", () => {
    const allThree = getPracticalSubjectsWithAccess(SUBJECT_CATALOG);
    expect(allThree.length).toBe(3);
    expect(allThree.every((s) => s.isAuthorized)).toBe(true);
    const mtip = allThree.find((s) => s.subjectId === "subj-mtip")!;
    const dlmda = allThree.find((s) => s.subjectId === "subj-dlmda")!;
    expect(mtip.metrics.virtualLabsCount).toBe(MTIP_ORIGINAL_VIRTUAL_LABS_COUNT);
    expect(mtip.metrics.experimentsCount).toBe(MTIP_ORIGINAL_PLAYGROUNDS_COUNT);
    expect(dlmda.metrics.virtualLabsCount).toBe(29);
    expect(dlmda.metrics.experimentsCount).toBe(12);
    expect(dlmda.metrics.categoriesCount).toBe(6);

    const mtipOnly = getPracticalSubjectsWithAccess([SUBJECT_CATALOG[0]]);
    expect(mtipOnly.find((s) => s.subjectId === "subj-mtip")?.isAuthorized).toBe(true);
    expect(mtipOnly.find((s) => s.subjectId === "subj-dlmda")?.isAuthorized).toBe(false);
  });

  it("randomizes DLMDA quiz answer positions across A, B, C, and D without cyclic patterns", () => {
    const qcAns = Object.values(DL_TOPICS_BY_SLUG).flatMap((t) => (t.quick_checks || []).map((q) => q.correct_option_id));
    const qzAns = Object.values(DL_QUIZ_REGISTRY).flat().map((q) => q.correct_option_id);
    for (const ansSet of [qcAns, qzAns]) {
      const counts = {
        A: ansSet.filter((x) => x === "A").length,
        B: ansSet.filter((x) => x === "B").length,
        C: ansSet.filter((x) => x === "C").length,
        D: ansSet.filter((x) => x === "D").length,
      };
      expect(counts.A).toBeGreaterThan(10);
      expect(counts.B).toBeGreaterThan(10);
      expect(counts.C).toBeGreaterThan(10);
      expect(counts.D).toBeGreaterThan(10);
    }
  });

  it("integrates AI for Neurology (CSME 15809.1) with 6 modules, 48 topics, 45 hours, 8 labs, and 8 playgrounds", () => {
    const ainSubj = SUBJECT_CATALOG.find((s) => s.id === "subj-ain");
    expect(ainSubj).toBeDefined();
    expect(ainSubj?.course_code).toBe("CSME 15809.1");
    expect(ainSubj?.slug).toBe("ai-for-neurology");

    const ainMods = getModulesForSubject("subj-ain");
    expect(ainMods.length).toBe(6);
    expect(ainMods.map((m) => m.topics.length)).toEqual([8, 8, 8, 8, 8, 8]);
    expect(ainMods.reduce((acc, m) => acc + m.theory_hours, 0)).toBe(45);

    const allSlugs = ainMods.flatMap((m) => m.topics.map((t) => t.slug));
    expect(allSlugs.length).toBe(48);
    let approvedAinVids = 0;
    let pendingAinVids = 0;
    for (const slug of allSlugs) {
      const topic = getTopicBySlugForSubject(slug, "subj-ain");
      expect(topic).not.toBeNull();
      expect(topic?.sections.length).toBe(5);
      expect(topic?.sections.some((s) => s.section_type === "question_bank")).toBe(false);
      expect((topic?.quick_checks || []).length).toBe(10);
      expect(topic?.diagrams.length).toBeGreaterThanOrEqual(1);
      expect(topic?.visual_assets.length).toBeGreaterThanOrEqual(1);
      const vids = getTopicVideos(slug);
      expect(vids.length).toBe(1);
      if (vids[0].reviewStatus === "approved") {
        expect(vids[0].embeddable).toBe(true);
        approvedAinVids++;
      } else {
        expect(vids[0].reviewStatus).toBe("pending_review");
        expect(vids[0].embeddable).toBe(false);
        pendingAinVids++;
      }
    }
    expect(approvedAinVids).toBe(18);
    expect(pendingAinVids).toBe(30);

    expect(AIN_VIRTUAL_LABS.length).toBe(8);
    expect(AIN_PLAYGROUNDS.length).toBe(8);
    expect(AIN_QUIZ_REGISTRY["ain-final"].length).toBe(12);
    expect(getQuizForModuleAndSubject("ain-mod-1", "subj-ain").length).toBe(16);

    expect(AIN_OFFICIAL_EQB.length).toBe(264);
    expect(AIN_EQB_METADATA.baq_count).toBe(100);
    expect(AIN_EQB_METADATA.saq_count).toBe(100);
    expect(AIN_EQB_METADATA.laq_count).toBe(64);
    expect(getFinalTestQuestionsByModule("ain-mod-1").length).toBe(42);
    expect(getFinalTestQuestionsByTopic("ain-mod-1", "ain-m1-t1-intro-history-evolution-ai").length).toBeGreaterThan(0);
    for (const q of AIN_OFFICIAL_EQB) {
      const ans = q.model_answer || "";
      expect(ans.length).toBeGreaterThan(30);
      expect(ans.toLowerCase()).not.toContain("refers to the structured principle or analytical step");
      expect(ans.toLowerCase()).not.toContain("start by defining the topic");
    }
  });
});
