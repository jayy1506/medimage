"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  Award, 
  Clock, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  AlertTriangle,
  HelpCircle
} from "lucide-react";
import { UserNav } from "@/components/UserNav";
import { BrandLogo } from "@/components/BrandLogo";
import { useProgress } from "@/context/ProgressContext";
import { MODULE_QUIZ_REGISTRY, QuizQuestionItem } from "@/data/quizDatabase";
import { ALL_MODULES } from "@/data/curriculumData";
import { DL_MODULES, DL_QUIZ_REGISTRY } from "@/data/dlmdaData";
import { AIN_MODULES, AIN_QUIZ_REGISTRY } from "@/data/ainData";
import { FinalTestQuestionsPanel } from "@/components/topic/FinalTestQuestionsPanel";
import { getFinalTestQuestionsByModule } from "@/data/finalTestQuestions";

function shuffleQuestionOptions(questions: QuizQuestionItem[]): QuizQuestionItem[] {
  return questions.map((q) => {
    const opts = [...q.options];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return { ...q, options: opts };
  });
}

export default function ModuleQuizPage() {
  const params = useParams<{ moduleId: string }>();
  const moduleId = params?.moduleId || "mod-1";
  const { recordAssessmentScore, moduleScores } = useProgress();
  const allCombinedModules = [...ALL_MODULES, ...DL_MODULES, ...AIN_MODULES];
  const combinedQuizRegistry: Record<string, QuizQuestionItem[]> = {
    ...MODULE_QUIZ_REGISTRY,
    ...DL_QUIZ_REGISTRY,
    ...AIN_QUIZ_REGISTRY,
  };
  const baseQuestions: QuizQuestionItem[] = combinedQuizRegistry[moduleId] || MODULE_QUIZ_REGISTRY["mod-1"];
  const [currentQuestions, setCurrentQuestions] = useState<QuizQuestionItem[]>(() =>
    shuffleQuestionOptions(baseQuestions)
  );
  const currentModule = allCombinedModules.find((m) => m.id === moduleId) || ALL_MODULES[0];

  useEffect(() => {
    setCurrentQuestions(shuffleQuestionOptions(combinedQuizRegistry[moduleId] || MODULE_QUIZ_REGISTRY["mod-1"]));
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
  }, [moduleId]);

  const [activeTab, setActiveTab] = useState<"mcq" | "final_test">("mcq");
  const finalTestCount = getFinalTestQuestionsByModule(moduleId).length;
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [result, setResult] = useState<{
    scorePct: number;
    isPassed: boolean;
    correctCount: number;
    bestScore: number;
  } | null>(null);

  const handleSelect = (questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < currentQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let correct = 0;
    currentQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct_option_id) {
        correct += 1;
      }
    });

    const scorePct = Math.round((correct / currentQuestions.length) * 100);
    // Strict >75.0% Pass Rule
    const isPassed = scorePct > 75;

    // Record score dynamically
    recordAssessmentScore(moduleId, scorePct);

    const prevBest = moduleScores[moduleId] || 0;
    setResult({
      scorePct,
      isPassed,
      correctCount: correct,
      bestScore: Math.max(scorePct, prevBest)
    });
    setIsSubmitted(true);
  };

  const handleRetake = () => {
    setCurrentQuestions(shuffleQuestionOptions(baseQuestions));
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto w-full space-y-6">
        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/course"
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-adani-navy transition-colors gap-2"
          >
            <BrandLogo className="w-7 h-7" size={28} />
            <div className="flex items-center">
              <ChevronLeft className="w-4 h-4 mr-0.5" />
              <span>Back to Course Syllabus</span>
            </div>
          </Link>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              <Clock className="w-3.5 h-3.5 text-adani-cyan" />
              <span>Pass Threshold: &gt; 75.0% Required</span>
            </div>
            <UserNav />
          </div>
        </div>

        {/* Quiz Header */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-adani-cyan">
            Accredited Formative Assessment • Module 0{currentModule.module_number}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {currentModule.title}: Comprehensive Mastery Assessment
          </h1>
          <p className="text-xs text-slate-500">
            Answer all {currentQuestions.length} clinical MCQs. In accordance with course regulations, clearing this module milestone requires strictly scoring above 75.0% (at least {Math.ceil(currentQuestions.length * 0.75)} of {currentQuestions.length} correct).
          </p>
        </div>

        {/* Assessment Mode Switcher */}
        <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveTab("mcq")}
            className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all ${
              activeTab === "mcq"
                ? "bg-adani-navy text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Interactive Mastery Quiz ({currentQuestions.length} MCQs)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("final_test")}
            className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all ${
              activeTab === "final_test"
                ? "bg-adani-navy text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Final Test Questions ({finalTestCount} Module Questions)
          </button>
        </div>

        {activeTab === "final_test" ? (
          <FinalTestQuestionsPanel moduleId={moduleId} showTopicFilter />
        ) : (
          <>

        {/* Results Card (shown upon submission) */}
        {isSubmitted && result && (
          <div
            className={`p-6 sm:p-8 rounded-3xl border shadow-md space-y-4 animate-in fade-in zoom-in-95 ${
              result.isPassed
                ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                : "bg-amber-50 border-amber-300 text-amber-950"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {result.isPassed ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                ) : (
                  <XCircle className="w-8 h-8 text-amber-600" />
                )}
                <div>
                  <h3 className="text-lg font-black">
                    {result.isPassed
                      ? `Module 0${currentModule.module_number} Cleared!`
                      : "Mastery Threshold Not Met"}
                  </h3>
                  <p className="text-xs">
                    You scored{" "}
                    <span className="font-bold text-sm">{result.scorePct}%</span> (
                    {result.correctCount} of {currentQuestions.length} correct).
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold block text-slate-500">Pass Condition:</span>
                <span className="text-xs font-bold uppercase font-mono">&gt;75.0% Required</span>
              </div>
            </div>

            <p className="text-xs leading-relaxed">
              {result.isPassed
                ? `Excellent performance on ${currentModule.title}. Your mastery clearance (>75% rule) has been recorded in the platform database.`
                : `You scored ${result.scorePct}%. Review the worked clinical examples and theory sections in this module, then retake the assessment to clear this module milestone.`}
            </p>

            <div className="pt-4 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={handleRetake}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 shadow-sm transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Assessment</span>
              </button>

              <div className="flex items-center gap-2">
                <Link
                  href="/course"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 shadow-sm transition-all"
                >
                  <span>Syllabus</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-adani-cyan to-adani-purple hover:opacity-95 shadow-sm transition-all"
                >
                  <span>View Updated Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Question Stepper / Jump Navigation Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
            {currentQuestions.map((item, idx) => {
              const isAnswered = !!selectedAnswers[item.id];
              const isCurrent = idx === currentQIndex;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setCurrentQIndex(idx)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                    isCurrent
                      ? "bg-adani-cyan text-white shadow-sm ring-2 ring-sky-300"
                      : isAnswered
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                  title={`Go to Question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-semibold text-slate-600 flex-shrink-0">
            Answered: <strong className="text-adani-cyan font-bold">{Object.keys(selectedAnswers).length}</strong> of {currentQuestions.length} Questions
          </div>
        </div>

        {/* ONE QUESTION ASKED AT A TIME */}
        {(() => {
          const q = currentQuestions[currentQIndex] || currentQuestions[0];
          const isSelected = selectedAnswers[q.id];

          return (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono">
                      Question {currentQIndex + 1 < 10 ? `0${currentQIndex + 1}` : currentQIndex + 1} of {currentQuestions.length}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-adani-cyan/10 text-adani-cyan">
                      {q.co_tag}
                    </span>
                  </div>

                  {selectedAnswers[q.id] && !isSubmitted && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Option {String.fromCharCode(65 + Math.max(0, q.options.findIndex((o) => o.id === selectedAnswers[q.id])))} Selected
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {q.question_text}
                </p>

                <div className="space-y-2.5 mt-4">
                  {q.options.map((opt, optIdx) => {
                    const displayLabel = String.fromCharCode(65 + optIdx);
                    const isOptSelected = selectedAnswers[q.id] === opt.id;
                    const isCorrect = isSubmitted && opt.id === q.correct_option_id;
                    const isWrongSelected = isSubmitted && isOptSelected && opt.id !== q.correct_option_id;

                    return (
                      <button
                        type="button"
                        key={opt.id}
                        disabled={isSubmitted}
                        onClick={() => handleSelect(q.id, opt.id)}
                        className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start space-x-3 cursor-pointer disabled:cursor-default ${
                          isCorrect
                            ? "border-emerald-500 bg-emerald-50/90 text-emerald-950 font-bold shadow-sm"
                            : isWrongSelected
                            ? "border-red-400 bg-red-50 text-red-950 font-medium"
                            : isOptSelected
                            ? "border-adani-cyan bg-sky-50/70 text-adani-navy font-bold shadow-sm ring-1 ring-adani-cyan/50"
                            : "border-slate-200 hover:border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`h-5 w-5 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                            isCorrect
                              ? "bg-emerald-600 text-white"
                              : isWrongSelected
                              ? "bg-red-600 text-white"
                              : isOptSelected
                              ? "bg-adani-cyan text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {displayLabel}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Verified Explanation upon submission */}
                {isSubmitted && q.explanation && (
                  <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800">
                        Verified Answer: Option {String.fromCharCode(65 + Math.max(0, q.options.findIndex((o) => o.id === q.correct_option_id)))}
                      </span>
                      <p className="mt-0.5 text-slate-600 text-xs leading-relaxed">{q.explanation}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* PREVIOUS AND NEXT BUTTONS: LEFT AND RIGHT SIDES RESPECTIVELY */}
              <div className="flex items-center justify-between pt-2">
                {/* Left Side: Previous Button */}
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentQIndex === 0}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    currentQIndex === 0
                      ? "bg-slate-100 text-slate-300 border border-slate-200 cursor-not-allowed opacity-60"
                      : "bg-white text-slate-700 hover:text-adani-navy hover:bg-slate-100 border border-slate-200 shadow-2xs active:scale-95 cursor-pointer"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Question</span>
                </button>

                {/* Middle: Progress label */}
                <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                  Question {currentQIndex + 1} of {currentQuestions.length}
                </span>

                {/* Right Side: Next Button OR Submit Button */}
                {currentQIndex < currentQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-adani-cyan hover:bg-sky-600 shadow-sm transition-all transform hover:translate-x-0.5 active:scale-95 cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : !isSubmitted ? (
                  <button
                    type="submit"
                    disabled={Object.keys(selectedAnswers).length < currentQuestions.length}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-adani-cyan via-adani-purple to-adani-magenta hover:opacity-95 shadow-md disabled:opacity-40 transition-all cursor-pointer"
                  >
                    <span>Submit Evaluation (&gt;75% Rule)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 bg-white border border-slate-200 shadow-2xs hover:bg-slate-100 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake Assessment</span>
                  </button>
                )}
              </div>
            </form>
          );
        })()}
          </>
        )}
      </div>
    </div>
  );
}
