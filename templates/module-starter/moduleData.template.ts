import type { CurriculumModule, TopicPayload } from "@/data/curriculumData";
import type { QuizQuestionItem } from "@/data/quizDatabase";
import type { TopicVideoItem } from "@/data/topicVideos";

/**
 * 1. Module Metadata (register in ALL_MODULES in frontend/src/data/curriculumData.ts)
 */
export const STARTER_MODULE: CurriculumModule = {
  id: "mod-template",
  module_number: 99,
  title: "Sample Academic Module",
  description: "Template module demonstrating GyaanLab theory, math, diagram, and quiz structure.",
  theory_hours: 6,
  co_tags: ["CO1"],
  topics_count: 1,
  completed_topics_count: 0,
  topics: [
    {
      id: "m99-1",
      slug: "m99-t1-sample-topic",
      title: "1. Sample Topic Title",
      order_index: 1,
      co_tags: ["CO1"],
      read_time_minutes: 15,
      is_completed: false,
    },
  ],
};

/**
 * 2. Full Topic Payload (register in TOPICS_DATA_REGISTRY in frontend/src/data/curriculumData.ts)
 */
export const STARTER_TOPIC_DATA: Record<string, TopicPayload> = {
  "m99-t1-sample-topic": {
    id: "m99-1",
    slug: "m99-t1-sample-topic",
    title: "1. Sample Topic Title",
    order_index: 1,
    co_tags: ["CO1"],
    read_time_minutes: 15,
    is_completed: false,
    module: {
      id: "mod-template",
      module_number: 99,
      title: "Sample Academic Module",
    },
    sections: [
      {
        id: "m99-t1-s1",
        section_number: 1,
        section_type: "overview",
        title: "Core Concept & Mathematical Formulation",
        content_markdown:
          "Write clear, exam-oriented markdown explanations here. Use `$...$` for inline math and `$$...$$` for display equations.",
        formula_latex: "I = I_0 e^{-\\mu x}",
        order_index: 1,
      },
    ],
    diagrams: [
      {
        id: "m99-t1-d1",
        title: "Sample Processing Pipeline",
        diagram_type: "mermaid",
        code_or_markup: `flowchart LR
  Input["Raw Input Signal"] --> Process["Filtering / Transform"]
  Process --> Output["Diagnostic Output"]`,
        interactive_node_map: {
          Input: "m99-t1-s1",
          Process: "m99-t1-s1",
        },
      },
    ],
  },
};

/**
 * 3. Quiz Questions (register in MODULE_QUIZ_REGISTRY in frontend/src/data/quizDatabase.ts)
 */
export const STARTER_QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: "m99-q1",
    co_tag: "CO1",
    question_text: "Sample question: which equation models exponential attenuation?",
    options: [
      { id: "A", text: "I = I0 * exp(-mu * x)" },
      { id: "B", text: "V = I * R" },
      { id: "C", text: "F = m * a" },
      { id: "D", text: "E = m * c^2" },
    ],
    correct_option_id: "A",
    explanation: "The Beer-Lambert Law describes exponential attenuation as I = I0 * exp(-mu * x).",
  },
];

/**
 * 4. Optional Video Lecture (register in TOPIC_VIDEOS_REGISTRY in frontend/src/data/topicVideos.ts)
 */
export const STARTER_TOPIC_VIDEOS: Record<string, TopicVideoItem[]> = {
  "m99-t1-sample-topic": [
    // { id: "m99-t1-v1", url: "https://youtu.be/VIDEO_ID", title: "Module 99 • Topic 1" },
  ],
};
