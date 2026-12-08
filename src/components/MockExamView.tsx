"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Eye, Pause, Play, RotateCcw } from "lucide-react";
import { ExamPaper, MockExamAttempt, QuestionItem } from "@/types/study";

interface Props {
  subjectCode: string;
  papers: ExamPaper[];
  questions: QuestionItem[];
  attempts: MockExamAttempt[];
  onSaveAttempt: (attempt: MockExamAttempt) => void;
}

export function MockExamView({ subjectCode, papers, questions, attempts, onSaveAttempt }: Props) {
  const [paperId, setPaperId] = useState<string>(papers[0]?.id || "");
  const [selectedQNos, setSelectedQNos] = useState<Record<number, string>>({
    1: "Q.1",
    2: "Q.3",
    3: "Q.5",
    4: "Q.7",
    5: "Q.9",
  });
  const [scores, setScores] = useState<Record<number, number>>({ 1: 12, 2: 12, 3: 12, 4: 12, 5: 12 });
  const [scratchpad, setScratchpad] = useState<Record<number, string>>({});
  const [revealAnswers, setRevealAnswers] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(10800);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const activePaper = papers.find((p) => p.id === paperId) || papers[0];
  if (!activePaper) {
    return (
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-8 text-center text-sm text-neutral-500">
        Mock Exam Simulator needs at least one paper in the subject pack.
      </div>
    );
  }

  const totalScore = Object.values(scores).reduce((acc, v) => acc + v, 0);
  const hrs = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const handleFinish = () => {
    setRunning(false);
    setRevealAnswers(true);
    onSaveAttempt({
      id: `mock-${Date.now()}`,
      subjectCode,
      paperId: activePaper.id,
      selectedQNos,
      selfScore: totalScore,
      maxScore: 100,
      durationSec: 10800 - secondsLeft,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div key={activePaper.id} className="space-y-6 animate-page-enter">
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            3-HOUR 100-MARK SIMULATION
          </div>
          <div className="flex flex-wrap gap-2">
            {papers.map((p) => (
              <button
                key={p.id}
                onClick={() => setPaperId(p.id)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition ${
                  p.id === activePaper.id
                    ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                    : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-500"
                }`}
              >
                {p.dateLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="font-mono text-3xl font-bold tabular-nums pr-2">
            {String(hrs).padStart(2, "0")}:{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>

          <button
            onClick={() => setRunning((r) => !r)}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-5 py-2.5 text-xs font-semibold"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? "Pause" : "Start 3h Exam"}
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setSecondsLeft(10800);
            }}
            className="cursor-pointer p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800"
            title="Reset clock"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((mod) => {
          const choices = activePaper.questions.filter((q) => q.module === mod);
          const chosenNo = selectedQNos[mod] || choices[0]?.qNo;
          const chosenQ = choices.find((c) => c.qNo === chosenNo) || choices[0];

          return (
            <div
              key={mod}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                    MODULE {mod}
                  </span>
                  <div className="flex gap-1.5">
                    {choices.map((c) => (
                      <button
                        key={c.qNo}
                        onClick={() => setSelectedQNos((prev) => ({ ...prev, [mod]: c.qNo }))}
                        className={`cursor-pointer px-3 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                          chosenNo === c.qNo
                            ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white"
                            : "border-neutral-200 dark:border-neutral-800"
                        }`}
                      >
                        {c.qNo}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-neutral-500">Score:</span>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={scores[mod] ?? 0}
                    onChange={(e) =>
                      setScores((prev) => ({
                        ...prev,
                        [mod]: Math.min(20, Math.max(0, Number(e.target.value))),
                      }))
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black font-mono font-bold text-center"
                  />
                  <span className="font-mono text-neutral-500">/ 20</span>
                </div>
              </div>

              {chosenQ && (
                <div className="space-y-2.5">
                  {chosenQ.subQuestions.map((sq) => {
                    const linked = questions.find((item) => item.id === sq.linkedQuestionId);
                    return (
                      <div
                        key={sq.part}
                        className="p-3.5 rounded-lg border border-neutral-200 dark:border-neutral-800 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-sm">
                            <span className="font-mono font-bold mr-2">
                              {chosenQ.qNo}({sq.part})
                            </span>
                            {sq.prompt}
                          </div>
                          <span className="font-mono text-xs font-bold shrink-0">{sq.marks}M</span>
                        </div>

                        {revealAnswers && linked && (
                          <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-300 space-y-1">
                            <div className="font-mono font-bold text-neutral-950 dark:text-white">
                              MODEL CRASH KEY ({linked.topic}):
                            </div>
                            <ul className="list-disc list-inside space-y-0.5">
                              {linked.crashBullets.slice(0, 4).map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <textarea
                    rows={2}
                    value={scratchpad[mod] || ""}
                    onChange={(e) => setScratchpad((p) => ({ ...p, [mod]: e.target.value }))}
                    placeholder={`Draft outline or formulas for Module ${mod} (${chosenQ.qNo})...`}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            SELF-GRADED TOTAL
          </div>
          <div className="font-mono text-2xl font-bold mt-0.5">{totalScore} / 100</div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setRevealAnswers((r) => !r)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
          >
            <Eye className="w-3.5 h-3.5" />
            {revealAnswers ? "Hide Keys" : "Reveal Model Keys"}
          </button>
          <button
            onClick={handleFinish}
            className="cursor-pointer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-semibold"
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Save Attempt
          </button>
        </div>
      </div>

      {attempts.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            SAVED ATTEMPTS
          </div>
          {attempts.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between text-xs p-3 rounded-lg border border-neutral-200 dark:border-neutral-800"
            >
              <div>
                <span className="font-mono font-bold">{a.subjectCode}</span> · {a.paperId}
              </div>
              <div className="font-mono font-bold">
                {a.selfScore}/{a.maxScore} · {Math.round(a.durationSec / 60)}m
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
