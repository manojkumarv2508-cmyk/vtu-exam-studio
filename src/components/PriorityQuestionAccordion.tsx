/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useMemo, useState } from "react";
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Code2,
  Image as ImageIcon,
  Search,
  Star,
} from "lucide-react";
import {
  ModuleInfo,
  PlanId,
  QuestionItem,
  QuestionProgress,
  StudyStatus,
} from "@/types/study";
import { isQuestionInLevel } from "@/lib/zip-exporter";
import { DiagramRenderer } from "./DiagramRenderer";
import { KeywordText } from "./KeywordText";

interface Props {
  modules: ModuleInfo[];
  questions: QuestionItem[];
  selectedLevel: PlanId;
  selectedModules: number[];
  progressMap: Record<string, QuestionProgress>;
  onUpdateProgress: (questionId: string, patch: Partial<QuestionProgress>) => void;
  onChangeModulesClick: () => void;
  initialOpenQuestionId?: string | null;
}

const STATUS_LABELS: Record<StudyStatus, string> = {
  "not-started": "Not Started",
  reading: "Reading",
  understood: "Understood",
  "need-revision": "Need Revision",
  "can-write": "Can Write",
  completed: "Completed",
};

export function PriorityQuestionAccordion({
  modules,
  questions,
  selectedLevel,
  selectedModules,
  progressMap,
  onUpdateProgress,
  onChangeModulesClick,
  initialOpenQuestionId,
}: Props) {
  const [moduleSubFilter, setModuleSubFilter] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    initialOpenQuestionId ? { [initialOpenQuestionId]: true } : {}
  );
  const [formatById, setFormatById] = useState<Record<string, "both" | "crash" | "full">>({});

  const sortedQuestions = useMemo(() => {
    return questions
      .filter((q) => {
        if (!selectedModules.includes(q.module)) return false;
        if (!isQuestionInLevel(q.level, selectedLevel)) return false;
        if (moduleSubFilter !== "all" && q.module !== moduleSubFilter) return false;
        if (search.trim()) {
          const hay = `${q.topic} ${q.question} ${q.keywords.join(" ")}`.toLowerCase();
          if (!hay.includes(search.toLowerCase())) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (b.crossPaperCount !== a.crossPaperCount) {
          return b.crossPaperCount - a.crossPaperCount;
        }
        return a.module - b.module;
      });
  }, [questions, selectedModules, selectedLevel, moduleSubFilter, search]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full space-y-6">
      {/* Header + Filter Controls */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            STAGE 03 · PRIORITY-WISE ACCORDION · LEVEL {selectedLevel.toUpperCase()}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {sortedQuestions.length} Priority Questions
          </h1>
          <p className="text-xs text-neutral-500">
            Ordered by cross-paper frequency (4/4 → 3/4 → 2/4 → 1/4). Tap any question to drop down both answer formats, highlighted evaluator keywords, and textbook diagrams.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter keywords or topic..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
            />
          </div>

          <button
            onClick={onChangeModulesClick}
            className="cursor-pointer px-4 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:border-neutral-950 dark:hover:border-white transition"
          >
            Edit Modules ({selectedModules.length})
          </button>
        </div>
      </div>

      {/* Module Quick Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setModuleSubFilter("all")}
          className={`cursor-pointer px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition ${
            moduleSubFilter === "all"
              ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
              : "border-neutral-200 dark:border-neutral-800 text-neutral-500"
          }`}
        >
          All Selected ({sortedQuestions.length})
        </button>
        {modules
          .filter((m) => selectedModules.includes(m.id))
          .map((m) => (
            <button
              key={m.id}
              onClick={() => setModuleSubFilter(m.id)}
              className={`cursor-pointer px-3 py-1.5 rounded-full text-xs font-mono border transition ${
                moduleSubFilter === m.id
                  ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white font-semibold"
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-500"
              }`}
            >
              M{m.id}: {m.shortTitle} {m.isEasyModule ? "· EASY" : ""}
            </button>
          ))}
      </div>

      {/* Priority Accordion List */}
      <div className="space-y-3">
        {sortedQuestions.map((q, idx) => {
          const isOpen = Boolean(openIds[q.id]);
          const formatMode = formatById[q.id] || "both";
          const prog: QuestionProgress = progressMap[q.id] || {
            status: "not-started",
            confidence: 0,
            bookmarked: false,
            notes: "",
            lastStudiedAt: null,
            nextRevisionAt: null,
          };

          return (
            <div
              key={q.id}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black overflow-hidden transition"
            >
              {/* Accordion Header */}
              <div
                onClick={() => toggleOpen(q.id)}
                className="cursor-pointer p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-neutral-50/70 dark:hover:bg-neutral-950 transition"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                    <span
                      className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded border ${
                        q.crossPaperCount >= 4
                          ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                          : "border-neutral-300 dark:border-neutral-700"
                      }`}
                    >
                      {q.crossPaperCount}/{q.totalPapersInDataset}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-500">#{idx + 1}</span>
                  </div>

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-500">
                      <span>MODULE {q.module}</span>
                      <span>·</span>
                      <span>LEVEL {q.level.toUpperCase()}</span>
                      <span>·</span>
                      <span>{q.marksRange} MARKS</span>
                      <span>·</span>
                      <span>{q.textbookCitation}</span>
                      {q.isPyqSupplement && (
                        <span className="px-1.5 py-0.5 rounded border border-neutral-400 dark:border-neutral-600 text-[10px] font-bold">
                          PYQ SUPPLEMENT
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                      {q.question}
                    </h3>

                    <p className="text-xs text-neutral-500">
                      {q.whyImportant} ·{" "}
                      <span className="font-mono">
                        {q.appearances.map((a) => `${a.exam} [${a.questionNumbers.join(",")}]`).join(" · ")}
                      </span>
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onUpdateProgress(q.id, { bookmarked: !prog.bookmarked })}
                    className="cursor-pointer p-2 rounded-lg border border-neutral-200 dark:border-neutral-800"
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

                  <button
                    onClick={() => toggleOpen(q.id)}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:border-neutral-950 dark:hover:border-white"
                  >
                    {isOpen ? "Hide Answer" : "Open 2-Format Answer"}
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Dropped-Down Dual-Format Answer + Textbook Screenshots + Keywords */}
              {isOpen && (
                <div className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-950 p-5 sm:p-6 space-y-6">
                  {/* Top Bar inside Accordion: Format Toggle + Tracker */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                    <div className="flex flex-wrap items-center gap-2">
                      {[
                        { id: "both", label: "Split View (Both Formats)" },
                        { id: "crash", label: "Format 1: 5h Crash" },
                        { id: "full", label: "Format 2: Full 10-Mark" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          onClick={() =>
                            setFormatById((p) => ({ ...p, [q.id]: m.id as "both" | "crash" | "full" }))
                          }
                          className={`cursor-pointer px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                            formatMode === m.id
                              ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                              : "border-neutral-300 dark:border-neutral-700"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={prog.status}
                        onChange={(e) =>
                          onUpdateProgress(q.id, {
                            status: e.target.value as StudyStatus,
                            lastStudiedAt: new Date().toISOString().slice(0, 10),
                          })
                        }
                        className="cursor-pointer px-2.5 py-1.5 text-xs font-mono rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
                      >
                        {Object.entries(STATUS_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() =>
                              onUpdateProgress(q.id, {
                                confidence: star,
                                lastStudiedAt: new Date().toISOString().slice(0, 10),
                              })
                            }
                            className="cursor-pointer p-0.5"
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
                    </div>
                  </div>

                  {/* Highlighted Keywords Strip */}
                  {q.keywords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                        EVALUATOR KEYWORDS:
                      </span>
                      {q.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold px-2 py-0.5 rounded-[3px] text-[11px]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Full-Width 2-Format Content Grid */}
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      formatMode === "both" ? "xl:grid-cols-12" : ""
                    }`}
                  >
                    {/* FORMAT 1: 5h CRASH */}
                    {(formatMode === "both" || formatMode === "crash") && (
                      <div
                        className={`${
                          formatMode === "both" ? "xl:col-span-5" : ""
                        } rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-5 space-y-4`}
                      >
                        <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
                          FORMAT 01 · 5H LAST-MINUTE CRASH
                        </div>

                        {q.crashFormula && (
                          <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 font-mono text-xs overflow-x-auto">
                            {q.crashFormula}
                          </div>
                        )}

                        <ul className="space-y-2.5 text-sm leading-relaxed">
                          {q.crashBullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="font-mono text-xs text-neutral-400 mt-0.5 shrink-0">
                                {String(i + 1).padStart(2, "0")}.
                              </span>
                              <span>
                                <KeywordText text={b} keywords={q.keywords} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* FORMAT 2: FULL 10-MARK EVALUATOR ANSWER */}
                    {(formatMode === "both" || formatMode === "full") && (
                      <div
                        className={`${
                          formatMode === "both" ? "xl:col-span-7" : ""
                        } rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-5 space-y-4 text-sm leading-relaxed`}
                      >
                        <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
                          FORMAT 02 · FULL 10-MARK EVALUATOR ANSWER
                        </div>

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
                            DEFINITION (2–3 MARKS)
                          </div>
                          <p>
                            <KeywordText text={q.fullAnswer.definition} keywords={q.keywords} />
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                            WORKING & KEYWORDS (4–5 MARKS)
                          </div>
                          {q.fullAnswer.workingSteps.map((step, sIdx) => (
                            <p key={sIdx}>
                              <KeywordText text={step} keywords={q.keywords} />
                            </p>
                          ))}
                        </div>

                        {q.fullAnswer.mathOrCode && (
                          <div className="rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-100 p-4 overflow-x-auto">
                            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400 mb-2">
                              <Code2 className="w-3.5 h-3.5" /> Code / Math
                            </div>
                            <pre className="font-mono text-xs whitespace-pre leading-relaxed">
                              {q.fullAnswer.mathOrCode}
                            </pre>
                          </div>
                        )}

                        {q.fullAnswer.comparisonTable && (
                          <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
                            <table className="w-full text-xs text-left">
                              <thead className="bg-neutral-100 dark:bg-neutral-900">
                                <tr>
                                  {q.fullAnswer.comparisonTable.headers.map((h, i) => (
                                    <th key={i} className="px-3 py-2 font-bold">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {q.fullAnswer.comparisonTable.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="px-3 py-2">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
                            APPLICATIONS & NOTES
                          </div>
                          <ul className="list-disc list-inside space-y-1 text-xs text-neutral-600 dark:text-neutral-300">
                            {q.fullAnswer.applicationsAndLimits.map((a, idx) => (
                              <li key={idx}>
                                <KeywordText text={a} keywords={q.keywords} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Textbook Diagram Screenshots + Clean SVG */}
                  {((q.diagramImages && q.diagramImages.length > 0) || q.diagramId) && (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                        <ImageIcon className="w-3.5 h-3.5" />
                        TEXTBOOK FIGURE SCREENSHOTS & EXAM DIAGRAM (3–4 MARKS)
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {q.diagramImages?.map((img) => (
                          <figure
                            key={img.src}
                            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white p-3 space-y-2"
                          >
                            {/* Kept on pure white paper background so scanned textbook figures stay 100% legible */}
                            <img
                              src={img.src}
                              alt={img.caption}
                              className="w-full h-auto rounded border border-neutral-200"
                            />
                            <figcaption className="text-xs font-mono text-neutral-700">
                              {img.caption}
                            </figcaption>
                          </figure>
                        ))}

                        {q.diagramId && (
                          <div className="space-y-2">
                            <DiagramRenderer diagramId={q.diagramId} />
                            <div className="text-[11px] font-mono text-neutral-500">
                              Clean sketch template to draw on VTU answer booklet
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Personal Notes Row */}
                  <div className="pt-2">
                    <input
                      value={prog.notes}
                      onChange={(e) => onUpdateProgress(q.id, { notes: e.target.value })}
                      placeholder="Add personal exam note or mnemonic for this question..."
                      className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
