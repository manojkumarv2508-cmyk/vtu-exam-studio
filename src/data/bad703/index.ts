import { SubjectPack } from "@/types/study";
import { BAD703_MODULES, BAD703_PLANS } from "./plans";
import { BAD703_PAPERS } from "./papers";
import { BAD703_M1_M2_QUESTIONS } from "./questions-m1-m2";
import { BAD703_M3_M5_QUESTIONS } from "./questions-m3-m5";

export const BAD703_PACK: SubjectPack = {
  code: "BAD703",
  title: "Data Security and Privacy",
  scheme: "2022 Scheme (CBCS)",
  semester: "7th Sem B.E./B.Tech.",
  university: "VTU",
  isFree: true,
  priceInr: 0,
  sourceAudit: [
    "4 Verified VTU BAD703 Question Papers — Dec 2024/Jan 2025, June/July 2025, Dec 2025/Jan 2026 & June/July 2026 (Summer/Makeup)",
    "BAD703_Module_1..5_Answers.pdf — Complete 5-module VTU exam answer keys & worked numericals (108 pages)",
    "Afnan Marquee BAD703 Passing Package Video (43:06) — all 30 Must Complete questions (Q1.1–Q5.6) & 11 extracted diagrams",
    "BAD703-module-1-textbook.pdf — Stallings Ch. 1.8 (Network Security Model), Ch. 3 (Classical Ciphers & Stego) & Ch. 4 (DES, 45 pages)",
    "BAD703-module-2-textbook.pdf — Stallings Ch. 8.2–8.3 (LCG/BBS PRNGs), Ch. 9 (Public-Key & RSA) & Ch. 10 (DH & ECC, 38 pages)",
    "BAD703-module-3-textbook (1).pdf — Keith Martin Ch. 10 (Key Management) & Ch. 11 (PKI & X.509 Certificates, 73 pages)",
    "BAD703-module-4-textbook (2).pdf — Stallings Ch. 17 (Web Security & TLS) & Ch. 20 (IPsec, SPD/SAD, ESP, SA & IKEv2, 51 pages)",
    "BAD703-module-5-textbook (1).pdf — David Salomon Ch. 10 (Data Hiding, Watermarking, Text/Mimic) & Ch. 11 (LSB, BPCS, Lossless, 48 pages)",
  ],
  examPattern: {
    maxMarks: 100,
    durationMinutes: 180,
    instruction:
      "Answer any FIVE full questions, choosing ONE full question from each module (Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10).",
  },
  modules: BAD703_MODULES,
  papers: BAD703_PAPERS,
  questions: [...BAD703_M1_M2_QUESTIONS, ...BAD703_M3_M5_QUESTIONS],
  plans: BAD703_PLANS,
};
