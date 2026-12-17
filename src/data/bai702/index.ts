import { SubjectPack } from "@/types/study";
import { BAI702_MODULES, BAI702_PLANS } from "./plans";
import { BAI702_PAPERS } from "./papers";
import { BAI702_M1_M2_QUESTIONS } from "./questions-m1-m2";
import { BAI702_M3_M5_QUESTIONS } from "./questions-m3-m5";

export const BAI702_PACK: SubjectPack = {
  code: "BAI702",
  title: "Machine Learning – II",
  scheme: "2022 Scheme (CBCS)",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  isFree: true,
  priceInr: 0,
  sourceAudit: [
    "QP1.pdf–QP5.pdf & ML-II_BAI702_QP1..QP5_Solutions.docx — 5 complete VTU BAI702 question papers & worked solutions (Dec 24/Jan 25, Jun/Jul 25, Dec 25/Jan 26, Jun/Jul 26, Jun/Jul 26 Makeup)",
    "Afnan Marquee ML 2 Passing Package Video (41:59) — all 30 Must Complete questions (Q1.1–Q5.6), 13 diagrams & IPCC Lab Programs 1–8 extracted",
    "BAI702-module-1-textbook.pdf — Tom Mitchell Ch. 1 (Introduction) & Ch. 2 (Concept Learning, Find-S, Candidate Elimination, Inductive Bias, 41 pages)",
    "BAI702-module-2-textbook.pdf — Tom Mitchell Ch. 10 (Learning Sets of Rules, Sequential Covering, FOIL) & Ch. 11 (Analytical Learning, PROLOG-EBG, Search Control, 50 pages)",
    "BAI702-module-3-textbook (1).pdf — Stephen Marsland Ch. 13 (AdaBoost, Stumping, Bagging, Subagging, Random Forests, MoE) & Ch. 14.1 (k-Means & k-Means NN, 23 pages)",
    "BAI702-module-4-textbook (1).pdf — Stephen Marsland Ch. 14.2–14.3 (Vector Quantisation, SOM) & Ch. 15 (Box-Muller, Monte Carlo, Proposal Sampling, MCMC/MH, 25 pages)",
    "BAI702-module-5-textbook (1).pdf — Stephen Marsland Ch. 16 (Bayesian Networks, Exam Fear, VE, MRF Denoising, HMM Forward/Viterbi/Baum-Welch, Kalman & Particle Filters, 34 pages)",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction:
      "Answer any FIVE full questions, choosing ONE full question from each module (Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10).",
  },
  modules: BAI702_MODULES,
  papers: BAI702_PAPERS,
  questions: [...BAI702_M1_M2_QUESTIONS, ...BAI702_M3_M5_QUESTIONS],
  plans: BAI702_PLANS,
};
