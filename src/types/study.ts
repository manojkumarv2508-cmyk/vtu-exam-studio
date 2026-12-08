export type StudyStatus =
  | "not-started"
  | "reading"
  | "understood"
  | "need-revision"
  | "can-write"
  | "completed";

export type PriorityTier = "4-of-4" | "3-of-4" | "2-of-4" | "1-of-4";

export type PlanId = "5h" | "12h" | "24h";

export type DiagramId =
  | "ml-vs-dl"
  | "gd-variants"
  | "surrogate-early-stop"
  | "cnn-stack"
  | "conv-operation"
  | "activations"
  | "lenet5"
  | "alexnet"
  | "googlenet-inception"
  | "rnn-unfold"
  | "lstm-gru"
  | "brnn"
  | "teacher-forcing"
  | "rl-loop"
  | "bandits-ucb";

export interface DiagramImageRef {
  src: string;
  caption: string;
}

export interface PaperAppearance {
  exam: string;
  questionNumbers: string[];
  marks: number;
}

export interface ComparisonTableData {
  headers: string[];
  rows: string[][];
}

export interface QuestionFullAnswer {
  definition: string;
  workingSteps: string[];
  mathOrCode?: string;
  comparisonTable?: ComparisonTableData;
  applicationsAndLimits: string[];
}

export interface QuestionItem {
  id: string;
  module: number;
  level: PlanId; // "5h" = Pass Survival | "12h" = 50-60+ Target | "24h" = 80+ Mastery
  topic: string;
  question: string;
  marksRange: string;
  appearances: PaperAppearance[];
  crossPaperCount: number;
  totalPapersInDataset: number;
  withinPaperNotes?: string;
  priority: PriorityTier;
  whyImportant: string;
  textbookCitation: string;
  isPyqSupplement?: boolean;
  keywords: string[];
  diagramId?: DiagramId;
  diagramImages?: DiagramImageRef[];
  crashBullets: string[];
  crashFormula?: string;
  fullAnswer: QuestionFullAnswer;
}

export interface ModuleInfo {
  id: number;
  title: string;
  shortTitle: string;
  textbookRef: string;
  isEasyModule: boolean;
  easyReason: string;
  topics: string[];
  mustKnowDiagrams: string[];
}

export interface PaperSubQuestion {
  part: string;
  prompt: string;
  marks: number;
  bloom: string;
  co: string;
  linkedQuestionId?: string;
}

export interface PaperFullQuestion {
  qNo: string;
  module: number;
  subQuestions: PaperSubQuestion[];
}

export interface ExamPaper {
  id: string;
  title: string;
  scheme: string;
  dateLabel: string;
  sourceNote: string;
  questions: PaperFullQuestion[];
}

export interface StudyTimeBlock {
  id: string;
  startMin: number;
  endMin: number;
  timeLabel: string;
  moduleLabel: string;
  moduleNumber: number | null;
  title: string;
  whatToStudy: string;
  minOutput: string;
  linkedQuestionIds: string[];
}

export interface StudyChecklistItem {
  id: string;
  module: number | null;
  label: string;
  linkedQuestionId?: string;
}

export interface StudyPlan {
  id: PlanId;
  title: string;
  badge: string;
  totalMinutes: number;
  targetScore: string;
  realityNote: string;
  blocks: StudyTimeBlock[];
  checklist: StudyChecklistItem[];
}

export interface SubjectPack {
  code: string;
  title: string;
  scheme: string;
  semester: string;
  university: string;
  examDateIso: string;
  isFree: boolean;
  priceInr: number;
  comingSoon?: boolean;
  sourceAudit: string[];
  examPattern: {
    maxMarks: number;
    durationMinutes: number;
    instruction: string;
  };
  modules: ModuleInfo[];
  papers: ExamPaper[];
  questions: QuestionItem[];
  plans: Record<PlanId, StudyPlan>;
}

export interface QuestionProgress {
  status: StudyStatus;
  confidence: number;
  bookmarked: boolean;
  notes: string;
  lastStudiedAt: string | null;
  nextRevisionAt: string | null;
}

export interface MockExamAttempt {
  id: string;
  subjectCode: string;
  paperId: string;
  selectedQNos: Record<number, string>;
  selfScore: number;
  maxScore: number;
  durationSec: number;
  createdAt: string;
}
