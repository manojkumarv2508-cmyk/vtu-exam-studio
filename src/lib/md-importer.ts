import { PlanId, PriorityTier, QuestionItem, StudyPlan, StudyTimeBlock, SubjectPack } from "@/types/study";

export const VTU_ANALYST_PROMPT = `You are an exam-paper analyst and study-planning assistant.

I have uploaded module-wise textbooks/notes and previous-year question papers for one university subject. Analyse ONLY the uploaded sources first. Do not invent questions, topics, marks, years, or repetition counts.

DELIVERABLE 1 — SOURCE AUDIT
1. List every file you can access and identify its type.
2. Identify the subject, course code, exam dates, marks, module structure and exam instructions where visible.
3. Clearly state if any PDF or video is scanned, unreadable, incomplete or missing pages.
4. Separate source-derived facts from your own recommendations.

DELIVERABLE 2 — PREVIOUS-YEAR QUESTION EXTRACTION
1. Extract every question in the original paper order across ALL distinct uploaded papers/slides.
2. Preserve question number, sub-question, marks, module, Bloom's level, CO and wording as closely as possible.
3. Do not merge distinct papers or distinct questions silently.

DELIVERABLE 3 — IMPORTANT QUESTION BANK (EVIDENCE-BASED)
For every module (1 to 5):
1. List the important questions.
2. Give the exact source papers and question numbers.
3. Count appearances across DISTINCT uploaded exam papers (e.g. 4/4, 3/4, 2/4, 1/4).
4. Explain why each question is important using evidence: marks, cross-paper frequency, and centrality to module content.
5. Also include:
   - 5-hour Last-Minute Crash Bullets + key formula/diagram prompt
   - Full 10-Mark Exam Answer (Definition, Step-by-step Working, Equations/Code, Applications/Limitations)

DELIVERABLE 4 — THREE STUDY PLANS
A. 5-hour PASS-FOCUSED plan (every module covered, minimum high-value concepts + checklist, no guarantee).
B. 12-hour plan (broad coverage, 40-60 mark target + timed writing + active recall).
C. 24-hour plan (80+ aspiration + alternate questions + mock paper simulation).

DELIVERABLE 5 — WEBSITE-READY JSON OR MARKDOWN
Output either clean Markdown tables/checklists or a valid SubjectPack JSON block matching:
{ code, title, scheme, semester, isFree: false, priceInr: 99, modules: [...], papers: [...], questions: [...], plans: { "5h": ..., "12h": ..., "24h": ... } }`;

function inferPriority(count: number): PriorityTier {
  if (count >= 4) return "4-of-4";
  if (count === 3) return "3-of-4";
  if (count === 2) return "2-of-4";
  return "1-of-4";
}

function makeDefaultPlan(planId: PlanId, totalMinutes: number, questions: QuestionItem[]): StudyPlan {
  const titles: Record<PlanId, { title: string; badge: string; target: string; note: string }> = {
    "5h": {
      title: "5-Hour Pass-Focused Crash Plan",
      badge: "PASS FOCUS",
      target: "Pass-level readiness across all 5 modules",
      note: "Covers every module because VTU requires one full question per module. High-yield survival guide, not a mark guarantee.",
    },
    "12h": {
      title: "12-Hour Solid Score Plan",
      badge: "40-60 TARGET",
      target: "40-60 marks target with diagrams & timed answers",
      note: "Builds 2 prepared long-answer themes per module plus diagram recall and timed practice.",
    },
    "24h": {
      title: "24-Hour Mastery Plan",
      badge: "80+ ASPIRATION",
      target: "80+ marks aspiration with full paper simulation",
      note: "Covers both Q-choices per module, mathematical derivations, and a 3-hour mock exam.",
    },
  };

  const meta = titles[planId];
  const perMod = Math.floor((totalMinutes * 0.8) / 5);
  const blocks: StudyTimeBlock[] = [1, 2, 3, 4, 5].map((m, idx) => {
    const startMin = idx * perMod;
    const endMin = (idx + 1) * perMod;
    const modQs = questions.filter((q) => q.module === m);
    return {
      id: `${planId}-m${m}`,
      startMin,
      endMin,
      timeLabel: `${Math.floor(startMin / 60)}:${String(startMin % 60).padStart(2, "0")}–${Math.floor(endMin / 60)}:${String(endMin % 60).padStart(2, "0")}`,
      moduleLabel: `Module ${m}`,
      moduleNumber: m,
      title: `Module ${m} Core Topics`,
      whatToStudy: modQs.slice(0, 3).map((q) => q.topic).join(" · ") || `Module ${m} high-priority questions`,
      minOutput: `Recall definitions, diagrams & ${Math.min(2, modQs.length)} structured answers`,
      linkedQuestionIds: modQs.map((q) => q.id),
    };
  });

  const recallStart = 5 * perMod;
  blocks.push({
    id: `${planId}-recall`,
    startMin: recallStart,
    endMin: totalMinutes,
    timeLabel: `${Math.floor(recallStart / 60)}:${String(recallStart % 60).padStart(2, "0")}–${Math.floor(totalMinutes / 60)}:${String(totalMinutes % 60).padStart(2, "0")}`,
    moduleLabel: "Recall",
    moduleNumber: null,
    title: "Active Recall & Mock Drill",
    whatToStudy: "Reproduce diagrams, comparisons, and one full answer per module without notes.",
    minOutput: "5 module recall sheets completed",
    linkedQuestionIds: [],
  });

  return {
    id: planId,
    title: meta.title,
    badge: meta.badge,
    totalMinutes,
    targetScore: meta.target,
    realityNote: meta.note,
    blocks,
    checklist: questions.slice(0, planId === "5h" ? 12 : 20).map((q, i) => ({
      id: `${planId}-chk-${i}`,
      module: q.module,
      label: `M${q.module}: ${q.topic}`,
      linkedQuestionId: q.id,
    })),
  };
}

export function parseSubjectImport(rawInput: string, fallbackCode?: string): SubjectPack {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error("Paste JSON or Markdown content first.");
  }

  // 1. Try JSON directly or fenced ```json block
  const jsonFence = trimmed.match(/```json\s*([\s\S]*?)```/i);
  const jsonCandidate = jsonFence ? jsonFence[1].trim() : trimmed.startsWith("{") ? trimmed : null;
  if (jsonCandidate) {
    const parsed = JSON.parse(jsonCandidate) as Partial<SubjectPack>;
    if (!parsed.code || !parsed.title || !Array.isArray(parsed.questions)) {
      throw new Error("JSON must include 'code', 'title', and 'questions' array.");
    }
    return {
      code: parsed.code.toUpperCase(),
      title: parsed.title,
      scheme: parsed.scheme || "2022 Scheme",
      semester: parsed.semester || "Custom Import",
      university: parsed.university || "VTU",
      examDateIso: parsed.examDateIso || "2026-12-20T09:30:00+05:30",
      isFree: parsed.isFree ?? true,
      priceInr: parsed.priceInr ?? 0,
      sourceAudit: parsed.sourceAudit || ["Imported via JSON Subject Pack"],
      examPattern: parsed.examPattern || {
        maxMarks: 100,
        durationMinutes: 180,
        instruction: "Answer any FIVE full questions, choosing ONE full question from each module.",
      },
      modules:
        parsed.modules && parsed.modules.length > 0
          ? parsed.modules
          : [1, 2, 3, 4, 5].map((n) => ({
              id: n,
              title: `Module ${n}`,
              shortTitle: `Module ${n}`,
              textbookRef: "Imported notes",
              isEasyModule: false,
              easyReason: "Imported module",
              topics: [],
              mustKnowDiagrams: [],
            })),
      papers: parsed.papers || [],
      questions: parsed.questions.map((q) => ({
        ...q,
        level: q.level || "5h",
        textbookCitation: q.textbookCitation || "Imported Subject Pack",
        keywords: q.keywords || [],
      })),
      plans: parsed.plans || {
        "5h": makeDefaultPlan("5h", 300, parsed.questions),
        "12h": makeDefaultPlan("12h", 720, parsed.questions),
        "24h": makeDefaultPlan("24h", 1440, parsed.questions),
      },
    };
  }

  // 2. Parse Markdown format (like the BAI701 .md document!)
  const lines = trimmed.split(/\r?\n/);
  const h1 = lines.find((l) => /^#\s+/.test(l))?.replace(/^#\s+/, "").trim() || "";
  const codeMatch = h1.match(/\b([A-Z]{2,5}\d{3,4}[A-Z]?)\b/);
  const code = (fallbackCode || codeMatch?.[1] || "VTU-CUSTOM").toUpperCase();
  const title =
    h1.replace(code, "").replace(/^[\s—–-]+/, "").trim() || `Imported Subject (${code})`;

  const questions: QuestionItem[] = [];
  let currentModule = 1;
  let qCounter = 0;

  for (const line of lines) {
    const modHeading = line.match(/^#{1,4}\s*Module\s*(\d)/i);
    if (modHeading) {
      currentModule = Math.min(5, Math.max(1, Number(modHeading[1])));
      continue;
    }

    // Match Markdown table rows like | Very high | Question text | 10 | 2 | Why important |
    if (line.trim().startsWith("|") && !line.includes("---") && !/priority|question|module/i.test(line.split("|")[1] || "")) {
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length >= 4) {
        const maybePriority = cells[0].toLowerCase();
        const maybeQ = cells[1];
        if (maybeQ && maybeQ.length > 8 && (maybePriority.includes("high") || maybePriority.includes("med") || maybePriority.includes("low"))) {
          qCounter += 1;
          const countNum = parseInt(cells[3] || "1", 10) || 1;
          const marksStr = cells[2] || "10";
          const why = cells[4] || "High-priority question from imported Markdown.";
          questions.push({
            id: `${code}-M${currentModule}-Q${qCounter}`,
            module: currentModule,
            level: countNum >= 3 ? "5h" : countNum === 2 ? "12h" : "24h",
            topic: maybeQ.slice(0, 48).replace(/[?.,;:]+$/, ""),
            question: maybeQ,
            marksRange: marksStr,
            appearances: [{ exam: "Imported Source", questionNumbers: [`Q${qCounter}`], marks: parseInt(marksStr, 10) || 10 }],
            crossPaperCount: countNum,
            totalPapersInDataset: Math.max(countNum, 1),
            priority: inferPriority(countNum),
            whyImportant: why,
            textbookCitation: "Imported Markdown",
            keywords: [],
            crashBullets: [
              `Core definition of ${maybeQ.slice(0, 60)}`,
              `Key reasoning: ${why}`,
              "Draw a labelled block diagram and write numbered steps.",
            ],
            fullAnswer: {
              definition: `${maybeQ} — (Imported from Markdown; expand with your textbook notes below.)`,
              workingSteps: [
                "1. Start with a precise definition and context.",
                "2. Sketch a clean labelled diagram.",
                "3. Present step-by-step working / equations / comparison.",
                "4. Conclude with applications and limitations.",
              ],
              applicationsAndLimits: [why],
            },
          });
        }
      }
    }
  }

  if (questions.length === 0) {
    throw new Error(
      "Could not detect Markdown question tables (| Priority | Question | Marks | Count | Why |) or JSON SubjectPack. Check your format and try again."
    );
  }

  const modules = [1, 2, 3, 4, 5].map((n) => ({
    id: n,
    title: `Module ${n}`,
    shortTitle: `Module ${n}`,
    textbookRef: "Imported Markdown",
    isEasyModule: questions.filter((q) => q.module === n && q.crossPaperCount >= 2).length >= 2,
    easyReason: "Computed from topic count and repeated questions",
    topics: questions.filter((q) => q.module === n).map((q) => q.topic),
    mustKnowDiagrams: ["Block diagram", "Architecture / flow"],
  }));

  return {
    code,
    title,
    scheme: "Imported",
    semester: "Custom Pack",
    university: "VTU",
    examDateIso: "2026-12-20T09:30:00+05:30",
    isFree: true,
    priceInr: 0,
    sourceAudit: [`Parsed ${questions.length} questions from uploaded Markdown`],
    examPattern: {
      maxMarks: 100,
      durationMinutes: 180,
      instruction: "Answer any FIVE full questions, choosing ONE full question from each module.",
    },
    modules,
    papers: [],
    questions,
    plans: {
      "5h": makeDefaultPlan("5h", 300, questions),
      "12h": makeDefaultPlan("12h", 720, questions),
      "24h": makeDefaultPlan("24h", 1440, questions),
    },
  };
}
