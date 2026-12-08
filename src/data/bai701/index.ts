import { SubjectPack } from "@/types/study";
import { BAI701_MODULES, BAI701_PLANS } from "./plans";
import { BAI701_PAPERS } from "./papers";
import { M1_M2_QUESTIONS } from "./questions-m1-m2";
import { M3_M5_QUESTIONS } from "./questions-m3-m5";

export const BAI701_PACK: SubjectPack = {
  code: "BAI701",
  title: "Deep Learning and Reinforcement Learning",
  scheme: "2022 Scheme",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  examDateIso: "2026-12-10T09:30:00+05:30",
  isFree: true,
  priceInr: 0,
  sourceAudit: [
    "BAI701-Deep-Learning-SnapYT.App.mp4 — 4 complete VTU question papers extracted (Dec 24/Jan 25, Jun/Jul 25, Dec 25/Jan 26, Jun/Jul 26)",
    "BAI701-module-1-textbook (1).pdf — Ch. 1 & Ch. 8 Optimization (30 pages)",
    "BAI701-module-3-textbook (2).pdf — Ch. 2 CNN Basics & Evolution (15 pages)",
    "BAI701-module-4-textbook (1).pdf — Ch. 3 Training CNNs, Optimizers, LeNet/AlexNet (30 pages)",
    "BAI701-module-5-textbook (1).pdf — Ch. 10 Sequence Modeling: RNN, LSTM, GRU, BRNN (32 pages)",
    "BAI701-dec-2025-jan-2026.pdf — Ch. 9 Deep Reinforcement Learning, Bandits, Case Studies (25 pages)",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction: "Answer any FIVE full questions, choosing ONE full question from each module (Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10).",
  },
  modules: BAI701_MODULES,
  papers: BAI701_PAPERS,
  questions: [...M1_M2_QUESTIONS, ...M3_M5_QUESTIONS],
  plans: BAI701_PLANS,
};

export const BAI702_PACK: SubjectPack = {
  code: "BAI702",
  title: "Generative AI & Autonomous Agents",
  scheme: "2022 Scheme",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  examDateIso: "2026-12-13T09:30:00+05:30",
  isFree: false,
  priceInr: 99,
  sourceAudit: [
    "Paid Subject Pack (₹99) — Unlocked via 2-device single-user login or license key (demo: VTU-BAI702-DEMO).",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction: "Answer any FIVE full questions, choosing ONE full question from each module.",
  },
  modules: [1, 2, 3, 4, 5].map((id) => ({
    id,
    title: `Module ${id} — Transformer & Agent Systems`,
    shortTitle: `Module ${id}`,
    textbookRef: "Curated VTU Pack",
    isEasyModule: id === 1 || id === 4,
    easyReason: "EASY MODULE · High-repetition conceptual questions.",
    topics: ["Self-Attention", "RAG Pipelines", "LoRA Fine-Tuning", "Tool-Use Agents"],
    mustKnowDiagrams: ["Scaled Dot-Product Attention"],
  })),
  papers: [],
  questions: [
    {
      id: "BAI702-M1-ATTENTION",
      module: 1,
      level: "5h",
      topic: "Scaled Dot-Product & Multi-Head Self-Attention",
      question: "Derive Scaled Dot-Product Attention and explain how Multi-Head Attention captures syntactic and semantic dependencies.",
      marksRange: "10",
      appearances: [{ exam: "Model Paper", questionNumbers: ["Q1(a)"], marks: 10 }],
      crossPaperCount: 1,
      totalPapersInDataset: 1,
      priority: "4-of-4",
      whyImportant: "Core foundational question in Generative AI.",
      textbookCitation: "Curated VTU BAI702 Pack",
      keywords: ["Query", "Key", "Value", "Softmax", "√d_k", "Multi-Head"],
      crashBullets: [
        "Attention(Q, K, V) = softmax((Q K^T) / √d_k) V.",
        "Scaling by √d_k prevents vanishing softmax gradients when d_k is large.",
        "Multi-Head Attention projects Q, K, V into h parallel subspaces.",
      ],
      crashFormula: "Attention(Q,K,V) = softmax(QKᵀ / √d_k) V",
      fullAnswer: {
        definition: "Self-attention relates all tokens in a sequence in parallel using Query, Key, and Value projections.",
        workingSteps: [
          "1. Project X into Q = XW_Q, K = XW_K, V = XW_V.",
          "2. Compute scaled dot products (QK^T)/√d_k and normalize via softmax.",
          "3. Concatenate h heads and project via W_O.",
        ],
        applicationsAndLimits: ["Backbone of GPT, Gemini, and Llama architectures."],
      },
    },
  ],
  plans: BAI701_PLANS,
};

export const BAI703_PACK: SubjectPack = {
  code: "BAI703",
  title: "Computer Vision & Multimodal Intelligence",
  scheme: "2022 Scheme",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  examDateIso: "2026-12-16T09:30:00+05:30",
  isFree: false,
  priceInr: 99,
  sourceAudit: [
    "Paid Subject Pack (₹99) — Unlocked via 2-device single-user login or license key (demo: VTU-BAI703-DEMO).",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction: "Answer any FIVE full questions, choosing ONE full question from each module.",
  },
  modules: [1, 2, 3, 4, 5].map((id) => ({
    id,
    title: `Module ${id} — Vision & Segmentation`,
    shortTitle: `Module ${id}`,
    textbookRef: "Curated VTU Pack",
    isEasyModule: id === 2 || id === 5,
    easyReason: "EASY MODULE · Diagram-focused detection & segmentation questions.",
    topics: ["Object Detection (YOLO)", "Semantic Segmentation (U-Net)", "Vision Transformers"],
    mustKnowDiagrams: ["U-Net Encoder-Decoder"],
  })),
  papers: [],
  questions: [
    {
      id: "BAI703-M1-DETECTION",
      module: 1,
      level: "5h",
      topic: "Two-Stage vs Single-Stage Object Detection (R-CNN vs YOLO)",
      question: "Compare Two-Stage (Faster R-CNN) and Single-Stage (YOLO) object detectors with architecture diagrams.",
      marksRange: "10",
      appearances: [{ exam: "Model Paper", questionNumbers: ["Q1(a)"], marks: 10 }],
      crossPaperCount: 1,
      totalPapersInDataset: 1,
      priority: "4-of-4",
      whyImportant: "Core Computer Vision detection comparison.",
      textbookCitation: "Curated VTU BAI703 Pack",
      keywords: ["Region Proposal Network", "Anchor boxes", "IoU", "Non-Max Suppression", "YOLO"],
      crashBullets: [
        "Faster R-CNN uses Region Proposal Network (RPN) + RoI pooling (high accuracy, slower).",
        "YOLO treats detection as single-pass regression over S×S grid cells (real-time speed).",
        "Non-Max Suppression (NMS) removes overlapping duplicate bounding boxes.",
      ],
      fullAnswer: {
        definition: "Object detection localizes and classifies multiple objects inside an image using bounding boxes.",
        workingSteps: [
          "1. Faster R-CNN proposes regions via RPN then classifies each RoI.",
          "2. YOLO predicts bounding box offsets and class probabilities in a single CNN forward pass.",
        ],
        applicationsAndLimits: ["Autonomous vehicles, surveillance, medical lesion localization."],
      },
    },
  ],
  plans: BAI701_PLANS,
};

export const COMING_SOON_SLOTS = [
  { code: "BAI704", title: "MLOps & Scalable AI Systems", semester: "7th Sem", note: "Coming Soon" },
  { code: "BAI705", title: "Natural Language Processing & Speech", semester: "7th Sem", note: "Coming Soon" },
  { code: "BCS701", title: "Parallel Computing & Cloud Architectures", semester: "7th Sem", note: "Coming Soon" },
];
