"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  FileText,
  HelpCircle,
  KeyRound,
  Lock,
  Moon,
  Sun,
  Trophy,
  UploadCloud,
  X,
} from "lucide-react";
import { BAI701_PACK, DEMO_COMMERCIAL_PACK } from "@/data/bai701";
import { MockExamAttempt, PlanId, QuestionProgress, SubjectPack } from "@/types/study";
import { StudyTimerCenterpiece } from "./StudyTimerCenterpiece";
import { QuestionBankView } from "./QuestionBankView";
import { PastPapersView } from "./PastPapersView";
import { MockExamView } from "./MockExamView";
import { AnalyticsView, ImportAndPromptView } from "./AnalyticsAndImportView";
import { AccountAndStoreModal } from "./AccountAndStoreModal";

type NavTab = "timer" | "bank" | "papers" | "mock" | "analytics" | "import";

export function VtuExamStudio() {
  const [subjects, setSubjects] = useState<SubjectPack[]>([BAI701_PACK, DEMO_COMMERCIAL_PACK]);
  const [activeCode, setActiveCode] = useState<string>("BAI701");
  const [activeTab, setActiveTab] = useState<NavTab>("timer");
  const [activePlanId, setActivePlanId] = useState<PlanId>("5h");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [warRoomFocus, setWarRoomFocus] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(true);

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
        if (savedTheme === "dark") setDarkMode(true);

        const savedGuide = window.localStorage.getItem("vtu_show_guide");
        if (savedGuide === "false") setShowGuide(false);

        const savedPacks = window.localStorage.getItem("vtu_imported_packs");
        if (savedPacks) {
          const parsed = JSON.parse(savedPacks) as SubjectPack[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSubjects([BAI701_PACK, DEMO_COMMERCIAL_PACK, ...parsed]);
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

  const toggleGuide = (next: boolean) => {
    setShowGuide(next);
    window.localStorage.setItem("vtu_show_guide", String(next));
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

  const activePack = useMemo(
    () => subjects.find((s) => s.code === activeCode) || BAI701_PACK,
    [subjects, activeCode]
  );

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
    setActiveTab("bank");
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
      const customOnly = next.filter((s) => s.code !== "BAI701" && s.code !== "BAI702");
      window.localStorage.setItem("vtu_imported_packs", JSON.stringify(customOnly));
      return next;
    });
    setUnlockedCodes((prev) => Array.from(new Set([...prev, pack.code])));
    setActiveCode(pack.code);
    setActiveTab("timer");
  };

  const handleUnlockSubjectLocal = (code: string) => {
    setUnlockedCodes((prev) => {
      const next = Array.from(new Set([...prev, code]));
      window.localStorage.setItem("vtu_unlocked_codes", JSON.stringify(next));
      return next;
    });
  };

  const completedCount = activePack.questions.filter((q) => {
    const st = currentProgress[q.id]?.status;
    return st === "completed" || st === "can-write";
  }).length;
  const readinessPct =
    activePack.questions.length > 0
      ? Math.round((completedCount / activePack.questions.length) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors">
      {/* Minimalist Top Bar */}
      {!warRoomFocus && (
        <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="px-2.5 py-1 rounded bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 font-mono text-xs font-bold tracking-tight">
                VTU
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm tracking-tight">Exam System</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                    {activePack.papers.length > 0 ? `${activePack.papers.length} PAPERS` : "CUSTOM"}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-500 font-mono">
                  {activePack.code} · {activePack.scheme} · 100M
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={activeCode}
                onChange={(e) => setActiveCode(e.target.value)}
                className="cursor-pointer px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono font-semibold"
              >
                {subjects.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.title.slice(0, 24)} {s.isFree || unlockedCodes.includes(s.code) ? "[OPEN]" : `[₹${s.priceInr}]`}
                  </option>
                ))}
              </select>

              <span className="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 font-mono text-xs font-semibold">
                {readinessPct}% Ready
              </span>

              <button
                onClick={() => toggleGuide(!showGuide)}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium hover:border-zinc-500"
                title="Toggle 3-step guide"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Guide</span>
              </button>

              <button
                onClick={() => setDarkMode((d) => !d)}
                className="cursor-pointer p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-500"
                title="Switch Black / White mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setAccountModalOpen(true)}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 text-xs font-bold"
              >
                <KeyRound className="w-3.5 h-3.5" /> Account
              </button>
            </div>
          </div>

          {/* Clean Monochrome Navigation Tabs */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-5 overflow-x-auto">
            {[
              { id: "timer", label: "01. Study Sprint", icon: Clock },
              { id: "bank", label: `02. Question Bank (${activePack.questions.length})`, icon: BookOpen },
              { id: "papers", label: `03. Past Papers (${activePack.papers.length})`, icon: FileText },
              { id: "mock", label: "04. Mock Exam", icon: Trophy },
              { id: "analytics", label: "05. Progress", icon: BarChart3 },
              { id: "import", label: "06. Import", icon: UploadCloud },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as NavTab)}
                  className={`cursor-pointer shrink-0 inline-flex items-center gap-1.5 py-2.5 text-xs font-semibold border-b-2 transition ${
                    active
                      ? "border-zinc-950 text-zinc-950 dark:border-zinc-50 dark:text-zinc-50"
                      : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Cognitive Flow Orientation Block */}
        {!warRoomFocus && showGuide && (
          <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  {activePack.code} · {activePack.title}
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
                  Prepare VTU exams on a fixed clock — zero guesswork.
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
                  VTU requires answering <strong>1 full question from all 5 modules</strong>. Follow this 3-step workflow to lock in the highest-frequency questions first.
                </p>
              </div>
              <button
                onClick={() => toggleGuide(false)}
                className="cursor-pointer p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 shrink-0"
                title="Hide guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
              <button
                onClick={() => setActiveTab("timer")}
                className="cursor-pointer text-left p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-950 dark:hover:border-zinc-100 transition group"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-zinc-500">
                  <span>STEP 01</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </div>
                <div className="font-bold text-sm mt-1">Pick Your Clock (5h / 12h / 24h)</div>
                <p className="text-xs text-zinc-500 mt-1">
                  Start the countdown sprint with time-blocks covering all 5 modules.
                </p>
              </button>

              <button
                onClick={() => setActiveTab("bank")}
                className="cursor-pointer text-left p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-950 dark:hover:border-zinc-100 transition group"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-zinc-500">
                  <span>STEP 02</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </div>
                <div className="font-bold text-sm mt-1">Drill 4/4 & 3/4 Paper Answers</div>
                <p className="text-xs text-zinc-500 mt-1">
                  Open 5h crash bullets + diagrams or full 10-mark textbook answers.
                </p>
              </button>

              <button
                onClick={() => setActiveTab("mock")}
                className="cursor-pointer text-left p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-950 dark:hover:border-zinc-100 transition group"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-zinc-500">
                  <span>STEP 03</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </div>
                <div className="font-bold text-sm mt-1">Run 3-Hour 100M Mock Exam</div>
                <p className="text-xs text-zinc-500 mt-1">
                  Choose 1 question per module from 4 real VTU papers and self-grade.
                </p>
              </button>
            </div>
          </section>
        )}

        {!isUnlocked ? (
          <div className="max-w-xl mx-auto rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl border border-zinc-300 dark:border-zinc-700 mx-auto flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">{activePack.code} — {activePack.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {activePack.code} is a paid pack (₹{activePack.priceInr}). BAI701 is 100% free! Test unlocking with demo key{" "}
              <code className="font-mono font-bold underline">VTU-BAI702-DEMO</code>.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setAccountModalOpen(true)}
                className="cursor-pointer px-5 py-2.5 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-sm font-bold"
              >
                Enter License Key
              </button>
              <button
                onClick={() => setActiveCode("BAI701")}
                className="cursor-pointer px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm font-bold"
              >
                Back to BAI701
              </button>
            </div>
          </div>
        ) : (
          <>
            {activeTab === "timer" && (
              <StudyTimerCenterpiece
                key={activePlanId}
                plans={activePack.plans}
                activePlanId={activePlanId}
                onChangePlan={setActivePlanId}
                checklistState={currentChecklist}
                onToggleChecklist={toggleChecklist}
                onJumpToQuestion={handleJumpToQuestion}
                warRoomFocus={warRoomFocus}
                onToggleWarRoomFocus={() => setWarRoomFocus((w) => !w)}
              />
            )}

            {activeTab === "bank" && (
              <QuestionBankView
                key={focusedQuestionId || "bank"}
                modules={activePack.modules}
                questions={activePack.questions}
                progressMap={currentProgress}
                onUpdateProgress={updateQuestionProgress}
                focusedQuestionId={focusedQuestionId}
                onClearFocusedQuestion={() => setFocusedQuestionId(null)}
              />
            )}

            {activeTab === "papers" && (
              <PastPapersView
                papers={activePack.papers}
                questions={activePack.questions}
                onJumpToQuestion={handleJumpToQuestion}
              />
            )}

            {activeTab === "mock" && (
              <MockExamView
                subjectCode={activePack.code}
                papers={activePack.papers}
                questions={activePack.questions}
                attempts={mockAttempts}
                onSaveAttempt={handleSaveMockAttempt}
              />
            )}

            {activeTab === "analytics" && (
              <AnalyticsView
                pack={activePack}
                progressMap={currentProgress}
                onJumpToQuestion={handleJumpToQuestion}
              />
            )}

            {activeTab === "import" && <ImportAndPromptView onImportPack={handleImportPack} />}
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
