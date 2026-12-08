"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle2, Eye, Pause, Play, RotateCcw, Timer } from "lucide-react";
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
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center text-sm text-zinc-500">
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
    <div className="space-y-6">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
            Step 03 · 100-Mark VTU Exam Simulation
          </div>
          <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
            Choose ONE Full Question Per Module (5 × 20 = 100 Marks)
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {papers.map((p) => (
              <button
                key={p.id}
                onClick={() => setPaperId(p.id)}
                className={`cursor-pointer px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition ${
                  p.id === activePaper.id
                    ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
              >
                {p.dateLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 font-mono text-2xl font-bold tabular-nums flex items-center gap-2">
            <Timer className="w-5 h-5 text-zinc-500" />
            {String(hrs).padStart(2, "0")}:{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>

          <button
            onClick={() => setRunning((r) => !r)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 text-xs font-bold"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? "Pause" : "Start 3h Exam"}
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setSecondsLeft(10800);
            }}
            className="cursor-pointer p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700"
            title="Reset 3-hour clock"
          >
            <RotateCcw className="w-4 h-4" />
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
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded border border-zinc-300 dark:border-zinc-700">
                    MODULE {mod}
                  </span>
                  <div className="flex gap-1.5">
                    {choices.map((c) => (
                      <button
                        key={c.qNo}
                        onClick={() => setSelectedQNos((prev) => ({ ...prev, [mod]: c.qNo }))}
                        className={`cursor-pointer px-3 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                          chosenNo === c.qNo
                            ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                            : "border-zinc-200 dark:border-zinc-700"
                        }`}
                      >
                        {c.qNo}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-zinc-500">Self-Grade:</span>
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
                    className="w-16 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 font-mono font-bold text-center"
                  />
                  <span className="font-mono text-zinc-500">/ 20</span>
                </div>
              </div>

              {chosenQ && (
                <div className="space-y-2">
                  {chosenQ.subQuestions.map((sq) => {
                    const linked = questions.find((item) => item.id === sq.linkedQuestionId);
                    return (
                      <div
                        key={sq.part}
                        className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            <span className="font-mono font-bold mr-2">
                              {chosenQ.qNo}({sq.part})
                            </span>
                            {sq.prompt}
                          </div>
                          <span className="font-mono text-xs font-bold shrink-0">{sq.marks}M</span>
                        </div>

                        {revealAnswers && linked && (
                          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                            <div className="font-mono font-bold text-zinc-950 dark:text-zinc-50">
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
                    placeholder={`Draft outline / headings / formulas for Module ${mod} (${chosenQ.qNo})...`}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Award className="w-7 h-7" />
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              Self-Graded Score
            </div>
            <div className="font-mono text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {totalScore} / 100
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setRevealAnswers((r) => !r)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
          >
            <Eye className="w-4 h-4" />
            {revealAnswers ? "Hide Model Keys" : "Reveal Model Keys"}
          </button>
          <button
            onClick={handleFinish}
            className="cursor-pointer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 text-xs font-bold"
          >
            <CheckCircle2 className="w-4 h-4" /> Save Mock Attempt
          </button>
        </div>
      </div>

      {attempts.length > 0 && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 mb-3">
            Saved Mock Attempts
          </h4>
          <div className="space-y-2">
            {attempts.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between text-xs p-3 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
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
        </div>
      )}
    </div>
  );
}
