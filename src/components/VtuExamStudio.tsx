"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Clock,
  FileText,
  KeyRound,
  Layers,
  Lock,
  Moon,
  Sun,
  Trophy,
  UploadCloud,
} from "lucide-react";
import { BAI701_PACK, BAI702_PACK, BAI703_PACK } from "@/data/bai701";
import { MockExamAttempt, PlanId, QuestionProgress, SubjectPack } from "@/types/study";
import { TimetableOnboarding } from "./TimetableOnboarding";
import { LevelSelectionView, ModuleSelectionView } from "./LevelAndModuleFlow";
import { PriorityQuestionAccordion } from "./PriorityQuestionAccordion";
import { StudyTimerCenterpiece, formatHMS } from "./StudyTimerCenterpiece";
import { PastPapersView } from "./PastPapersView";
import { MockExamView } from "./MockExamView";
import { AnalyticsView, ImportAndPromptView } from "./AnalyticsAndImportView";
import { AccountAndStoreModal } from "./AccountAndStoreModal";

type WorkspaceView =
  | "level"
  | "modules"
  | "questions"
  | "sprint"
  | "papers"
  | "mock"
  | "progress"
  | "import";

export function VtuExamStudio() {
  const [subjects, setSubjects] = useState<SubjectPack[]>([BAI701_PACK, BAI702_PACK, BAI703_PACK]);
  const [screen, setScreen] = useState<"timetable" | "subject">("timetable");
  const [activeCode, setActiveCode] = useState<string>("BAI701");
  const [view, setView] = useState<WorkspaceView>("level");

  const [activeLevel, setActiveLevel] = useState<PlanId>("5h");
  const [selectedModules, setSelectedModules] = useState<number[]>([1, 2, 3, 4, 5]);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [warRoomFocus, setWarRoomFocus] = useState<boolean>(false);

  const [secondsLeft, setSecondsLeft] = useState<number>(300 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [viewedBlockIdx, setViewedBlockIdx] = useState<number | null>(null);

  const [customDates, setCustomDates] = useState<Record<string, string>>({});
  const [progressBySubject, setProgressBySubject] = useState<Record<string, Record<string, QuestionProgress>>>({});
  const [checklistBySubject, setChecklistBySubject] = useState<Record<string, Record<string, boolean>>>({});
  const [mockAttempts, setMockAttempts] = useState<MockExamAttempt[]>([]);
  const [unlockedCodes, setUnlockedCodes] = useState<string[]>(["BAI701"]);
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);

  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [dbMode, setDbMode] = useState<"local-first" | "neon-postgres" | "checking">("checking");

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const savedTheme = window.localStorage.getItem("vtu_theme");
        if (savedTheme === "light") setDarkMode(false);

        const savedDates = window.localStorage.getItem("vtu_custom_dates");
        if (savedDates) setCustomDates(JSON.parse(savedDates));

        const savedPacks = window.localStorage.getItem("vtu_imported_packs");
        if (savedPacks) {
          const parsed = JSON.parse(savedPacks) as SubjectPack[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSubjects([BAI701_PACK, BAI702_PACK, BAI703_PACK, ...parsed]);
          }
        }

        const savedProgress = window.localStorage.getItem("vtu_progress_map");
        if (savedProgress) setProgressBySubject(JSON.parse(savedProgress));

        const savedChecklist = window.localStorage.getItem("vtu_checklist_map");
        if (savedChecklist) setChecklistBySubject(JSON.parse(savedChecklist));

        const savedMocks = window.localStorage.getItem("vtu_mock_attempts");
        if (savedMocks) setMockAttempts(JSON.parse(savedMocks));

        const savedUnlocked = window.localStorage.getItem("vtu_unlocked_codes");
        if (savedUnlocked) setUnlockedCodes(JSON.parse(savedUnlocked));

        const savedTimer = window.localStorage.getItem("vtu_timer_BAI701_5h");
        if (savedTimer) {
          const num = Number(savedTimer);
          if (!Number.isNaN(num) && num >= 0 && num <= 18000) setSecondsLeft(num);
        }
      } catch {
        // Ignore malformed storage
      }
    });

    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setDbMode(d.mode === "neon-postgres" ? "neon-postgres" : "local-first"))
      .catch(() => setDbMode("local-first"));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("vtu_theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("vtu_theme", "light");
    }
  }, [darkMode]);

  const activePack = useMemo(
    () => subjects.find((s) => s.code === activeCode) || BAI701_PACK,
    [subjects, activeCode]
  );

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

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(`vtu_timer_${activePack.code}_${activeLevel}`, String(secondsLeft));
    }
  }, [activePack.code, activeLevel, secondsLeft]);

  const handleChangeLevel = (nextLevel: PlanId) => {
    setRunning(false);
    setViewedBlockIdx(null);
    setActiveLevel(nextLevel);
    const planTotalSec = (activePack.plans[nextLevel]?.totalMinutes || 300) * 60;
    const raw =
      typeof window !== "undefined"
        ? window.localStorage.getItem(`vtu_timer_${activePack.code}_${nextLevel}`)
        : null;
    const parsed = raw ? Number(raw) : NaN;
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= planTotalSec) {
      setSecondsLeft(parsed);
    } else {
      setSecondsLeft(planTotalSec);
    }
  };

  const handleResetTimer = () => {
    setRunning(false);
    setViewedBlockIdx(null);
    const planTotalSec = (activePack.plans[activeLevel]?.totalMinutes || 300) * 60;
    setSecondsLeft(planTotalSec);
  };

  const handleJumpToBlock = (idx: number) => {
    const blocks = activePack.plans[activeLevel]?.blocks || [];
    if (blocks.length === 0) return;
    const clamped = Math.max(0, Math.min(blocks.length - 1, idx));
    const planTotalSec = (activePack.plans[activeLevel]?.totalMinutes || 300) * 60;
    setViewedBlockIdx(clamped);
    setSecondsLeft(Math.max(0, planTotalSec - blocks[clamped].startMin * 60));
  };

  const refreshAuthAndProgress = useCallback(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated && Array.isArray(data.unlockedSubjects)) {
          const serverCodes = data.unlockedSubjects.map((s: { subject_code: string }) => s.subject_code);
          setUnlockedCodes((prev) => Array.from(new Set(["BAI701", ...prev, ...serverCodes])));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (dbMode === "neon-postgres") {
      refreshAuthAndProgress();
    }
  }, [dbMode, refreshAuthAndProgress]);

  const handleSelectSubjectFromTimetable = (code: string) => {
    setActiveCode(code);
    setScreen("subject");
    setView("level");
    setSelectedModules([1, 2, 3, 4, 5]);
    setRunning(false);
    const pack = subjects.find((s) => s.code === code) || BAI701_PACK;
    setSecondsLeft((pack.plans[activeLevel]?.totalMinutes || 300) * 60);
  };

  const handleUpdateExamDate = (code: string, iso: string) => {
    setCustomDates((prev) => {
      const next = { ...prev, [code]: iso };
      window.localStorage.setItem("vtu_custom_dates", JSON.stringify(next));
      return next;
    });
  };

  const isUnlocked = activePack.isFree || unlockedCodes.includes(activePack.code);
  const currentProgress = progressBySubject[activePack.code] || {};
  const currentChecklist = checklistBySubject[activePack.code] || {};

  const updateQuestionProgress = (questionId: string, patch: Partial<QuestionProgress>) => {
    setProgressBySubject((prev) => {
      const subj = prev[activePack.code] || {};
      const existing: QuestionProgress = subj[questionId] || {
        status: "not-started",
        confidence: 0,
        bookmarked: false,
        notes: "",
        lastStudiedAt: null,
        nextRevisionAt: null,
      };
      const merged = { ...existing, ...patch };
      const next = { ...prev, [activePack.code]: { ...subj, [questionId]: merged } };
      window.localStorage.setItem("vtu_progress_map", JSON.stringify(next));

      if (dbMode === "neon-postgres") {
        fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "question", subjectCode: activePack.code, questionId, ...merged }),
        }).catch(() => {});
      }
      return next;
    });
  };

  const toggleChecklist = (planId: PlanId, itemId: string) => {
    const key = `${planId}:${itemId}`;
    setChecklistBySubject((prev) => {
      const subj = prev[activePack.code] || {};
      const nextVal = !subj[key];
      const next = { ...prev, [activePack.code]: { ...subj, [key]: nextVal } };
      window.localStorage.setItem("vtu_checklist_map", JSON.stringify(next));

      if (dbMode === "neon-postgres") {
        fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "checklist", subjectCode: activePack.code, planId, itemId, completed: nextVal }),
        }).catch(() => {});
      }
      return next;
    });
  };

  const handleJumpToQuestion = (questionId: string) => {
    setWarRoomFocus(false);
    setFocusedQuestionId(questionId);
    setSelectedModules([1, 2, 3, 4, 5]);
    setActiveLevel("24h");
    setView("questions");
  };

  const handleSaveMockAttempt = (attempt: MockExamAttempt) => {
    setMockAttempts((prev) => {
      const next = [attempt, ...prev];
      window.localStorage.setItem("vtu_mock_attempts", JSON.stringify(next));
      return next;
    });
  };

  const handleImportPack = (pack: SubjectPack) => {
    setSubjects((prev) => {
      const filtered = prev.filter((s) => s.code !== pack.code);
      const next = [...filtered, pack];
      const customOnly = next.filter((s) => !["BAI701", "BAI702", "BAI703"].includes(s.code));
      window.localStorage.setItem("vtu_imported_packs", JSON.stringify(customOnly));
      return next;
    });
    setUnlockedCodes((prev) => Array.from(new Set([...prev, pack.code])));
    setActiveCode(pack.code);
    setScreen("subject");
    setView("level");
  };

  const handleUnlockSubjectLocal = (code: string) => {
    setUnlockedCodes((prev) => {
      const next = Array.from(new Set([...prev, code]));
      window.localStorage.setItem("vtu_unlocked_codes", JSON.stringify(next));
      return next;
    });
  };

  const toggleModuleSelection = (moduleId: number) => {
    setSelectedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId].sort((a, b) => a - b)
    );
  };

  if (screen === "timetable") {
    return (
      <>
        <TimetableOnboarding
          subjects={subjects}
          unlockedCodes={unlockedCodes}
          customDates={customDates}
          onUpdateExamDate={handleUpdateExamDate}
          onSelectSubject={handleSelectSubjectFromTimetable}
          onOpenAccountModal={() => setAccountModalOpen(true)}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((d) => !d)}
        />
        <AccountAndStoreModal
          open={accountModalOpen}
          onClose={() => setAccountModalOpen(false)}
          dbMode={dbMode}
          subjects={subjects}
          unlockedCodes={unlockedCodes}
          onUnlockSubjectLocal={handleUnlockSubjectLocal}
          onRefreshAuth={refreshAuthAndProgress}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-neutral-950 dark:text-neutral-50 flex flex-col lg:flex-row">
      {/* Persistent Full-Height Left Desktop Rail */}
      {!warRoomFocus && (
        <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-neutral-900 bg-white dark:bg-black flex flex-col justify-between">
          <div className="p-4 lg:p-5 space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setScreen("timetable")}
                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Timetable
              </button>

              <button
                onClick={() => setDarkMode((d) => !d)}
                className="cursor-pointer p-1.5 rounded-full border border-neutral-200 dark:border-neutral-800"
                title="Toggle Black / White theme"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-xs font-bold tracking-wider">{activePack.code}</div>
              <div className="text-sm font-bold leading-snug">{activePack.title}</div>
              <div className="font-mono text-lg font-bold tabular-nums pt-1">
                {formatHMS(secondsLeft)}{" "}
                <span className="text-[10px] font-normal text-neutral-500">
                  ({activeLevel.toUpperCase()} {running ? "LIVE" : "PAUSED"})
                </span>
              </div>
            </div>

            {/* 3-Stage Guided Nav + Tools */}
            <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              <div className="hidden lg:block text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 px-2 pb-1">
                STUDY FLOW
              </div>
              {[
                { id: "level", label: "01. Level (5h / 12h / 24h)", icon: Clock },
                { id: "modules", label: "02. Modules & .ZIP", icon: Layers },
                { id: "questions", label: "03. Priority Questions", icon: BookOpen },
                { id: "sprint", label: "Sprint Checklist", icon: Clock },
              ].map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id as WorkspaceView)}
                    className={`cursor-pointer shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-left transition whitespace-nowrap ${
                      active
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {item.label}
                  </button>
                );
              })}

              <div className="hidden lg:block text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 px-2 pt-4 pb-1">
                EXAM & TOOLS
              </div>
              {[
                { id: "papers", label: `Past Papers (${activePack.papers.length})`, icon: FileText },
                { id: "mock", label: "100M Mock Exam", icon: Trophy },
                { id: "progress", label: "Progress & Export", icon: BarChart3 },
                { id: "import", label: "Add Subject / Prompt", icon: UploadCloud },
              ].map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id as WorkspaceView)}
                    className={`cursor-pointer shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-left transition whitespace-nowrap ${
                      active
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:block p-4 border-t border-neutral-200 dark:border-neutral-900">
            <button
              onClick={() => setAccountModalOpen(true)}
              className="cursor-pointer w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-800 text-xs font-semibold hover:border-neutral-950 dark:hover:border-white transition"
            >
              <KeyRound className="w-3.5 h-3.5" /> Account / Unlock Keys
            </button>
          </div>
        </aside>
      )}

      {/* Full-Width Edge-to-Edge Main Desktop Canvas */}
      <main className="flex-1 min-w-0 w-full p-5 sm:p-8 lg:p-10">
        {!isUnlocked ? (
          <div className="max-w-lg mx-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8 text-center space-y-5 my-12">
            <Lock className="w-6 h-6 mx-auto text-neutral-500" />
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">{activePack.code} — {activePack.title}</h2>
              <p className="text-sm text-neutral-500">
                Paid subject (₹{activePack.priceInr}). Unlock with a 2-device login or license key.
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setAccountModalOpen(true)}
                className="cursor-pointer px-5 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-semibold"
              >
                Enter License Key
              </button>
              <button
                onClick={() => setScreen("timetable")}
                className="cursor-pointer px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
              >
                Back to Timetable
              </button>
            </div>
          </div>
        ) : (
          <>
            {view === "level" && (
              <LevelSelectionView
                pack={activePack}
                activeLevel={activeLevel}
                onSelectLevel={handleChangeLevel}
                secondsLeft={secondsLeft}
                running={running}
                onToggleRunning={() => setRunning((r) => !r)}
                onResetTimer={handleResetTimer}
                onProceedToModules={() => setView("modules")}
              />
            )}

            {view === "modules" && (
              <ModuleSelectionView
                pack={activePack}
                activeLevel={activeLevel}
                selectedModules={selectedModules}
                onToggleModule={toggleModuleSelection}
                onSelectAllModules={() => setSelectedModules([1, 2, 3, 4, 5])}
                onSelectEasyModules={() =>
                  setSelectedModules(activePack.modules.filter((m) => m.isEasyModule).map((m) => m.id))
                }
                onProceedToQuestions={() => setView("questions")}
              />
            )}

            {view === "questions" && (
              <PriorityQuestionAccordion
                key={`${activePack.code}-${activeLevel}-${selectedModules.join(",")}-${focusedQuestionId || "all"}`}
                modules={activePack.modules}
                questions={activePack.questions}
                selectedLevel={activeLevel}
                selectedModules={selectedModules}
                progressMap={currentProgress}
                onUpdateProgress={updateQuestionProgress}
                onChangeModulesClick={() => setView("modules")}
                initialOpenQuestionId={focusedQuestionId}
              />
            )}

            {view === "sprint" && (
              <StudyTimerCenterpiece
                subjectCode={activePack.code}
                plans={activePack.plans}
                questions={activePack.questions}
                activePlanId={activeLevel}
                onChangePlan={handleChangeLevel}
                secondsLeft={secondsLeft}
                running={running}
                viewedBlockIdx={viewedBlockIdx}
                onToggleRunning={() => setRunning((r) => !r)}
                onResetTimer={handleResetTimer}
                onJumpToBlock={handleJumpToBlock}
                checklistState={currentChecklist}
                onToggleChecklist={toggleChecklist}
                onJumpToQuestion={handleJumpToQuestion}
                warRoomFocus={warRoomFocus}
                onToggleWarRoomFocus={() => setWarRoomFocus((w) => !w)}
              />
            )}

            {view === "papers" && (
              <PastPapersView
                papers={activePack.papers}
                questions={activePack.questions}
                onJumpToQuestion={handleJumpToQuestion}
              />
            )}

            {view === "mock" && (
              <MockExamView
                subjectCode={activePack.code}
                papers={activePack.papers}
                questions={activePack.questions}
                attempts={mockAttempts}
                onSaveAttempt={handleSaveMockAttempt}
              />
            )}

            {view === "progress" && (
              <AnalyticsView
                pack={activePack}
                progressMap={currentProgress}
                onJumpToQuestion={handleJumpToQuestion}
              />
            )}

            {view === "import" && <ImportAndPromptView onImportPack={handleImportPack} />}
          </>
        )}
      </main>

      <AccountAndStoreModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        dbMode={dbMode}
        subjects={subjects}
        unlockedCodes={unlockedCodes}
        onUnlockSubjectLocal={handleUnlockSubjectLocal}
        onRefreshAuth={refreshAuthAndProgress}
      />
    </div>
  );
}
