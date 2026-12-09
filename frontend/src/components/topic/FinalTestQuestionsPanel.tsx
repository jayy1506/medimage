"use client";

import React, { useState, useMemo } from "react";
import { FileText, Sparkles, Filter, ChevronDown, ChevronUp } from "lucide-react";
import {
  FinalTestQuestion,
  getFinalTestQuestionsByTopic,
  getFinalTestQuestionsByModule,
} from "@/data/finalTestQuestions";
import { useLexiChat } from "@/context/LexiChatContext";
import { useSubject } from "@/context/SubjectContext";
import { RichContentRenderer } from "@/components/ui/RichContentRenderer";

interface FinalTestQuestionsPanelProps {
  moduleId: string;
  topicSlug?: string;
  topicTitle?: string;
  showTopicFilter?: boolean;
}

const TYPE_LABELS: Record<FinalTestQuestion["question_type"], string> = {
  BAQ: "Brief Answer",
  SAQ: "Short Answer",
  LAQ: "Long Answer",
};

export function FinalTestQuestionsPanel({
  moduleId,
  topicSlug,
  showTopicFilter = false,
}: FinalTestQuestionsPanelProps) {
  const { openChat, sendMessage, isStreaming } = useLexiChat();
  const { setActiveSubjectId } = useSubject();
  const [marksFilter, setMarksFilter] = useState<number | "all">("all");
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const toggleAnswer = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const baseQuestions = useMemo(() => {
    if (topicSlug) {
      return getFinalTestQuestionsByTopic(moduleId, topicSlug);
    }
    return getFinalTestQuestionsByModule(moduleId);
  }, [moduleId, topicSlug]);

  const topicOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const q of baseQuestions) {
      if (!map.has(q.topicSlug)) {
        map.set(q.topicSlug, q.topicTitle);
      }
    }
    return Array.from(map.entries()).map(([slug, title]) => ({ slug, title }));
  }, [baseQuestions]);

  const filteredQuestions = useMemo(() => {
    return baseQuestions.filter((q) => {
      if (marksFilter !== "all" && q.marks !== marksFilter) return false;
      if (showTopicFilter && selectedTopicSlug !== "all" && q.topicSlug !== selectedTopicSlug) {
        return false;
      }
      return true;
    });
  }, [baseQuestions, marksFilter, showTopicFilter, selectedTopicSlug]);

  if (baseQuestions.length === 0) return null;

  const handleAskLexi = (q: FinalTestQuestion) => {
    if (isStreaming) return;
    const isDl = q.moduleId.startsWith("dl-mod-");
    const isAin = q.moduleId.startsWith("ain-mod-");
    if (isDl) {
      setActiveSubjectId("subj-dlmda");
    } else if (isAin) {
      setActiveSubjectId("subj-ain");
    }
    openChat();
    sendMessage(
      isDl || isAin
        ? `${q.question_text} (${q.marks} Marks)`
        : `Provide a clear, structured ${q.marks}-mark exam model answer for this Final Test Question (${q.topicTitle}):\n\n"${q.question_text}"`,
      isDl
        ? {
            subjectId: "subj-dlmda",
            subjectName: "Deep Learning in Medical Data Analytics",
            eqbContext: {
              subjectId: "subj-dlmda",
              subjectCode: "AIDS 12804.1",
              subjectName: "Deep Learning in Medical Data Analytics",
              moduleId: q.moduleId,
              topicSlug: q.topicSlug,
              topicTitle: q.topicTitle,
              questionId: q.id,
              marks: q.marks,
              questionType: q.question_type,
              requestSource: "EQB Model Answer",
              responseMode: "Examination Answer",
            },
          }
        : isAin
        ? {
            subjectId: "subj-ain",
            subjectName: "AI for Neurology",
            eqbContext: {
              subjectId: "subj-ain",
              subjectCode: "CSME 15809.1",
              subjectName: "AI for Neurology",
              moduleId: q.moduleId,
              topicSlug: q.topicSlug,
              topicTitle: q.topicTitle,
              questionId: q.id,
              marks: q.marks,
              questionType: q.question_type,
              requestSource: "EQB Model Answer",
              responseMode: "Examination Answer",
            },
          }
        : undefined
    );
  };

  return (
    <section
      id="final-test-questions"
      className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-adani-navy text-white flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Final Test Questions ({filteredQuestions.length})
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              Module-sorted examination questions with mark weightage and AI model-answer guidance
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showTopicFilter && topicOptions.length > 1 && (
            <select
              value={selectedTopicSlug}
              onChange={(e) => setSelectedTopicSlug(e.target.value)}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-adani-cyan max-w-[220px]"
              aria-label="Filter by topic"
            >
              <option value="all">All Topics ({baseQuestions.length})</option>
              {topicOptions.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.title}
                </option>
              ))}
            </select>
          )}

          <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
            <Filter className="w-3 h-3 text-slate-400 ml-1.5 mr-0.5" />
            {(["all", 2, 4, 10] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                  marksFilter === m
                    ? "bg-adani-navy text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {m === "all" ? "All" : `${m}M`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {filteredQuestions.map((q, idx) => {
          const isExpanded = expandedIds.has(q.id);
          return (
            <div key={q.id} className="p-4 sm:px-5 space-y-3 hover:bg-slate-50/70 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      Q{q.serial_no || idx + 1}.
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        q.marks === 10
                          ? "bg-purple-50 text-adani-purple border-purple-200"
                          : q.marks === 4
                            ? "bg-sky-50 text-adani-cyan border-sky-200"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {q.marks} Marks • {TYPE_LABELS[q.question_type]}
                    </span>
                    {showTopicFilter && (
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {q.topicTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {q.question_text}
                  </p>
                </div>

                {q.model_answer ? (
                  <button
                    type="button"
                    onClick={() => toggleAnswer(q.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-adani-purple bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors self-start flex-shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Model Answer</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleAskLexi(q)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-adani-purple bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors self-start flex-shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Model Answer
                  </button>
                )}
              </div>

              {q.model_answer && isExpanded && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-adani-purple">
                      {q.answer_source || "GyaanLab Academic Model Answer"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAskLexi(q)}
                      className="text-[11px] font-bold text-adani-cyan hover:underline inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" /> Ask Lexi for Follow-up
                    </button>
                  </div>
                  <div className="text-slate-700 leading-relaxed">
                    <RichContentRenderer content={q.model_answer} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
