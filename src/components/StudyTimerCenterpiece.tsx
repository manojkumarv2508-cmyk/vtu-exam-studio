"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { PlanId, StudyPlan } from "@/types/study";

interface Props {
  plans: Record<PlanId, StudyPlan>;
  activePlanId: PlanId;
  onChangePlan: (planId: PlanId) => void;
  checklistState: Record<string, boolean>;
  onToggleChecklist: (planId: PlanId, itemId: string) => void;
  onJumpToQuestion: (questionId: string) => void;
  warRoomFocus: boolean;
  onToggleWarRoomFocus: () => void;
}

function formatHMS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function StudyTimerCenterpiece({
  plans,
  activePlanId,
  onChangePlan,
  checklistState,
  onToggleChecklist,
  onJumpToQuestion,
  warRoomFocus,
  onToggleWarRoomFocus,
}: Props) {
  const plan = plans[activePlanId] || plans["5h"];
  const totalSeconds = plan.totalMinutes * 60;

  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const savedKey = `vtu_timer_${activePlanId}`;
      const raw = window.localStorage.getItem(savedKey);
      if (raw) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= totalSeconds) {
          setSecondsLeft(parsed);
          return;
        }
      }
      setSecondsLeft(totalSeconds);
    });
    return () => {
      active = false;
    };
  }, [activePlanId, totalSeconds]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(`vtu_timer_${activePlanId}`, String(secondsLeft));
    }
  }, [activePlanId, secondsLeft]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const elapsedMinutes = (totalSeconds - secondsLeft) / 60;
  const activeBlockIndex = useMemo(() => {
    const idx = plan.blocks.findIndex(
      (b) => elapsedMinutes >= b.startMin && elapsedMinutes < b.endMin
    );
    return idx === -1 ? plan.blocks.length - 1 : idx;
  }, [plan.blocks, elapsedMinutes]);

  const activeBlock = plan.blocks[activeBlockIndex] ?? plan.blocks[0];
  const progressPct = Math.min(100, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100));
  const checkedCount = plan.checklist.filter(
    (item) => checklistState[`${activePlanId}:${item.id}`]
  ).length;

  const jumpToBlockStart = (startMin: number) => {
    setSecondsLeft(Math.max(0, totalSeconds - startMin * 60));
  };

  return (
    <div className="space-y-6">
      {/* Step 1 Header: Pick Time Budget */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Step 01 · Select Study Sprint Duration
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["5h", "12h", "24h"] as PlanId[]).map((pid) => {
              const p = plans[pid];
              const active = pid === activePlanId;
              return (
                <button
                  key={pid}
                  onClick={() => onChangePlan(pid)}
                  className={`cursor-pointer px-4 py-3 rounded-lg border text-left transition ${
                    active
                      ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm">{pid.toUpperCase()}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                        active
                          ? "border-white/30 text-white dark:border-zinc-950/30 dark:text-zinc-950"
                          : "border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {p.badge}
                    </span>
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      active ? "text-zinc-300 dark:text-zinc-700" : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {p.targetScore}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={onToggleWarRoomFocus}
          className="cursor-pointer self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-zinc-900 dark:hover:border-zinc-200 transition"
        >
          {warRoomFocus ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          {warRoomFocus ? "Exit Focus Mode" : "Focus Mode"}
        </button>
      </div>

      {/* Main Timer + Active Module Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Clock */}
        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                <Clock className="w-3.5 h-3.5" /> Countdown Clock
              </span>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {progressPct}% elapsed
              </span>
            </div>

            <div className="my-7 text-center">
              <div className="font-mono text-5xl sm:text-6xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50">
                {formatHMS(secondsLeft)}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                {plan.title}
              </p>
            </div>

            <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden mb-6">
              <div
                className="h-full bg-zinc-950 dark:bg-zinc-50 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold text-sm transition"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {running ? "Pause" : secondsLeft < totalSeconds ? "Resume" : "Start Sprint"}
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(totalSeconds);
                }}
                title="Reset timer"
                className="cursor-pointer p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-zinc-500"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs gap-2">
              <button
                onClick={() => setSecondsLeft((s) => Math.max(0, s - 900))}
                className="cursor-pointer flex-1 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 font-mono"
              >
                −15m Skip
              </button>
              <button
                onClick={() => setSecondsLeft((s) => Math.min(totalSeconds, s + 900))}
                className="cursor-pointer flex-1 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 font-mono"
              >
                +15m Extend
              </button>
            </div>
          </div>
        </div>

        {/* Active Study Block Spotlight */}
        <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-bold bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950">
                NOW · {activeBlock.timeLabel}
              </span>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {activeBlock.moduleLabel}
              </span>
            </div>

            <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
              {activeBlock.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
              {activeBlock.whatToStudy}
            </p>

            <div className="mt-5 p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
              <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Required Output Before Next Block
              </div>
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-1">
                {activeBlock.minOutput}
              </div>
            </div>
          </div>

          {activeBlock.linkedQuestionIds.length > 0 && (
            <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Step 02 · Open Study Answers & Diagrams
              </div>
              <div className="flex flex-wrap gap-2">
                {activeBlock.linkedQuestionIds.map((qid) => (
                  <button
                    key={qid}
                    onClick={() => onJumpToQuestion(qid)}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition"
                  >
                    {qid} <ArrowRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Strategy Note */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3 flex items-start gap-3">
        <Info className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">Exam Rule:</span> {plan.realityNote}
        </p>
      </div>

      {/* Time Blocks + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
            Time-Blocked Schedule ({plan.blocks.length} Blocks)
          </h4>
          <div className="space-y-2">
            {plan.blocks.map((block, idx) => {
              const isCurrent = idx === activeBlockIndex;
              const isPast = elapsedMinutes >= block.endMin;
              return (
                <div
                  key={block.id}
                  onClick={() => jumpToBlockStart(block.startMin)}
                  className={`cursor-pointer rounded-lg p-3.5 border transition ${
                    isCurrent
                      ? "border-zinc-950 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-950"
                      : isPast
                      ? "border-zinc-200 dark:border-zinc-800 opacity-50"
                      : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                          isCurrent
                            ? "bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        {block.timeLabel}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {block.moduleLabel}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {isCurrent ? "ACTIVE" : isPast ? "DONE" : "JUMP →"}
                    </span>
                  </div>
                  <div className="font-semibold text-sm text-zinc-950 dark:text-zinc-50 mt-1.5">
                    {block.title}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {block.whatToStudy}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Must-Study Checklist
              </h4>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700">
                {checkedCount}/{plan.checklist.length}
              </span>
            </div>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
              {plan.checklist.map((item) => {
                const key = `${activePlanId}:${item.id}`;
                const done = Boolean(checklistState[key]);
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border transition ${
                      done
                        ? "border-zinc-200 dark:border-zinc-800 opacity-60"
                        : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                    }`}
                  >
                    <button
                      onClick={() => onToggleChecklist(activePlanId, item.id)}
                      className="cursor-pointer mt-0.5 shrink-0"
                      aria-label="Toggle checklist item"
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-zinc-950 dark:text-zinc-50" />
                      ) : (
                        <Circle className="w-4 h-4 text-zinc-400" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        onClick={() => onToggleChecklist(activePlanId, item.id)}
                        className={`cursor-pointer text-left text-xs leading-relaxed ${
                          done ? "line-through text-zinc-400" : "text-zinc-800 dark:text-zinc-200"
                        }`}
                      >
                        {item.label}
                      </button>
                      {item.linkedQuestionId && (
                        <button
                          onClick={() => onJumpToQuestion(item.linkedQuestionId!)}
                          className="cursor-pointer block mt-1 text-[11px] font-mono text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 underline"
                        >
                          Open answer →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">
              10-Mark VTU Answer Structure
            </div>
            <ol className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1 list-decimal list-inside">
              <li>2-line crisp definition</li>
              <li>Labelled block / architecture diagram</li>
              <li>Numbered step-by-step working</li>
              <li>Exact equation or Python snippet</li>
              <li>Comparison table where applicable</li>
              <li>2 real-world applications / limitations</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
