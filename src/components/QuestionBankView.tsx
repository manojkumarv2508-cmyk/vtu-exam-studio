"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  ModuleInfo,
  PriorityTier,
  QuestionItem,
  QuestionProgress,
  StudyChecklistItem,
  StudyStatus,
  SubjectUiMode,
} from "@/types/study";
import { DiagramRenderer } from "./DiagramRenderer";

interface Props {
  modules: ModuleInfo[];
  questions: QuestionItem[];
  modelAnswerQuestions?: QuestionItem[];
  progressMap: Record<string, QuestionProgress>;
  onUpdateProgress: (questionId: string, patch: Partial<QuestionProgress>) => void;
  focusedQuestionId: string | null;
  onClearFocusedQuestion: () => void;
  returnToSprint?: boolean;
  onBackToSprint?: () => void;
  onBrowseQuestionDirect?: () => void;
  videoPlaylist?: StudyChecklistItem[];
  activeVideoIdx?: number;
  onSelectVideoIdx?: (idx: number) => void;
  uiMode?: SubjectUiMode;
}

const STATUS_LABELS: Record<StudyStatus, string> = {
  "not-started": "Not Started",
  reading: "Reading",
  understood: "Understood",
  "need-revision": "Need Revision",
  "can-write": "Can Write",
  completed: "Completed",
};

export function QuestionBankView({
  modules,
  questions,
  modelAnswerQuestions = [],
  progressMap,
  onUpdateProgress,
  focusedQuestionId,
  onClearFocusedQuestion,
  returnToSprint = false,
  onBackToSprint,
  onBrowseQuestionDirect,
  videoPlaylist,
  activeVideoIdx,
  onSelectVideoIdx,
  uiMode,
}: Props) {
  const [moduleFilter, setModuleFilter] = useState<number | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityTier | "all">("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(focusedQuestionId);
  const [readerTab, setReaderTab] = useState<"crash" | "full" | "notes">("crash");
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  const totalPapers = useMemo(() => Math.max(0, ...questions.map((q) => q.totalPapersInDataset || 0)), [questions]);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (moduleFilter !== "all" && q.module !== moduleFilter) return false;
      if (priorityFilter === "4-of-4" && !(q.totalPapersInDataset > 0 && q.crossPaperCount === q.totalPapersInDataset)) return false;
      else if (priorityFilter !== "all" && priorityFilter !== "4-of-4" && q.priority !== priorityFilter) return false;
      if (bookmarkedOnly && !progressMap[q.id]?.bookmarked) return false;
      if (search.trim()) {
        const needle = search.toLowerCase();
        const hay = `${q.id} ${q.topic} ${q.question}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [questions, moduleFilter, priorityFilter, bookmarkedOnly, search, progressMap]);

  const allLookupQuestions = useMemo(
    () => [...questions, ...modelAnswerQuestions],
    [questions, modelAnswerQuestions]
  );

  const activeQuestion = useMemo(() => {
    const targetId = activeQuestionId || focusedQuestionId;
    if (!targetId) return null;
    return allLookupQuestions.find((q) => q.id === targetId) || null;
  }, [activeQuestionId, focusedQuestionId, allLookupQuestions]);

  // DISTRACTION-FREE READER VIEW (When a question is open)
  if (activeQuestion) {
    const useVideoSequence =
      Boolean(
        returnToSprint &&
          videoPlaylist &&
          videoPlaylist.length > 0 &&
          typeof activeVideoIdx === "number" &&
          onSelectVideoIdx
      );
    const prevVideoIdx =
      useVideoSequence && activeVideoIdx! > 0 ? activeVideoIdx! - 1 : null;
    const nextVideoIdx =
      useVideoSequence && activeVideoIdx! < videoPlaylist!.length - 1
        ? activeVideoIdx! + 1
        : null;
    const activeVideoItem = useVideoSequence
      ? videoPlaylist![activeVideoIdx!]
      : null;

    const isModelAnswerQ = activeQuestion.id.startsWith("PDF-Q") && modelAnswerQuestions.length > 0;
    const idxInList = filtered.findIndex((q) => q.id === activeQuestion.id);
    const listToStep = isModelAnswerQ
      ? modelAnswerQuestions
      : idxInList !== -1
        ? filtered
        : questions;
    const stepIdx = listToStep.findIndex((q) => q.id === activeQuestion.id);
    const prevQ = stepIdx > 0 ? listToStep[stepIdx - 1] : null;
    const nextQ = stepIdx < listToStep.length - 1 ? listToStep[stepIdx + 1] : null;

    const prog: QuestionProgress = progressMap[activeQuestion.id] || {
      status: "not-started",
      confidence: 0,
      bookmarked: false,
      notes: "",
      lastStudiedAt: null,
      nextRevisionAt: null,
    };

    const tb = activeQuestion.textbookSource;

    return (
      <div key={activeQuestion.id} className="max-w-3xl mx-auto space-y-8 py-2 animate-page-enter">
        {/* Top Reader Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          {returnToSprint && onBackToSprint ? (
            <button
              onClick={() => {
                setActiveQuestionId(null);
                onClearFocusedQuestion();
                onBackToSprint();
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 dark:text-white hover:opacity-80 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Sprint Questions
            </button>
          ) : (
            <button
              onClick={() => {
                setActiveQuestionId(null);
                onClearFocusedQuestion();
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All {questions.length} Questions
            </button>
          )}

          <div className="flex items-center gap-3">
            <select
              value={prog.status}
              onChange={(e) =>
                onUpdateProgress(activeQuestion.id, {
                  status: e.target.value as StudyStatus,
                  lastStudiedAt: new Date().toISOString().slice(0, 10),
                })
              }
              className="cursor-pointer px-2.5 py-1 text-xs font-mono rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
            >
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-0.5" title="Confidence 1-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() =>
                    onUpdateProgress(activeQuestion.id, {
                      confidence: star,
                      lastStudiedAt: new Date().toISOString().slice(0, 10),
                    })
                  }
                  className="cursor-pointer p-0.5 hover:scale-125 active:scale-95 transition-transform duration-150"
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      star <= prog.confidence
                        ? "fill-neutral-950 text-neutral-950 dark:fill-white dark:text-white"
                        : "text-neutral-300 dark:text-neutral-700"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => onUpdateProgress(activeQuestion.id, { bookmarked: !prog.bookmarked })}
              className="cursor-pointer p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800"
              title="Bookmark"
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  prog.bookmarked
                    ? "fill-neutral-950 text-neutral-950 dark:fill-white dark:text-white"
                    : "text-neutral-400"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Question Header */}
        <div className="space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              MODULE {activeQuestion.module} ·{" "}
              {activeQuestion.priority === "syllabus"
                ? "TEXTBOOK SYLLABUS COVERAGE"
                : `${activeQuestion.crossPaperCount}/${activeQuestion.totalPapersInDataset} PAPERS`}{" "}
              · {activeQuestion.marksRange} MARKS
            </span>
            {tb && (
              <span className="text-neutral-950 dark:text-white font-semibold">
                · {tb.pdfPage.startsWith("Model Ans") ? tb.pdfPage : `PDF PAGE ${tb.pdfPage}`}
              </span>
            )}
            {activeVideoItem?.videoTimeLabel && (
              <span className="px-2 py-0.5 rounded bg-neutral-950 text-white dark:bg-white dark:text-black font-bold">
                {activeVideoItem.label.split(":")[0]} · VIDEO {activeVideoItem.videoTimeLabel}
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight leading-snug">
            {activeQuestion.question}
          </h1>
          <p className="text-xs text-neutral-500">
            {activeQuestion.whyImportant}
            {activeQuestion.appearances.length > 0 && (
              <>
                {" "}
                <span className="font-mono">
                  ({activeQuestion.appearances.map((a) => `${a.exam} ${a.questionNumbers.join(",")}`).join(" · ")})
                </span>
              </>
            )}
          </p>

          {activeQuestion.crossVerificationNote && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-4 py-2.5 text-xs text-neutral-700 dark:text-neutral-300">
              <span className="font-mono font-bold uppercase tracking-wider text-neutral-950 dark:text-white mr-2">
                CROSS-VERIFIED:
              </span>
              {activeQuestion.crossVerificationNote}
            </div>
          )}

          {tb && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="font-mono font-semibold text-neutral-950 dark:text-neutral-100 truncate">
                  {tb.pdfName}
                </span>
                <span className="text-neutral-500 hidden sm:inline">· {tb.sectionLabel}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded bg-neutral-950 text-white dark:bg-white dark:text-black font-mono text-[11px] font-bold shrink-0">
                {tb.pdfPage.startsWith("Model Ans") ? tb.pdfPage : `Page ${tb.pdfPage}`}
              </span>
            </div>
          )}
        </div>

        {/* Clean 3-Mode Answer Switcher */}
        <div className="flex gap-4 sm:gap-6 border-b border-neutral-200 dark:border-neutral-800 overflow-x-auto">
          {[
            { id: "crash", label: uiMode?.crashTabLabel || "5h Crash Points & Diagram" },
            { id: "full", label: uiMode?.fullTabLabel || "Full 10-Mark Exam Answer" },
            { id: "notes", label: "My Notes & Revision" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setReaderTab(t.id as "crash" | "full" | "notes")}
              className={`cursor-pointer whitespace-nowrap shrink-0 pb-3 text-xs font-semibold border-b-2 transition ${
                readerTab === t.id
                  ? "border-neutral-950 text-neutral-950 dark:border-white dark:text-white"
                  : "border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Reader Body */}
        <div key={readerTab} className="animate-step-enter">
        {readerTab === "crash" && (() => {
          const crashCode = activeQuestion.pdfCode ?? activeQuestion.fullAnswer.mathOrCode;
          const crashTable = activeQuestion.pdfTable ?? activeQuestion.fullAnswer.comparisonTable;
          return (
          <div className="space-y-6">
            {uiMode?.crashHeaderLabel && (
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                {uiMode.crashHeaderLabel}
              </div>
            )}

            {activeQuestion.crashFormula && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-5 py-3.5 font-mono text-xs overflow-x-auto">
                <span className="text-neutral-500 mr-3">KEY FORMULA</span>
                {activeQuestion.crashFormula}
              </div>
            )}

            <ul className="space-y-3.5">
              {activeQuestion.crashBullets.map((b, i) => {
                const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
                const leadLine = lines[0] || b;
                const subLines = lines.slice(1);
                const colonIdx = leadLine.indexOf(":");
                const hasLead = colonIdx > 0 && colonIdx < 78;
                return (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
                    <span className="font-mono text-xs text-neutral-400 mt-1 shrink-0">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div>
                        {hasLead ? (
                          <>
                            <strong className="font-semibold text-neutral-950 dark:text-white">
                              {leadLine.slice(0, colonIdx + 1)}
                            </strong>
                            {leadLine.slice(colonIdx + 1)}
                          </>
                        ) : (
                          leadLine
                        )}
                      </div>
                      {subLines.length > 0 && (
                        <ul className="space-y-1 pl-3.5 border-l border-neutral-300 dark:border-neutral-700 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                          {subLines.map((sub, j) => (
                            <li key={j}>{sub.replace(/^[•\-]\s*/, "")}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            {crashCode && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-neutral-100 p-4 sm:p-5 overflow-x-auto">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-2.5">
                  CODE / COMMANDS / WORKED STEPS
                </div>
                <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                  {crashCode}
                </pre>
              </div>
            )}

            {crashTable && (
              <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-xs text-left">
                  <thead className="bg-neutral-100 dark:bg-neutral-900">
                    <tr>
                      {crashTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {crashTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeQuestion.videoDiagram && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    VIDEO PASSING PACKAGE DIAGRAM · {activeQuestion.videoDiagram.videoPage}
                  </div>
                  <div className="text-xs font-mono text-neutral-500">
                    {activeQuestion.videoDiagram.figureLabel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedSrc(activeQuestion.videoDiagram?.imagePath || null)}
                  className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                  title="Click to enlarge video diagram"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeQuestion.videoDiagram.imagePath}
                    alt={`${activeQuestion.topic} — ${activeQuestion.videoDiagram.figureLabel}`}
                    className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                  />
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                    <Maximize2 className="w-3 h-3" /> Enlarge
                  </span>
                </button>
              </div>
            )}

            {tb?.screenshotPath && (
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    TEXTBOOK PDF DIAGRAM · PAGE {tb.pdfPage}
                  </div>
                  {tb.figureLabel && (
                    <div className="text-xs font-mono text-neutral-500">{tb.figureLabel}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedSrc(tb.screenshotPath || null)}
                  className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                  title="Click to enlarge diagram"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tb.screenshotPath}
                    alt={`${activeQuestion.topic} diagram from ${tb.pdfName} page ${tb.pdfPage}`}
                    className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                  />
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                    <Maximize2 className="w-3 h-3" /> Enlarge
                  </span>
                </button>
              </div>
            )}

            {activeQuestion.asciiDiagram && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 p-4 sm:p-5 overflow-x-auto">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2.5">
                  PDF FLOW / ARCHITECTURE DIAGRAM
                </div>
                <pre className="font-mono text-xs leading-relaxed whitespace-pre text-neutral-900 dark:text-neutral-100">
                  {activeQuestion.asciiDiagram}
                </pre>
              </div>
            )}

            {activeQuestion.pdfDiagrams && activeQuestion.pdfDiagrams.length > 0 && (
              <div className="space-y-4 pt-2">
                {activeQuestion.pdfDiagrams.map((diag, dIdx) => (
                  <div key={dIdx} className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                        PDF DIAGRAM{diag.pdfPage ? ` · PAGE ${diag.pdfPage}` : ""}
                      </div>
                      <div className="text-xs font-mono text-neutral-500">{diag.figureLabel}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomedSrc(diag.imagePath)}
                      className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                      title="Click to enlarge diagram"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={diag.imagePath}
                        alt={`${activeQuestion.topic} — ${diag.figureLabel}`}
                        className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                      />
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                        <Maximize2 className="w-3 h-3" /> Enlarge
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeQuestion.diagramId && (
              <div className="space-y-2 pt-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                  MUST-DRAW EXAM DIAGRAM
                </div>
                <DiagramRenderer diagramId={activeQuestion.diagramId} />
              </div>
            )}
          </div>
          );
        })()}

        {readerTab === "full" && (() => {
          const hasVisuals = Boolean(activeQuestion.videoDiagram || tb?.screenshotPath || (activeQuestion.pdfDiagrams && activeQuestion.pdfDiagrams.length > 0) || activeQuestion.diagramId || activeQuestion.asciiDiagram);
          return (
          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                01. DEFINITION
              </div>
              <p>{activeQuestion.fullAnswer.definition}</p>
            </div>

            {hasVisuals && (
              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                  02. DIAGRAMS
                </div>

                {activeQuestion.videoDiagram && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                        VIDEO PASSING PACKAGE DIAGRAM · {activeQuestion.videoDiagram.videoPage}
                      </div>
                      <div className="text-xs font-mono text-neutral-500">
                        {activeQuestion.videoDiagram.figureLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomedSrc(activeQuestion.videoDiagram?.imagePath || null)}
                      className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                      title="Click to enlarge video diagram"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeQuestion.videoDiagram.imagePath}
                        alt={`${activeQuestion.topic} — ${activeQuestion.videoDiagram.figureLabel}`}
                        className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                      />
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                        <Maximize2 className="w-3 h-3" /> Enlarge
                      </span>
                    </button>
                  </div>
                )}

                {tb?.screenshotPath && (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                        TEXTBOOK PDF DIAGRAM · PAGE {tb.pdfPage}
                      </div>
                      {tb.figureLabel && (
                        <div className="text-xs font-mono text-neutral-500">{tb.figureLabel}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomedSrc(tb.screenshotPath || null)}
                      className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                      title="Click to enlarge diagram"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tb.screenshotPath}
                        alt={`${activeQuestion.topic} diagram from ${tb.pdfName} page ${tb.pdfPage}`}
                        className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                      />
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                        <Maximize2 className="w-3 h-3" /> Enlarge
                      </span>
                    </button>
                  </div>
                )}

                {activeQuestion.asciiDiagram && (
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 p-4 sm:p-5 overflow-x-auto">
                    <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2.5">
                      PDF FLOW / ARCHITECTURE DIAGRAM
                    </div>
                    <pre className="font-mono text-xs leading-relaxed whitespace-pre text-neutral-900 dark:text-neutral-100">
                      {activeQuestion.asciiDiagram}
                    </pre>
                  </div>
                )}

                {activeQuestion.pdfDiagrams && activeQuestion.pdfDiagrams.map((diag, dIdx) => (
                  <div key={dIdx} className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                        PDF DIAGRAM{diag.pdfPage ? ` · PAGE ${diag.pdfPage}` : ""}
                      </div>
                      <div className="text-xs font-mono text-neutral-500">{diag.figureLabel}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomedSrc(diag.imagePath)}
                      className="cursor-pointer group relative w-full rounded-xl bg-white p-3 border border-neutral-200 dark:border-neutral-800 overflow-hidden text-left"
                      title="Click to enlarge diagram"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={diag.imagePath}
                        alt={`${activeQuestion.topic} — ${diag.figureLabel}`}
                        className="w-full h-auto max-h-[540px] object-contain mx-auto rounded"
                      />
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-950/85 text-white text-[10px] font-mono absolute bottom-3 right-3 opacity-85 group-hover:opacity-100 transition">
                        <Maximize2 className="w-3 h-3" /> Enlarge
                      </span>
                    </button>
                  </div>
                ))}

                {activeQuestion.diagramId && (
                  <DiagramRenderer diagramId={activeQuestion.diagramId} />
                )}
              </div>
            )}

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 sm:p-6 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                {hasVisuals ? "03." : "02."} {uiMode?.fullHeaderLabel || "CLEAR 10-MARK EXAM ANSWER (STEP-BY-STEP & WRITE-READY)"}
              </div>
              <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800/80">
                {activeQuestion.fullAnswer.workingSteps.map((step, i) => {
                  const lines = step.split("\n").map((l) => l.trim()).filter(Boolean);
                  const leadLine = lines[0] || step;
                  const subLines = lines.slice(1);
                  const colonIdx = leadLine.indexOf(":");
                  const hasLead = colonIdx > 0 && colonIdx < 78;
                  return (
                    <div key={i} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                        {hasLead ? (
                          <>
                            <strong className="font-semibold text-neutral-950 dark:text-white">
                              {leadLine.slice(0, colonIdx + 1)}
                            </strong>
                            {leadLine.slice(colonIdx + 1)}
                          </>
                        ) : (
                          leadLine
                        )}
                      </p>
                      {subLines.length > 0 && (
                        <ul className="space-y-1.5 pl-4 border-l border-neutral-300 dark:border-neutral-700">
                          {subLines.map((sub, j) => {
                            const clean = sub.replace(/^[•\-]\s*/, "");
                            const sc = clean.indexOf(":");
                            const subHasLead = sc > 0 && sc < 42;
                            return (
                              <li key={j} className="text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                                {subHasLead ? (
                                  <>
                                    <span className="font-semibold text-neutral-950 dark:text-neutral-100">
                                      {clean.slice(0, sc + 1)}
                                    </span>
                                    {clean.slice(sc + 1)}
                                  </>
                                ) : (
                                  clean
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {activeQuestion.fullAnswer.mathOrCode && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-neutral-100 p-5 overflow-x-auto">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-3">
                  CODE / EQUATIONS
                </div>
                <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                  {activeQuestion.fullAnswer.mathOrCode}
                </pre>
              </div>
            )}

            {activeQuestion.fullAnswer.comparisonTable && (
              <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-xs text-left">
                  <thead className="bg-neutral-100 dark:bg-neutral-900">
                    <tr>
                      {activeQuestion.fullAnswer.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {activeQuestion.fullAnswer.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                APPLICATIONS & LIMITATIONS
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {activeQuestion.fullAnswer.applicationsAndLimits.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          );
        })()}

        {readerTab === "notes" && (
          <div className="space-y-4 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2">
                NEXT REVISION DATE
              </label>
              <input
                type="date"
                value={prog.nextRevisionAt || ""}
                onChange={(e) =>
                  onUpdateProgress(activeQuestion.id, { nextRevisionAt: e.target.value || null })
                }
                className="px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2">
                PERSONAL MEMORY TRIGGERS
              </label>
              <textarea
                rows={5}
                value={prog.notes}
                onChange={(e) => onUpdateProgress(activeQuestion.id, { notes: e.target.value })}
                placeholder="Write mnemonics, diagram checkpoints, or textbook page numbers..."
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
              />
            </div>
          </div>
        )}
        </div>

        {/* Prev / Next Question Navigation */}
        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
          {useVideoSequence ? (
            <>
              <button
                type="button"
                onClick={() =>
                  prevVideoIdx !== null && onSelectVideoIdx?.(prevVideoIdx)
                }
                disabled={prevVideoIdx === null}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition max-w-[46%] min-w-0"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {prevVideoIdx !== null
                    ? `${videoPlaylist![prevVideoIdx].label.split(":")[0]} (${videoPlaylist![prevVideoIdx].videoTimeLabel || ""}) · ${videoPlaylist![prevVideoIdx].label.split(":").slice(1).join(":").trim()}`
                    : "Start"}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  nextVideoIdx !== null && onSelectVideoIdx?.(nextVideoIdx)
                }
                disabled={nextVideoIdx === null}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition max-w-[46%] min-w-0"
              >
                <span className="truncate">
                  {nextVideoIdx !== null
                    ? `${videoPlaylist![nextVideoIdx].label.split(":")[0]} (${videoPlaylist![nextVideoIdx].videoTimeLabel || ""}) · ${videoPlaylist![nextVideoIdx].label.split(":").slice(1).join(":").trim()}`
                    : "End"}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => prevQ && setActiveQuestionId(prevQ.id)}
                disabled={!prevQ}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition max-w-[46%] min-w-0"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="truncate">{prevQ ? prevQ.topic : "Start"}</span>
              </button>
              <button
                onClick={() => nextQ && setActiveQuestionId(nextQ.id)}
                disabled={!nextQ}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition max-w-[46%] min-w-0"
              >
                <span className="truncate">{nextQ ? nextQ.topic : "End"}</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </>
          )}
        </div>

        {zoomedSrc && (
          <div
            onClick={() => setZoomedSrc(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-modal-backdrop"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white rounded-xl p-3 sm:p-4 max-h-[90vh] overflow-auto animate-modal-in"
            >
              <button
                type="button"
                onClick={() => setZoomedSrc(null)}
                className="cursor-pointer sticky top-2 float-right p-1.5 rounded-lg bg-neutral-950 text-white hover:opacity-80"
                aria-label="Close enlarged diagram"
              >
                <X className="w-4 h-4" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={zoomedSrc}
                alt={`${activeQuestion.topic} enlarged textbook diagram`}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // CLEAN QUESTION INDEX LIST
  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            QUESTION BANK · SORTED BY EXAM FREQUENCY
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            {questions.length} Verified Topics
          </h1>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics, algorithms, formulas..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
          />
        </div>
      </div>

      {/* Minimal Text Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-neutral-200 dark:border-neutral-800 text-xs">
        <button
          onClick={() => setModuleFilter("all")}
          className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
            moduleFilter === "all"
              ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
              : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
          }`}
        >
          All
        </button>
        {modules.map((m) => (
          <button
            key={m.id}
            onClick={() => setModuleFilter(m.id)}
            className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
              moduleFilter === m.id
                ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
            }`}
          >
            M{m.id}
          </button>
        ))}

        <span className="text-neutral-300 dark:text-neutral-700">|</span>

        <button
          onClick={() => setPriorityFilter((p) => (p === "4-of-4" ? "all" : "4-of-4"))}
          className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
            priorityFilter === "4-of-4"
              ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
              : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
          }`}
        >
          {totalPapers > 0 ? `${totalPapers}/${totalPapers} Only` : "All Papers"}
        </button>

        <button
          onClick={() => setBookmarkedOnly((b) => !b)}
          className={`cursor-pointer px-2.5 py-1 rounded-md font-mono transition ${
            bookmarkedOnly
              ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
              : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
          }`}
        >
          Saved
        </button>
      </div>

      {/* Ultra-Clean List */}
      <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
        {filtered.map((q, idx) => {
          const prog = progressMap[q.id];
          const isFour = q.totalPapersInDataset > 0 && q.crossPaperCount === q.totalPapersInDataset;
          return (
            <button
              key={q.id}
              onClick={() => {
                onBrowseQuestionDirect?.();
                setActiveQuestionId(q.id);
              }}
              style={{ "--stagger": Math.min(idx, 14) } as React.CSSProperties}
              className="cursor-pointer w-full py-5 flex items-center justify-between gap-4 text-left group hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 px-2 -mx-2 rounded-lg transition-all duration-150 animate-stagger"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span
                  className={`shrink-0 font-mono text-[11px] font-bold px-2 py-0.5 rounded border mt-0.5 ${
                    isFour
                      ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                      : "border-neutral-300 dark:border-neutral-700 text-neutral-500"
                  }`}
                >
                  {q.priority === "syllabus" ? "SYLL" : `${q.crossPaperCount}/${q.totalPapersInDataset}`}
                </span>

                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-mono text-neutral-500">
                    Module {q.module} · {q.marksRange}M
                    {q.textbookSource ? ` · PDF p. ${q.textbookSource.pdfPage}` : ""}
                    {prog?.status && prog.status !== "not-started" ? ` · ${STATUS_LABELS[prog.status]}` : ""}
                  </div>
                  <div className="font-semibold text-base text-neutral-950 dark:text-neutral-50 leading-snug">
                    {q.topic}
                  </div>
                  <div className="text-xs text-neutral-500 line-clamp-1">
                    {q.question}
                  </div>
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-white group-hover:translate-x-1 shrink-0 transition-all duration-150" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
