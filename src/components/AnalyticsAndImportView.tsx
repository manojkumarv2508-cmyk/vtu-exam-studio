"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, Check, Copy, Download } from "lucide-react";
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
  const maxPapers = Math.max(0, ...pack.questions.map((q) => q.totalPapersInDataset || 0));
  const guaranteedCount = pack.questions.filter((q) => q.totalPapersInDataset > 0 && q.crossPaperCount === q.totalPapersInDataset).length;

  const weakQuestions = useMemo(() => {
    return pack.questions.filter((q) => {
      const p = progressMap[q.id];
      if (!p) return q.priority === "4-of-4" || q.priority === "3-of-4";
      return p.status === "need-revision" || (p.confidence > 0 && p.confidence <= 2);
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
    <div className="space-y-8 animate-page-enter">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">READINESS</div>
          <div className="font-mono text-3xl font-bold mt-1">{overallPct}%</div>
          <div className="text-xs text-neutral-500 mt-1">{completedCount} of {total} ready</div>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">{maxPapers > 0 ? `${maxPapers}/${maxPapers} GUARANTEED` : "TOP PRIORITY"}</div>
          <div className="font-mono text-3xl font-bold mt-1">
            {guaranteedCount}
          </div>
          <div className="text-xs text-neutral-500 mt-1">Seen in every exam</div>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">EXPORT BACKUP</div>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => exportData("md")}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" /> .MD
            </button>
            <button
              onClick={() => exportData("json")}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" /> .JSON
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">MODULE COVERAGE</div>
        <div className="space-y-3">
          {pack.modules.map((m) => {
            const modQs = pack.questions.filter((q) => q.module === m.id);
            const done = modQs.filter((q) => {
              const st = progressMap[q.id]?.status;
              return st === "completed" || st === "can-write";
            }).length;
            const pct = modQs.length > 0 ? Math.round((done / modQs.length) * 100) : 0;
            return (
              <div key={m.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">
                    Module {m.id}: {m.title}
                  </span>
                  <span className="font-mono font-bold">
                    {done}/{modQs.length} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                  <div className="h-full bg-neutral-950 dark:bg-white transition-all duration-700 ease-out" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
          PRIORITY REVIEW QUEUE ({weakQuestions.length})
        </div>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
          {weakQuestions.slice(0, 10).map((q) => (
            <button
              key={q.id}
              onClick={() => onJumpToQuestion(q.id)}
              className="cursor-pointer w-full py-3.5 flex items-center justify-between gap-4 text-left hover:opacity-75 transition"
            >
              <div>
                <div className="text-[11px] font-mono text-neutral-500">M{q.module} · {q.priority}</div>
                <div className="text-sm font-semibold">{q.topic}</div>
              </div>
              <span className="text-xs font-mono">Open →</span>
            </button>
          ))}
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
      <div className="lg:col-span-6 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
            COPY-PASTE AI PROMPT
          </div>
          <button
            onClick={handleCopy}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-semibold"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="text-xs text-neutral-500">
          Upload another subject&apos;s module PDFs + PYQs to any AI with this prompt, then paste its output on the right.
        </p>
        <pre className="p-3.5 rounded-lg bg-neutral-950 text-neutral-200 border border-neutral-800 font-mono text-[11px] leading-relaxed max-h-[380px] overflow-y-auto whitespace-pre-wrap">
          {VTU_ANALYST_PROMPT}
        </pre>
      </div>

      <div className="lg:col-span-6 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 space-y-4">
        <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-500">
          PASTE MARKDOWN OR JSON PACK
        </div>
        <input
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          placeholder="Optional subject code (e.g., BCS702)"
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
        />
        <textarea
          rows={12}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="Paste Markdown output (## Module 1..5 tables) or SubjectPack JSON here..."
          className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black"
        />

        {error && (
          <div className="rounded-lg border border-neutral-950 dark:border-white p-3 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}
        {successMsg && (
          <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 p-3 text-xs font-medium">
            {successMsg}
          </div>
        )}

        <button
          onClick={handleImport}
          className="cursor-pointer w-full py-2.5 px-4 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-black text-sm font-semibold"
        >
          Create Subject Workspace
        </button>
      </div>
    </div>
  );
}
