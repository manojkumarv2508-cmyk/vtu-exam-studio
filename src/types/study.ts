export type StudyStatus =
  | "not-started"
  | "reading"
  | "understood"
  | "need-revision"
  | "can-write"
  | "completed";

export type PriorityTier = "4-of-4" | "3-of-4" | "2-of-4" | "1-of-4" | "syllabus";

export type PlanId = "5h" | "12h" | "24h" | "must";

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

export interface TextbookSource {
  pdfName: string;
  pdfPage: string;
  sectionLabel: string;
  figureLabel?: string;
  screenshotPath?: string;
}

export interface VideoDiagramSource {
  imagePath: string;
  figureLabel: string;
  videoPage: string;
}

export interface QuestionItem {
  id: string;
  module: number;
  topic: string;
  question: string;
  marksRange: string;
  appearances: PaperAppearance[];
  crossPaperCount: number;
  totalPapersInDataset: number;
  withinPaperNotes?: string;
  priority: PriorityTier;
  whyImportant: string;
  diagramId?: DiagramId;
  textbookSource?: TextbookSource;
  videoDiagram?: VideoDiagramSource;
  crashBullets: string[];
  crashFormula?: string;
  fullAnswer: QuestionFullAnswer;
}

export interface ModuleInfo {
  id: number;
  title: string;
  shortTitle: string;
  textbookRef: string;
  topics: string[];
  mustKnowDiagrams: string[];
}

export interface PaperSubQuestion {
  part: string; // "a", "b", "c"
  prompt: string;
  marks: number;
  bloom: string;
  co: string;
  linkedQuestionId?: string;
}

export interface PaperFullQuestion {
  qNo: string; // "Q.1" .. "Q.10"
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
  humorTip?: string;
  linkedQuestionIds: string[];
}

export interface StudyChecklistItem {
  id: string;
  module: number | null;
  label: string;
  linkedQuestionId?: string;
  videoStartSec?: number;
  videoTimeLabel?: string;
}

export interface StudyPlanVideo {
  title: string;
  youtubeId: string;
  watchUrl: string;
  durationLabel: string;
  author: string;
}

export interface StudyPlan {
  id: PlanId;
  title: string;
  badge: string;
  totalMinutes: number;
  targetScore: string;
  realityNote: string;
  video?: StudyPlanVideo;
  blocks: StudyTimeBlock[];
  checklist: StudyChecklistItem[];
}

export interface SubjectPack {
  code: string;
  title: string;
  scheme: string;
  semester: string;
  university: string;
  isFree: boolean;
  priceInr: number;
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
  confidence: number; // 0..5
  bookmarked: boolean;
  notes: string;
  lastStudiedAt: string | null;
  nextRevisionAt: string | null;
}

export interface MockExamAttempt {
  id: string;
  subjectCode: string;
  paperId: string;
  selectedQNos: Record<number, string>; // module -> "Q.1" | "Q.2"
  selfScore: number;
  maxScore: number;
  durationSec: number;
  createdAt: string;
}
