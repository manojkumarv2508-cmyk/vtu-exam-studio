"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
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
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-8 text-center text-sm text-neutral-500">
        No past papers attached to this subject pack yet.
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-page-enter">
      <div className={`grid grid-cols-2 ${papers.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"} gap-3`}>
        {papers.map((paper) => {
          const active = paper.id === activePaper?.id;
          return (
            <button
              key={paper.id}
              onClick={() => setSelectedPaperId(paper.id)}
              className={`cursor-pointer p-4 rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                active
                  ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                  : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-500"
              }`}
            >
              <div className="text-[11px] font-mono opacity-70">{paper.scheme}</div>
              <div className="font-bold text-sm mt-1">{paper.dateLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Top Frequency Summary */}
      <div className="space-y-3">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
          CROSS-PAPER FREQUENCY ({papers.length} EXAMS)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {questions
            .slice()
            .sort((a, b) => b.crossPaperCount - a.crossPaperCount)
            .slice(0, 6)
            .map((q) => (
              <button
                key={q.id}
                onClick={() => onJumpToQuestion(q.id)}
                className="cursor-pointer flex items-center justify-between gap-2 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-950 dark:hover:border-white hover:translate-x-0.5 text-left transition-all duration-150"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-neutral-500">M{q.module}</div>
                  <div className="text-xs font-semibold truncate">{q.topic}</div>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold">
                  {q.crossPaperCount}/{papers.length}
                </span>
              </button>
            ))}
        </div>
      </div>

      {activePaper && (
        <div key={activePaper.id} className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden animate-step-enter">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base">{activePaper.title}</h3>
              <p className="text-xs text-neutral-500 mt-0.5">{activePaper.sourceNote}</p>
            </div>
            <span className="text-xs font-mono text-neutral-500">3 hrs · 100 Marks</span>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {[1, 2, 3, 4, 5].map((modNum) => {
              const modQs = activePaper.questions.filter((q) => q.module === modNum);
              return (
                <div key={modNum} className="p-5 space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    MODULE {modNum} — CHOOSE ONE FULL QUESTION
                  </div>

                  {modQs.map((fq, idx) => (
                    <div key={fq.qNo} className="space-y-2">
                      {idx === 1 && (
                        <div className="text-center text-[11px] font-mono tracking-widest text-neutral-500 py-1">
                          — OR —
                        </div>
                      )}
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                        <table className="w-full text-sm">
                          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                            {fq.subQuestions.map((sq, sIdx) => (
                              <tr key={sq.part}>
                                <td className="px-3 py-2.5 font-mono font-bold text-xs w-14 align-top text-neutral-500">
                                  {sIdx === 0 ? fq.qNo : ""}
                                </td>
                                <td className="px-2 py-2.5 font-mono text-xs w-8 align-top">
                                  {sq.part}.
                                </td>
                                <td className="px-3 py-2.5">
                                  {sq.prompt}
                                  {sq.linkedQuestionId && (
                                    <button
                                      onClick={() => onJumpToQuestion(sq.linkedQuestionId!)}
                                      className="cursor-pointer ml-2 inline-flex items-center gap-0.5 text-xs font-mono underline text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                                    >
                                      Answer <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                  )}
                                </td>
                                <td className="px-3 py-2.5 font-mono text-xs font-bold w-14 text-right align-top">
                                  {sq.marks}M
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
