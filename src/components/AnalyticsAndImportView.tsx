"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  BarChart3,
  Check,
  Copy,
  Download,
  FileUp,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { QuestionProgress, SubjectPack } from "@/types/study";
import { VTU_ANALYST_PROMPT, parseSubjectImport } from "@/lib/md-importer";

interface AnalyticsProps {
  pack: SubjectPack;
  progressMap: Record<string, QuestionProgress>;
  onJumpToQuestion: (questionId: string) => void;
}

export function AnalyticsView({ pack, progressMap, onJumpToQuestion }: AnalyticsProps) {
  const total = pack.questions.length;
  const completedCount = pack.questions.filter((q) => {
    const st = progressMap[q.id]?.status;
    return st === "completed" || st === "can-write";
  }).length;
  const overallPct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  const weakQuestions = useMemo(() => {
    return pack.questions.filter((q) => {
      const p = progressMap[q.id];
      if (!p) return q.priority === "4-of-4" || q.priority === "3-of-4";
      return p.status === "need-revision" || (p.confidence > 0 && p.confidence <= 2);
    });
  }, [pack.questions, progressMap]);

  const revisionDue = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return pack.questions.filter((q) => {
      const due = progressMap[q.id]?.nextRevisionAt;
      return Boolean(due && due <= today);
    });
  }, [pack.questions, progressMap]);

  const exportData = (format: "json" | "md") => {
    let content = "";
    const filename = `${pack.code}-study-progress.${format}`;
    if (format === "json") {
      content = JSON.stringify({ subject: pack.code, exportedAt: new Date().toISOString(), progressMap }, null, 2);
    } else {
      const lines = [
        `# ${pack.code} — ${pack.title} (Study Progress Export)`,
        `Overall Readiness: ${completedCount}/${total} (${overallPct}%)`,
        "",
        "| Module | Topic | Status | Confidence | Bookmarked | Notes |",
        "|---|---|---|---|---|---|",
      ];
      for (const q of pack.questions) {
        const p = progressMap[q.id];
        lines.push(
          `| M${q.module} | ${q.topic} | ${p?.status || "not-started"} | ${p?.confidence || 0}/5 | ${p?.bookmarked ? "Yes" : "No"} | ${(p?.notes || "").replace(/\n/g, " ")} |`
        );
      }
      content = lines.join("\n");
    }

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Readiness</div>
          <div className="font-mono text-3xl font-bold mt-1">{overallPct}%</div>
          <div className="text-xs text-zinc-500 mt-1">{completedCount} of {total} topics ready</div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">4/4 Papers</div>
          <div className="font-mono text-3xl font-bold mt-1">
            {pack.questions.filter((q) => q.priority === "4-of-4").length}
          </div>
          <div className="text-xs text-zinc-500 mt-1">100% paper appearance rate</div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Priority Queue</div>
          <div className="font-mono text-3xl font-bold mt-1">{weakQuestions.length}</div>
          <div className="text-xs text-zinc-500 mt-1">Low confidence / unstarted</div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Export Backup</div>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => exportData("md")}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" /> .MD
            </button>
            <button
              onClick={() => exportData("json")}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" /> .JSON
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-zinc-500" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">Module Coverage</h3>
        </div>
        <div className="space-y-3">
          {pack.modules.map((m) => {
            const modQs = pack.questions.filter((q) => q.module === m.id);
            const done = modQs.filter((q) => {
              const st = progressMap[q.id]?.status;
              return st === "completed" || st === "can-write";
            }).length;
            const pct = modQs.length > 0 ? Math.round((done / modQs.length) * 100) : 0;
            return (
              <div key={m.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">
                    Module {m.id}: {m.title}
                  </span>
                  <span className="font-mono font-bold">
                    {done}/{modQs.length} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-zinc-950 dark:bg-zinc-50 transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-zinc-500" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">Weak-Topic Queue</h4>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {weakQuestions.map((q) => (
              <button
                key={q.id}
                onClick={() => onJumpToQuestion(q.id)}
                className="cursor-pointer w-full text-left p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-zinc-200 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-[11px] font-mono text-zinc-500">M{q.module} · {q.priority}</div>
                  <div className="text-xs font-bold">{q.topic}</div>
                </div>
                <span className="text-xs font-mono underline">Review →</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw className="w-4 h-4 text-zinc-500" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">Spaced Revision Due</h4>
          </div>
          {revisionDue.length === 0 ? (
            <p className="text-xs text-zinc-500">
              No overdue revisions today. Set a Next Revision Date inside any Question Card to schedule recall.
            </p>
          ) : (
            <div className="space-y-2">
              {revisionDue.map((q) => (
                <button
                  key={q.id}
                  onClick={() => onJumpToQuestion(q.id)}
                  className="cursor-pointer w-full text-left p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 flex items-center justify-between"
                >
                  <span className="text-xs font-bold">{q.topic}</span>
                  <span className="font-mono text-xs">{progressMap[q.id]?.nextRevisionAt}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface ImporterProps {
  onImportPack: (pack: SubjectPack) => void;
}

export function ImportAndPromptView({ onImportPack }: ImporterProps) {
  const [copied, setCopied] = useState(false);
  const [rawInput, setRawInput] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(VTU_ANALYST_PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImport = () => {
    setError(null);
    setSuccessMsg(null);
    try {
      const pack = parseSubjectImport(rawInput, customCode || undefined);
      onImportPack(pack);
      setSuccessMsg(`Imported ${pack.code} (${pack.title}) with ${pack.questions.length} trackable questions!`);
      setRawInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse input");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-zinc-500" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
              Copy-Paste AI Prompt (Any Subject)
            </h3>
          </div>
          <button
            onClick={handleCopy}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy Prompt"}
          </button>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Give your module PDFs + PYQs to any AI with this prompt, then paste its Markdown or JSON output on the right to generate a complete subject workspace.
        </p>
        <pre className="p-3.5 rounded-lg bg-zinc-950 text-zinc-200 border border-zinc-800 font-mono text-[11px] leading-relaxed max-h-[420px] overflow-y-auto whitespace-pre-wrap">
          {VTU_ANALYST_PROMPT}
        </pre>
      </div>

      <div className="lg:col-span-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <FileUp className="w-4 h-4 text-zinc-500" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
            Import Subject Pack (.MD / .JSON)
          </h3>
        </div>
        <input
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          placeholder="Optional subject code override (e.g., BCS702)"
          className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
        />
        <textarea
          rows={14}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="Paste Markdown output (## Module 1..5 tables) or SubjectPack JSON here..."
          className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
        />

        {error && (
          <div className="rounded-lg border border-zinc-900 dark:border-zinc-100 p-3 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}
        {successMsg && (
          <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-3 text-xs font-medium">
            {successMsg}
          </div>
        )}

        <button
          onClick={handleImport}
          className="cursor-pointer w-full py-2.5 px-4 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 text-sm font-bold"
        >
          Parse & Create Subject Workspace
        </button>
      </div>
    </div>
  );
}
