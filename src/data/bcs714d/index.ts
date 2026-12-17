import { SubjectPack } from "@/types/study";
import { BCS714D_MODULES, BCS714D_PLANS } from "./plans";
import { BCS714D_PAPERS } from "./papers";
import { BCS714D_M1_QUESTIONS } from "./questions-m1";
import { BCS714D_M2_QUESTIONS } from "./questions-m2";
import { BCS714D_M3_QUESTIONS } from "./questions-m3";
import { BCS714D_M4_QUESTIONS } from "./questions-m4";
import { BCS714D_M5_QUESTIONS } from "./questions-m5";

export const BCS714D_PACK: SubjectPack = {
  code: "BCS714D",
  title: "Big Data Analytics",
  scheme: "2022 Scheme (CBCS)",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  isFree: true,
  priceInr: 0,
  sourceAudit: [
    "BCS714D_Module1..5_Answers.pdf — All 46 VTU exam questions & answers across Modules 1–5 with 53 extracted diagrams & tables",
    "BCS714D-module-1..5-pdf.pdf — Complete VTU module notes (270 pages total) used to elaborate Complete Info explanations",
    "3 VTU BCS714D Question Papers referenced: June/July 2026 (J26), Dec 2025/Jan 2026 (D25), and June/July 2026 Make-up (M26)",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction:
      "Answer any FIVE full questions, choosing ONE full question from each module (Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10).",
  },
  modules: BCS714D_MODULES,
  papers: BCS714D_PAPERS,
  questions: [
    ...BCS714D_M1_QUESTIONS,
    ...BCS714D_M2_QUESTIONS,
    ...BCS714D_M3_QUESTIONS,
    ...BCS714D_M4_QUESTIONS,
    ...BCS714D_M5_QUESTIONS,
  ],
  plans: BCS714D_PLANS,
  uiMode: {
    singleCompleteMode: true,
    singleCompleteLabel: "Complete this, you're good to go",
    singleCompleteSub: "All 5 Modules · 46 Verified Exam Questions",
    crashTabLabel: "Understand This",
    crashHeaderLabel: "KNOW THIS · UNDERSTAND THIS — EXACT ANSWER & DIAGRAMS FROM PDF",
    fullTabLabel: "Complete Info",
    fullHeaderLabel: "COMPLETE INFO — ELABORATED 10-MARK EXPLANATION",
  },
};
