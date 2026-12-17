import { QuestionItem } from "@/types/study";

export const BAI702_M1_M2_QUESTIONS: QuestionItem[] = [
  {
    id: "BAI702-M1-DESIGN-SYSTEM",
    module: 1,
    topic: "Well-Posed Learning Problems (T, P, E) & Steps in Designing a Learning System",
    question:
      "Define a well-posed learning problem (T, P, E) with examples, and explain the five steps and four core modules in designing a Checkers learning system with a neat block diagram.",
    marksRange: "5–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q2(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q1(b)"], marks: 5 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(a)", "Q2(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q1(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q1(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 papers (and twice in Dec 25/Jan 26: Q1(a) and Q2(a))!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q1.1. The #1 anchor 10-mark question of Module 1 combining Mitchell's TPE definition, the 5-step Checkers design, LMS update rule, and the 4-module architecture.",
    diagramId: "learning-system",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "2–13",
      sectionLabel: "Sec 1.1 Well-Posed Learning & Sec 1.2 Designing a Learning System",
      figureLabel: "Fig. 1.1 Final Design of the Checkers Learning Program (Page 12)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-1-1-learning-system.png",
      figureLabel: "Figure 1.1: Final Design of a Learning System Showing the Four Core Functional Modules",
      videoPage: "Page 1–2 (Q1.1)",
    },
    crashFormula: "V̂(b) = w₀ + w₁x₁ + … + w₆x₆   |   wᵢ ← wᵢ + η (V_train(b) − V̂(b)) xᵢ",
    crashBullets: [
      "Well-Posed Definition (Mitchell): A program learns from experience E w.r.t. task T and performance measure P if its performance at T, measured by P, improves with E.",
      "Checkers TPE: T = playing checkers; P = % of games won against opponents; E = playing practice games against itself.",
      "5 Design Steps: (1) Choosing Training Experience (direct vs indirect, learner control, representative distribution), (2) Choosing Target Function (V : B → ℝ instead of ChooseMove), (3) Choosing Representation (linear combination w₀ + Σ wᵢxᵢ), (4) Choosing Function Approximation (LMS weight update), (5) Final Design.",
      "4 Core Modules: Performance System (plays game using V̂) → Critic (extracts <b, V_train(b)> pairs) → Generalizer (LMS updates weights) → Experiment Generator (proposes new board states).",
      "Always include the 4-module diagram AND the LMS rule wᵢ ← wᵢ + η (V_train(b) − V̂(b)) xᵢ for full 10 marks.",
    ],
    fullAnswer: {
      definition:
        "According to Tom Mitchell (1997), a computer program is said to learn from experience E with respect to some class of tasks T and performance measure P, if its performance at tasks in T, as measured by P, improves with experience E. A learning problem is well-posed whenever T, P, and E are explicitly specified.",
      workingSteps: [
        "1. Well-Posed Learning Problem Specification (T, P, E):\n• Checkers Learning Problem: Task T = Playing checkers; Performance measure P = Percentage of games won against opponents; Experience E = Playing practice games against itself.\n• Handwriting Recognition: T = Recognizing and classifying handwritten words within images; P = Percentage of words correctly classified; E = A database of handwritten words with given classifications.\n• Autonomous Driving (ALVINN): T = Driving on public four-lane highways using vision sensors; P = Average distance traveled before an error (judged by human overseer); E = Sequence of images and steering commands recorded while observing a human driver.\n• Spam Email Filtering: T = Classifying emails as spam or not-spam; P = Percentage of emails correctly classified; E = Database of emails manually labeled by users.",
        "2. Step 1 — Choosing the Training Experience (E):\n• Direct vs. Indirect Feedback: Direct experience supplies the exact correct move for every individual board state. Indirect experience (used in checkers) supplies only the sequence of moves and the final game outcome (win/loss/draw), creating a credit-assignment problem where the learner must infer which intermediate moves helped or hurt.\n• Degree of Learner Control: The teacher may select informative boards, the learner may query the teacher on confusing boards, or the learner may explore autonomously via self-play.\n• Representativeness of Distribution: Training states must mirror the real test distribution on which P is evaluated; training only against oneself may fail if human opponents use unfamiliar openings.",
        "3. Step 2 — Choosing the Target Function (V):\n• Ideal Function: ChooseMove : B → M maps any legal board state b ∈ B to the best legal move m ∈ M, which is difficult to learn directly from indirect outcomes.\n• Evaluation Function Replacement: Instead, define V : B → ℝ assigning a real score to any board state:\n  – V(b) = 100 if b is a final board state that is won;\n  – V(b) = −100 if b is a final board state that is lost;\n  – V(b) = 0 if b is a final board state that is drawn;\n  – Otherwise, V(b) = V(b′), where b′ is the best final board state reachable starting from b and playing optimally thereafter.\n• Operationalization: Because recursive lookahead to the end of the game is non-operational (computationally intractable), the learner learns an operational approximation V̂.",
        "4. Step 3 — Choosing a Representation for the Target Function (V̂):\n• Expressiveness vs. Data Trade-off: A lookup table, rule set, decision tree, or neural network could represent V̂, but a linear combination of 6 domain board features balances simplicity and training speed:\n  V̂(b) = w₀ + w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅ + w₆x₆\n• Feature Definitions: x₁, x₂ = number of black/red pieces; x₃, x₄ = number of black/red kings; x₅, x₆ = number of black/red pieces threatened by the opponent (can be captured on next turn). Weights w₀…w₆ are learned.",
        "5. Step 4 — Choosing a Function Approximation Algorithm (LMS Rule):\n• Estimating Training Values: Since true V(b) is unknown for intermediate states, assign the successor rule:\n  V_train(b) ← V̂(Successor(b))\n  where Successor(b) is the next board state after the opponent replies and it is again the program's turn.\n• Minimizing Squared Error: Minimize E = Σ⟨b, V_train(b)⟩ (V_train(b) − V̂(b))² by differentiating w.r.t. wᵢ (∂E/∂wᵢ = −2(V_train(b) − V̂(b))xᵢ) and stepping opposite the gradient.\n• Least Mean Squares (LMS) Weight Update Rule: For each training example ⟨b, V_train(b)⟩:\n  wᵢ ← wᵢ + η · (V_train(b) − V̂(b)) · xᵢ\n  If V_train(b) > V̂(b), weights of active features increase; if negative, weights decrease; if error is zero, weights stay unchanged.",
        "6. Step 5 — Final Design (4 Functional Modules) & General ML Pipeline:\n• Performance System: Takes a new problem (initial board) and plays a complete game using the current learned evaluation function V̂, outputting the game history (trace).\n• Critic: Takes the game trace and produces a sequence of training examples ⟨b, V_train(b)⟩ using V̂(Successor(b)) and final win/loss scores.\n• Generalizer: Takes training examples and updates the hypothesis V̂ via the LMS rule to reduce squared error.\n• Experiment Generator: Takes the current hypothesis V̂ and proposes a new practice problem (e.g., initial board or tricky endgame) for the Performance System.\n• General 8-Step Engineering Pipeline (June/July 2026 Q1a): (1) Define T, P, E → (2) Collect Data → (3) Pre-process & Split (70/15/15) → (4) Feature Engineering → (5) Choose Model/Representation → (6) Train (minimize loss) → (7) Evaluate & Tune (Accuracy, Precision, Recall, F1) → (8) Deploy & Monitor Drift.",
      ],
      mathOrCode: `# Linear Regression Numerical Check (Steps 5-7, June/July 2026 Q1a):
# Task: Predict house price y (lakh) from size x (100 sq.ft):
# Data: (1, 2), (2, 4), (3, 6.5)  =>  x_mean = 2.0, y_mean = 4.1667
# w1 = Sum[(x - x_mean)(y - y_mean)] / Sum[(x - x_mean)^2]
#    = (2.1667 + 0 + 2.3333) / 2 = 2.25
# w0 = y_mean - w1 * x_mean = 4.1667 - 2.25 * 2 = -0.3333
# Predictions: 1.92, 4.17, 6.42  =>  MSE = (0.0069 + 0.0278 + 0.0069)/3 = 0.014

# LMS Weight Update Rule (Checkers):
def lms_update(weights, features, v_train, eta=0.1):
    v_hat = sum(w * x for w, x in zip(weights, features))
    error = v_train - v_hat
    return [w + eta * error * x for w, x in zip(weights, features)]`,
      comparisonTable: {
        headers: ["Design Step", "Key Decision", "Checkers Choice", "General ML Pipeline Equivalent"],
        rows: [
          ["1. Training Experience (E)", "Direct vs Indirect, Control, Distribution", "Self-play games (indirect win/loss feedback)", "Representative labeled dataset collection"],
          ["2. Target Function (V)", "Operational vs non-operational goal", "Board evaluation V : B → ℝ (+100/−100/0)", "Define target y (classification/regression)"],
          ["3. Representation (V̂)", "Expressiveness vs sample complexity", "Linear w₀ + Σᵢ₌₁⁶ wᵢxᵢ", "Hypothesis space H (linear, tree, NN)"],
          ["4. Approximation Algo", "Training value estimation + update", "V_train(b) ← V̂(Successor(b)); LMS rule", "Loss minimization (MSE / Cross-Entropy / SGD)"],
          ["5. Final Design", "Closed-loop self-improvement", "Performance → Critic → Generalizer → ExpGen", "Train → Evaluate → Deploy → Monitor"],
        ],
      },
      applicationsAndLimits: [
        "Scope of ML (Dec 24/Jan 25 Q2a): Ideal where human expertise is absent (Mars navigation), cannot be articulated (speech/vision), adapts over time (network routing/spam), or personalizes per user.",
        "Checkers Limitation: A simple linear function cannot capture non-linear piece combinations; richer representations (neural nets or trees) require significantly more training games.",
        "Exam Tip: Always sketch the 4-module box diagram (Performance System → Critic → Generalizer → Hypothesis → Experiment Generator) and explicitly write V_train(b) ← V̂(Successor(b)) + the LMS update equation.",
      ],
    },
  },
  {
    id: "BAI702-M1-PERSPECTIVES-ISSUES",
    module: 1,
    topic: "Perspectives, Categories & Key Issues in Machine Learning",
    question:
      "Explain the various perspectives of Machine Learning, the five learning categories, and the key open issues in Machine Learning.",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(a)", "Q2(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(b)"], marks: 4 },
      { exam: "June / July 2026", questionNumbers: ["Q2(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q1(b)"], marks: 5 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Appeared in 4/5 VTU papers + Video Q1.2. Covers Mitchell Sec 1.3 perspectives/issues and the 5 paradigms of learning.",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "14–16",
      sectionLabel: "Sec 1.3 Perspectives and Issues in Machine Learning",
    },
    crashFormula: "m ≥ (1/ε)(ln|H| + ln(1/δ))  (PAC sample complexity for consistent learner)",
    crashBullets: [
      "Core Perspectives: (1) Search through hypothesis space H, (2) Function Approximation f : X → Y, (3) Statistical/Probabilistic Estimation (MLE/Bayesian), (4) Optimization of a loss function E(w), (5) Biological/Cognitive modeling.",
      "5 Categories of Learning: Supervised, Unsupervised, Semi-supervised, Reinforcement, and Evolutionary (Genetic Algorithms).",
      "Key Mitchell Issues: Algorithm choice & convergence, Sample complexity (how much data suffices?), Prior knowledge guidance, Active training experience selection, Function approximation reduction & Automated representation change.",
      "Practical Issues: Overfitting vs Underfitting, Bias-Variance trade-off, Noisy/missing/imbalanced data, Curse of dimensionality, Computational scalability & Fairness.",
    ],
    fullAnswer: {
      definition:
        "Machine Learning can be viewed simultaneously through multiple mathematical and cognitive lenses—searching a hypothesis space, approximating unknown functions, estimating probabilities, or minimizing optimization losses—while every practical learner confronts fundamental theoretical and engineering trade-offs known as the issues in Machine Learning.",
      workingSteps: [
        "1. Five Perspectives of Machine Learning:\n• Search Perspective (Mitchell): Learning is a systematic search through a very large space of candidate hypotheses H (ordered from general to specific, e.g., Find-S or Candidate Elimination) to locate hypotheses that best fit observed training data and prior knowledge.\n• Function Approximation Perspective: Learning an unknown target function f : X → Y from finite input–output pairs—producing a discrete classifier (Y finite) or continuous regressor (Y ⊆ ℝ).\n• Statistical / Probabilistic Perspective: Modeling the underlying data-generating distribution P(X, Y | θ) and estimating parameters via Maximum Likelihood θ_ML = argmax_θ P(D | θ) or Bayesian MAP inference P(θ | D) ∝ P(D | θ)P(θ).\n• Optimization Perspective: Formulating learning as minimizing an empirical risk / loss function—for example, gradient descent on squared error E(w) = ½ Σ (t − y)².\n• Biological & Psychological (Cognitive) Perspective: Drawing inspiration from biological neurons (Artificial Neural Networks), Darwinian natural selection (Genetic Algorithms), and animal conditioning (Reinforcement Learning).",
        "2. Five Categories / Paradigms of Machine Learning (Dec 24/Jan 25 Q2b):\n• Supervised Learning: Learns from labeled pairs (xᵢ, yᵢ) to predict outputs on unseen inputs (e.g., SVM, Decision Trees, Linear/Logistic Regression).\n• Unsupervised Learning: Discovers hidden clusters, manifolds, or densities from unlabeled data xᵢ (e.g., k-Means, SOM, PCA, Vector Quantisation).\n• Semi-Supervised Learning: Combines a small set of expensive labeled samples with a large pool of cheap unlabeled samples (e.g., medical image tagging via self-training).\n• Reinforcement Learning: An agent interacts sequentially with an environment, receiving delayed scalar rewards r_t, to learn a policy π(s) maximizing cumulative discounted return.\n• Evolutionary / Self-Organizing Learning: Maintains populations of candidate hypotheses evolving via fitness evaluation, selection, crossover, and mutation (Genetic Algorithms / Classifier Systems).",
        "3. Fundamental Theoretical Issues (Tom Mitchell Sec 1.3.1):\n• What algorithms exist for learning general target functions from specific training examples, and under what conditions do particular algorithms converge to the desired function?\n• How much training data is sufficient? How does sample size m relate to confidence (1−δ), generalization error (ε), and hypothesis space size |H| (via PAC sample-complexity bound m ≥ (1/ε)(ln|H| + ln(1/δ)))?\n• When and how can prior knowledge held by the learner guide the process of generalizing from examples, even when that prior knowledge is only approximately correct?\n• What is the best strategy for choosing a useful next training experience (Active Learning), and how does this choice alter sample complexity?\n• What is the best way to reduce the learning task to one or more function approximation problems—i.e., what specific functions should the system attempt to learn, and can this choice be automated?\n• How can the learner automatically alter its representation to improve its ability to represent and learn the target function?",
        "4. Practical & Modern Issues in Machine Learning:\n• Overfitting vs. Underfitting & Bias–Variance Trade-off: Complex models memorize training noise (high variance); overly rigid models miss true patterns (high bias).\n• Noisy, Missing & Imbalanced Data: Corrupted labels can collapse consistent learners (e.g., Candidate Elimination), requiring regularization or probabilistic tolerances.\n• Curse of Dimensionality: Feature volumes grow exponentially with dimension d, causing distance metrics and uniform sampling to fail without feature selection or dimensionality reduction.\n• Computational Cost, Interpretability & Ethics: Balancing training/inference latency, model explainability, data privacy, and algorithmic fairness.",
      ],
      comparisonTable: {
        headers: ["Learning Category", "Input Data", "Feedback Signal", "Representative Algorithms"],
        rows: [
          ["Supervised", "Labeled (x, y)", "Direct target label / value", "Find-S, Candidate Elimination, Random Forest, AdaBoost"],
          ["Unsupervised", "Unlabeled (x)", "None (structure/similarity)", "k-Means, SOM, Vector Quantisation, PCA"],
          ["Semi-Supervised", "Few labeled + many unlabeled", "Partial labels + manifold geometry", "Self-training, Label Propagation, Co-training"],
          ["Reinforcement", "State–Action trajectories", "Delayed scalar reward r_t", "Q-Learning, SARSA, TD-Gammon, Policy Gradients"],
          ["Evolutionary", "Candidate population", "Fitness score", "Genetic Algorithms, Genetic Programming"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Notice Dec 2024 Q1(a) pairs Perspectives & Issues with Concept Learning; June/July 2026 Q2(b) asks Perspectives & Key Issues directly for 10 marks; Dec 25/Jan 26 Q1(b) asks them for 4 marks.",
        "Always list at least 4 Mitchell theoretical questions (algorithm convergence, sufficient sample size, prior knowledge, active experience, representation change) to score full marks.",
      ],
    },
  },
  {
    id: "BAI702-M1-FINDS",
    module: 1,
    topic: "Concept Learning, General-to-Specific Ordering & FIND-S Algorithm (+ Python)",
    question:
      "Explain Concept Learning as search, General-to-Specific Ordering, and the FIND-S algorithm with a complete worked trace on EnjoySport and Python implementation.",
    marksRange: "5–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q1(c)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(b)"], marks: 5 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q2(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers + Video Q1.3 + IPCC Lab Experiment 1. Includes EnjoySport instance/hypothesis counts, worked trace, and tested Python code.",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "17–25",
      sectionLabel: "Sec 2.2 Concept Learning, Sec 2.3 Search & Sec 2.4 FIND-S",
      figureLabel: "Table 2.1 EnjoySport Training Examples (Page 18)",
    },
    crashFormula: "|X| = 96  |  Syntactic H = 5·4⁵ = 5120  |  Semantic H = 1 + 4·3⁵ = 973",
    crashBullets: [
      "Concept Learning: Inferring a Boolean-valued function c : X → {0, 1} from training examples of its input and output.",
      "Inductive Learning Hypothesis: Any hypothesis approximating the target well over a sufficiently large training set will approximate it well over unobserved examples.",
      "General-to-Specific Ordering (h_j ≥_g h_k): h_j is more general than or equal to h_k iff ∀x ∈ X, (h_k(x) = 1 → h_j(x) = 1). Forms a partial order lattice from <∅,…> to <?,…>.",
      "FIND-S Algorithm: Initialize h = <∅, ∅, ∅, ∅, ∅, ∅>. For each POSITIVE example, generalize mismatched constraints to '?'. IGNORE negative examples.",
      "EnjoySport Final Hypothesis: h₄ = <Sunny, Warm, ?, Strong, ?, ?>.",
    ],
    fullAnswer: {
      definition:
        "Concept learning is the task of inferring a Boolean-valued function c : X → {0, 1} from training examples of its input and output—equivalently, searching a predefined hypothesis space H for a hypothesis h consistent with all training instances D (h(x) = c(x) for every ⟨x, c(x)⟩ ∈ D).",
      workingSteps: [
        "1. EnjoySport Task & Hypothesis Space Sizes:\n• Attributes (6): Sky {Sunny, Cloudy, Rainy}, AirTemp {Warm, Cold}, Humidity {Normal, High}, Wind {Strong, Weak}, Water {Warm, Cool}, Forecast {Same, Change}.\n• Instance Space Size |X|: 3 × 2 × 2 × 2 × 2 × 2 = 96 distinct days.\n• Hypothesis Representation: A 6-tuple of constraints where each slot is a specific value, '?' (any value acceptable), or '∅' (no value acceptable).\n• Syntactically Distinct Hypotheses: 5 × 4 × 4 × 4 × 4 × 4 = 5,120 (including multiple representations containing '∅').\n• Semantically Distinct Hypotheses: Every hypothesis containing at least one '∅' represents the empty set, so total distinct concepts = 1 + (4 × 3 × 3 × 3 × 3 × 3) = 1 + 972 = 973.",
        "2. Inductive Learning Hypothesis & General-to-Specific Partial Order:\n• Inductive Learning Hypothesis: Any hypothesis found to approximate the target function well over a sufficiently large set of training examples will also approximate the target function well over other unobserved examples.\n• Definition (More-General-Than-or-Equal-To, ≥_g): Hypothesis h_j ≥_g h_k iff ∀x ∈ X, [(h_k(x) = 1) → (h_j(x) = 1)]. Strict more-general-than (h_j >_g h_k) holds when h_j ≥_g h_k and ¬(h_k ≥_g h_j).\n• Search Lattice: This reflexive, antisymmetric, transitive relation defines a partial order over H from the most specific ⟨∅,∅,∅,∅,∅,∅⟩ up to the most general ⟨?,?,?,?,?,?⟩.",
        "3. FIND-S Algorithm Steps:\n• Step 1: Initialize h to the most specific hypothesis in H: h₀ = ⟨∅, ∅, ∅, ∅, ∅, ∅⟩.\n• Step 2: For each POSITIVE training instance x:\n  For each attribute constraint aᵢ in h:\n    – If constraint aᵢ is satisfied by x: do nothing.\n    – Else: replace aᵢ in h by the next more general constraint that is satisfied by x (copy the attribute value on first positive; replace mismatch with '?' on later positives).\n• Step 3: IGNORE negative training instances completely.\n• Step 4: Output hypothesis h.",
        "4. Step-by-Step Worked Trace on EnjoySport Table 1:\n• Initial: h₀ = ⟨∅, ∅, ∅, ∅, ∅, ∅⟩.\n• Ex 1 (Sunny, Warm, Normal, Strong, Warm, Same → Yes): Replace all ∅ with attribute values → h₁ = ⟨Sunny, Warm, Normal, Strong, Warm, Same⟩.\n• Ex 2 (Sunny, Warm, High, Strong, Warm, Same → Yes): Humidity changes Normal ≠ High → replace with '?' → h₂ = ⟨Sunny, Warm, ?, Strong, Warm, Same⟩.\n• Ex 3 (Rainy, Cold, High, Strong, Warm, Change → No): Negative example → IGNORED → h₃ = ⟨Sunny, Warm, ?, Strong, Warm, Same⟩.\n• Ex 4 (Sunny, Warm, High, Strong, Cool, Change → Yes): Water (Warm ≠ Cool → '?') and Forecast (Same ≠ Change → '?') → h₄ = ⟨Sunny, Warm, ?, Strong, ?, ?⟩.\n• Final Rule: EnjoySport = Yes when Sky=Sunny ∧ AirTemp=Warm ∧ Wind=Strong.",
        "5. Why Negative Examples Can Safely Be Ignored (Assuming Noise-Free Data & c ∈ H):\n• If the true target concept c is inside H and training data has no errors, then c must satisfy all positives and reject all negatives.\n• Since FIND-S computes the maximally specific hypothesis h consistent with positives, c ≥_g h holds at every step. Because c rejects every negative example, the more specific hypothesis h must also reject every negative example automatically.",
      ],
      mathOrCode: `# Lab Experiment 1: Python Implementation of FIND-S (Tested)
examples = [
    (["Sunny", "Warm", "Normal", "Strong", "Warm", "Same"],   "Yes"),
    (["Sunny", "Warm", "High",   "Strong", "Warm", "Same"],   "Yes"),
    (["Rainy", "Cold", "High",   "Strong", "Warm", "Change"], "No"),
    (["Sunny", "Warm", "High",   "Strong", "Cool", "Change"], "Yes"),
]

def find_s(data):
    n = len(data[0][0])
    h = ["0"] * n                  # most specific hypothesis <0,0,0,0,0,0>
    for x, label in data:
        if label != "Yes":         # ignore negative examples
            continue
        for i in range(n):
            if h[i] == "0":        # first positive example
                h[i] = x[i]
            elif h[i] != x[i]:     # generalize mismatch to '?'
                h[i] = "?"
        print(f"After {x} -> {h}")
    return h

print("Final Hypothesis:", find_s(examples))
# Output: ['Sunny', 'Warm', '?', 'Strong', '?', '?']`,
      applicationsAndLimits: [
        "Limitation 1 (Convergence Blindness): Cannot tell whether it has converged to the unique target concept or if other consistent hypotheses exist.",
        "Limitation 2 (Arbitrary Bias): Always prefers the maximally specific hypothesis when multiple consistent hypotheses exist.",
        "Limitation 3 (Noise Vulnerability): Because negative examples are ignored, FIND-S cannot detect inconsistent or mislabeled training data; a single noisy positive ruins h.",
        "Limitation 4 (Multiple Maximally Specific Hypotheses): In richer hypothesis languages, there may be several incomparable maximally specific hypotheses, requiring backtracking.",
      ],
    },
  },
  {
    id: "BAI702-M1-CANDIDATE-ELIM",
    module: 1,
    topic: "Version Spaces & Candidate-Elimination Algorithm (S & G Trace)",
    question:
      "Define Version Space, General Boundary (G), and Specific Boundary (S). Explain the Candidate-Elimination algorithm and trace it step-by-step on the EnjoySport dataset.",
    marksRange: "5–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q1(a)", "Q2(c)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(c)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q1(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q2(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) — either 5M definition + 10M trace or full 10M.",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q1.4. The single highest-scoring guaranteed algorithm trace in Module 1.",
    diagramId: "version-space",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "25–34",
      sectionLabel: "Sec 2.5 Version Spaces & Sec 2.5.4 Candidate-Elimination",
      figureLabel: "Fig. 2.3 Final Version Space Bounded by S4 and G4 (Page 31)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-1-2-version-space.png",
      figureLabel: "Figure 1.2: Final Version Space Lattice Showing S4, G4, and Intermediate Consistent Hypotheses",
      videoPage: "Page 4 (Q1.4)",
    },
    crashFormula: "VS(H, D) = { h ∈ H | ∃s ∈ S, ∃g ∈ G : g ≥_g h ≥_g s }",
    crashBullets: [
      "Consistent Hypothesis: h is consistent with D iff h(x) = c(x) for every ⟨x, c(x)⟩ ∈ D.",
      "Version Space VS(H, D): Subset of H containing ALL hypotheses consistent with D, compactly stored via General boundary G and Specific boundary S.",
      "Positive Example d: Prune inconsistent hypotheses from G; minimally generalize every inconsistent s ∈ S (staying below some g ∈ G); remove overly general s from S.",
      "Negative Example d: Prune inconsistent hypotheses from S; minimally specialize every inconsistent g ∈ G using values allowed by S; remove overly specific g from G.",
      "EnjoySport Result: S₄ = {<Sunny, Warm, ?, Strong, ?, ?>}, G₄ = {<Sunny, ?, ?, ?, ?, ?>, <?, Warm, ?, ?, ?, ?>} → 6 consistent hypotheses.",
    ],
    fullAnswer: {
      definition:
        "A hypothesis h is consistent with training examples D iff h(x) = c(x) for every ⟨x, c(x)⟩ ∈ D. The Version Space VS(H, D) is the subset of all hypotheses in H consistent with D. Instead of enumerating VS explicitly, the Candidate-Elimination algorithm compactly represents the entire version space using two boundary sets: the maximally specific boundary S and the maximally general boundary G.",
      workingSteps: [
        "1. Formal Boundary Definitions:\n• General Boundary G: Set of maximally general members of H consistent with D:\n  G ≡ { g ∈ H | Consistent(g, D) ∧ ¬∃g′ ∈ H [(g′ >_g g) ∧ Consistent(g′, D)] }\n• Specific Boundary S: Set of maximally specific members of H consistent with D:\n  S ≡ { s ∈ H | Consistent(s, D) ∧ ¬∃s′ ∈ H [(s >_g s′) ∧ Consistent(s′, D)] }\n• Representation Theorem: VS(H, D) = { h ∈ H | ∃s ∈ S, ∃g ∈ G such that g ≥_g h ≥_g s }.",
        "2. Candidate-Elimination Algorithm:\n• Initialize G₀ ← { ⟨?, ?, ?, ?, ?, ?⟩ } (most general) and S₀ ← { ⟨∅, ∅, ∅, ∅, ∅, ∅⟩ } (most specific).\n• For each training example d = ⟨x, c(x)⟩:\n  – If d is a POSITIVE example:\n    1) Remove from G any hypothesis inconsistent with d.\n    2) For each s ∈ S inconsistent with d: remove s from S; add all minimal generalizations h of s such that h is consistent with d AND some g ∈ G satisfies g ≥_g h.\n    3) Remove from S any hypothesis that is more general than another hypothesis in S.\n  – If d is a NEGATIVE example:\n    1) Remove from S any hypothesis inconsistent with d.\n    2) For each g ∈ G inconsistent with d: remove g from G; add all minimal specializations h of g such that h is consistent with d AND some s ∈ S satisfies h ≥_g s.\n    3) Remove from G any hypothesis that is less general than another hypothesis in G.",
        "3. Complete Worked Trace on EnjoySport (Examples 1–4):\n• Initialization:\n  S₀ = { ⟨∅, ∅, ∅, ∅, ∅, ∅⟩ },   G₀ = { ⟨?, ?, ?, ?, ?, ?⟩ }.\n• Example 1 (Sunny, Warm, Normal, Strong, Warm, Same → Yes):\n  G₁ stays { ⟨?, ?, ?, ?, ?, ?⟩ }. S₀ is inconsistent → minimally generalize:\n  S₁ = { ⟨Sunny, Warm, Normal, Strong, Warm, Same⟩ }.\n• Example 2 (Sunny, Warm, High, Strong, Warm, Same → Yes):\n  G₂ stays { ⟨?, ?, ?, ?, ?, ?⟩ }. Humidity differs (Normal vs High) → generalize to '?':\n  S₂ = { ⟨Sunny, Warm, ?, Strong, Warm, Same⟩ }.\n• Example 3 (Rainy, Cold, High, Strong, Warm, Change → No — NEGATIVE):\n  S₂ rejects Ex 3 (consistent), so S₃ = S₂. G₂ covers Ex 3 (inconsistent!) → minimally specialize G₂ using only attribute constraints consistent with S₂ (Sky=Sunny, AirTemp=Warm, Forecast=Same; note Humidity='?' in S₂, and Wind=Strong / Water=Warm would still cover Ex 3 so they are excluded):\n  G₃ = { ⟨Sunny, ?, ?, ?, ?, ?⟩,  ⟨?, Warm, ?, ?, ?, ?⟩,  ⟨?, ?, ?, ?, ?, Same⟩ }.\n• Example 4 (Sunny, Warm, High, Strong, Cool, Change → Yes — POSITIVE):\n  In G₃, ⟨?, ?, ?, ?, ?, Same⟩ rejects Ex 4 (Forecast=Change) → prune it!\n  G₄ = { ⟨Sunny, ?, ?, ?, ?, ?⟩,  ⟨?, Warm, ?, ?, ?, ?⟩ }.\n  In S₃, generalize Water (Warm → ?) and Forecast (Same → ?):\n  S₄ = { ⟨Sunny, Warm, ?, Strong, ?, ?⟩ }.",
        "4. Enumerating the Final Version Space (6 Hypotheses) & Using Partially Learned Concepts:\n• All 6 hypotheses lying between S₄ and G₄ are:\n  1. ⟨Sunny, Warm, ?, Strong, ?, ?⟩  (S₄)\n  2. ⟨Sunny, ?, ?, Strong, ?, ?⟩\n  3. ⟨Sunny, Warm, ?, ?, ?, ?⟩\n  4. ⟨?, Warm, ?, Strong, ?, ?⟩\n  5. ⟨Sunny, ?, ?, ?, ?, ?⟩  (in G₄)\n  6. ⟨?, Warm, ?, ?, ?, ?⟩  (in G₄)\n• Active Query Selection (Mitchell Sec 2.6.2): The optimal next query is an instance classified positive by exactly half (3/6) of VS hypotheses—e.g., ⟨Sunny, Cold, Normal, Strong, Warm, Same⟩—cutting the version space in half regardless of the answer (log₂|VS| queries).\n• Voting on Unseen Instances: If all 6 agree → 100% certain; if split (e.g. 4 Yes, 2 No) → majority vote or mark ambiguous.",
      ],
      mathOrCode: `After | S Boundary                                  | G Boundary
------+---------------------------------------------+---------------------------------------------------------------
Init  | {<0, 0, 0, 0, 0, 0>}                        | {<?, ?, ?, ?, ?, ?>}
Ex1(+)| {<Sunny, Warm, Normal, Strong, Warm, Same>} | {<?, ?, ?, ?, ?, ?>}
Ex2(+)| {<Sunny, Warm, ?, Strong, Warm, Same>}      | {<?, ?, ?, ?, ?, ?>}
Ex3(-)| {<Sunny, Warm, ?, Strong, Warm, Same>}      | {<Sunny,?,?,?,?,?>, <?,Warm,?,?,?,?>, <?,?,?,?,?,Same>}
Ex4(+)| {<Sunny, Warm, ?, Strong, ?, ?>}           | {<Sunny,?,?,?,?,?>, <?,Warm,?,?,?,?>}`,
      applicationsAndLimits: [
        "Convergence Condition: Converges to the exact single target concept iff (1) no noise/errors exist in training examples, (2) the target concept c is representable in H, and S = G (both singletons).",
        "Noise Failure: A single mislabeled example can eliminate the true target and collapse S and G to empty sets (VS = ∅), which usefully signals noisy data or an overly restrictive H.",
        "Exam Tip: Always show S₀/G₀ through S₄/G₄ in a neat trace table, explicitly explain why Wind=Strong and Water=Warm are excluded in G₃, and draw the 6-node Version Space lattice diagram!",
      ],
    },
  },
  {
    id: "BAI702-M1-INDUCTIVE-BIAS",
    module: 1,
    topic: "Inductive Bias & Futility of Bias-Free Learning",
    question:
      "Define Inductive Bias formally (Mitchell). Why is Inductive Bias necessary in Machine Learning (Futility of Bias-Free Learning)? Compare biased vs. unbiased learners.",
    marksRange: "10",
    appearances: [
      { exam: "June / July 2026", questionNumbers: ["Q2(a)"], marks: 10 },
    ],
    crossPaperCount: 1,
    totalPapersInDataset: 5,
    priority: "1-of-4",
    whyImportant:
      "Asked for 10 full marks in June/July 2026 Q2(a) + Video Q1.5. Essential Module 1 conceptual proof explaining why zero-assumption learners cannot generalize.",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "35–40",
      sectionLabel: "Sec 2.7 Inductive Bias & Sec 2.7.3 Futility of Bias-Free Learning",
      figureLabel: "Fig. 2.7 Modeling Inductive Systems by Equivalent Deductive Systems (Page 39)",
    },
    crashFormula: "(∀ xᵢ ∈ X) [ (B ∧ D_c ∧ xᵢ) ⊢ L(xᵢ, D_c) ]",
    crashBullets: [
      "Definition: The inductive bias of learner L is the minimal set of assertions B such that for every target concept c and training data D_c, (B ∧ D_c ∧ xᵢ) ⊢ L(xᵢ, D_c) for all xᵢ ∈ X.",
      "Futility of Bias-Free Learning: If H = PowerSet(X) (all 2^|X| Boolean functions), S becomes just the disjunction of observed positives and G becomes ¬(disjunction of observed negatives).",
      "50/50 Tie Proof: Any unseen instance x_new is classified positive by exactly half of the remaining version space and negative by the other half → zero generalization!",
      "Restriction (Language) Bias limits H (e.g. Candidate Elimination conjunctions); Preference (Search) Bias orders a complete H (e.g. ID3 preferring shorter trees / Occam's Razor).",
    ],
    fullAnswer: {
      definition:
        "Inductive bias is the set of prior assumptions that a learning algorithm uses to generalize from a finite training dataset D_c to unseen instances. Formally (Mitchell), for a learner L, instance space X, target concept c, and training data D_c = {⟨x, c(x)⟩}, the inductive bias of L is the minimal set of assertions B such that (∀xᵢ ∈ X) [(B ∧ D_c ∧ xᵢ) ⊢ L(xᵢ, D_c)].",
      workingSteps: [
        "1. Formal Inductive vs. Deductive Equivalence:\n• Inductive inference from data D_c alone cannot logically prove the classification of an unseen instance xᵢ.\n• By adding the minimal assumption set B (the inductive bias), the learner's output L(xᵢ, D_c) follows deductively from (B ∧ D_c ∧ xᵢ).\n• Stronger bias ⇒ narrower assumptions ⇒ faster learning from fewer samples, provided B matches reality; overly strong bias underfits when c ∉ H.",
        "2. Proof of the Futility of Bias-Free Learning:\n• Suppose we eliminate restriction bias by setting H = PowerSet(X) so that H can express every possible concept (for EnjoySport, |X| = 96, so |H| = 2⁹⁶ ≈ 7.9 × 10²⁸).\n• Given training data D_c with positives P and negatives N, the boundaries collapse to:\n  – S = { p₁ ∨ p₂ ∨ … ∨ p_|P| } (exact disjunction of observed positives only);\n  – G = { ¬(n₁ ∨ n₂ ∨ … ∨ n_|N|) } (exact negation of observed negatives only).\n• Consider ANY unseen instance x_new ∉ D_c. Every hypothesis h ∈ VS can flip its label on x_new independently of D_c, creating exact mirror pairs (h⁺ predicting 1, h⁻ predicting 0).\n• Result: Exactly 50% of VS votes positive and 50% votes negative. Thus, a completely bias-free learner can ONLY memorize seen training examples and has zero ability to classify any new instance.",
        "3. Restriction (Language) Bias vs. Preference (Search) Bias:\n• Restriction Bias: Limits the expressive power of H itself (e.g., Candidate Elimination only allows conjunctions of single attribute constraints, excluding disjunctions like Sky=Sunny ∨ Sky=Cloudy).\n• Preference Bias: Allows a complete hypothesis space H (capable of expressing any Boolean function), but defines a preference ordering over hypotheses (e.g., ID3 prefers shorter trees with high information gain near the root — Occam's Razor). Preference bias is generally safer because the true target is never excluded from H.",
        "4. Connection to No Free Lunch & Bias–Variance Trade-off:\n• By the No Free Lunch theorem, averaged uniformly over all possible target functions, no learner outperforms random guessing—domain-appropriate inductive bias is mandatory.\n• Stronger inductive bias reduces variance and sample complexity, whereas weak inductive bias risks high variance and overfitting.",
      ],
      comparisonTable: {
        headers: ["Learner", "Bias Type", "Exact Inductive Bias Statement (B)"],
        rows: [
          ["Rote Learner (stores data)", "None (Unbiased)", "No generalization beyond exact seen training instances"],
          ["Candidate-Elimination", "Restriction Bias", "Target concept c ∈ H (conjunction of attribute literals)"],
          ["FIND-S", "Restriction + Preference", "c ∈ H AND all instances are negative unless entailed positive"],
          ["ID3 / Decision Trees", "Preference Bias", "Prefer shorter trees with high-information-gain attributes near root"],
          ["Linear Classifier / Perceptron", "Restriction Bias", "Classes are linearly separable by hyperplane wᵀx + b = 0"],
          ["k-Nearest Neighbors (k-NN)", "Preference / Smoothness", "Nearby instances in feature space share the same class label"],
        ],
      },
      applicationsAndLimits: [
        "Key Risk of Restriction Bias: If the true target is disjunctive (e.g., Sky=Sunny ∨ Sky=Overcast), Candidate-Elimination collapses to an empty version space.",
        "Exam Tip: Always include (1) Mitchell's formal deductive notation (B ∧ D_c ∧ xᵢ) ⊢ L(xᵢ, D_c), (2) the 2^|X| power-set 50/50 voting proof, and (3) the Learner Comparison Table.",
      ],
    },
  },
  {
    id: "BAI702-M1-FINDS-VS-CE",
    module: 1,
    topic: "Compare Find-S vs. Candidate-Elimination & Noise Limitations",
    question:
      "Differentiate Find-S and Candidate-Elimination algorithms across search direction, boundaries, negative examples, convergence, and noise sensitivity.",
    marksRange: "5–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q2(b)"], marks: 5 },
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "2-of-4",
    whyImportant:
      "Direct 5M question in June/July 2025 Q2(b) + Video Q1.6 covering real-world noise limitations of concept learning.",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "22–34",
      sectionLabel: "Sec 2.4 FIND-S vs. Sec 2.5.4 Candidate-Elimination",
    },
    crashBullets: [
      "Find-S maintains ONLY a single maximally specific hypothesis h (Specific → General); Candidate-Elimination maintains BOTH S and G boundaries (bidirectional search).",
      "Negative Examples: Find-S ignores negatives completely; Candidate-Elimination uses negatives to specialize G and prune S.",
      "Convergence: Find-S cannot tell if multiple consistent hypotheses exist; Candidate-Elimination detects exact convergence when S = G (singleton).",
      "Noise Limitation: A single mislabeled positive corrupts Find-S silently; a single noisy example collapses Candidate-Elimination's version space (S = G = ∅).",
    ],
    fullAnswer: {
      definition:
        "Both Find-S and Candidate-Elimination search the general-to-specific partial order lattice of conjunctive hypotheses, but Find-S returns only one maximally specific hypothesis by scanning positive examples, whereas Candidate-Elimination tracks the entire consistent Version Space bounded between S and G using both positive and negative examples.",
      workingSteps: [
        "1. Core Algorithmic Differences:\n• Output Representation: Find-S outputs a single hypothesis h; Candidate-Elimination outputs the complete Version Space represented compactly by S and G.\n• Search Direction: Find-S searches bottom-up (Specific → General only); Candidate-Elimination searches bidirectionally (S moves up from specific to general, G moves down from general to specific).\n• Role of Negative Examples: Find-S ignores negative instances entirely (relying on c ∈ H and zero noise); Candidate-Elimination uses negative instances to specialize G and eliminate inconsistent members of S.",
        "2. Convergence Detection & Active Querying:\n• Convergence: Find-S has no way to detect whether other consistent hypotheses exist. Candidate-Elimination proves convergence to a unique concept the moment S = G and both contain a single element.\n• Active Learning: Candidate-Elimination can actively choose the next query x that splits VS(H, D) in half, whereas Find-S has no query strategy.",
        "3. Real-World Noise & Expressiveness Limitations:\n• Noisy Positive / Negative Labels: In real-world datasets with label noise, a mislabeled positive forces Find-S to over-generalize h silently, while Candidate-Elimination collapses to an empty version space (VS = ∅).\n• Disjunctive Concepts: Because H only allows conjunctions of constraints, neither algorithm can represent OR-concepts (like Sky=Sunny ∨ Sky=Cloudy) without collapsing VS.\n• Remedy: Real-world rule learners (CN2, RIPPER, ID3) allow disjunctive rules/trees and statistical stopping thresholds (entropy / m-estimate) instead of strict 100% consistency.",
      ],
      comparisonTable: {
        headers: ["Dimension", "FIND-S Algorithm", "Candidate-Elimination Algorithm"],
        rows: [
          ["Output", "Single maximally specific hypothesis h", "Complete Version Space via S and G boundaries"],
          ["Search Direction", "Unidirectional (Specific → General)", "Bidirectional (S: S→G, G: G→S)"],
          ["Positive Examples", "Generalizes h minimally", "Generalizes S minimally & prunes G"],
          ["Negative Examples", "Completely ignored", "Specializes G minimally & prunes S"],
          ["Convergence Check", "Cannot detect ambiguity", "Converged iff S = G (singleton)"],
          ["Noise Handling", "Silently corrupted by noisy positives", "Version space collapses (signals inconsistency)"],
          ["Time / Space Cost", "Low: O(n · |D|), stores 1 hypothesis", "Higher: stores & updates boundary sets S and G"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Even for a 5-mark comparison question, include at least 6 rows in the comparison table plus a 2-sentence remark on what happens when noise collapses VS.",
      ],
    },
  },
  {
    id: "BAI702-M1-LIST-THEOREM",
    module: 1,
    topic: "Version Space Representation Theorem (Proof) & List-Then-Eliminate",
    question:
      "State and prove the Version Space Representation Theorem. Also define Instance Space, Hypothesis Space, Version Space, and explain the List-Then-Eliminate algorithm.",
    marksRange: "5–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q2(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q2(a)"], marks: 5 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(c)"], marks: 6 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q1(c)"], marks: 5 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers (Dec 24 Q2b, Jun/Jul 25 Q2a, Dec 25 Q1c, Jun/Jul 26 Makeup Q1c). Proving the Representation Theorem is a classic 6-mark theory question.",
    textbookSource: {
      pdfName: "BAI702-module-1-textbook.pdf",
      pdfPage: "25–28",
      sectionLabel: "Sec 2.5.1–2.5.3 List-Then-Eliminate & Representation Theorem",
    },
    crashFormula: "VS(H, D) = { h ∈ H | (∃s ∈ S)(∃g ∈ G)(g ≥_g h ≥_g s) }",
    crashBullets: [
      "Instance Space X: Set of all possible instances (|X| = 96 in EnjoySport). Hypothesis Space H: Set of candidate hypotheses (973 semantic concepts).",
      "List-Then-Eliminate: (1) Initialize VersionSpace ← ALL hypotheses in H; (2) For each <x, c(x)>, remove h where h(x) ≠ c(x); (3) Output remaining list.",
      "List-Then-Eliminate Limitation: Requires exhaustive enumeration of H—impractical for large or infinite hypothesis spaces.",
      "Theorem Proof Part (i) (⇒): If g ≥_g h ≥_g s for s∈S, g∈G, then h satisfies all positives (since s does and h ≥_g s) and rejects all negatives (since g does and g ≥_g h) ⇒ h ∈ VS.",
      "Theorem Proof Part (ii) (⇐): If h ∈ VS, the set of consistent hypotheses ≥_g h has a maximal element g∈G, and the set ≤_g h has a minimal element s∈S ⇒ g ≥_g h ≥_g s.",
    ],
    fullAnswer: {
      definition:
        "Given instance space X, hypothesis space H, and training examples D = {⟨x, c(x)⟩}, the Version Space VS(H, D) = {h ∈ H | Consistent(h, D)}. The List-Then-Eliminate algorithm finds VS by brute-force enumeration, whereas the Version Space Representation Theorem proves that VS is completely determined by just its boundary sets S and G.",
      workingSteps: [
        "1. Key Space Definitions (Dec 24/Jan 25 Q2b):\n• Instance Space (X): The set of all possible objects/instances over which the target concept is defined (for EnjoySport: 3·2·2·2·2·2 = 96 instances).\n• Hypothesis Space (H): The set of all candidate hypotheses the learner is allowed to output (for EnjoySport: 5·4⁵ = 5,120 syntactic, 1 + 4·3⁵ = 973 semantically distinct hypotheses).\n• Version Space (VS_H,D): The subset of H consistent with every training example in D: VS(H, D) = { h ∈ H | ∀⟨x, c(x)⟩ ∈ D, h(x) = c(x) }.",
        "2. LIST-THEN-ELIMINATE Algorithm:\n• Step 1: VersionSpace ← a list containing EVERY hypothesis in H.\n• Step 2: For each training example ⟨x, c(x)⟩ ∈ D:\n    Remove from VersionSpace any hypothesis h for which h(x) ≠ c(x).\n• Step 3: Output the list of remaining hypotheses in VersionSpace.\n• Practical Remark: Guaranteed to find all consistent hypotheses whenever H is finite, but exhaustively listing H (e.g., millions or infinite hypotheses) is computationally infeasible—motivating S and G boundaries.",
        "3. Version Space Representation Theorem (Statement):\n• Theorem: Let X be an arbitrary set of instances and H be a set of Boolean-valued hypotheses defined over X. Let c : X → {0, 1} be an arbitrary target concept and D be an arbitrary set of training examples {⟨x, c(x)⟩}. For all X, H, c, and D such that S and G are well defined:\n  VS(H, D) = { h ∈ H | (∃ s ∈ S)(∃ g ∈ G) (g ≥_g h ≥_g s) }.",
        "4. Formal Two-Part Proof (Dec 25/Jan 26 Q1c):\n• Proof of (i): Every h satisfying (∃s ∈ S)(∃g ∈ G)(g ≥_g h ≥_g s) belongs to VS(H, D):\n  – Since s ∈ S, s is consistent with D, so s classifies every positive example in D as positive.\n  – Because h ≥_g s, every instance classified positive by s is also classified positive by h; thus h satisfies all positive examples in D.\n  – Since g ∈ G, g is consistent with D, so g classifies every negative example in D as negative.\n  – Because g ≥_g h (h is at least as specific as g), every instance classified negative by g must also be classified negative by h; thus h rejects all negative examples in D.\n  – Therefore h is consistent with all positive and negative examples in D, so h ∈ VS(H, D). ∎\n• Proof of (ii): Every h ∈ VS(H, D) satisfies (∃s ∈ S)(∃g ∈ G)(g ≥_g h ≥_g s):\n  – Let h ∈ VS(H, D), so h is consistent with D.\n  – Consider the set of all consistent hypotheses at least as general as h. This set is non-empty (contains h) and, because S and G are well defined (finite chains in H), it contains a maximally general element g. By definition g is consistent and no strictly more general consistent hypothesis exists, so g ∈ G and g ≥_g h.\n  – Symmetrically, the set of consistent hypotheses at least as specific as h is non-empty (contains h) and has a maximally specific element s ∈ S such that h ≥_g s.\n  – Combining both yields g ≥_g h ≥_g s. ∎",
      ],
      applicationsAndLimits: [
        "Consequence: Instead of enumerating all of H (as List-Then-Eliminate does), Candidate-Elimination only needs to store and update S and G.",
        "Exam Tip: Write BOTH directions of the theorem proof cleanly (Part i: g ≥_g h ≥_g s ⇒ h ∈ VS; Part ii: h ∈ VS ⇒ ∃s∈S, g∈G) for full 6 marks!",
      ],
    },
  },
  {
    id: "BAI702-M2-SEQ-COVERING",
    module: 2,
    topic: "Sequential Covering Algorithm (Separate-and-Conquer Rule Learning)",
    question:
      "Explain the Sequential Covering algorithm for learning disjunctive sets of rules with an example and neat diagram. How does it differ from Decision Tree learning?",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q3(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers for 10 full marks + Video Q2.1. Core Chapter 10 propositional rule induction algorithm.",
    diagramId: "seq-covering",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "2–9",
      sectionLabel: "Sec 10.2 Sequential Covering Algorithms",
      figureLabel: "Table 10.1 Sequential-Covering Pseudocode (Page 2)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-2-1-seq-covering.png",
      figureLabel: "Figure 2.1: Sequential Covering ('Separate-and-Conquer') Rule Induction Pipeline",
      videoPage: "Page 6 (Q2.1)",
    },
    crashFormula: "Learned_rules = R₁ ∨ R₂ ∨ … ∨ R_m   |   Examples ← Examples − Covered(R)",
    crashBullets: [
      "Core Idea ('Separate-and-Conquer'): Learn one high-accuracy rule covering a subset of positives, REMOVE those covered positives, and repeat on the remaining examples.",
      "Subroutine LEARN-ONE-RULE: Performs general-to-specific beam search (width k) starting from empty precondition, adding literals that maximize accuracy / minimize entropy.",
      "Post-Step: Sort Learned_rules by PERFORMANCE over Examples (plus a default rule for uncovered cases).",
      "vs. Decision Trees (ID3/C4.5): Sequential covering separates-and-conquers one rule at a time (less data fragmentation); ID3 divides-and-conquers all attributes simultaneously.",
    ],
    fullAnswer: {
      definition:
        "Sequential Covering is a greedy, 'separate-and-conquer' rule-induction algorithm that learns a disjunctive set of human-readable IF–THEN rules one rule at a time. Each iteration finds one high-accuracy rule covering many positive examples (and few or no negatives), removes the covered positive examples from the training set, and repeats until no uncovered positives remain (or rule quality falls below a threshold).",
      workingSteps: [
        "1. Mechanism of Learning Rules & Algorithm Pseudocode:\n• Propositional rules take the form IF ⟨conditions⟩ THEN ⟨class⟩ (e.g., IF Outlook = Sunny ∧ Humidity = Normal THEN PlayTennis = Yes).\n• Algorithm SEQUENTIAL-COVERING(Target_attribute, Attributes, Examples, Threshold):\n  1) Learned_rules ← { }\n  2) Rule ← LEARN-ONE-RULE(Target_attribute, Attributes, Examples)\n  3) While PERFORMANCE(Rule, Examples) > Threshold do:\n     a) Learned_rules ← Learned_rules + Rule\n     b) Examples ← Examples − { examples correctly classified by Rule }\n     c) Rule ← LEARN-ONE-RULE(Target_attribute, Attributes, Examples)\n  4) Sort Learned_rules according to PERFORMANCE over Examples.\n  5) Return Learned_rules (with a default class prediction for uncovered examples).",
        "2. How LEARN-ONE-RULE Works (Inner Loop):\n• Starts with the most general hypothesis (empty precondition covering all remaining examples).\n• Repeatedly specializes the rule by adding attribute–value constraints (e.g., Humidity = Normal) that maximize PERFORMANCE—evaluated via negative Entropy, Laplace accuracy, or the m-estimate (nc + m·p)/(n + m).\n• Keeps the top-k candidates (beam search) to avoid short-sighted greedy choices, stopping when no specialization improves performance.",
        "3. Worked PlayTennis Illustration (June/July 2026 Q3a):\n• Suppose 6 examples: Ex1 (Sunny, High → No), Ex2 (Sunny, Normal → Yes), Ex3 (Overcast, High → Yes), Ex4 (Overcast, Normal → Yes), Ex5 (Rain, High → No), Ex6 (Rain, Normal → Yes).\n• Iteration 1: LEARN-ONE-RULE finds Outlook = Overcast (covers Ex3 & Ex4: 2+, 0−, Entropy = 0). Rule 1: IF Outlook = Overcast THEN Play = Yes. Remove Ex3 and Ex4.\n• Iteration 2: On remaining {Ex1, Ex2, Ex5, Ex6}, Humidity = Normal covers Ex2 & Ex6 (2+, 0−). Rule 2: IF Humidity = Normal THEN Play = Yes. Remove Ex2 and Ex6.\n• Stop: All positive examples are covered! Default rule predicts Play = No for remaining {Ex1, Ex5}.\n• Final Rule Set: (Outlook = Overcast) ∨ (Humidity = Normal) ⇒ Play = Yes; otherwise No.",
        "4. Key Differences from Decision Tree Learning (ID3 / C4.5):\n• Separate-and-Conquer vs. Divide-and-Conquer: Sequential covering removes only examples covered by the current rule and keeps all other examples intact for the next rule, whereas ID3 splits the dataset into smaller disjoint partitions at every internal node simultaneously (causing data fragmentation).\n• Simultaneous vs. One-at-a-Time Disjuncts: ID3 learns all branches/disjuncts of the target concept simultaneously; sequential covering learns one rule (one disjunct) at a time.\n• Search Strategy: LEARN-ONE-RULE typically uses general-to-specific beam search (k best partials) rather than ID3's greedy single-path hill climbing.",
      ],
      mathOrCode: `SEQUENTIAL-COVERING(Target_attribute, Attributes, Examples, Threshold):
  Learned_rules = []
  Rule = LEARN-ONE-RULE(Target_attribute, Attributes, Examples)
  while PERFORMANCE(Rule, Examples) > Threshold:
      Learned_rules.append(Rule)
      Examples = Examples - {examples correctly classified by Rule}
      Rule = LEARN-ONE-RULE(Target_attribute, Attributes, Examples)
  Learned_rules.sort(key=lambda r: PERFORMANCE(r, Examples), reverse=True)
  return Learned_rules`,
      comparisonTable: {
        headers: ["Feature", "Sequential Covering", "Decision Tree Learning (ID3 / C4.5)"],
        rows: [
          ["Strategy", "Separate-and-Conquer (one rule at a time)", "Divide-and-Conquer (all branches simultaneously)"],
          ["Search Method", "General-to-specific beam search (width k)", "Single-path greedy tree split (no beam)"],
          ["Data Usage", "Removes only covered positives per rule", "Splits dataset at every node (data fragmentation)"],
          ["Output Form", "Ordered list / disjunction of IF–THEN rules", "Tree (can be converted to mutually exclusive rules)"],
          ["Backtracking", "None (greedy outer loop; may miss global optimum)", "None (greedy split; relies on post-pruning)"],
        ],
      },
      applicationsAndLimits: [
        "Limitation: Because the outer loop does not backtrack once a rule is committed, it may produce a locally rather than globally minimal rule set.",
        "Multi-Class Extension: Learns rules for one target class at a time (or ordered from rarest class to most frequent, ending with a default rule).",
        "First-Order Extension: Replacing propositional literals with relational predicates and FOIL_Gain yields FOIL.",
      ],
    },
  },
  {
    id: "BAI702-M2-BEAM-AQ-CN2",
    module: 2,
    topic: "Beam Search (LEARN-ONE-RULE), RIPPER/CN2, AQ Process, Entropy & m-Estimate",
    question:
      "Explain General-to-Specific Beam Search (LEARN-ONE-RULE), example-based rule methods (CN2, RIPPER, AQ process), and rule evaluation using Entropy and the m-estimate.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(b)", "Q4(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked TWICE in Dec 24/Jan 25 (Q3b + Q4a) and in Dec 25/Jan 26 Q3a + Video Q2.2!",
    priority: "3-of-4",
    whyImportant:
      "Covers all Module 2 rule-search variations (LEARN-ONE-RULE beam search, CN2, RIPPER, AQ seed star, Entropy & m-estimate formula) + Video Q2.2.",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "4–9",
      sectionLabel: "Sec 10.2.1 General-to-Specific Beam Search & Sec 10.2.2 Variations",
      figureLabel: "Fig. 10.1 General-to-Specific Beam Search (Page 4)",
    },
    crashFormula: "m-estimate = (n_c + m·p) / (n + m)   |   Entropy(S) = −Σ pᵢ log₂ pᵢ",
    crashBullets: [
      "LEARN-ONE-RULE Beam Search (width k): Starts at empty precondition; generates all single-literal specializations; keeps top-k candidates by PERFORMANCE = −Entropy(S_h).",
      "CN2 vs. RIPPER: CN2 uses Laplace/m-estimate + likelihood-ratio significance test to stop early on noise; RIPPER splits into Growing Set + Pruning Set (Reduced Error Pruning) + global optimization.",
      "AQ Process (Michalski): Guided by an uncovered POSITIVE SEED example; generates the 'star' G(seed) of maximally general complexes covering the seed and excluding all negatives.",
      "m-Estimate of Accuracy: (n_c + m·p) / (n + m), smoothing small-sample counts n toward prior probability p with equivalent sample weight m.",
      "Entropy(S) = −p₊ log₂ p₊ − p₋ log₂ p₋ (0 when pure, 1 when 50/50 split); Information Gain = Entropy(S) − Σ (|Sᵥ|/|S|) Entropy(Sᵥ).",
    ],
    fullAnswer: {
      definition:
        "LEARN-ONE-RULE finds a single high-accuracy rule via general-to-specific beam search over preconditions. Variations such as CN2, RIPPER, and Michalski's AQ algorithm refine how candidates are generated from examples, scored via Entropy or the m-estimate, and pruned against noisy or irrelevant attributes.",
      workingSteps: [
        "1. LEARN-ONE-RULE (General-to-Specific Beam Search, Dec 25/Jan 26 Q3a):\n• Why Beam Search: Plain greedy hill climbing picks only 1 literal at each step and can get trapped in local optima. Keeping a beam of the k best hypotheses explores multiple promising paths simultaneously.\n• Algorithm Steps:\n  1) Initialize Best_hypothesis ← empty precondition ∅ (covers all examples); Candidate_hypotheses ← { Best_hypothesis }.\n  2) While Candidate_hypotheses is non-empty:\n     a) Generate New_candidate_hypotheses by adding every valid attribute constraint (attr = val) to each h in Candidate_hypotheses (discarding duplicates and self-contradictions).\n     b) Update Best_hypothesis whenever any h ∈ New_candidate_hypotheses beats Best_hypothesis on PERFORMANCE(h, Examples).\n     c) Keep only the top-k members of New_candidate_hypotheses as the new Candidate_hypotheses.\n  3) Return: IF Best_hypothesis THEN majority_class(Examples matching Best_hypothesis).\n• Trace on PlayTennis (k = 2): Start with ∅ [9+, 5−]. Specialize to Outlook=Overcast [4+, 0−, Entropy=0], Humidity=Normal [6+, 1−], Wind=Weak [6+, 2−]. Top-2 kept; refining Humidity=Normal + Outlook=Sunny gives [2+, 0−]. Best rule: IF Outlook = Overcast THEN Yes.",
        "2. Example-Based Rule Learners: CN2 & RIPPER (Video Q2.2):\n• CN2: Searches general-to-specific with beam width k using Entropy / Laplace / m-estimate scoring, plus a chi-squared likelihood-ratio significance test to halt specialization when extra literals only fit noise.\n• RIPPER (Repeated Incremental Pruning to Produce Error Reduction): Splits data into a Growing Set and a Pruning Set. Grows a rule greedily to 100% purity on the growing set, immediately prunes redundant conditions via Reduced Error Pruning on the pruning set, and performs global rule-set optimization—making it highly resistant to noisy and irrelevant attributes.",
        "3. The AQ Process (Seed-Guided Search, Dec 24/Jan 25 Q3b):\n• Unlike CN2 (which tests all attribute constraints globally), AQ (Michalski) guides search using a specific uncovered positive SEED example:\n  1) Select an uncovered positive example as the SEED.\n  2) Generate the Star G(seed): the set of most general rules (complexes) that cover the seed AND exclude all negative examples (specializing only using tests true of the seed).\n  3) Keep the best k rules in the star according to coverage and simplicity.\n  4) Add the best rule to the rule set, remove all positives it covers, and repeat for every class.",
        "4. Rule Evaluation Metrics — m-Estimate & Entropy (Dec 24/Jan 25 Q4a):\n• Why Relative Frequency Fails: If a rule covers only n = 3 examples and gets n_c = 3 right, raw accuracy n_c/n = 1.0 overestimates reliability from a tiny sample.\n• m-Estimate Formula:\n  m-estimate = (n_c + m · p) / (n + m)\n  where n_c = correctly classified covered examples, n = total covered examples, p = prior probability of the target class, and m = equivalent virtual sample size.\n  – Numerical Check: With p = 0.5, m = 2: if n = 3, n_c = 3 → (3 + 1)/(3 + 2) = 0.80 (cautious); if n = 30, n_c = 30 → (30 + 1)/32 = 0.97 (data dominates).\n• Entropy & Information Gain:\n  Entropy(S) = −p₊ log₂(p₊) − p₋ log₂(p₋)  (general c classes: −Σᵢ₌₁ᶜ pᵢ log₂ pᵢ)\n  – Numerical Check (PlayTennis 9+, 5−): Entropy(S) = −(9/14)log₂(9/14) − (5/14)log₂(5/14) = 0.410 + 0.530 = 0.940.\n  – Splitting on Wind: Weak=[6+, 2−] (Entropy=0.811), Strong=[3+, 3−] (Entropy=1.0). Gain(S, Wind) = 0.940 − (8/14)(0.811) − (6/14)(1.0) = 0.048.",
      ],
      comparisonTable: {
        headers: ["Method", "Search Guidance", "Noise Handling", "Evaluation Metric"],
        rows: [
          ["CN2", "Beam search (width k) over all tests", "Likelihood-ratio statistical test", "−Entropy / Laplace / m-estimate"],
          ["AQ (Michalski)", "Seed positive example → Star G(seed)", "Beam pruning of star complexes", "Coverage + rule simplicity"],
          ["RIPPER", "Growing set + Pruning set", "Incremental Reduced Error Pruning", "Information Gain + MDL pruning"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Make sure you know BOTH the m-estimate numerical example (n=3 vs n=30) AND the PlayTennis Entropy calculation (0.940) since Dec 2024 Q4(a) asks both together for 10 marks!",
      ],
    },
  },
  {
    id: "BAI702-M2-FOIL",
    module: 2,
    topic: "First-Order Horn Clauses, FOIL Algorithm & FOIL-Gain Metric",
    question:
      "Explain First-Order Horn Clauses vs. Propositional Rules, write the FOIL algorithm, define FOIL-Gain with formula, and trace FOIL on a relational dataset (GrandDaughter / GrandParent).",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q3(b)", "Q4(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q3(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked TWICE in June/July 2025 (Q3b + Q4a) and in 4/5 VTU papers + Video Q2.3!",
    priority: "4-of-4",
    whyImportant:
      "4/5 VTU frequency + Video Q2.3. Covers First-Order Horn clauses, FOIL outer/inner loops, FOIL_Gain formula, and the worked GrandDaughter / GrandParent trace.",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "10–17",
      sectionLabel: "Sec 10.4 First-Order Rules & Sec 10.5 FOIL Algorithm",
      figureLabel: "Table 10.2 FOIL Algorithm (Page 13)",
    },
    crashFormula: "FOIL_Gain(L, R) = t · [ log₂(p₁ / (p₁ + n₁)) − log₂(p₀ / (p₀ + n₀)) ]",
    crashBullets: [
      "Propositional vs. First-Order Horn Clauses: Propositional rules test fixed attributes (Sky=Sunny); First-order Horn clauses (H ← L₁ ∧ … ∧ Lₙ) use variables, relational predicates, and recursion (Ancestor(x,y) ← Parent(x,z) ∧ Ancestor(z,y)).",
      "FOIL (First-Order Inductive Learner): Extends Sequential Covering to first-order Horn clauses using hill-climbing (no beam) guided by FOIL_Gain.",
      "Candidate Literals: Q(v₁,…,vᵣ) with ≥1 existing rule variable, Equal(xⱼ, xₖ), or negations of either.",
      "FOIL_Gain(L, R) = t · [ log₂(p₁/(p₁+n₁)) − log₂(p₀/(p₀+n₀)) ], measuring bit reduction across surviving positive bindings t.",
      "GrandDaughter Trace: Initial (p₀=1, n₀=15) → add Female(y) → Father(z,x) → Father(y,z) ⇒ GrandDaughter(x,y) ← Father(y,z) ∧ Father(z,x) ∧ Female(y).",
    ],
    fullAnswer: {
      definition:
        "FOIL (First-Order Inductive Learner, Quinlan 1990) is a sequential-covering Inductive Logic Programming (ILP) algorithm that learns sets of first-order Horn clauses (rules containing variables, relational predicates, and recursion) by searching general-to-specific over candidate literals guided by an information-theoretic metric called FOIL-Gain.",
      workingSteps: [
        "1. Propositional Rules vs. First-Order Horn Clauses:\n• Propositional Rules: Can only test fixed attribute–value pairs on single objects (e.g., IF Outlook=Sunny THEN Play=Yes) and cannot express relationships across multiple objects.\n• First-Order Horn Clause: Has at most one positive literal: H ← L₁ ∧ L₂ ∧ … ∧ Lₙ (head H, body preconditions L₁…Lₙ).\n• Power of Variables & Recursion: Can express relational and recursive concepts compactly, e.g. GrandParent(x,y) ← Parent(x,z) ∧ Parent(z,y) or Ancestor(x,y) ← Parent(x,z) ∧ Ancestor(z,y), and can be executed directly as a PROLOG program.",
        "2. FOIL Algorithm (Outer + Inner Loop):\n• Input: Target_predicate, background Predicates, positive & negative Examples.\n• Outer Loop (Specific-to-General rule set growth): While Pos is not empty:\n  1) NewRule ← Target_predicate(x₁,…,xₖ) ← (empty preconditions).\n  2) NewRuleNeg ← Neg (all negative variable bindings).\n  3) Inner Loop (General-to-Specific hill-climb): While NewRuleNeg is not empty:\n     a) Generate Candidate_literals for NewRule:\n        • Q(v₁, …, vᵣ) where Q is any predicate and AT LEAST ONE variable vᵢ already appears in NewRule;\n        • Equal(xⱼ, xₖ) for variables already in NewRule;\n        • Negations of either of the above.\n     b) Select Best_literal = argmax_{L} FOIL_Gain(L, NewRule).\n     c) Append Best_literal to preconditions of NewRule.\n     d) Update NewRuleNeg ← subset of NewRuleNeg satisfying NewRule.\n  4) Add NewRule to Learned_rules; Pos ← Pos − { members of Pos covered by NewRule }.\n• Return Learned_rules.",
        "3. FOIL-Gain Evaluation Metric (Formula & Meaning):\n• Formula:\n  FOIL_Gain(L, R) = t · [ log₂( p₁ / (p₁ + n₁) ) − log₂( p₀ / (p₀ + n₀) ) ]\n• Symbol Definitions:\n  – p₀, n₀: Number of positive and negative variable bindings of rule R BEFORE adding literal L.\n  – p₁, n₁: Number of positive and negative variable bindings of rule R′ (after adding L).\n  – t: Number of positive bindings of R that are STILL covered after adding L (note adding a new variable can duplicate bindings, so t counts original positive bindings preserved).\n• Intuition: −log₂(p/(p+n)) is the bits needed to encode that a random binding of R is positive; FOIL-Gain measures total bit savings across all t surviving positive bindings. A literal wins high gain when it preserves positives (large t) while sharply eliminating negatives (high p₁/(p₁+n₁)).",
        "4. Worked Numerical Example (Mitchell's GrandDaughter(x, y) Dataset):\n• Constants (4): {Victor, Sharon, Bob, Tom}. Background facts: Father(Sharon, Bob), Father(Tom, Bob), Father(Bob, Victor), Female(Sharon). Target positive: GrandDaughter(Victor, Sharon). Closed-world negatives: 4×4 − 1 = 15.\n• Step 1 (Rule: GrandDaughter(x,y) ← ): p₀ = 1, n₀ = 15.\n  – Test Female(y): p₁ = 1, n₁ = 3 (y=Sharon, x∈{4}), t = 1 ⇒ Gain = 1·[log₂(1/4) − log₂(1/16)] = −2 − (−4) = 2.00 (BEST!).\n  – Test Father(y, z): p₁ = 1, n₁ = 11, t = 1 ⇒ Gain = log₂(1/12) − log₂(1/16) = 0.415.\n  – Test Female(x): p₁ = 0 (drops the positive!) ⇒ t = 0 ⇒ Gain = 0.\n  Add Female(y) → Rule: GrandDaughter(x,y) ← Female(y) (p=1, n=3).\n• Step 2: p₀ = 1, n₀ = 3. Test Father(z, x): bindings with y=Sharon and Father(z,x) leave (Bob,Sharon,Sharon), (Bob,Sharon,Tom), (Victor,Sharon,Bob) → p₁=1, n₁=2, t=1 ⇒ Gain = log₂(1/3) − log₂(1/4) = 0.415.\n  Add Father(z,x) → Rule: GrandDaughter(x,y) ← Female(y) ∧ Father(z,x) (p=1, n=2).\n• Step 3: p₀ = 1, n₀ = 2. Test Father(y, z) (z already in rule): only (Victor, Sharon, Bob) remains! p₁ = 1, n₁ = 0, t = 1 ⇒ Gain = log₂(1/1) − log₂(1/3) = 1.585.\n  NewRuleNeg is now EMPTY! Inner loop terminates with:\n  GrandDaughter(x, y) ← Female(y) ∧ Father(z, x) ∧ Father(y, z).",
      ],
      mathOrCode: `# Worked FOIL-Gain Example (June/July 2025 Q4a):
# Current rule R covers p0 = 100 positive, n0 = 400 negative bindings => p0/(p0+n0) = 100/500 = 0.20
# Candidate L1 gives p1 = 90, n1 = 10, t = 90 => p1/(p1+n1) = 90/100 = 0.90
#   FOIL_Gain(L1, R) = 90 * [log2(0.90) - log2(0.20)] = 90 * [-0.152 - (-2.322)] = 195.3 bits
# Candidate L2 gives p1 = 40, n1 = 40, t = 40 => p1/(p1+n1) = 40/80 = 0.50
#   FOIL_Gain(L2, R) = 40 * [log2(0.50) - log2(0.20)] = 40 * [-1.000 - (-2.322)] = 52.9 bits
# => FOIL selects L1 (195.3 > 52.9)!`,
      applicationsAndLimits: [
        "Key Differences from Propositional Sequential Covering: (1) Rules contain variables & relations, (2) Evaluates variable bindings using FOIL-Gain rather than Entropy/accuracy, (3) Uses simple hill-climbing (no beam), (4) Can learn recursive predicates (e.g., Ancestor(x,y)).",
        "Noisy Data Handling: Uses Minimum Description Length (MDL) stopping criteria so rules stop growing before overfitting noise, followed by rule post-pruning.",
      ],
    },
  },
  {
    id: "BAI702-M2-EBL-PROLOG",
    module: 2,
    topic: "Explanation-Based Learning (EBL), Perfect Domain Theories & PROLOG-EBG",
    question:
      "Explain Explanation-Based Learning (EBL) with its architecture diagram and the PROLOG-EBG algorithm using the SafeToStack(Obj1, Obj2) example. State its key assumptions, properties, and limitations.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q3(b)", "Q4(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q4(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 papers (and TWICE in June/July 2026: Q3b + Q4a) + Video Q2.4!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q2.4. The #1 Module 2 analytical learning question covering PROLOG-EBG, SafeToStack regression, assumptions, properties & limitations.",
    diagramId: "prolog-ebg",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "34–46",
      sectionLabel: "Sec 11.2 Learning with Perfect Domain Theories: PROLOG-EBG & Sec 11.3 Remarks",
      figureLabel: "Fig. 11.1 Explanation of SafeToStack(Obj1, Obj2) (Page 36)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-2-2-prolog-ebg.png",
      figureLabel: "Figure 2.2: PROLOG-EBG Explanation Proof Tree for SafeToStack(Obj1, Obj2) Highlighting Operational Leaves",
      videoPage: "Page 8 (Q2.4)",
    },
    crashFormula: "(∀⟨xᵢ, f(xᵢ)⟩ ∈ D) (h ∧ xᵢ) ⊢ f(xᵢ)   AND   B ⊢ h",
    crashBullets: [
      "EBL Core Idea: Analytical/deductive learning—uses a Perfect Domain Theory B to explain why ONE positive example satisfies the target concept, then generalizes that proof into a valid operational rule.",
      "4 Inputs: (1) Target concept, (2) Single positive training example, (3) Perfect domain theory B (correct & complete), (4) Operationality criterion (observable predicates).",
      "PROLOG-EBG 3 Steps: (1) EXPLAIN (build deductive proof tree using B), (2) ANALYZE (compute weakest preconditions by regressing target through proof tree), (3) REFINE (add operational Horn clause to LearnedRules).",
      "SafeToStack Rule: SafeToStack(x,y) ← Volume(x,v) ∧ Density(x,d) ∧ Equal(w, times(v,d)) ∧ LessThan(w,5) ∧ Type(y,Endtable). Drops irrelevant Color/Material!",
      "Limitations: Requires a correct & complete domain theory B; learns no logically new knowledge outside B (speed-up learning only); suffers from the Utility (swamping) problem.",
    ],
    fullAnswer: {
      definition:
        "Explanation-Based Learning (EBL) is an analytical learning paradigm that uses prior background knowledge (a Domain Theory B) to explain why a single positive training example satisfies a target concept, and then generalizes that deductive proof into a reusable rule expressed in operational (directly observable) features. Mathematically, EBL finds h ∈ H such that (h ∧ xᵢ) ⊢ f(xᵢ) AND B ⊢ h.",
      workingSteps: [
        "1. Four Inputs & Perfect Domain Theory Definition:\n• Target Concept: Goal predicate to learn (e.g., SafeToStack(x, y)).\n• Training Example: A positive instance described in operational attributes (e.g., On(Obj1,Obj2), Volume(Obj1,2), Density(Obj1,0.3), Type(Obj2,Endtable), Color(Obj1,Red), Material(Obj1,Cardboard)).\n• Domain Theory (B): Background axioms/rules—assumed PERFECT, meaning (i) Correct (every rule/assertion is true in the domain) and (ii) Complete (every positive example of the target concept can be proved from B).\n• Operationality Criterion: Specifies which predicates are allowed in the final learned rule (directly measurable features like Volume, Density, Type, LessThan, rather than intermediate predicates like Lighter or Weight).",
        "2. PROLOG-EBG Algorithm (Explain–Analyze–Refine Cycle):\n• PROLOG-EBG(TargetConcept, TrainingExamples, DomainTheory):\n  – Initialize LearnedRules ← { }; Pos ← positive examples.\n  – For each PositiveExample in Pos NOT yet covered by LearnedRules:\n    1) EXPLAIN: Construct a deductive proof tree using DomainTheory showing how PositiveExample satisfies TargetConcept.\n    2) ANALYZE (Goal Regression): Compute the weakest preconditions—regressing the target literal backward from root to leaves of the proof tree, replacing example constants with variables only as permitted by the proof unification θ.\n    3) REFINE: Form NewHornClause: TargetConcept ← SufficientConditions (operational leaves), and add it to LearnedRules.\n  – Return LearnedRules.",
        "3. Worked Trace — SafeToStack(Obj1, Obj2):\n• Domain Theory B:\n  – SafeToStack(x,y) ← ¬Fragile(y)\n  – SafeToStack(x,y) ← Lighter(x,y)\n  – Lighter(x,y) ← Weight(x, w_x) ∧ Weight(y, w_y) ∧ LessThan(w_x, w_y)\n  – Weight(x, w) ← Volume(x, v) ∧ Density(x, d) ∧ Equal(w, times(v, d))\n  – Weight(x, 5) ← Type(x, Endtable)\n• Step 1 (Explain): Prove SafeToStack(Obj1, Obj2) via Lighter(Obj1, Obj2) using Weight(Obj1, 2×0.3=0.6), Weight(Obj2, 5), and LessThan(0.6, 5). Notice Color(Obj1, Red) and Material(Obj1, Cardboard) NEVER appear in the proof—they are automatically filtered out!\n• Step 2 (Analyze / Regress): Replace constants Obj1 → x, Obj2 → y through the proof using regression rule NewFrontier = (Frontier − head·θ_hl) ∪ body, applying unifying substitutions. Notice '5' remains a constant because it came from the domain axiom Weight(x, 5) ← Type(x, Endtable), not from the example.\n• Step 3 (Refine — Final Learned Rule):\n  SafeToStack(x, y) ← Volume(x, v_x) ∧ Density(x, d_x) ∧ Equal(w_x, times(v_x, d_x)) ∧ LessThan(w_x, 5) ∧ Type(y, Endtable).",
        "4. Key Assumptions, Properties & Limitations (June/July 2026 Q3b & Q4a):\n• Key Assumptions: (1) Domain theory B is correct, complete, and consistent; (2) Training example is noise-free and provable from B; (3) Operationality criterion is clearly defined; (4) Constructing proofs in B is computationally tractable.\n• Key Properties: (1) Deductive/justified rules (B ⊢ h); (2) One-shot generalization (learns from a single example); (3) Automatically drops irrelevant attributes (Color, Owner); (4) Knowledge compilation / Speed-up learning—reformulates multi-step inference into a fast single operational rule.\n• Key Limitations: (1) Fails when B is incomplete, incorrect, or inconsistent; (2) Cannot acquire truly new knowledge outside the deductive closure of B (symbol-level vs knowledge-level learning); (3) Utility (Swamping) Problem—too many compiled rules increase rule-matching overhead and slow down inference; (4) Dependent on the particular proof tree chosen and sensitive to noise.",
      ],
      mathOrCode: `PROLOG-EBG(TargetConcept, Examples, DomainTheory):
  LearnedRules = []
  Pos = [ex for ex in Examples if is_positive(ex)]
  for ex in Pos:
      if not covered_by(LearnedRules, ex):
          explanation = prove(DomainTheory, TargetConcept, ex)        # 1. Explain
          sufficient_conds = regress(TargetConcept, explanation)      # 2. Analyze
          new_clause = HornClause(TargetConcept, sufficient_conds)    # 3. Refine
          LearnedRules.append(new_clause)
  return LearnedRules`,
      applicationsAndLimits: [
        "Exam Tip: Notice June/July 2026 asks EBL + SafeToStack + Assumptions in Q3(b) AND Key Properties + Limitations in Q4(a). Make sure you draw the SafeToStack proof tree (with Volume/Density, Type(Endtable), and LessThan leaves)!",
      ],
    },
  },
  {
    id: "BAI702-M2-SEARCH-CONTROL",
    module: 2,
    topic: "EBL for Search Control Knowledge (PRODIGY, SOAR & Utility Problem)",
    question:
      "Describe how Explanation-Based Learning (EBL) derives Search Control Knowledge in planning/problem-solving systems (PRODIGY, SOAR) and explain the Utility Problem.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(b)"], marks: 6 },
      { exam: "June / July 2026", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q4(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 5,
    priority: "3-of-4",
    whyImportant:
      "Asked in 3/5 VTU papers (including 10M in both June/July 2026 papers) + Video Q2.5. Shows why EBL's perfect-theory assumption actually holds naturally in planning/search.",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "47–50",
      sectionLabel: "Sec 11.4 Explanation-Based Learning of Search Control",
    },
    crashFormula: "Utility = (Average_Savings × Application_Frequency) − Average_Match_Cost",
    crashBullets: [
      "Why Search Domains Fit EBL: In planning, chess, and theorem proving, legal operators (preconditions/effects) and goal tests form an EXACT, perfect domain theory!",
      "Target Concept = Control Rule: Instead of learning domain rules, learn meta-predicates like SELECT(op, state), REJECT(op, state), or PREFER(op₁, op₂, state).",
      "Workflow: Solve search problem → pick success/failure decision node → prove why operator succeeded/failed → regress proof to weakest preconditions → store control rule.",
      "PRODIGY & SOAR: PRODIGY learns SELECT/REJECT/PREFER rules via means-ends planning; SOAR compiles impasse resolutions into production 'chunks'.",
      "Utility (Swamping) Problem: Adding too many rules makes pattern-matching cost exceed search time saved; prune rules with Utility ≤ 0.",
    ],
    fullAnswer: {
      definition:
        "In large search spaces (AI planning, scheduling, theorem proving), the rules and legal operators are known completely, so the challenge is deciding which operator or subgoal to choose next. Explanation-Based Learning of Search Control Knowledge applies EBL to the problem solver's own search traces to compile general SELECT, REJECT, or PREFER control rules that prune dead-end branches.",
      workingSteps: [
        "1. Why Search Control Matches EBL's Perfect Domain Theory Requirement:\n• In real-world classification, writing a complete, error-free domain theory B is hard. However, in search problems defined by States S, Operators O : S → S (with exact preconditions and effects), and Goal predicate G, the legal moves and goal definition form a natural, exact, complete domain theory!",
        "2. Step-by-Step Mechanism of Deriving Search Control Rules:\n• Step 1 (Define Meta-Level Target Concept): Learn control predicates such as 'In state S for goal G, operator O should be SELECTED / REJECTED / PREFERRED over O′'.\n• Step 2 (Run Search Trace): Solve a training problem by search, producing a search tree containing both winning solution paths and failed dead-end branches.\n• Step 3 (Explain): Pick a critical choice node (success or failure) and construct a deductive proof from the operator preconditions/effects explaining WHY that operator choice succeeded or led to a dead end.\n• Step 4 (Generalize via Regression): Variabilize specific object names and retain only the weakest preconditions needed for the proof.\n• Step 5 (Store Control Rule): Save the resulting IF–THEN control rule so future searches prune dead-ends immediately without backtracking.",
        "3. Classic Systems — PRODIGY & SOAR:\n• PRODIGY (Minton): Uses means–ends planning by splitting problems into subgoals. When it encounters goal interference, success, or failure, it explains why and generates SELECT, REJECT, or PREFER control rules. Example (Blocks World):\n  IF subgoal₁ = On(x, y) AND subgoal₂ = On(y, z)\n  THEN PREFER solving On(y, z) BEFORE On(x, y)\n  (Explanation: putting x on y first forces undoing it later to place y on z!)\n• SOAR (Chunking): Searches problem spaces; whenever an impasse occurs (cannot decide between operators), SOAR creates a subgoal, resolves it, and compiles the explanation trace into a direct production rule ('chunk') that fires immediately next time.",
        "4. The Utility (Swamping) Problem & Quantitative Filtering:\n• Problem: Each learned control rule has a precondition matching cost at every search node. Accumulating hundreds of rarely used rules can slow the planner down MORE than blind search!\n• Minton's Utility Metric:\n  Utility = (Average_Savings × Application_Frequency) − Average_Match_Cost\n• Worked Check: If a rule saves 20 ms when triggered, applies in 10% of nodes (0.10), and costs 0.5 ms per node to test, Utility = (20 × 0.10) − 0.5 = +1.5 ms (KEEP!). If savings drop to 2 ms → (2 × 0.10) − 0.5 = −0.3 ms (EVICT!).",
      ],
      comparisonTable: {
        headers: ["Aspect", "PRODIGY", "SOAR (Chunking)"],
        rows: [
          ["Planning Style", "Means–ends analysis with subgoals", "Universal subgoaling across problem spaces"],
          ["Learned Control Rules", "SELECT, REJECT, PREFER rules", "Production 'chunks' compiled from impasses"],
          ["Utility Management", "Tracks Utility = Savings×Freq − MatchCost", "Keeps chunks compact via impasse abstraction"],
        ],
      },
      applicationsAndLimits: [
        "Limitations: In vast combinatorial games (e.g., Chess), the number of distinct control rules needed is intractable, and proving WHY a move is optimal across full game depth may be infeasible.",
        "Remedies: Lazy/incremental explanation, approximate domain theories, and hybridizing with inductive or reinforcement learning.",
      ],
    },
  },
  {
    id: "BAI702-M2-INDUCTIVE-ANALYTICAL",
    module: 2,
    topic: "Inductive vs. Analytical Learning & Combining with Prior Knowledge (KBANN / EBNN / FOCL)",
    question:
      "Compare Inductive Learning, Analytical Learning, and Inductive–Analytical Learning, and explain the three methods for using prior knowledge to alter inductive search (KBANN, TangentProp/EBNN, FOCL).",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(c)"], marks: 4 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "2-of-4",
    whyImportant:
      "Direct 4M question in Dec 25/Jan 26 Q4(c), part of Dec 24 Q4(b), AND Video Q2.6.",
    textbookSource: {
      pdfName: "BAI702-module-2-textbook.pdf",
      pdfPage: "29–33",
      sectionLabel: "Sec 11.1.1 Inductive and Analytical Learning Problems & Ch. 12 Overview",
    },
    crashBullets: [
      "Inductive Learning: Fits empirical regularities across many training examples (needs no theory, handles noise, needs lots of data).",
      "Analytical Learning (EBL): Deductively explains 1 positive example using a perfect domain theory B (needs tiny data, fails if B is flawed).",
      "Method 1 (Initial Hypothesis): KBANN initializes neural network topology & weights from domain theory rules, then refines with Backpropagation.",
      "Method 2 (Altered Search Objective): TangentProp & EBNN add domain-theory derivative error terms to the neural loss function.",
      "Method 3 (Altered Search Operators): FOCL extends FOIL by adding multi-literal specializations suggested by an imperfect domain theory.",
    ],
    fullAnswer: {
      definition:
        "Inductive learning generalizes statistically from many empirical examples without background rules, whereas analytical learning (EBL) generalizes deductively from a single example using a perfect domain theory B. Hybrid Inductive–Analytical methods combine both—using imperfect prior knowledge B to guide hypothesis search while letting empirical data D correct errors in B.",
      workingSteps: [
        "1. Inductive vs. Analytical Learning Formulation:\n• Inductive Learning Goal: Given instance space X, hypothesis space H, and examples D = {⟨xᵢ, f(xᵢ)⟩}, find h ∈ H minimizing error over D (empirical justification; assumes statistical correlation generalizes).\n• Analytical Learning Goal: Given D AND domain theory B, find h ∈ H satisfying BOTH (∀⟨xᵢ, f(xᵢ)⟩ ∈ D) (h ∧ xᵢ) ⊢ f(xᵢ) AND B ⊢ h (deductive justification).\n• Why Combine Them: Real-world domain theories are usually approximate/incomplete (B may err), while real-world datasets are scarce/expensive. Combining them gives high accuracy with limited data AND robustness to imperfect theories.",
        "2. Three Methods of Using Prior Knowledge to Alter Inductive Search (Dec 25/Jan 26 Q4c):\n• Method 1 — Derive the Initial Hypothesis (KBANN — Knowledge-Based Artificial Neural Networks):\n  – How it works: Translates domain theory Horn clauses into an initial neural network architecture (AND/OR rules become sigmoid units with fixed positive/negative weights), then runs standard Backpropagation on empirical training examples D.\n  – Effect: Starts search near a good solution so Backprop converges faster with far fewer samples and can override wrong rules in B.\n• Method 2 — Alter the Search Objective / Error Function (TangentProp & EBNN):\n  – How it works: Modifies the training loss function E(w) by adding a regularization penalty measuring discrepancy with prior-knowledge derivatives (TangentProp enforces geometric invariances like small rotations; EBNN uses domain-theory-derived target slopes ∂f/∂x).\n  – Effect: Forces the learned function to match both observed values AND known domain sensitivities.\n• Method 3 — Augment Available Search Operators (FOCL — First-Order Combined Learner):\n  – How it works: Extends FOIL's single-literal specialization loop by ALSO generating multi-literal operational clauses derived by unfolding an imperfect domain theory B, scoring all candidates with FOIL-Gain.\n  – Effect: Allows the learner to jump multiple search steps in one move when B is helpful, or ignore B's rules whenever empirical data scores higher.",
      ],
      comparisonTable: {
        headers: ["Criterion", "Pure Inductive Learning", "Pure Analytical Learning (EBL)", "Inductive–Analytical (KBANN / EBNN / FOCL)"],
        rows: [
          ["Primary Input", "Many empirical examples D", "Domain theory B + 1 example", "Imperfect domain theory B + training data D"],
          ["Justification", "Statistical correlation over D", "Deductive proof from axioms B", "Empirical fit guided by prior theory"],
          ["Strengths", "Needs no theory; tolerates noise", "Learns from 1 example; drops noise attrs", "Fewer examples than induction; tolerates flawed B"],
          ["Limitations", "Data-hungry; misled by spurious features", "Fails if B is incomplete or wrong", "More complex architecture / tuning"],
          ["Example Systems", "ID3, Find-S, Backprop Neural Nets", "PROLOG-EBG, PRODIGY, SOAR", "KBANN, TangentProp, EBNN, FOCL"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Notice Dec 25/Jan 26 Q4(c) explicitly asks for 'three different methods for using prior knowledge to alter the search performed by purely inductive methods' — name all three cleanly (KBANN, TangentProp/EBNN, FOCL)!",
      ],
    },
  },
];
