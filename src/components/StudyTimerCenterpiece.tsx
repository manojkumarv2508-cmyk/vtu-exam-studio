"use client";

import React from "react";
import {
  Check,
  Maximize2,
  Minimize2,
  Play,
} from "lucide-react";
import { PlanId, StudyPlan } from "@/types/study";

interface Props {
  subjectCode: string;
  plans: Record<PlanId, StudyPlan>;
  activePlanId: PlanId;
  onChangePlan: (planId: PlanId) => void;
  checklistState: Record<string, boolean>;
  onToggleChecklist: (planId: PlanId, itemId: string) => void;
  onJumpToQuestion: (questionId: string, mustIdx?: number) => void;
  activeVideoIdx?: number;
  onJumpToVideoTime?: (idx: number, questionId?: string) => void;
  warRoomFocus: boolean;
  onToggleWarRoomFocus: () => void;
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
  activePlanId,
  onChangePlan,
  checklistState,
  onToggleChecklist,
  onJumpToQuestion,
  activeVideoIdx,
  onJumpToVideoTime,
  warRoomFocus,
  onToggleWarRoomFocus,
}: Props) {
  const plan = plans[activePlanId] || plans["5h"];

  const checkedCount = plan.checklist.filter(
    (item) => checklistState[`${activePlanId}:${item.id}`]
  ).length;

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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {PLAN_OPTIONS.map((opt) => {
            const active = opt.id === activePlanId;
            return (
              <button
                key={opt.id}
                onClick={() => onChangePlan(opt.id)}
                className={`cursor-pointer rounded-xl border px-3.5 sm:px-4 py-3 sm:py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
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
                  {opt.sub}
                </div>
              </button>
            );
          })}
        </div>
      </section>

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
    </div>
  );
}
