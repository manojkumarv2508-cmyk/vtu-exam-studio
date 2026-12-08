"use client";

import React, { useMemo } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { PlanId, QuestionItem, StudyPlan } from "@/types/study";

interface Props {
  subjectCode: string;
  plans: Record<PlanId, StudyPlan>;
  questions: QuestionItem[];
  activePlanId: PlanId;
  onChangePlan: (planId: PlanId) => void;
  secondsLeft: number;
  running: boolean;
  viewedBlockIdx: number | null;
  onToggleRunning: () => void;
  onResetTimer: () => void;
  onJumpToBlock: (idx: number) => void;
  checklistState: Record<string, boolean>;
  onToggleChecklist: (planId: PlanId, itemId: string) => void;
  onJumpToQuestion: (questionId: string) => void;
  warRoomFocus: boolean;
  onToggleWarRoomFocus: () => void;
}

export function formatHMS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const PLAN_OPTIONS: Array<{ id: PlanId; label: string; sub: string }> = [
  { id: "5h", label: "5 Hours", sub: "35+ Pass Lock" },
  { id: "12h", label: "12 Hours", sub: "50–60 Target" },
  { id: "24h", label: "24 Hours", sub: "90+ Mastery" },
];

export function StudyTimerCenterpiece({
  subjectCode,
  plans,
  questions,
  activePlanId,
  onChangePlan,
  secondsLeft,
  running,
  viewedBlockIdx,
  onToggleRunning,
  onResetTimer,
  onJumpToBlock,
  checklistState,
  onToggleChecklist,
  onJumpToQuestion,
  warRoomFocus,
  onToggleWarRoomFocus,
}: Props) {
  const plan = plans[activePlanId] || plans["5h"];
  const totalSeconds = plan.totalMinutes * 60;

  const elapsedMinutes = (totalSeconds - secondsLeft) / 60;
  const timedBlockIndex = useMemo(() => {
    const idx = plan.blocks.findIndex(
      (b) => elapsedMinutes >= b.startMin && elapsedMinutes < b.endMin
    );
    return idx === -1 ? plan.blocks.length - 1 : idx;
  }, [plan.blocks, elapsedMinutes]);

  const currentIdx = viewedBlockIdx !== null ? viewedBlockIdx : timedBlockIndex;
  const activeBlock = plan.blocks[currentIdx] ?? plan.blocks[0];

  const checkedCount = plan.checklist.filter(
    (item) => checklistState[`${activePlanId}:${item.id}`]
  ).length;

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-4">
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            {subjectCode} · 5 MANDATORY MODULES · 4 PAPERS MAPPED
          </span>
          <button
            onClick={onToggleWarRoomFocus}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
          >
            {warRoomFocus ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {warRoomFocus ? "Exit Focus" : "Focus"}
          </button>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-neutral-950 dark:text-white">
            {running ? activeBlock.title : "Pick your clock. Pass the exam."}
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            {running
              ? `${activeBlock.moduleLabel} · ${activeBlock.timeLabel}. Finish the minimum output below before stepping forward.`
              : "VTU requires one full question from every module. Choose your hours, follow one block at a time, and open answers right from the card."}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {PLAN_OPTIONS.map((opt) => {
            const active = opt.id === activePlanId;
            return (
              <button
                key={opt.id}
                onClick={() => onChangePlan(opt.id)}
                className={`cursor-pointer rounded-xl border px-4 py-3.5 text-left transition ${
                  active
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
                }`}
              >
                <div className="font-mono text-sm font-bold">{opt.label}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    active ? "opacity-80" : "text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {opt.sub}
                </div>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                  STEP {String(currentIdx + 1).padStart(2, "0")} OF {String(plan.blocks.length).padStart(2, "0")} · {activeBlock.timeLabel} · {activeBlock.moduleLabel}
                </div>
                <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight tabular-nums mt-1.5">
                  {formatHMS(secondsLeft)}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onToggleRunning}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2.5 text-sm font-semibold transition"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {running ? "Pause" : secondsLeft < totalSeconds ? "Resume" : "Start Sprint"}
                </button>
                <button
                  onClick={onResetTimer}
                  title="Reset sprint"
                  className="cursor-pointer p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-lg sm:text-xl font-semibold leading-snug text-neutral-950 dark:text-neutral-50">
                {activeBlock.title}
              </div>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {activeBlock.whatToStudy}
              </p>
              <p className="text-xs font-mono text-neutral-500 pt-1">
                GOAL → {activeBlock.minOutput}
              </p>
            </div>

            {activeBlock.linkedQuestionIds.length > 0 && (
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                  OPEN ANSWERS FOR THIS BLOCK
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeBlock.linkedQuestionIds.map((qid) => {
                    const qObj = questions.find((q) => q.id === qid);
                    return (
                      <button
                        key={qid}
                        onClick={() => onJumpToQuestion(qid)}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-medium hover:border-neutral-950 dark:hover:border-white transition"
                      >
                        <span>{qObj?.topic || qid}</span>
                        {qObj && (
                          <span className="font-mono text-[10px] text-neutral-500">
                            ({qObj.crossPaperCount}/{qObj.totalPapersInDataset})
                          </span>
                        )}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <button
                onClick={() => onJumpToBlock(currentIdx - 1)}
                disabled={currentIdx === 0}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
              >
                <span className="w-7 h-7 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4" />
                </span>
                Previous block
              </button>

              <div className="flex items-center gap-1.5">
                {plan.blocks.map((b, idx) => (
                  <button
                    key={b.id}
                    onClick={() => onJumpToBlock(idx)}
                    aria-label={`Jump to block ${idx + 1}`}
                    className={`cursor-pointer h-1.5 rounded-full transition-all ${
                      idx === currentIdx
                        ? "w-6 bg-neutral-950 dark:bg-white"
                        : "w-1.5 bg-neutral-300 dark:bg-neutral-700"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => onJumpToBlock(currentIdx + 1)}
                disabled={currentIdx === plan.blocks.length - 1}
                className="cursor-pointer disabled:opacity-30 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
              >
                Next block
                <span className="w-7 h-7 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              CHECKLIST · {checkedCount} OF {plan.checklist.length} COMPLETE
            </div>
            <h2 className="text-lg font-semibold mt-1">Must-Know Topics for This Clock</h2>
          </div>
          <span className="text-xs text-neutral-500 hidden sm:inline">
            {plan.targetScore}
          </span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
          {plan.checklist.map((item) => {
            const key = `${activePlanId}:${item.id}`;
            const done = Boolean(checklistState[key]);
            return (
              <div
                key={item.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 text-left flex-1 min-w-0">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Tick ${item.label}`}
                    onClick={() => onToggleChecklist(activePlanId, item.id)}
                    className={`cursor-pointer w-5 h-5 rounded border flex items-center justify-center shrink-0 transition ${
                      done
                        ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black"
                        : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-500"
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={`text-sm truncate ${
                      done ? "line-through text-neutral-400 dark:text-neutral-600" : "text-neutral-900 dark:text-neutral-100"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {item.linkedQuestionId && (
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion(item.linkedQuestionId!)}
                    className="cursor-pointer shrink-0 text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
                  >
                    Read →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
