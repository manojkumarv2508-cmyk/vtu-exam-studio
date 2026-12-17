"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Moon, Sun, X } from "lucide-react";
import { BAI701_PACK } from "@/data/bai701";
import { BAI702_PACK } from "@/data/bai702";
import { BAD703_PACK } from "@/data/bad703";
import { BCS714D_PACK } from "@/data/bcs714d";
import { MockExamAttempt, QuestionProgress, SprintMode, SubjectPack } from "@/types/study";
import { StudyTimerCenterpiece } from "./StudyTimerCenterpiece";
import { QuestionBankView } from "./QuestionBankView";
import { PastPapersView } from "./PastPapersView";
import { MockExamView } from "./MockExamView";
import { AnalyticsView, ImportAndPromptView } from "./AnalyticsAndImportView";
import { SandboxedVideoBar } from "./SandboxedVideoBar";

type NavTab = "sprint" | "questions" | "exam" | "manage";

export function VtuExamStudio() {
  const [subjects, setSubjects] = useState<SubjectPack[]>([BAI701_PACK, BAI702_PACK, BAD703_PACK, BCS714D_PACK]);
  const [activeCode, setActiveCode] = useState<string>("BAI701");
  const [activeTab, setActiveTab] = useState<NavTab>("sprint");
  const [examSubTab, setExamSubTab] = useState<"mock" | "papers">("mock");
  const [manageSubTab, setManageSubTab] = useState<"progress" | "import">("progress");
  const [questionReturnTab, setQuestionReturnTab] = useState<"sprint" | "questions">("questions");

  const [activePlanId, setActivePlanId] = useState<SprintMode>("5h");
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [warRoomFocus, setWarRoomFocus] = useState<boolean>(false);

  const [progressBySubject, setProgressBySubject] = useState<Record<string, Record<string, QuestionProgress>>>({});
  const [checklistBySubject, setChecklistBySubject] = useState<Record<string, Record<string, boolean>>>({});
  const [mockAttempts, setMockAttempts] = useState<MockExamAttempt[]>([]);
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);
  const [promoPackModal, setPromoPackModal] = useState<"BAI702" | "BAI703-ALL-SUB" | null>(null);
  const [videoOpen, setVideoOpen] = useState<boolean>(false);
  const [mustVideoIdx, setMustVideoIdx] = useState<number>(0);

  const [dbMode, setDbMode] = useState<"local-first" | "neon-postgres" | "checking">("checking");

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const savedTheme = window.localStorage.getItem("vtu_theme");
        if (savedTheme === "light") setDarkMode(false);

        const savedPacks = window.localStorage.getItem("vtu_imported_packs");
        if (savedPacks) {
          const parsed = JSON.parse(savedPacks) as SubjectPack[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            const builtInCodes = new Set(["BAI701", "BAI702", "BAD703", "BCS714D"]);
            setSubjects([BAI701_PACK, BAI702_PACK, BAD703_PACK, BCS714D_PACK, ...parsed.filter((s) => !builtInCodes.has(s.code))]);
          }
        }

        const savedProgress = window.localStorage.getItem("vtu_progress_map");
        if (savedProgress) setProgressBySubject(JSON.parse(savedProgress));

        const savedChecklist = window.localStorage.getItem("vtu_checklist_map");
        if (savedChecklist) setChecklistBySubject(JSON.parse(savedChecklist));

        const savedMocks = window.localStorage.getItem("vtu_mock_attempts");
        if (savedMocks) setMockAttempts(JSON.parse(savedMocks));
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

  const mustChecklist = activePack.plans.must?.checklist || [];
  const mustVideo = activePack.plans.must?.video;

  const handleChangePlan = (nextPlan: SprintMode) => {
    setActivePlanId(nextPlan);
    if (nextPlan !== "must") {
      setVideoOpen(false);
    }
  };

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

  const toggleChecklist = (planId: SprintMode, itemId: string) => {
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

  const handleJumpToQuestion = (questionId: string, mustIdx?: number) => {
    if (typeof mustIdx === "number") {
      setMustVideoIdx(mustIdx);
    } else if (activePlanId === "must") {
      const matched = mustChecklist.findIndex((c) => c.linkedQuestionId === questionId);
      if (matched !== -1) setMustVideoIdx(matched);
    }
    setWarRoomFocus(false);
    setQuestionReturnTab(activeTab === "sprint" ? "sprint" : "questions");
    setFocusedQuestionId(questionId);
    setActiveTab("questions");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const handleSelectVideoIdx = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(mustChecklist.length - 1, nextIdx));
    setMustVideoIdx(clamped);
    const linked = mustChecklist[clamped]?.linkedQuestionId;
    if (activeTab === "questions" && linked) {
      setFocusedQuestionId(linked);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  };

  const handleJumpToVideoTime = (idx: number) => {
    setMustVideoIdx(idx);
    setVideoOpen(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
      const customOnly = next.filter((s) => s.code !== "BAI701" && s.code !== "BAI702" && s.code !== "BAD703" && s.code !== "BCS714D");
      window.localStorage.setItem("vtu_imported_packs", JSON.stringify(customOnly));
      return next;
    });
    setActiveCode(pack.code);
    setActiveTab("sprint");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-neutral-950 dark:text-neutral-50">
      {!warRoomFocus && (
        <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-900 bg-white/95 dark:bg-black/95 backdrop-blur">
          <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-2.5 sm:py-0 sm:h-14 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setFocusedQuestionId(null);
                  setActiveTab("sprint");
                }}
                title="Karvish — Build Systems That Scale"
                className="cursor-pointer shrink-0 rounded-lg bg-black border border-neutral-200 dark:border-neutral-800 overflow-hidden p-0.5 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/karvish-logo.jpg"
                  alt="Karvish logo"
                  className="h-8 w-8 sm:h-10 sm:w-10 object-cover rounded-[5px]"
                />
              </button>
              <select
                value={activeCode}
                onChange={(e) => {
                  const nextCode = e.target.value;
                  if (nextCode === "__PROMO_BAI703_ALL__") {
                    setPromoPackModal("BAI703-ALL-SUB");
                    return;
                  }
                  setActiveCode(nextCode);
                  setFocusedQuestionId(null);
                  setMustVideoIdx(0);
                  setVideoOpen(false);
                }}
                aria-label="Select subject"
                className="cursor-pointer bg-transparent font-mono text-xs font-bold tracking-wider uppercase pr-1.5 py-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-900 w-[88px] sm:w-auto max-w-[100px] sm:max-w-[140px] truncate shrink-0"
              >
                {subjects.map((s) => (
                  <option key={s.code} value={s.code} className="bg-white dark:bg-black text-neutral-950 dark:text-white">
                    {s.code}
                  </option>
                ))}
                <option value="__PROMO_BAI703_ALL__" className="bg-white dark:bg-black text-neutral-950 dark:text-white">
                  BAI703-ALL-SUB — ₹199 (199 Rupee)
                </option>
              </select>
              <span className="hidden lg:inline text-xs text-neutral-500 truncate">
                {activePack.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0 sm:order-3">
              <button
                onClick={() => setDarkMode((d) => !d)}
                className="cursor-pointer p-2 sm:p-1.5 rounded-full text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-transform duration-200 hover:rotate-12 active:scale-90"
                title="Toggle Black / White theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            <nav className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 sm:gap-7 pt-2 sm:pt-0 border-t border-neutral-200/80 dark:border-neutral-900 sm:border-0">
              {[
                { id: "sprint", label: "Sprint" },
                { id: "questions", label: `Questions (${activePack.questions.length})` },
                { id: "exam", label: "Exam" },
                { id: "manage", label: "Manage" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    if (t.id === "questions") {
                      setQuestionReturnTab("questions");
                      setFocusedQuestionId(null);
                    }
                    setActiveTab(t.id as NavTab);
                  }}
                  className={`cursor-pointer whitespace-nowrap relative py-1 text-xs sm:text-sm transition-colors duration-200 ${
                    activeTab === t.id
                      ? "font-semibold text-neutral-950 dark:text-white after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-neutral-950 dark:after:bg-white"
                      : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          </div>
        </header>
      )}

      <main className="max-w-5xl mx-auto px-3.5 sm:px-6 py-5 sm:py-8">
        <>
            {mustVideo &&
              mustChecklist.length > 0 &&
              ((activeTab === "sprint" && activePlanId === "must") ||
                (activeTab === "questions" &&
                  Boolean(focusedQuestionId) &&
                  (videoOpen || (questionReturnTab === "sprint" && activePlanId === "must")))) && (
                <SandboxedVideoBar
                  subjectCode={activePack.code}
                  video={mustVideo}
                  items={mustChecklist}
                  activeIdx={mustVideoIdx}
                  isOpen={videoOpen}
                  onToggleOpen={() => setVideoOpen((v) => !v)}
                  onSelectIdx={handleSelectVideoIdx}
                  compact={activeTab === "questions"}
                />
              )}

            {activeTab === "sprint" && (
              <div key={`sprint-${activePack.code}`} className="animate-page-enter">
                <StudyTimerCenterpiece
                  subjectCode={activePack.code}
                  plans={activePack.plans}
                  modules={activePack.modules}
                  questions={activePack.questions}
                  papers={activePack.papers}
                  activePlanId={activePlanId}
                  onChangePlan={handleChangePlan}
                  checklistState={currentChecklist}
                  onToggleChecklist={toggleChecklist}
                  onJumpToQuestion={handleJumpToQuestion}
                  activeVideoIdx={mustVideoIdx}
                  onJumpToVideoTime={handleJumpToVideoTime}
                  warRoomFocus={warRoomFocus}
                  onToggleWarRoomFocus={() => setWarRoomFocus((w) => !w)}
                  uiMode={activePack.uiMode}
                />
              </div>
            )}

            {activeTab === "questions" && (
              <div key={`questions-${activePack.code}`} className="animate-page-enter">
                <QuestionBankView
                  key={`${activePack.code}-${focusedQuestionId || "list"}`}
                  modules={activePack.modules}
                  questions={activePack.questions}
                  progressMap={currentProgress}
                  onUpdateProgress={updateQuestionProgress}
                  focusedQuestionId={focusedQuestionId}
                  onClearFocusedQuestion={() => setFocusedQuestionId(null)}
                  returnToSprint={questionReturnTab === "sprint"}
                  onBackToSprint={() => {
                    setFocusedQuestionId(null);
                    setQuestionReturnTab("questions");
                    setActiveTab("sprint");
                  }}
                  onBrowseQuestionDirect={() => setQuestionReturnTab("questions")}
                  videoPlaylist={activePlanId === "must" ? mustChecklist : undefined}
                  activeVideoIdx={activePlanId === "must" ? mustVideoIdx : undefined}
                  onSelectVideoIdx={handleSelectVideoIdx}
                  uiMode={activePack.uiMode}
                />
              </div>
            )}

            {activeTab === "exam" && (
              <div key={`exam-${activePack.code}`} className="max-w-4xl mx-auto space-y-6 animate-page-enter">
                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3">
                  <div className="flex gap-6">
                    <button
                      onClick={() => setExamSubTab("mock")}
                      className={`cursor-pointer text-sm font-semibold ${
                        examSubTab === "mock"
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500"
                      }`}
                    >
                      100M Mock Simulator
                    </button>
                    <button
                      onClick={() => setExamSubTab("papers")}
                      className={`cursor-pointer text-sm font-semibold ${
                        examSubTab === "papers"
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500"
                      }`}
                    >
                      Past Papers ({activePack.papers.length})
                    </button>
                  </div>
                </div>

                {examSubTab === "mock" ? (
                  <MockExamView
                    subjectCode={activePack.code}
                    papers={activePack.papers}
                    questions={activePack.questions}
                    attempts={mockAttempts}
                    onSaveAttempt={handleSaveMockAttempt}
                  />
                ) : (
                  <PastPapersView
                    papers={activePack.papers}
                    questions={activePack.questions}
                    onJumpToQuestion={handleJumpToQuestion}
                  />
                )}
              </div>
            )}

            {activeTab === "manage" && (
              <div key={`manage-${activePack.code}`} className="max-w-4xl mx-auto space-y-6 animate-page-enter">
                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3">
                  <div className="flex gap-6">
                    <button
                      onClick={() => setManageSubTab("progress")}
                      className={`cursor-pointer text-sm font-semibold ${
                        manageSubTab === "progress"
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500"
                      }`}
                    >
                      Progress & Export
                    </button>
                    <button
                      onClick={() => setManageSubTab("import")}
                      className={`cursor-pointer text-sm font-semibold ${
                        manageSubTab === "import"
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500"
                      }`}
                    >
                      Add Subject / Prompt
                    </button>
                  </div>
                </div>

                {manageSubTab === "progress" ? (
                  <AnalyticsView
                    pack={activePack}
                    progressMap={currentProgress}
                    onJumpToQuestion={handleJumpToQuestion}
                  />
                ) : (
                  <ImportAndPromptView onImportPack={handleImportPack} />
                )}
              </div>
            )}
          </>
      </main>

      {promoPackModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPromoPackModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-950 text-white p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400">
                  KARVISH · SUBJECT PASSING PACKAGES
                </div>
                <h3 className="text-xl font-semibold tracking-tight mt-1">
                  {promoPackModal === "BAI702"
                    ? "BAI702 · Single Subject Pack — ₹99"
                    : "BAI703-ALL-SUB · All Subjects Bundle — ₹199"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPromoPackModal(null)}
                className="cursor-pointer p-1.5 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition"
                aria-label="Close pack info"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className={`rounded-xl border p-4 space-y-1.5 ${
                  promoPackModal === "BAI702"
                    ? "border-white bg-neutral-900"
                    : "border-neutral-800 bg-black/60 opacity-85"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider">
                  <span className="font-bold text-white">BAI702</span>
                  <span className="px-2 py-0.5 rounded bg-white text-black font-bold">₹99</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  99 Rupee — Single subject complete 5h/12h/24h sprint pack, diagrams &amp; PYQ solutions.
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 space-y-1.5 ${
                  promoPackModal === "BAI703-ALL-SUB"
                    ? "border-white bg-neutral-900"
                    : "border-neutral-800 bg-black/60 opacity-85"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider">
                  <span className="font-bold text-white">BAI703-ALL-SUB</span>
                  <span className="px-2 py-0.5 rounded bg-white text-black font-bold">₹199</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  199 Rupee — All 7th Sem VTU subjects bundle with complete question bank &amp; passing packages.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
              <span className="text-xs font-mono text-neutral-400">
                Currently studying free: BAI701, BAI702, BAD703 & BCS714D
              </span>
              <button
                type="button"
                onClick={() => setPromoPackModal(null)}
                className="cursor-pointer px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition"
              >
                Back to Study
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
