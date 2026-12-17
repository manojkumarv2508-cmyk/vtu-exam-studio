"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Maximize2,
  Minimize2,
  Play,
} from "lucide-react";
import {
  ExamPaper,
  ModuleInfo,
  PlanId,
  PriorityTier,
  QuestionItem,
  SprintMode,
  StudyPlan,
  SubjectUiMode,
} from "@/types/study";

interface Props {
  subjectCode: string;
  plans: Record<PlanId, StudyPlan>;
  modules: ModuleInfo[];
  questions: QuestionItem[];
  modelAnswerQuestions?: QuestionItem[];
  papers: ExamPaper[];
  activePlanId: SprintMode;
  onChangePlan: (planId: SprintMode) => void;
  checklistState: Record<string, boolean>;
  onToggleChecklist: (planId: SprintMode, itemId: string) => void;
  onJumpToQuestion: (questionId: string, mustIdx?: number) => void;
  activeVideoIdx?: number;
  onJumpToVideoTime?: (idx: number, questionId?: string) => void;
  warRoomFocus: boolean;
  onToggleWarRoomFocus: () => void;
  uiMode?: SubjectUiMode;
}

const PLAN_OPTIONS: Array<{ id: SprintMode; label: string; sub: string }> = [
  { id: "5h", label: "5 Hours", sub: "35+ Pass Lock" },
  { id: "12h", label: "12 Hours", sub: "50–60 Target" },
  { id: "24h", label: "24 Hours", sub: "90+ Mastery" },
  { id: "must", label: "Must Complete", sub: "Video · 35 IMP Qs" },
  { id: "modules", label: "Module Wise", sub: "Easiest · By Priority" },
];

const PRIORITY_RANK: Record<PriorityTier, number> = {
  "4-of-4": 4,
  "3-of-4": 3,
  "2-of-4": 2,
  "1-of-4": 1,
  syllabus: 0,
};

function getMaxMarks(marksRange: string): number {
  const nums = marksRange.match(/\d+/g)?.map(Number) || [0];
  return Math.max(...nums);
}

export function StudyTimerCenterpiece({
  subjectCode,
  plans,
  modules,
  questions,
  modelAnswerQuestions = [],
  papers,
  activePlanId,
  onChangePlan,
  checklistState,
  onToggleChecklist,
  onJumpToQuestion,
  activeVideoIdx,
  onJumpToVideoTime,
  warRoomFocus,
  onToggleWarRoomFocus,
  uiMode,
}: Props) {
  const [selectedModuleId, setSelectedModuleId] = useState<number | "all">("all");
  const [moduleSortMode, setModuleSortMode] = useState<"priority" | "pdf-order">("priority");

  const moduleSourceQuestions = useMemo(
    () => (modelAnswerQuestions.length > 0 ? modelAnswerQuestions : questions),
    [modelAnswerQuestions, questions]
  );

  const plan = activePlanId === "modules" ? plans["5h"] : plans[activePlanId] || plans["5h"];

  const checkedCount =
    activePlanId === "modules"
      ? moduleSourceQuestions.filter((q) => Boolean(checklistState[`modules:${q.id}`])).length
      : plan.checklist.filter((item) => checklistState[`${activePlanId}:${item.id}`]).length;

  const moduleWiseData = useMemo(() => {
    // Count how many sub-questions across all verified papers map to each QuestionItem
    const paperSubHits = new Map<string, number>();
    for (const paper of papers) {
      for (const fq of paper.questions) {
        for (const sq of fq.subQuestions) {
          if (sq.linkedQuestionId) {
            paperSubHits.set(sq.linkedQuestionId, (paperSubHits.get(sq.linkedQuestionId) || 0) + 1);
          }
        }
      }
    }

    // Map Passing Package video codes (e.g. Q1.1 .. Q5.8) from plans.must.checklist
    const mustVideoTags = new Map<string, string[]>();
    const mustList = plans.must?.checklist || [];
    for (const item of mustList) {
      if (!item.linkedQuestionId) continue;
      const code = item.label.split(":")[0].trim();
      const existing = mustVideoTags.get(item.linkedQuestionId) || [];
      if (!existing.includes(code)) {
        mustVideoTags.set(item.linkedQuestionId, [...existing, code]);
      }
    }

    const sortedModules = [...modules].sort((a, b) => {
      const rankDiff = (a.difficultyRank ?? 99) - (b.difficultyRank ?? 99);
      if (rankDiff !== 0) return rankDiff;
      const pageDiff = (a.pdfPages ?? 999) - (b.pdfPages ?? 999);
      if (pageDiff !== 0) return pageDiff;
      return a.id - b.id;
    });

    return sortedModules.map((mod, orderIdx) => {
      const modQuestions = moduleSourceQuestions
        .filter((q) => q.module === mod.id)
        .map((q) => {
          const appearanceHits = q.appearances.reduce(
            (sum, a) => sum + Math.max(1, a.questionNumbers.length),
            0
          );
          const repeatHits = Math.max(paperSubHits.get(q.id) || 0, appearanceHits);
          const videoTags = mustVideoTags.get(q.id) || [];
          return {
            q,
            repeatHits,
            videoTags,
            isMustVideo: videoTags.length > 0,
          };
        })
        .sort((a, b) => {
          if (moduleSortMode === "pdf-order") {
            const numA = Number(a.q.id.match(/\d+/)?.[0] || 0);
            const numB = Number(b.q.id.match(/\d+/)?.[0] || 0);
            return numA - numB;
          }
          // 1. Most papers asked (4/4 -> 3/4 -> 2/4 -> 1/4 -> 0/4)
          if (b.q.crossPaperCount !== a.q.crossPaperCount) {
            return b.q.crossPaperCount - a.q.crossPaperCount;
          }
          // 2. Total times repeated across all paper sub-questions
          if (b.repeatHits !== a.repeatHits) {
            return b.repeatHits - a.repeatHits;
          }
          // 3. In Passing Package Must Complete video (35 IMP Qs)
          if (a.isMustVideo !== b.isMustVideo) {
            return a.isMustVideo ? -1 : 1;
          }
          // 4. Priority tier
          const pDiff = PRIORITY_RANK[b.q.priority] - PRIORITY_RANK[a.q.priority];
          if (pDiff !== 0) return pDiff;
          // 5. Higher marks weight
          return getMaxMarks(b.q.marksRange) - getMaxMarks(a.q.marksRange);
        });

      return {
        mod,
        orderIdx: orderIdx + 1,
        items: modQuestions,
      };
    });
  }, [modules, moduleSourceQuestions, papers, plans, moduleSortMode]);

  const visibleModuleSections = useMemo(() => {
    if (selectedModuleId === "all") return moduleWiseData;
    return moduleWiseData.filter((s) => s.mod.id === selectedModuleId);
  }, [moduleWiseData, selectedModuleId]);

  if (uiMode?.singleCompleteMode) {
    const completeDone = questions.filter((q) => Boolean(checklistState[`modules:${q.id}`])).length;
    const orderedModules = [...modules].sort((a, b) => a.id - b.id);
    const visibleSingleModules =
      selectedModuleId === "all"
        ? orderedModules
        : orderedModules.filter((m) => m.id === selectedModuleId);

    return (
      <div className="max-w-3xl mx-auto space-y-8 sm:space-y-10 py-2 sm:py-4">
        <section className="space-y-5 sm:space-y-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-neutral-500">
              {subjectCode} · EXAM STUDY WORKSPACE
            </span>
            <button
              onClick={onToggleWarRoomFocus}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
            >
              {warRoomFocus ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              {warRoomFocus ? "Exit Focus" : "Focus"}
            </button>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-neutral-950 dark:text-white">
              {uiMode.singleCompleteLabel || "Complete this, you're good to go."}
            </h1>
            <p className="text-sm sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              All 5 modules ({questions.length} exam questions). Open any question to read the exact PDF answer &amp; screenshots under <strong className="font-semibold text-neutral-950 dark:text-white">{uiMode.crashTabLabel || "Understand This"}</strong> and the elaborated explanation under <strong className="font-semibold text-neutral-950 dark:text-white">{uiMode.fullTabLabel || "Complete Info"}</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-xs sm:text-sm font-bold">
                {uiMode.singleCompleteLabel || "Complete this, you're good to go"}
              </div>
              <div className="text-[11px] sm:text-xs opacity-80 mt-0.5">
                {uiMode.singleCompleteSub || `All 5 Modules · ${questions.length} Questions`}
              </div>
            </div>
            <div className="font-mono text-xs sm:text-sm font-bold">
              {completeDone} / {questions.length} DONE
            </div>
          </div>
        </section>

        <section className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-6 animate-step-enter">
          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-neutral-200 dark:border-neutral-800 text-xs">
            <button
              type="button"
              onClick={() => setSelectedModuleId("all")}
              className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
                selectedModuleId === "all"
                  ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                  : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              All ({orderedModules.length})
            </button>
            {orderedModules.map((mod) => {
              const active = selectedModuleId === mod.id;
              const modCount = questions.filter((q) => q.module === mod.id).length;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(active ? "all" : mod.id)}
                  className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
                    active
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                      : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  M{mod.id} ({modCount})
                </button>
              );
            })}
          </div>

          <div className="space-y-8">
            {visibleSingleModules.map((mod) => {
              const modQs = questions.filter((q) => q.module === mod.id);
              const modDone = modQs.filter((q) => Boolean(checklistState[`modules:${q.id}`])).length;
              return (
                <div key={mod.id} className="space-y-3">
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-4 py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-neutral-950 dark:text-white">
                        MODULE {mod.id} · {modDone}/{modQs.length} DONE
                      </span>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {mod.textbookRef}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                      {mod.title}
                    </h3>
                    {mod.easeReason && (
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        {mod.easeReason}
                      </p>
                    )}
                  </div>

                  <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
                    {modQs.map((q, qIdx) => {
                      const key = `modules:${q.id}`;
                      const done = Boolean(checklistState[key]);
                      const isRepeated = q.crossPaperCount >= 2;
                      const hasDiagram = Boolean(
                        (q.pdfDiagrams && q.pdfDiagrams.length > 0) ||
                          q.textbookSource?.screenshotPath ||
                          q.diagramId ||
                          q.asciiDiagram
                      );
                      return (
                        <div
                          key={q.id}
                          style={{ "--stagger": Math.min(qIdx, 12) } as React.CSSProperties}
                          className="py-3.5 flex items-start justify-between gap-3 animate-stagger hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 px-2 -mx-2 rounded-lg transition-colors duration-150"
                        >
                          <div className="flex items-start gap-3 text-left flex-1 min-w-0">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={done}
                              aria-label={`Tick ${q.question}`}
                              onClick={() => onToggleChecklist("modules", q.id)}
                              className={`cursor-pointer mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all duration-150 ${
                                done
                                  ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black animate-check-pop"
                                  : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-500"
                              }`}
                            >
                              {done && <Check className="w-3.5 h-3.5" />}
                            </button>

                            <div className="min-w-0 space-y-1 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                                <span className="font-bold text-neutral-950 dark:text-white">
                                  Q{qIdx + 1}
                                </span>
                                <span className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                                  {q.marksRange}M
                                </span>
                                {isRepeated && (
                                  <span className="px-1.5 py-0.5 rounded border bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white font-bold">
                                    ★ REPEATED
                                  </span>
                                )}
                                {hasDiagram && (
                                  <span className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                                    {q.pdfDiagrams && q.pdfDiagrams.length > 1
                                      ? `${q.pdfDiagrams.length} DIAGRAMS`
                                      : "DIAGRAM"}
                                  </span>
                                )}
                                {q.appearances.length > 0 && (
                                  <span className="text-neutral-500">
                                    · {q.appearances.map((a) => `${a.exam} (${a.questionNumbers.join(", ")})`).join(" · ")}
                                  </span>
                                )}
                                {q.textbookSource && (
                                  <span className="text-neutral-500">
                                    · PDF p.{q.textbookSource.pdfPage}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => onJumpToQuestion(q.id)}
                                className={`cursor-pointer text-left text-sm font-semibold leading-snug break-words transition-colors duration-200 hover:underline ${
                                  done
                                    ? "line-through text-neutral-400 dark:text-neutral-600"
                                    : "text-neutral-950 dark:text-neutral-100"
                                }`}
                              >
                                {q.question}
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onJumpToQuestion(q.id)}
                            className="cursor-pointer shrink-0 py-1 px-2 -mr-2 text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
                          >
                            Read →
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 sm:space-y-12 py-2 sm:py-4">
      <section className="space-y-5 sm:space-y-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-neutral-500">
            {subjectCode} · EXAM STUDY WORKSPACE
          </span>
          <button
            onClick={onToggleWarRoomFocus}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
          >
            {warRoomFocus ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {warRoomFocus ? "Exit Focus" : "Focus"}
          </button>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-neutral-950 dark:text-white transition-all duration-300">
            Pick your plan. Finish the topics.
          </h1>
          <p className="text-sm sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Easiest high-coverage modules first, densest last. Check off each topic and read the full exam answer.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
          {PLAN_OPTIONS.map((opt) => {
            const active = opt.id === activePlanId;
            return (
              <button
                key={opt.id}
                onClick={() => onChangePlan(opt.id)}
                className={`cursor-pointer rounded-xl border px-3.5 sm:px-3.5 py-3 sm:py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                  active
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
                }`}
              >
                <div className="font-mono text-xs sm:text-sm font-bold">{opt.label}</div>
                <div
                  className={`text-[11px] sm:text-xs mt-0.5 ${
                    active ? "opacity-80" : "text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {opt.id === "must" ? `Video · ${plans.must?.checklist.length || 35} IMP Qs` : opt.sub}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {activePlanId === "modules" ? (
        <section className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-6 animate-step-enter">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                MODULE WISE · EASIEST & FEWEST PAGES FIRST · {checkedCount} OF {moduleSourceQuestions.length} COMPLETE
              </div>
              <h2 className="text-lg font-semibold mt-1">
                {modelAnswerQuestions.length > 0
                  ? `All ${moduleSourceQuestions.length} Model Answer PDF Questions (As Listed)`
                  : `All ${moduleSourceQuestions.length} Questions by Module & Repeat Priority`}
              </h2>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setModuleSortMode("priority")}
                className={`cursor-pointer px-2 py-1 rounded border transition ${
                  moduleSortMode === "priority"
                    ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white font-bold"
                    : "border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                Priority &amp; Repeat
              </button>
              <button
                type="button"
                onClick={() => setModuleSortMode("pdf-order")}
                className={`cursor-pointer px-2 py-1 rounded border transition ${
                  moduleSortMode === "pdf-order"
                    ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white font-bold"
                    : "border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                PDF Order (Q1–Q50)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-neutral-200 dark:border-neutral-800 text-xs">
            <button
              type="button"
              onClick={() => setSelectedModuleId("all")}
              className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
                selectedModuleId === "all"
                  ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                  : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              All ({moduleWiseData.length})
            </button>
            {moduleWiseData.map(({ mod, orderIdx, items }) => {
              const active = selectedModuleId === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(active ? "all" : mod.id)}
                  className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
                    active
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                      : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  #{orderIdx} M{mod.id}
                  {mod.pdfPages ? ` · ${mod.pdfPages}p` : ""} ({items.length})
                </button>
              );
            })}
          </div>

          <div className="space-y-8">
            {visibleModuleSections.map(({ mod, orderIdx, items }) => {
              const modDone = items.filter((item) => Boolean(checklistState[`modules:${item.q.id}`])).length;
              return (
                <div key={mod.id} className="space-y-3">
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-4 py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-neutral-950 text-white dark:bg-white dark:text-black font-mono text-[11px] font-bold">
                          #{orderIdx} {mod.difficultyLabel || `Module ${mod.id}`}
                        </span>
                        <span className="font-mono text-xs text-neutral-500">
                          MODULE {mod.id} · {modDone}/{items.length} DONE
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {mod.textbookRef}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                      {mod.title}
                    </h3>
                    {mod.easeReason && (
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        {mod.easeReason}
                      </p>
                    )}
                  </div>

                  <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
                    {items.map(({ q, repeatHits, videoTags }, qIdx) => {
                      const key = `modules:${q.id}`;
                      const done = Boolean(checklistState[key]);
                      const isHighRepeat = q.totalPapersInDataset > 0 && q.crossPaperCount >= Math.max(3, q.totalPapersInDataset - 1);
                      return (
                        <div
                          key={q.id}
                          style={{ "--stagger": Math.min(qIdx, 12) } as React.CSSProperties}
                          className="py-3 sm:py-3.5 flex items-start justify-between gap-3 animate-stagger hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 px-2 -mx-2 rounded-lg transition-colors duration-150"
                        >
                          <div className="flex items-start gap-3 text-left flex-1 min-w-0">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={done}
                              aria-label={`Tick ${q.topic}`}
                              onClick={() => onToggleChecklist("modules", q.id)}
                              className={`cursor-pointer mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all duration-150 ${
                                done
                                  ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black animate-check-pop"
                                  : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-500"
                              }`}
                            >
                              {done && <Check className="w-3.5 h-3.5" />}
                            </button>

                            <div className="min-w-0 space-y-1 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                                <span className="text-neutral-400">#{qIdx + 1}</span>
                                <span
                                  className={`px-1.5 py-0.5 rounded border font-bold ${
                                    isHighRepeat
                                      ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                                      : "border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300"
                                  }`}
                                >
                                  {q.crossPaperCount > 0
                                    ? `${q.crossPaperCount}/${q.totalPapersInDataset} PAPERS`
                                    : "SYLLABUS"}
                                </span>
                                {repeatHits > 1 && (
                                  <span className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                                    {repeatHits}× ASKED
                                  </span>
                                )}
                                {videoTags.length > 0 && (
                                  <span className="px-1.5 py-0.5 rounded border border-neutral-950 dark:border-neutral-300 text-neutral-950 dark:text-white font-semibold">
                                    IMP · {videoTags.join("/")}
                                  </span>
                                )}
                                {(q.asciiDiagram || q.diagramId || q.textbookSource?.screenshotPath) && (
                                  <span className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300">
                                    DIAGRAM
                                  </span>
                                )}
                                <span className="text-neutral-500">
                                  · {q.marksRange}M
                                  {q.textbookSource ? ` · ${q.textbookSource.pdfPage.startsWith("Model Ans") ? q.textbookSource.pdfPage : `PDF p.${q.textbookSource.pdfPage}`}` : ""}
                                </span>
                              </div>

                              <div
                                className={`text-sm font-semibold leading-snug break-words transition-colors duration-200 ${
                                  done
                                    ? "line-through text-neutral-400 dark:text-neutral-600"
                                    : "text-neutral-950 dark:text-neutral-100"
                                }`}
                              >
                                {q.topic}
                              </div>

                              {q.question !== q.topic && (
                                <div className="text-xs text-neutral-500">
                                  {q.question}
                                </div>
                              )}

                              {q.appearances.length > 0 && (
                                <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 truncate">
                                  {q.appearances
                                    .map((a) => `${a.exam} (${a.questionNumbers.join(", ")})`)
                                    .join(" · ")}
                                </div>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onJumpToQuestion(q.id)}
                            className="cursor-pointer shrink-0 py-1 px-2 -mr-2 text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
                          >
                            Read →
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                CHECKLIST · {checkedCount} OF {plan.checklist.length} COMPLETE
              </div>
              <h2 className="text-lg font-semibold mt-1">Topics to Complete</h2>
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
              {plan.badge}
            </span>
          </div>

          <div
            key={activePlanId}
            className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800"
          >
            {plan.checklist.map((item, idx) => {
              const key = `${activePlanId}:${item.id}`;
              const done = Boolean(checklistState[key]);
              return (
                <div
                  key={item.id}
                  style={{ "--stagger": Math.min(idx, 12) } as React.CSSProperties}
                  className="py-3 sm:py-3.5 flex items-start sm:items-center justify-between gap-3 animate-stagger hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 px-2 -mx-2 rounded-lg transition-colors duration-150"
                >
                  <div className="flex items-start sm:items-center gap-3 text-left flex-1 min-w-0">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      aria-label={`Tick ${item.label}`}
                      onClick={() => onToggleChecklist(activePlanId, item.id)}
                      className={`cursor-pointer mt-0.5 sm:mt-0 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all duration-150 ${
                        done
                          ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black animate-check-pop"
                          : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-500"
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5" />}
                    </button>
                    <span
                      className={`text-sm leading-snug break-words transition-colors duration-200 ${
                        done ? "line-through text-neutral-400 dark:text-neutral-600" : "text-neutral-900 dark:text-neutral-100"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.videoTimeLabel && onJumpToVideoTime && (
                      <button
                        type="button"
                        onClick={() => onJumpToVideoTime(idx, item.linkedQuestionId)}
                        title={`Jump video to ${item.videoTimeLabel}`}
                        className={`cursor-pointer inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-mono transition ${
                          activePlanId === "must" && activeVideoIdx === idx
                            ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black font-bold"
                            : "border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-500"
                        }`}
                      >
                        <Play className="w-2.5 h-2.5" />
                        {item.videoTimeLabel}
                      </button>
                    )}

                    {item.linkedQuestionId && (
                      <button
                        type="button"
                        onClick={() =>
                          onJumpToQuestion(
                            item.linkedQuestionId!,
                            activePlanId === "must" ? idx : undefined
                          )
                        }
                        className="cursor-pointer shrink-0 py-1 px-2 -mr-2 text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
                      >
                        Read →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
