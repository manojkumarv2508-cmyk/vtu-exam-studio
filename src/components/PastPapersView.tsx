"use client";

import React, { useState } from "react";
import { ArrowUpRight, Calendar, FileText, Layers } from "lucide-react";
import { ExamPaper, QuestionItem } from "@/types/study";

interface Props {
  papers: ExamPaper[];
  questions: QuestionItem[];
  onJumpToQuestion: (questionId: string) => void;
}

export function PastPapersView({ papers, questions, onJumpToQuestion }: Props) {
  const [selectedPaperId, setSelectedPaperId] = useState<string>(papers[0]?.id || "");
  const activePaper = papers.find((p) => p.id === selectedPaperId) || papers[0];

  if (papers.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center text-sm text-zinc-500">
        No past papers attached to this subject pack yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {papers.map((paper) => {
          const active = paper.id === activePaper?.id;
          return (
            <button
              key={paper.id}
              onClick={() => setSelectedPaperId(paper.id)}
              className={`cursor-pointer p-4 rounded-xl border text-left transition ${
                active
                  ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                  : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-500"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
                <span>{paper.scheme}</span>
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-sm mt-1">{paper.dateLabel}</div>
              <div className={`text-[11px] mt-1 font-mono ${active ? "opacity-80" : "text-zinc-500"}`}>
                10 Full Qs · 100 Marks
              </div>
            </button>
          );
        })}
      </div>

      {/* Cross-Paper Repetition Matrix */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-zinc-500" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Verified Cross-Paper Frequency ({papers.length} VTU Exams)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {questions
            .slice()
            .sort((a, b) => b.crossPaperCount - a.crossPaperCount)
            .slice(0, 9)
            .map((q) => (
              <button
                key={q.id}
                onClick={() => onJumpToQuestion(q.id)}
                className="cursor-pointer flex items-center justify-between gap-2 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-zinc-200 text-left transition"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-zinc-500">Module {q.module}</div>
                  <div className="text-xs font-semibold truncate text-zinc-900 dark:text-zinc-100">
                    {q.topic}
                  </div>
                </div>
                <span
                  className={`shrink-0 font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                    q.crossPaperCount >= 4
                      ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                      : "border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {q.crossPaperCount}/{papers.length}
                </span>
              </button>
            ))}
        </div>
      </div>

      {activePaper && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
          <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50">
                  {activePaper.title}
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-500">Time: 3 hrs · Max. Marks: 100</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">{activePaper.sourceNote}</p>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {[1, 2, 3, 4, 5].map((modNum) => {
              const modQs = activePaper.questions.filter((q) => q.module === modNum);
              return (
                <div key={modNum} className="p-5 space-y-4">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                    Module {modNum} — Choose ONE Full Question
                  </div>

                  {modQs.map((fq, idx) => (
                    <div key={fq.qNo} className="space-y-2">
                      {idx === 1 && (
                        <div className="text-center text-[11px] font-mono font-bold tracking-widest text-zinc-400 py-1">
                          — OR —
                        </div>
                      )}
                      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                        <table className="w-full text-sm">
                          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                            {fq.subQuestions.map((sq, sIdx) => (
                              <tr key={sq.part} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/60">
                                <td className="px-3 py-2.5 font-mono font-bold text-xs w-14 align-top text-zinc-500">
                                  {sIdx === 0 ? fq.qNo : ""}
                                </td>
                                <td className="px-2 py-2.5 font-mono font-semibold text-xs w-8 align-top">
                                  {sq.part}.
                                </td>
                                <td className="px-3 py-2.5 text-zinc-900 dark:text-zinc-100">
                                  {sq.prompt}
                                  {sq.linkedQuestionId && (
                                    <button
                                      onClick={() => onJumpToQuestion(sq.linkedQuestionId!)}
                                      className="cursor-pointer ml-2 inline-flex items-center gap-0.5 text-xs font-mono font-semibold underline text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                                    >
                                      Answer <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                  )}
                                </td>
                                <td className="px-3 py-2.5 font-mono text-xs font-bold w-14 text-right align-top">
                                  {sq.marks}M
                                </td>
                                <td className="px-3 py-2.5 font-mono text-[11px] text-zinc-500 w-20 text-right align-top hidden sm:table-cell">
                                  {sq.bloom} · {sq.co}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
