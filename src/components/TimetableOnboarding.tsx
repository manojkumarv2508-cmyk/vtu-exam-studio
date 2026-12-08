"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CalendarClock, Lock, Moon, ShieldCheck, Sun } from "lucide-react";
import { SubjectPack } from "@/types/study";
import { COMING_SOON_SLOTS } from "@/data/bai701";

interface Props {
  subjects: SubjectPack[];
  unlockedCodes: string[];
  customDates: Record<string, string>;
  onUpdateExamDate: (code: string, iso: string) => void;
  onSelectSubject: (code: string) => void;
  onOpenAccountModal: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

function toDatetimeLocalValue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "2026-12-10T09:30";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function TimetableOnboarding({
  subjects,
  unlockedCodes,
  customDates,
  onUpdateExamDate,
  onSelectSubject,
  onOpenAccountModal,
  darkMode,
  onToggleTheme,
}: Props) {
  const [editingDates, setEditingDates] = useState(false);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => setNowMs(Date.now()));
    const id = setInterval(() => setNowMs(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const sortedSubjects = subjects
    .slice()
    .map((s) => ({
      pack: s,
      iso: customDates[s.code] || s.examDateIso,
    }))
    .sort((a, b) => new Date(a.iso).getTime() - new Date(b.iso).getTime());

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-neutral-950 dark:text-neutral-50 flex flex-col">
      {/* Edge-to-edge Top Header */}
      <header className="w-full border-b border-neutral-200 dark:border-neutral-900 px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-neutral-950 text-white dark:bg-white dark:text-black font-mono text-xs font-bold">
            VTU
          </span>
          <span className="font-bold text-sm tracking-tight">Exam System · 7th Sem Timetable</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditingDates((e) => !e)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-300 dark:border-neutral-800 text-xs font-medium hover:border-neutral-950 dark:hover:border-white transition"
          >
            <CalendarClock className="w-3.5 h-3.5" />
            {editingDates ? "Done Editing Dates" : "Edit Timetable"}
          </button>

          <button
            onClick={onToggleTheme}
            className="cursor-pointer p-2 rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition"
            title="Toggle Black / White mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenAccountModal}
            className="cursor-pointer px-4 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-semibold"
          >
            2-Device Login / Keys
          </button>
        </div>
      </header>

      {/* Full-Width Desktop Canvas */}
      <main className="flex-1 w-full px-6 lg:px-10 py-10 space-y-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-end border-b border-neutral-200 dark:border-neutral-900 pb-8">
          <div className="xl:col-span-8 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
              ONBOARDING · PICK YOUR NEXT VTU EXAM
            </div>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.04]">
              Choose your subject. Beat the clock.
            </h1>
            <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-3xl">
              <strong>BAI701</strong> is 100% free for your upcoming exam. Other subjects are ₹99 and unlock via a single-user credential (strictly capped at 2 active devices).
            </p>
          </div>

          <div className="xl:col-span-4 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              3-LEVEL STUDY SYSTEM
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-xs">
              <div className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                <div className="font-bold">5 HRS</div>
                <div className="text-[11px] text-neutral-500">Pass Sure</div>
              </div>
              <div className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                <div className="font-bold">12 HRS</div>
                <div className="text-[11px] text-neutral-500">50–60+</div>
              </div>
              <div className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                <div className="font-bold">24 HRS</div>
                <div className="text-[11px] text-neutral-500">80+ Mastery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Timetable Cards */}
        <div className="space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            YOUR EXAM TIMETABLE & HOURS LEFT
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {sortedSubjects.map(({ pack, iso }, idx) => {
              const examMs = new Date(iso).getTime();
              const hoursLeft = nowMs !== null ? Math.max(0, Math.round((examMs - nowMs) / 3600000)) : null;
              const prevIso = idx > 0 ? sortedSubjects[idx - 1].iso : null;
              const gapHours = prevIso
                ? Math.max(0, Math.round((examMs - new Date(prevIso).getTime()) / 3600000))
                : null;

              const isOpen = pack.isFree || unlockedCodes.includes(pack.code);

              return (
                <div
                  key={pack.code}
                  className={`rounded-2xl border p-6 flex flex-col justify-between gap-6 transition ${
                    isOpen
                      ? "border-neutral-950 dark:border-white bg-white dark:bg-black"
                      : "border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded border border-neutral-300 dark:border-neutral-700">
                        {pack.code}
                      </span>

                      {isOpen ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-[11px] font-mono font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" /> {pack.isFree ? "FREE · OPEN" : "UNLOCKED"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-neutral-300 dark:border-neutral-700 text-[11px] font-mono font-bold">
                          <Lock className="w-3.5 h-3.5" /> ₹{pack.priceInr} · LOCKED
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold tracking-tight">{pack.title}</h2>
                      <p className="text-xs text-neutral-500 mt-1 font-mono">
                        {pack.scheme} · {pack.modules.length} Modules · {pack.questions.length} Priority Topics
                      </p>
                    </div>

                    {/* Time Remaining + Gap Between Exams */}
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 space-y-1.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                          TIME TO EXAM
                        </span>
                        <span className="font-mono text-2xl font-bold tabular-nums">
                          {hoursLeft !== null ? `${hoursLeft}h` : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-neutral-500 font-mono">
                        <span>{new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                        {gapHours !== null && <span>+{gapHours}h gap</span>}
                      </div>

                      {editingDates && (
                        <input
                          type="datetime-local"
                          value={toDatetimeLocalValue(iso)}
                          onChange={(e) => {
                            if (e.target.value) {
                              onUpdateExamDate(pack.code, new Date(e.target.value).toISOString());
                            }
                          }}
                          className="mt-2 w-full px-2.5 py-1.5 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black"
                        />
                      )}
                    </div>
                  </div>

                  {isOpen ? (
                    <button
                      onClick={() => onSelectSubject(pack.code)}
                      className="cursor-pointer w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-sm font-semibold transition"
                    >
                      Open {pack.code} Study System <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={onOpenAccountModal}
                      className="cursor-pointer w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-neutral-300 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white text-sm font-semibold transition"
                    >
                      <Lock className="w-3.5 h-3.5" /> Pay ₹{pack.priceInr} & Unlock (2 Devices)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Coming Soon Timetable Slots */}
        <div className="space-y-4 pt-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            COMING SOON TO VTU EXAM SYSTEM
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMING_SOON_SLOTS.map((slot) => (
              <div
                key={slot.code}
                className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-800 p-5 flex items-center justify-between opacity-70"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-neutral-500">{slot.code}</div>
                  <div className="font-semibold text-sm mt-0.5">{slot.title}</div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded border border-neutral-300 dark:border-neutral-700">
                  Coming Soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
