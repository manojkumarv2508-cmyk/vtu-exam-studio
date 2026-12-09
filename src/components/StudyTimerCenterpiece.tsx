"use client";

import React, { useMemo, useState } from "react";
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
  Video,
  X,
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
  { id: "must", label: "Must Complete", sub: "Video · 35 IMP Qs" },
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
  const [videoOpen, setVideoOpen] = useState(false);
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

  const elapsedPct = useMemo(() => {
    if (totalSeconds <= 0) return 0;
    return Math.min(100, Math.max(0, ((totalSeconds - secondsLeft) / totalSeconds) * 100));
  }, [totalSeconds, secondsLeft]);

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-4">
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            {subjectCode} · EXAM SPRINT WORKSPACE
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
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-neutral-950 dark:text-white transition-all duration-300">
            {running ? activeBlock.title : "Pick your clock. Finish the topics."}
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            {running
              ? `${activeBlock.moduleLabel} · ${activeBlock.timeLabel}. Complete the topics below before stepping to the next block.`
              : "Easiest high-coverage modules first, densest last. Start the timer and knock out each topic one by one."}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PLAN_OPTIONS.map((opt) => {
            const active = opt.id === activePlanId;
            return (
              <button
                key={opt.id}
                onClick={() => {
                  if (opt.id !== "must") setVideoOpen(false);
                  onChangePlan(opt.id);
                }}
                className={`cursor-pointer rounded-xl border px-4 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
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

        {plan.video && (
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950 overflow-hidden animate-step-enter">
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                  <Video className="w-3.5 h-3.5" />
                  <span>{plan.video.author} · {plan.video.durationLabel}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 truncate">
                  {plan.video.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen((v) => !v)}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-4 py-2 text-xs font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] shrink-0"
              >
                {videoOpen ? <X className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {videoOpen ? "Close Video" : "Play Video Here"}
              </button>
            </div>

            {videoOpen && (
              <div className="border-t border-neutral-200 dark:border-neutral-800 bg-black">
                <div className="aspect-video w-full">
                  <iframe
                    title={plan.video.title}
                    src={`https://www.youtube-nocookie.com/embed/${plan.video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="px-4 py-2 text-[11px] font-mono text-neutral-400 border-t border-neutral-900 flex items-center justify-between">
                  <span>Sandboxed player active — playback locked inside website</span>
                  <span>Q1.1 – Q5.8</span>
                </div>
              </div>
            )}
          </div>
        )}

        {activePlanId !== "must" && (
        <div className="relative">
          <div
            className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black overflow-hidden transition-all duration-300 ${
              running ? "animate-timer-aura border-neutral-400 dark:border-neutral-600" : ""
            }`}
          >
            {/* Live Sprint Progress Bar */}
            <div className="h-0.5 w-full bg-neutral-100 dark:bg-neutral-900">
              <div
                className="h-full bg-neutral-950 dark:bg-white transition-all duration-700 ease-out"
                style={{ width: `${elapsedPct}%` }}
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    {running && (
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-950 dark:bg-white opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-950 dark:bg-white" />
                      </span>
                    )}
                    <span>
                      STEP {String(currentIdx + 1).padStart(2, "0")} OF {String(plan.blocks.length).padStart(2, "0")} · {activeBlock.timeLabel} · {activeBlock.moduleLabel}
                    </span>
                  </div>
                  <div
                    className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight tabular-nums mt-1.5 transition-opacity duration-300 ${
                      running ? "opacity-100" : "opacity-90"
                    }`}
                  >
                    {formatHMS(secondsLeft)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onToggleRunning}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
                  >
                    {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {running ? "Pause" : secondsLeft < totalSeconds ? "Resume" : "Start Sprint"}
                  </button>
                  <button
                    onClick={onResetTimer}
                    title="Reset sprint"
                    className="cursor-pointer p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition-transform duration-300 hover:-rotate-45 active:rotate-[-120deg]"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div key={activeBlock.id} className="animate-step-enter space-y-5">
                <div className="space-y-2.5">
                  <div className="text-lg sm:text-xl font-semibold leading-snug text-neutral-950 dark:text-neutral-50">
                    {activeBlock.title}
                  </div>
                  {activeBlock.humorTip && (
                    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      <span className="font-mono font-semibold text-neutral-950 dark:text-neutral-200 mr-2">
                        EXAM TIP →
                      </span>
                      {activeBlock.humorTip}
                    </div>
                  )}
                </div>

                {activeBlock.linkedQuestionIds.length > 0 && (
                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2.5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                      TOPICS TO COMPLETE ({activeBlock.linkedQuestionIds.length})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeBlock.linkedQuestionIds.map((qid) => {
                        const qObj = questions.find((q) => q.id === qid);
                        return (
                          <button
                            key={qid}
                            onClick={() => onJumpToQuestion(qid)}
                            className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 px-3.5 py-2 text-xs font-medium hover:border-neutral-950 dark:hover:border-white hover:translate-x-0.5 active:scale-[0.98] transition-all duration-150"
                          >
                            <span>{qObj?.topic || qid}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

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
        </div>
        )}
      </section>

      <section className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              CHECKLIST · {checkedCount} OF {plan.checklist.length} COMPLETE
            </div>
            <h2 className="text-lg font-semibold mt-1">Topics to Complete</h2>
          </div>
          <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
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
                className="py-3.5 flex items-center justify-between gap-4 animate-stagger hover:bg-neutral-50/70 dark:hover:bg-neutral-950/60 px-2 -mx-2 rounded-lg transition-colors duration-150"
              >
                <div className="flex items-center gap-3.5 text-left flex-1 min-w-0">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Tick ${item.label}`}
                    onClick={() => onToggleChecklist(activePlanId, item.id)}
                    className={`cursor-pointer w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all duration-150 ${
                      done
                        ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black animate-check-pop"
                        : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-500"
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={`text-sm truncate transition-colors duration-200 ${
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
