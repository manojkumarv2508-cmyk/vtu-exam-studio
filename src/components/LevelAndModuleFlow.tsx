"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  Download,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PlanId, SubjectPack } from "@/types/study";
import { downloadModulesZip, isQuestionInLevel } from "@/lib/zip-exporter";
import { formatHMS } from "./StudyTimerCenterpiece";

interface LevelViewProps {
  pack: SubjectPack;
  activeLevel: PlanId;
  onSelectLevel: (level: PlanId) => void;
  secondsLeft: number;
  running: boolean;
  onToggleRunning: () => void;
  onResetTimer: () => void;
  onProceedToModules: () => void;
}

const LEVELS: Array<{
  id: PlanId;
  badge: string;
  title: string;
  guarantee: string;
  desc: string;
}> = [
  {
    id: "5h",
    badge: "LEVEL 01 · 5 HOURS",
    title: "Pass Survival",
    guarantee: "Guaranteed Pass Coverage",
    desc: "Focuses strictly on 4/4 and 3/4 high-repetition questions across all 5 modules. Complete all 5 blocks to clear VTU pass threshold.",
  },
  {
    id: "12h",
    badge: "LEVEL 02 · 12 HOURS",
    title: "50–60+ Marks Target",
    guarantee: "Includes Level 1 + Core Concepts",
    desc: "Cumulative: adds activation plots, CNN evolution, AlexNet, Adam/AdaDelta, BRNN, and Deep RL case studies for strong mid-range scoring.",
  },
  {
    id: "24h",
    badge: "LEVEL 03 · 24 HOURS",
    title: "80+ Distinction Mastery",
    guarantee: "Full Syllabus + Both OR-Choices",
    desc: "Cumulative: unlocks every topic, GoogLeNet Inception, Backprop gradients, Keras Python code, Teacher Forcing, Recursive NNs, and 100M Mock.",
  },
];

export function LevelSelectionView({
  pack,
  activeLevel,
  onSelectLevel,
  secondsLeft,
  running,
  onToggleRunning,
  onResetTimer,
  onProceedToModules,
}: LevelViewProps) {
  const plan = pack.plans[activeLevel] || pack.plans["5h"];
  const totalSec = plan.totalMinutes * 60;

  return (
    <div className="w-full space-y-8">
      {/* Header + Live Clock Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-neutral-200 dark:border-neutral-800 pb-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            STAGE 01 · CHOOSE YOUR CUMULATIVE LEVEL
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {pack.code} — {pack.title}
          </h1>
          <p className="text-sm text-neutral-500 max-w-3xl">
            Levels stack cumulatively: completing <strong>5h</strong> covers pass-critical core, <strong>12h</strong> targets 50–60+ marks, and <strong>24h</strong> unlocks 80+ mastery.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-4 flex items-center gap-5 shrink-0">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
              {activeLevel.toUpperCase()} SPRINT CLOCK
            </div>
            <div className="font-mono text-3xl font-bold tabular-nums">{formatHMS(secondsLeft)}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleRunning}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? "Pause" : secondsLeft < totalSec ? "Resume" : "Start"}
            </button>
            <button
              onClick={onResetTimer}
              className="cursor-pointer p-2 rounded-full border border-neutral-300 dark:border-neutral-700"
              title="Reset clock"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3 Cumulative Level Cards across Full Desktop Width */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {LEVELS.map((lvl) => {
          const active = lvl.id === activeLevel;
          const count = pack.questions.filter((q) => isQuestionInLevel(q.level, lvl.id)).length;
          return (
            <button
              key={lvl.id}
              onClick={() => onSelectLevel(lvl.id)}
              className={`cursor-pointer rounded-2xl border p-6 text-left flex flex-col justify-between gap-6 transition ${
                active
                  ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-500"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-widest uppercase opacity-75">
                    {lvl.badge}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      active
                        ? "border-white/30 dark:border-black/30"
                        : "border-neutral-300 dark:border-neutral-700"
                    }`}
                  >
                    {count} Questions
                  </span>
                </div>

                <h2 className="text-2xl font-bold tracking-tight">{lvl.title}</h2>
                <p className={`text-sm leading-relaxed ${active ? "opacity-85" : "text-neutral-500"}`}>
                  {lvl.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-current/15 flex items-center justify-between text-xs font-mono font-semibold">
                <span>{lvl.guarantee}</span>
                <span>{active ? "SELECTED" : "SELECT →"}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* VTU Evaluator 10-Mark Rubric + Proceed CTA */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
        <div className="xl:col-span-8 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            VTU EVALUATOR SCHEME OF EVALUATION (HOW 10 MARKS ARE GRADED)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800">
              <div className="font-mono font-bold">3–4 MARKS · DIAGRAM</div>
              <div className="text-neutral-500 mt-1">Neat, labeled textbook block diagram even if not explicitly asked.</div>
            </div>
            <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800">
              <div className="font-mono font-bold">3–4 MARKS · KEYWORDS</div>
              <div className="text-neutral-500 mt-1">Highlighted technical terms inside bulleted sub-headings.</div>
            </div>
            <div className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800">
              <div className="font-mono font-bold">2–3 MARKS · DEFINITION & STEPS</div>
              <div className="text-neutral-500 mt-1">2-line crisp principle + numbered working or equation.</div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 flex xl:justify-end">
          <button
            onClick={onProceedToModules}
            className="cursor-pointer w-full xl:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-sm font-semibold transition"
          >
            Select Modules ({activeLevel.toUpperCase()}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ModuleSelectorProps {
  pack: SubjectPack;
  activeLevel: PlanId;
  selectedModules: number[];
  onToggleModule: (moduleId: number) => void;
  onSelectAllModules: () => void;
  onSelectEasyModules: () => void;
  onProceedToQuestions: () => void;
}

export function ModuleSelectionView({
  pack,
  activeLevel,
  selectedModules,
  onToggleModule,
  onSelectAllModules,
  onSelectEasyModules,
  onProceedToQuestions,
}: ModuleSelectorProps) {
  const [downloading, setDownloading] = useState(false);

  const selectedQuestionCount = pack.questions.filter(
    (q) => selectedModules.includes(q.module) && isQuestionInLevel(q.level, activeLevel)
  ).length;

  const handleDownloadZip = async () => {
    if (selectedModules.length === 0) return;
    setDownloading(true);
    try {
      await downloadModulesZip(pack, selectedModules, activeLevel);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            STAGE 02 · MULTI-MODULE SELECTION · LEVEL {activeLevel.toUpperCase()}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Pick one or multiple modules to study
          </h1>
          <p className="text-sm text-neutral-500">
            Modules tagged <span className="font-mono font-bold text-neutral-950 dark:text-white">EASY MODULE</span> have high question repetition, visual diagrams, and straightforward scoring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onSelectEasyModules}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:border-neutral-950 dark:hover:border-white transition"
          >
            <Sparkles className="w-3.5 h-3.5" /> Easy Modules Only
          </button>
          <button
            onClick={onSelectAllModules}
            className="cursor-pointer px-3.5 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:border-neutral-950 dark:hover:border-white transition"
          >
            Select All 5
          </button>
        </div>
      </div>

      {/* 5-Module Full-Width Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {pack.modules.map((mod) => {
          const isChecked = selectedModules.includes(mod.id);
          const modLevelQs = pack.questions.filter(
            (q) => q.module === mod.id && isQuestionInLevel(q.level, activeLevel)
          );
          const fourOfFourCount = modLevelQs.filter((q) => q.crossPaperCount >= 4).length;

          return (
            <div
              key={mod.id}
              onClick={() => onToggleModule(mod.id)}
              className={`cursor-pointer rounded-2xl border p-6 flex flex-col justify-between gap-5 transition ${
                isChecked
                  ? "border-neutral-950 dark:border-white bg-neutral-50/70 dark:bg-neutral-950"
                  : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded border flex items-center justify-center transition ${
                        isChecked
                          ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black"
                          : "border-neutral-400 dark:border-neutral-600"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="font-mono text-xs font-bold">MODULE {mod.id}</span>
                  </div>

                  {mod.isEasyModule && (
                    <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black">
                      EASY MODULE
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold tracking-tight">{mod.title}</h3>
                  <p className="text-xs text-neutral-500 mt-1">{mod.textbookRef}</p>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {mod.easyReason}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between font-mono text-xs">
                <span>{modLevelQs.length} Questions in {activeLevel.toUpperCase()}</span>
                <span className="text-neutral-500">
                  {fourOfFourCount > 0 ? `${fourOfFourCount}× 4/4 Guaranteed` : `${mod.topics.length} Topics`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Sticky-Style Action Bar: Download All (.zip) + Proceed */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            SELECTION SUMMARY
          </div>
          <div className="text-sm font-semibold mt-0.5">
            {selectedModules.length} Module(s) selected · {selectedQuestionCount} priority questions ready
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownloadZip}
            disabled={selectedModules.length === 0 || downloading}
            className="cursor-pointer disabled:opacity-40 inline-flex items-center gap-2 px-5 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white text-xs font-semibold transition"
          >
            {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Download Selected (.zip)
          </button>

          <button
            onClick={onProceedToQuestions}
            disabled={selectedModules.length === 0}
            className="cursor-pointer disabled:opacity-40 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition"
          >
            Proceed to Priority Questions ({selectedQuestionCount}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
