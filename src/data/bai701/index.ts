import { SubjectPack } from "@/types/study";
import { BAI701_MODULES, BAI701_PLANS } from "./plans";
import { BAI701_PAPERS } from "./papers";
import { M1_M2_QUESTIONS } from "./questions-m1-m2";
import { M3_M5_QUESTIONS } from "./questions-m3-m5";
import { MODEL_ANSWERS_50 } from "./model-answers-50";

export const BAI701_PACK: SubjectPack = {
  code: "BAI701",
  title: "Deep Learning and Reinforcement Learning",
  scheme: "2022 Scheme",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  isFree: true,
  priceInr: 0,
  sourceAudit: [
    "BAI701-Deep-Learning-SnapYT.App.mp4 — 4 complete VTU question papers extracted (Dec 24/Jan 25, Jun/Jul 25, Dec 25/Jan 26, Jun/Jul 26)",
    "Afnan Marquee Passing Package Video (youtube.com/watch?v=jXD7JUlxLOI) — all 35 Must Complete questions (Q1.1–Q5.8) + practical Python code extracted",
    "BAI701-module-1-textbook (1).pdf — Chapter 1 (DL Intro) & Chapter 8 (Optimization, 30 pages)",
    "BAI701-module-3-textbook (2).pdf — Chapter 2 (CNN Basics & Evolution, 15 pages)",
    "BAI701-module-4-textbook (1).pdf — Chapter 3 (Training CNNs, Optimizers, LeNet/AlexNet, 30 pages)",
    "BAI701-module-5-textbook (1).pdf — Chapter 10 (Sequence Modeling: RNN, LSTM, GRU, BRNN, 32 pages)",
    "BAI701-dec-2025-jan-2026.pdf — Chapter 9 (Deep Reinforcement Learning, Bandits, Case Studies, 25 pages)",
    "BAI701_Deep_Learning_Model_Answers.pdf — 50 verbatim VTU Model Answer questions (Q1–Q50, 44 pages) cross-verified against all 5 textbooks & 4 PYQs",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction: "Answer any FIVE full questions, choosing ONE full question from each module (Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10).",
  },
  modules: BAI701_MODULES,
  papers: BAI701_PAPERS,
  questions: [...M1_M2_QUESTIONS, ...M3_M5_QUESTIONS],
  modelAnswerQuestions: MODEL_ANSWERS_50,
  plans: BAI701_PLANS,
};

export const DEMO_COMMERCIAL_PACK: SubjectPack = {
  code: "BAI702",
  title: "Generative AI, LLMs & Autonomous Agents",
  scheme: "2022 Scheme",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  isFree: false,
  priceInr: 99,
  sourceAudit: [
    "Commercial Demo Pack — shows how paid VTU subject packs appear before and after License Key unlock.",
    "Use demo key 'VTU-BAI702-DEMO' (in Local Mode) or generate a live key in the Admin Panel (with Neon Postgres).",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction: "Answer any FIVE full questions, choosing ONE full question from each module.",
  },
  modules: [1, 2, 3, 4, 5].map((id) => ({
    id,
    title: `Module ${id} — Transformer & Agent Foundations`,
    shortTitle: `Module ${id}`,
    textbookRef: "Curated VTU Pack",
    topics: ["Self-Attention", "RAG Pipelines", "Fine-Tuning (LoRA)", "Tool-Use Agents"],
    mustKnowDiagrams: ["Scaled Dot-Product Attention", "RAG Architecture"],
  })),
  papers: [],
  questions: [
    {
      id: "BAI702-M1-ATTENTION",
      module: 1,
      topic: "Scaled Dot-Product & Multi-Head Self-Attention",
      question: "Derive Scaled Dot-Product Attention and explain how Multi-Head Attention captures diverse syntactic/semantic dependencies.",
      marksRange: "10",
      appearances: [{ exam: "Model Paper", questionNumbers: ["Q1(a)"], marks: 10 }],
      crossPaperCount: 1,
      totalPapersInDataset: 1,
      priority: "4-of-4",
      whyImportant: "Sample unlocked question inside commercial pack demo.",
      crashBullets: [
        "Attention(Q, K, V) = softmax((Q K^T) / √d_k) V.",
        "Dividing by √d_k prevents softmax saturation when dimension d_k is large.",
        "Multi-Head splits d_model into h parallel subspaces so the model attends to different positions simultaneously.",
      ],
      crashFormula: "Attention(Q,K,V) = softmax(QKᵀ / √d_k) V",
      fullAnswer: {
        definition: "Self-attention relates every token in a sequence to every other token in O(1) sequential path length via Query, Key, and Value projections.",
        workingSteps: [
          "1. Project input X into Q = XW_Q, K = XW_K, V = XW_V.",
          "2. Compute scaled similarity scores (QK^T)/√d_k and normalize via softmax.",
          "3. Multiply weights by V and concatenate h attention heads.",
        ],
        applicationsAndLimits: ["Powers GPT, Llama, and Gemini Transformer backbones."],
      },
    },
  ],
  plans: BAI701_PLANS,
};
