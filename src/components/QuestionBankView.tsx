"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Code2,
  Search,
  Star,
  Zap,
} from "lucide-react";
import {
  ModuleInfo,
  PriorityTier,
  QuestionItem,
  QuestionProgress,
  StudyStatus,
} from "@/types/study";
import { DiagramRenderer } from "./DiagramRenderer";

interface Props {
  modules: ModuleInfo[];
  questions: QuestionItem[];
  progressMap: Record<string, QuestionProgress>;
  onUpdateProgress: (questionId: string, patch: Partial<QuestionProgress>) => void;
  focusedQuestionId: string | null;
  onClearFocusedQuestion: () => void;
}

const STATUS_LABELS: Record<StudyStatus, string> = {
  "not-started": "Not Started",
  reading: "Reading",
  understood: "Understood",
  "need-revision": "Need Revision",
  "can-write": "Can Write",
  completed: "Completed",
};

const PRIORITY_STYLE: Record<PriorityTier, { label: string; cls: string }> = {
  "4-of-4": {
    label: "4/4 PAPERS",
    cls: "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50",
  },
  "3-of-4": {
    label: "3/4 PAPERS",
    cls: "bg-zinc-200 text-zinc-950 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700",
  },
  "2-of-4": {
    label: "2/4 PAPERS",
    cls: "bg-white text-zinc-700 border-zinc-300 dark:bg-zinc-950 dark:text-zinc-300 dark:border-zinc-700",
  },
  "1-of-4": {
    label: "1/4 PAPER",
    cls: "bg-white text-zinc-500 border-zinc-200 dark:bg-zinc-950 dark:text-zinc-500 dark:border-zinc-800",
  },
};

export function QuestionBankView({
  modules,
  questions,
  progressMap,
  onUpdateProgress,
  focusedQuestionId,
  onClearFocusedQuestion,
}: Props) {
  const [moduleFilter, setModuleFilter] = useState<number | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityTier | "all">("all");
  const [statusFilter, setStatusFilter] = useState<StudyStatus | "bookmarked" | "all">("all");
  const [search, setSearch] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    focusedQuestionId ? { [focusedQuestionId]: true } : {}
  );
  const [activeTabById, setActiveTabById] = useState<Record<string, "crash" | "full" | "tracker">>({});

  useEffect(() => {
    if (focusedQuestionId) {
      const el = document.getElementById(`q-card-${focusedQuestionId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      onClearFocusedQuestion();
    }
  }, [focusedQuestionId, onClearFocusedQuestion]);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (moduleFilter !== "all" && q.module !== moduleFilter) return false;
      if (priorityFilter !== "all" && q.priority !== priorityFilter) return false;
      const prog = progressMap[q.id];
      if (statusFilter === "bookmarked" && !prog?.bookmarked) return false;
      if (statusFilter !== "all" && statusFilter !== "bookmarked") {
        const st = prog?.status ?? "not-started";
        if (st !== statusFilter) return false;
      }
      if (search.trim()) {
        const needle = search.toLowerCase();
        const hay = `${q.id} ${q.topic} ${q.question} ${q.whyImportant}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [questions, moduleFilter, priorityFilter, statusFilter, search, progressMap]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {/* Filter Toolbar */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic, question, LeNet, LSTM, Straw-Man, AdaDelta..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-100"
            />
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as PriorityTier | "all")}
            className="cursor-pointer px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
          >
            <option value="all">All Frequencies</option>
            <option value="4-of-4">4/4 Papers (Guaranteed)</option>
            <option value="3-of-4">3/4 Papers (High)</option>
            <option value="2-of-4">2/4 Papers (Medium)</option>
            <option value="1-of-4">1/4 Paper</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StudyStatus | "bookmarked" | "all")}
            className="cursor-pointer px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
          >
            <option value="all">All Statuses</option>
            <option value="bookmarked">Bookmarked Only</option>
            <option value="not-started">Not Started</option>
            <option value="reading">Reading</option>
            <option value="understood">Understood</option>
            <option value="need-revision">Need Revision</option>
            <option value="can-write">Can Write Without Notes</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setModuleFilter("all")}
            className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition ${
              moduleFilter === "all"
                ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400"
            }`}
          >
            ALL ({questions.length})
          </button>
          {modules.map((m) => {
            const count = questions.filter((q) => q.module === m.id).length;
            return (
              <button
                key={m.id}
                onClick={() => setModuleFilter(m.id)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  moduleFilter === m.id
                    ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                    : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400"
                }`}
              >
                M{m.id}: {m.shortTitle} ({count})
              </button>
            );
          })}
          <span className="ml-auto text-xs font-mono text-zinc-500">
            {filtered.length} shown
          </span>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-3">
        {filtered.map((q) => {
          const prog: QuestionProgress = progressMap[q.id] || {
            status: "not-started",
            confidence: 0,
            bookmarked: false,
            notes: "",
            lastStudiedAt: null,
            nextRevisionAt: null,
          };
          const isExpanded = Boolean(expandedIds[q.id]);
          const activeTab = activeTabById[q.id] || "crash";
          const prio = PRIORITY_STYLE[q.priority];

          return (
            <div
              key={q.id}
              id={`q-card-${q.id}`}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden transition"
            >
              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700">
                      M{q.module}
                    </span>
                    <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${prio.cls}`}>
                      {prio.label}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {q.marksRange}M
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {STATUS_LABELS[prog.status]}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5" title="Self-confidence rating">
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
                                ? "fill-zinc-950 text-zinc-950 dark:fill-zinc-50 dark:text-zinc-50"
                                : "text-zinc-300 dark:text-zinc-700"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => onUpdateProgress(q.id, { bookmarked: !prog.bookmarked })}
                      className="cursor-pointer p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      title="Bookmark for last-minute revision"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          prog.bookmarked
                            ? "fill-zinc-950 text-zinc-950 dark:fill-zinc-50 dark:text-zinc-50"
                            : "text-zinc-400"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {q.topic}
                    </div>
                    <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                      {q.question}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">Evidence:</span>{" "}
                      {q.whyImportant}{" "}
                      <span className="font-mono">
                        ({q.appearances.map((a) => `${a.exam} ${a.questionNumbers.join(",")}`).join(" · ")})
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => toggleExpand(q.id)}
                    className={`cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
                      isExpanded
                        ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                        : "border-zinc-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-200"
                    }`}
                  >
                    {isExpanded ? "Hide Answer" : "Study Answer"}
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950 p-5 space-y-4">
                  <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <button
                      onClick={() => setActiveTabById((p) => ({ ...p, [q.id]: "crash" }))}
                      className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        activeTab === "crash"
                          ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                          : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" /> 5h Crash Bullets & Diagram
                    </button>
                    <button
                      onClick={() => setActiveTabById((p) => ({ ...p, [q.id]: "full" }))}
                      className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        activeTab === "full"
                          ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                          : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Full 10-Mark Answer
                    </button>
                    <button
                      onClick={() => setActiveTabById((p) => ({ ...p, [q.id]: "tracker" }))}
                      className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        activeTab === "tracker"
                          ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                          : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <ClipboardList className="w-3.5 h-3.5" /> Status & Notes
                    </button>
                  </div>

                  {activeTab === "crash" && (
                    <div className="space-y-4">
                      {q.crashFormula && (
                        <div className="rounded-lg bg-zinc-950 text-zinc-100 border border-zinc-800 px-4 py-2.5 font-mono text-xs overflow-x-auto">
                          <span className="text-zinc-400 mr-2">FORMULA:</span>
                          {q.crashFormula}
                        </div>
                      )}
                      <ul className="space-y-2">
                        {q.crashBullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-zinc-200">
                            <span className="font-mono text-xs text-zinc-400 mt-0.5 shrink-0">
                              {String(i + 1).padStart(2, "0")}.
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      {q.diagramId && (
                        <div>
                          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-2">
                            Exam Diagram
                          </div>
                          <DiagramRenderer diagramId={q.diagramId} />
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "full" && (
                    <div className="space-y-4 text-sm text-zinc-800 dark:text-zinc-200">
                      <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-1">
                          1. Definition & Core Concept
                        </div>
                        <p className="leading-relaxed">{q.fullAnswer.definition}</p>
                      </div>

                      {q.diagramId && (
                        <div>
                          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-2">
                            2. Architecture / Block Diagram
                          </div>
                          <DiagramRenderer diagramId={q.diagramId} />
                        </div>
                      )}

                      <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-2">
                          3. Step-by-Step Working
                        </div>
                        <div className="space-y-2 leading-relaxed">
                          {q.fullAnswer.workingSteps.map((step, i) => (
                            <p key={i}>{step}</p>
                          ))}
                        </div>
                      </div>

                      {q.fullAnswer.mathOrCode && (
                        <div className="rounded-lg bg-zinc-950 text-zinc-100 border border-zinc-800 p-4 overflow-x-auto">
                          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">
                            <Code2 className="w-4 h-4" /> Code / Equations
                          </div>
                          <pre className="font-mono text-xs leading-relaxed whitespace-pre">
                            {q.fullAnswer.mathOrCode}
                          </pre>
                        </div>
                      )}

                      {q.fullAnswer.comparisonTable && (
                        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <table className="w-full text-xs text-left">
                            <thead className="bg-zinc-100 dark:bg-zinc-900">
                              <tr>
                                {q.fullAnswer.comparisonTable.headers.map((h, i) => (
                                  <th key={i} className="px-3 py-2 font-bold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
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

                      <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-1">
                          Applications & Limitations
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          {q.fullAnswer.applicationsAndLimits.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === "tracker" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-1">
                            Study Status
                          </label>
                          <select
                            value={prog.status}
                            onChange={(e) =>
                              onUpdateProgress(q.id, {
                                status: e.target.value as StudyStatus,
                                lastStudiedAt: new Date().toISOString().slice(0, 10),
                              })
                            }
                            className="cursor-pointer w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                          >
                            {Object.entries(STATUS_LABELS).map(([k, v]) => (
                              <option key={k} value={k}>
                                {v}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-1">
                            Next Revision Date
                          </label>
                          <input
                            type="date"
                            value={prog.nextRevisionAt || ""}
                            onChange={(e) =>
                              onUpdateProgress(q.id, { nextRevisionAt: e.target.value || null })
                            }
                            className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-1">
                          Personal Memory Triggers / Notes
                        </label>
                        <textarea
                          rows={4}
                          value={prog.notes}
                          onChange={(e) => onUpdateProgress(q.id, { notes: e.target.value })}
                          placeholder="Mnemonics, diagram reminders, textbook page refs..."
                          className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
