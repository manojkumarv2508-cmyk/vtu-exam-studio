import { QuestionItem } from "@/types/study";

export const BAI702_M3_M5_QUESTIONS: QuestionItem[] = [
  {
    id: "BAI702-M3-ADABOOST-STUMP",
    module: 3,
    topic: "AdaBoost Algorithm, Exponential Loss Derivation & Decision Stumping",
    question:
      "What is AdaBoost? Explain the working method of AdaBoost with all equations, exponential loss derivation, Decision Stumping, and a worked numerical example.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q5(a)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(a)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q5(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q5(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 papers (5/5 frequency) + Video Q3.1 + IPCC Lab 3!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q3.1. Guaranteed Module 3 anchor topic covering AdaBoost re-weighting, α_t derivation, Decision Stumps, and worked trace.",
    diagramId: "adaboost-flow",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "2–7",
      sectionLabel: "Sec 13.1 Boosting, 13.1.1 AdaBoost & 13.1.2 Stumping",
      figureLabel: "Fig. 13.2 Re-weighting Misclassified Samples in AdaBoost (Page 3)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-3-1-adaboost.png",
      figureLabel: "Figure 3.1: AdaBoost Convergence — Combining Weak Decision Stumps Drives Error Down",
      videoPage: "Page 10 (Q3.1)",
    },
    crashFormula: "ε_t = Σ wᵢ I(h_t(xᵢ)≠yᵢ)  |  α_t = ½ ln((1−ε_t)/ε_t)  |  H(x) = sign(Σ α_t h_t(x))",
    crashBullets: [
      "AdaBoost (Adaptive Boosting): Sequentially trains weak learners (typically Decision Stumps—1-split depth-1 trees with error < 0.5) on re-weighted data.",
      "Sample Weight Update: wᵢ^(t+1) = wᵢ^(t) · exp(−α_t yᵢ h_t(xᵢ)) / Z_t → misclassified samples get multiplied by e^(+α_t) (heavier), correct ones by e^(−α_t) (lighter).",
      "Learner Vote Power: α_t = ½ ln((1 − ε_t)/ε_t) — derived by minimizing exponential loss E = Σ exp(−yᵢ F_t(xᵢ)).",
      "Training Error Bound: Error ≤ Π_t 2√(ε_t(1 − ε_t)), decaying exponentially whenever every weak learner beats random guessing (ε_t < 0.5).",
      "Decision Stumping: Single-feature threshold classifier h(x) = +1 if x_j < θ else −1 chosen to minimize weighted error Σ wᵢ I(h(xᵢ) ≠ yᵢ).",
    ],
    fullAnswer: {
      definition:
        "AdaBoost (Adaptive Boosting, Freund & Schapire) is a sequential ensemble algorithm that combines many weak learners (models slightly better than random guessing, typically 1-level Decision Stumps) into a single strong classifier. Each new weak learner concentrates on the training samples misclassified by previous rounds by exponentially increasing their sample weights.",
      workingSteps: [
        "1. AdaBoost Algorithm (Binary Labels yᵢ ∈ {−1, +1}):\n• Step 1 (Initialize Weights): Set uniform weights wᵢ^(1) = 1/N for i = 1, …, N.\n• Step 2 (Boosting Rounds t = 1, …, T):\n  a) Train weak classifier h_t(x) ∈ {−1, +1} on training data weighted by w^(t).\n  b) Compute weighted classification error:\n     ε_t = Σᵢ₌₁ᴺ wᵢ^(t) · I(h_t(xᵢ) ≠ yᵢ).  (Stop if ε_t = 0 or ε_t ≥ 0.5.)\n  c) Compute learner voting weight:\n     α_t = ½ ln( (1 − ε_t) / ε_t ).\n  d) Update and normalize sample weights:\n     wᵢ^(t+1) = [ wᵢ^(t) · exp(−α_t · yᵢ · h_t(xᵢ)) ] / Z_t,   where Z_t = Σⱼ wⱼ^(t) exp(−α_t yⱼ h_t(xⱼ)).\n• Step 3 (Final Ensemble Prediction):\n  H(x) = sign( Σ_{t=1}^T α_t · h_t(x) ).",
        "2. Derivation of α_t via Exponential Loss (Makeup Q5a):\n• AdaBoost greedily minimizes exponential loss E = Σᵢ exp(−yᵢ F_t(xᵢ)) with F_t = F_{t−1} + α h_t.\n• Letting wᵢ ∝ exp(−yᵢ F_{t−1}(xᵢ)), E splits into correctly classified (1 − ε_t) and misclassified (ε_t) fractions:\n  E ∝ (1 − ε_t) e^(−α) + ε_t e^(+α).\n• Differentiate w.r.t. α and set to zero:\n  dE/dα = −(1 − ε_t) e^(−α) + ε_t e^(+α) = 0  ⇒  e^(2α) = (1 − ε_t)/ε_t  ⇒  α_t = ½ ln((1 − ε_t)/ε_t).\n  (Note: Marsland's textbook scales α_t = ln((1−ε_t)/ε_t) and multiplies only misclassified samples by e^(α_t); after normalization Z_t, both forms produce identical weights.)",
        "3. Decision Stumping (Dec 24/Jan 25 Q5a):\n• A Decision Stump is a 1-level (depth-1) decision tree making a single split on one feature j at threshold θ: h(x) = +1 if x_j < θ else −1.\n• Working: Scan every feature j and candidate midpoint θ between sorted values; compute weighted error Σ wᵢ I(h(xᵢ) ≠ yᵢ); pick (j*, θ*) with lowest weighted error.\n• Why Stumps Fit AdaBoost: A single stump has high bias (linear threshold), but combining dozens of stumps produces complex non-linear boundaries.",
        "4. Worked Numerical Trace (6-Point 1D Example & 5-Point Weight Shift):\n• 5-Point Shift: Weights [0.2, 0.2, 0.2, 0.2, 0.2]; h₁ misclassifies 1 point ⇒ ε₁ = 0.2, α₁ = ½ ln(0.8/0.2) = 0.693. Unnormalized: correct × e^(−0.693) = 0.5 → 0.1 each; wrong × e^(0.693) = 2 → 0.4. Sum Z₁ = 0.8. Normalized: [0.125, 0.125, 0.125, 0.125, 0.50] — the hard point now carries 50% weight!\n• 3-Round Stump Trace (x = 1,2,3,4,5,6 with labels +,+,−,−,+,+):\n  – Round 1: Stump x < 2.5 misclassifies {5, 6} ⇒ ε₁ = 2/6 = 1/3, α₁ = 0.347. Normalized weights: [1/8, 1/8, 1/8, 1/8, 1/4, 1/4].\n  – Round 2: Stump x > 4.5 misclassifies {1, 2} ⇒ ε₂ = 1/4, α₂ = 0.549. Normalized weights: [1/4, 1/4, 1/12, 1/12, 1/6, 1/6].\n  – Round 3: Stump 'always +1' misclassifies {3, 4} ⇒ ε₃ = 1/6, α₃ = 0.805.\n  – Combined Score F(x) = 0.347 h₁ + 0.549 h₂ + 0.805 h₃: x∈{1,2} → +0.602 (+); x∈{3,4} → −0.091 (−); x∈{5,6} → +1.007 (+). Zero training error!",
      ],
      mathOrCode: `# Lab 3: AdaBoost with scikit-learn
from sklearn.ensemble import AdaBoostClassifier
ada = AdaBoostClassifier(n_estimators=50, random_state=42)
ada.fit(X_train, y_train)
print("AdaBoost Test Accuracy:", ada.score(X_test, y_test))`,
      applicationsAndLimits: [
        "How It Improves Classification: (1) Focuses successively on hard boundary samples, (2) Reduces bias by combining weak linear stumps into non-linear boundaries, (3) Training error drops exponentially: error ≤ Π_t 2√(ε_t(1−ε_t)), (4) Increases margin to resist overfitting on clean data.",
        "Weaknesses: Sensitive to noisy labels and outliers (whose weights grow exponentially each round) and strictly sequential (cannot train rounds in parallel).",
      ],
    },
  },
  {
    id: "BAI702-M3-BAGGING-RF",
    module: 3,
    topic: "Bagging, Subagging & Random Forests (OOB Error & Variance Reduction)",
    question:
      "Explain Bagging and Subagging, outline the Random Forest training algorithm with Gini impurity and Out-of-Bag (OOB) error, and prove how Random Forests reduce ensemble variance.",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q5(b)", "Q6(a)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(b)"], marks: 4 },
      { exam: "June / July 2026", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q5(b)", "Q6(b)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 papers (twice in Jun/Jul 25 and Makeup 26) + Video Q3.2 + Lab 3!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q3.2. Combines Bagging vs. Subagging, Random Forest feature subspacing (m ≈ √d), variance proof ρσ² + (1−ρ)σ²/B, and OOB (~36.8%) error.",
    diagramId: "random-forest",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "7–11",
      sectionLabel: "Sec 13.2 Bagging, 13.2.1 Subagging & 13.3 Random Forests",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-3-2-random-forest.png",
      figureLabel: "Figure 3.2: Random Forest Architecture Combining Bagging with Random Feature Subspacing",
      videoPage: "Page 10 (Q3.2)",
    },
    crashFormula: "Var(mean) = ρσ² + ((1 − ρ)/B)σ²   |   OOB fraction = (1 − 1/N)^N ≈ e⁻¹ ≈ 36.8%",
    crashBullets: [
      "Bagging (Bootstrap Aggregating): Trains B parallel models on bootstrap samples of size N drawn WITH replacement (~63.2% unique samples; ~36.8% Out-of-Bag).",
      "Subagging (Subsample Aggregating): Trains each model on a random subsample of size m < N (often m = N/2) drawn WITHOUT replacement — faster, zero duplicates.",
      "Random Forest Enhancement: Adds a SECOND layer of randomness — at each tree split, consider only m random features (m ≈ √d classification, d/3 regression) instead of all d.",
      "Why It Improves Accuracy: Plain bagged trees are correlated (same strong predictor dominates every root). Random feature selection lowers pairwise correlation ρ, slashing ensemble variance ρσ² + (1−ρ)σ²/B.",
      "Out-of-Bag (OOB) Validation: Each point is tested using the ~36.8% of trees that never saw it during bootstrap sampling — free built-in validation!",
    ],
    fullAnswer: {
      definition:
        "Bagging (Bootstrap Aggregating) reduces prediction variance by training B parallel base learners on bootstrap resamples of the dataset and combining them via voting or averaging. Random Forests enhance bagging by restricting each tree split to a random subset of m features (m ≈ √d), decorrelating trees to achieve dramatically lower variance without increasing bias.",
      workingSteps: [
        "1. Bagging vs. Subagging (June/July 2025 Q5b & June/July 2026 Q6a):\n• Bagging: Draws B bootstrap samples Z₁…Z_B of size N WITH replacement from D. Because sampling is with replacement, the probability an item is omitted from Z_b is (1 − 1/N)^N → e⁻¹ ≈ 0.368 (36.8% Out-of-Bag, 63.2% unique).\n• Subagging (Subsample Aggregating): Draws B random subsamples of size m < N (commonly m = N/2) WITHOUT replacement and averages f̂_sub(x) = (1/B) Σ_{b=1}^B f̂_b(x).\n• Advantages of Subagging over Bagging: (1) Faster training (~half the data per tree for m = N/2); (2) No duplicate examples, avoiding distortion in duplicate-sensitive estimators like k-NN or kernel smoothers; (3) Comparable accuracy with simpler theoretical guarantees (U-statistics); (4) Scales cleanly to massive distributed datasets.",
        "2. Random Forest Training Algorithm (All 5 Papers):\n• Step 1: Choose hyper-parameters: number of trees B, random feature count per split m (m ≈ √d for classification, d/3 for regression), and stopping criteria (trees are grown deep and UNPRUNED).\n• Step 2: For b = 1, …, B:\n  a) Draw a bootstrap sample Z_b of size N with replacement.\n  b) Grow decision tree T_b on Z_b: at EVERY internal node, randomly select m of the d features; compute best split among ONLY those m features using Gini impurity G = 1 − Σ_k p_k² (or Information Gain); split and recurse.\n• Step 3 (Prediction):\n  – Classification: ŷ = majority_vote{ T_1(x), …, T_B(x) }.\n  – Regression: ŷ = (1/B) Σ_{b=1}^B T_b(x).\n• Step 4 (OOB Error & Feature Importance): Evaluate each sample xᵢ using only trees b where xᵢ ∉ Z_b (~36.8% of trees) to obtain an unbiased Out-of-Bag error estimate without a separate validation split.",
        "3. Mathematical Proof of Variance Reduction & Majority Vote Gain (Makeup Q6b):\n• Variance of Correlated Average: Suppose B identically distributed trees each have variance σ² and average pairwise correlation ρ:\n  Var( (1/B) Σ_{b=1}^B T_b ) = (1/B²)[ Bσ² + B(B − 1)ρσ² ] = ρσ² + ((1 − ρ)/B)σ².\n  As B grows large, the second term ((1−ρ)/B)σ² → 0, leaving ρσ² as the variance floor. Plain bagging leaves ρ relatively high because strong features dominate every tree's root. Random feature subspacing directly shrinks ρ, breaking the variance floor!\n• Condorcet Majority Vote Gain: If B independent trees each have error p < 0.5, ensemble error is Σ_{k=⌊B/2⌋+1}^B C(B,k) p^k (1−p)^(B−k). For B = 25 and p = 0.35, ensemble error plunges to 0.060 (6%).\n• Split Gini Numerical Example: Node has 10 samples (6 Yes, 4 No): G_parent = 1 − (0.6² + 0.4²) = 0.48. Split yields Left (5 Yes, 1 No: G_L = 1 − (5/6)² − (1/6)² = 0.278) and Right (1 Yes, 3 No: G_R = 1 − (1/4)² − (3/4)² = 0.375). Weighted gain ΔG = 0.48 − (0.6×0.278 + 0.4×0.375) = 0.163.",
      ],
      comparisonTable: {
        headers: ["Aspect", "Bagging", "Subagging", "Random Forest"],
        rows: [
          ["Sampling", "With replacement, size N (~63.2% unique)", "Without replacement, size m < N (e.g. N/2)", "Bootstrap size N + random m features/split"],
          ["Duplicates", "Contains repeated samples", "Zero duplicates", "Bootstrap repeats, decorrelated by features"],
          ["Tree Correlation ρ", "Moderate/High (strong root dominates)", "Moderate", "Low (feature randomness decorrelates trees)"],
          ["Training Cost", "Higher (full N per model)", "Lower (smaller m per model)", "Fast & fully parallel across B trees"],
        ],
      },
      applicationsAndLimits: [
        "Benefits of Random Forest: High accuracy without overfitting as B grows; handles high-dimensional mixed features without scaling; built-in OOB error & feature importance; robust to noise and outliers; parallelizable.",
        "Drawbacks: Less interpretable than a single decision tree and higher memory/inference latency when B is very large.",
      ],
    },
  },
  {
    id: "BAI702-M3-COMPARE-ENSEMBLE",
    module: 3,
    topic: "Compare Bagging, Boosting (AdaBoost) & Random Forests",
    question:
      "Compare Bagging, Boosting (AdaBoost), and Random Forests across training mode, base learners, bias/variance reduction, noise sensitivity, and error estimation.",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2026", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q6(a)"], marks: 6 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "2-of-4",
    whyImportant:
      "Direct comparison in June/July 2026 Q6(a-ii) + Video Q3.3 (Comparison Table on Page 11).",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "9–11",
      sectionLabel: "Sec 13.3.1 Comparison with Boosting",
    },
    crashBullets: [
      "Training Mode: Bagging & Random Forests train models in PARALLEL independently; Boosting (AdaBoost) trains SEQUENTIALLY where round t depends on t−1.",
      "Base Learners: Bagging/RF use strong, deep, unpruned trees (low bias, high variance); AdaBoost uses weak learners like 1-level stumps (high bias, low variance).",
      "Main Effect: Bagging & RF primarily reduce VARIANCE (RF reduces ρ even further via m ≈ √d); AdaBoost primarily reduces BIAS (and variance).",
      "Noise Sensitivity: Random Forests are robust to label noise & outliers; AdaBoost is sensitive because misclassified noisy points gain exponential weight.",
      "Aggregation: Bagging/RF use equal-weight voting/averaging; AdaBoost uses performance-weighted voting α_t = ½ ln((1−ε_t)/ε_t).",
    ],
    fullAnswer: {
      definition:
        "Bagging, Random Forests, and Boosting (AdaBoost) are the three pillars of ensemble learning, differing fundamentally in whether base models are trained independently in parallel or adaptively in sequence, whether they target variance or bias reduction, and how they react to noisy labels.",
      workingSteps: [
        "1. Parallel Variance Reducers (Bagging & Random Forests):\n• Sampling & Features: Bagging draws bootstrap resamples of size N with replacement and uses all d features per split. Random Forest adds random feature subspacing (m ≈ √d features per split) to decorrelate trees.\n• Base Learner Profile: Deep, unpruned decision trees—each individual tree has low bias but very high variance.\n• Effect & Parallelism: Averaging decorrelated trees slashes variance ρσ² + (1−ρ)σ²/B without overfitting as B grows, and every tree can be trained on separate CPU cores.",
        "2. Sequential Bias Reducer (AdaBoost):\n• Re-weighting & Dependency: Trains weak learners (usually depth-1 decision stumps) sequentially; round t uses sample weights w^(t) updated from round t−1's errors.\n• Base Learner Profile: High-bias, low-variance weak learners (error slightly below 0.5).\n• Effect & Vulnerability: Sequential focus on mistakes drives training bias down exponentially, yet noisy outliers receive exploding weights and degrade generalization.",
      ],
      comparisonTable: {
        headers: ["Feature", "Bagging", "Random Forests", "Boosting (AdaBoost)"],
        rows: [
          ["Training Mode", "Parallel & independent", "Parallel & independent", "Sequential (round t depends on t−1)"],
          ["Base Learners", "Full unpruned trees (low bias, high var)", "Full trees + random feature subset m", "Weak learners / decision stumps (high bias)"],
          ["Training Data", "Bootstrap samples, equal point weights", "Bootstrap samples, equal point weights", "Full data with adaptive sample weights wᵢ"],
          ["Feature Selection", "All d features at every split", "Random m ≈ √d features at every split", "All d features (typically 1 best split)"],
          ["Primary Effect", "Reduces Variance", "Reduces Variance even further (lowers ρ)", "Reduces Bias (and some variance)"],
          ["Noise & Outliers", "Robust to label noise", "Very robust & rarely overfits as B grows", "Sensitive to noisy labels / outliers"],
          ["Aggregation", "Equal-weight vote / average", "Equal-weight vote / average", "Weighted vote α_t = ½ ln((1−ε_t)/ε_t)"],
          ["Error Estimate", "Out-of-Bag (OOB) estimate", "Built-in OOB (~36.8% left out)", "Requires held-out validation / CV"],
        ],
      },
      applicationsAndLimits: [
        "Rule of Thumb: Choose Random Forest first on noisy tabular datasets or parallel compute; choose Boosting (AdaBoost / Gradient Boosting) on cleaner data where minimizing bias yields peak accuracy.",
      ],
    },
  },
  {
    id: "BAI702-M3-COMBINE-MOE",
    module: 3,
    topic: "Combining Classifiers (Voting, Averaging, Stacking) & Mixture of Experts (HME)",
    question:
      "Explain why combining multiple classifiers improves performance and compare combination methods (Majority Voting, Weighted Voting, Averaging, Stacking). Also explain the Mixture of Experts and Hierarchical Mixture of Experts algorithms.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q6(a)", "Q6(c)"], marks: 6 },
      { exam: "June / July 2026", questionNumbers: ["Q5(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked TWICE in Dec 25/Jan 26 (Q6a + Q6c) + 10M in Dec 24 & Jun/Jul 26 + Video Q3.4!",
    priority: "3-of-4",
    whyImportant:
      "3/5 VTU frequency + Video Q3.4. Covers Dietterich's 3 reasons, Condorcet voting curve, all combination rules, and Mixture of Experts (EM + Softmax Gating).",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "11–14",
      sectionLabel: "Sec 13.4 Different Ways to Combine Classifiers & Mixture of Experts",
      figureLabel: "Fig. 13.5 Hierarchical Mixture of Experts Network (Page 12)",
    },
    crashFormula: "y(x) = Σᵢ gᵢ(x)·yᵢ(x)   |   gᵢ(x) = exp(vᵢᵀx) / Σⱼ exp(vⱼᵀx)",
    crashBullets: [
      "Two Requirements for Ensemble Gain: Base classifiers must be (1) Accurate (p > 0.5) and (2) Diverse (make uncorrelated errors).",
      "Dietterich's 3 Reasons Ensembles Win: Statistical (averaging avoids picking a single wrong hypothesis), Computational (avoids local search traps), Representational (expands expressible functions).",
      "Combination Rules: Majority (Hard) Voting, Weighted Voting (α_t), Probability Averaging (Soft Voting / Sum Rule), Product Rule, Stacking (meta-learner), and Mixture of Experts (input-dependent gating).",
      "Mixture of Experts (MoE): Divide-and-conquer—K expert networks specialize on input regions while a Softmax gating network gᵢ(x) weights their outputs.",
      "MoE EM Training: E-step computes posterior responsibilities hᵢ; M-step updates experts weighted by hᵢ and gating weights via Δvᵢ ∝ (hᵢ − gᵢ)x.",
    ],
    fullAnswer: {
      definition:
        "Combining multiple diverse classifiers improves generalization whenever individual models make uncorrelated errors. Combination strategies range from static voting and probability averaging to learned meta-combiners (Stacking) and input-conditioned Mixture of Experts (MoE), where a gating network routes each input to specialized sub-models.",
      workingSteps: [
        "1. Why Combining Classifiers Improves Performance (Dec 25/Jan 26 Q6a & Jun/Jul 26 Q5b):\n• Condorcet Jury / Majority Vote Theorem: If T independent classifiers each have accuracy p > 0.5, the majority-vote accuracy is Σ_{k > T/2} C(T,k) p^k (1−p)^(T−k). For T = 21: if p = 0.6 → ensemble reaches 0.83; if p = 0.7 → ensemble reaches 0.97! (Note: if p < 0.5, voting worsens accuracy.)\n• Variance Reduction: Averaging B correlated models with variance σ² and pairwise correlation ρ gives variance ρσ² + (1−ρ)σ²/B.\n• Dietterich's Three Fundamental Reasons: (1) Statistical (limited data leaves multiple equally good hypotheses; averaging reduces risk of picking a bad one), (2) Computational (local optimization gets trapped in local minima; multiple runs cover the space), (3) Representational (a weighted combination can express decision boundaries outside any single model's H).",
        "2. Effectiveness of Classifier Combination Rules:\n• Majority (Plurality) Voting: Each classifier casts 1 vote; class with most votes wins. Simple and effective for independent, equally accurate models.\n• Weighted Majority Voting: Weights each model's vote by reliability (e.g., α_t in AdaBoost); superior when member accuracies differ.\n• Sum Rule / Probability Averaging (Soft Voting): Averages posterior probabilities P(C_k | x) across models before argmax. Most robust when probability estimates are noisy.\n• Product Rule: Multiplies posteriors; theoretically optimal under conditional feature independence, but catastrophic if one classifier outputs 0.\n• Max / Min / Median Rules: Median resists outlier probability spikes; Max/Min are noise-sensitive.\n• Stacking (Stacked Generalization): Trains a Level-1 meta-learner (e.g., Logistic Regression) on out-of-fold predictions of diverse Level-0 models (SVM, RF, MLP).",
        "3. Mixture of Experts (MoE) Algorithm (Jacobs & Jordan, Dec 24 Q6a & Dec 25 Q6c):\n• Architecture: K expert networks yᵢ = fᵢ(x; wᵢ) specialize on different regions of input space, combined by a Softmax gating network:\n  y(x) = Σᵢ₌₁ᴷ gᵢ(x) · yᵢ(x),   where   gᵢ(x) = exp(vᵢᵀx) / Σⱼ exp(vⱼᵀx),  Σ gᵢ = 1, gᵢ ≥ 0.\n• Step-by-Step EM / Gradient Algorithm:\n  1) Choose K experts and initialize expert weights wᵢ and gating parameters vᵢ randomly.\n  2) Forward Pass: Compute expert outputs yᵢ(x) and gating proportions gᵢ(x); combine y = Σ gᵢ yᵢ.\n  3) E-Step (Responsibilities): Compute posterior probability that expert i generated target t:\n     hᵢ = [ gᵢ · P(t | x, wᵢ) ] / [ Σⱼ gⱼ · P(t | x, wⱼ) ].\n  4) M-Step (Weighted Update): Update each expert by responsibility-weighted regression Δwᵢ ∝ hᵢ (t − yᵢ) ∂yᵢ/∂wᵢ, and update the gating network by Δvᵢ ∝ (hᵢ − gᵢ) x.\n  5) Repeat Steps 2–4 until log-likelihood log Σ gᵢ P(t | x, wᵢ) converges; competition forces experts to specialize on separate regions.",
        "4. Hierarchical Mixture of Experts (HME) & Applications:\n• Structure: Arranges gating networks and experts in a tree (a soft decision tree trained via EM). Top-level gate gᵢ splits input among groups; second-level gates g_{j|i} split among leaf experts: y = Σᵢ gᵢ Σⱼ g_{j|i} y_{ij}.\n• Applications: Speech & handwriting recognition (different experts for accents/styles), robot inverse kinematics (multi-valued mappings), financial regime forecasting, and heterogeneous medical diagnosis.",
      ],
      comparisonTable: {
        headers: ["Combination Method", "How Outputs Combine", "Best Use Case / Limitation"],
        rows: [
          ["Majority Voting", "1 vote per model; mode class wins", "Equal-quality diverse models (hard labels)"],
          ["Weighted Voting", "Votes scaled by accuracy α_t", "Models of unequal quality (e.g., AdaBoost)"],
          ["Probability Averaging", "Mean of posterior probabilities", "Most noise-robust soft combiner"],
          ["Product Rule", "Product of posteriors", "Independent views; brittle if any P ≈ 0"],
          ["Stacking", "Meta-learner trained on base predictions", "Heterogeneous models (SVM + RF + MLP); needs CV"],
          ["Mixture of Experts", "Input-dependent Softmax gating gᵢ(x)", "Non-stationary / multi-regime input spaces"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Make sure you include BOTH Dietterich's 3 reasons + Condorcet numbers (T=21, p=0.6→0.83) for classifier combination AND the E-step/M-step equations (hᵢ, Δwᵢ, Δvᵢ) for Mixture of Experts!",
      ],
    },
  },
  {
    id: "BAI702-M3-KMEANS",
    module: 3,
    topic: "k-Means Clustering, WCSS Derivation, Noise/Outliers & Iris Python Code",
    question:
      "Explain the k-Means clustering algorithm step-by-step with its WCSS objective, worked numerical example, noise/outlier/normalization remedies, and Iris clustering Python code.",
    marksRange: "5–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(a)", "Q6(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q5(c)", "Q6(b)"], marks: 9 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(c)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q6(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q6(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (twice in Dec 24 and Jun/Jul 25) + Video Q3.5 + Lab 4!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q3.5 + IPCC Lab 4. Guaranteed Module 3 clustering question including WCSS derivation, worked numericals, outlier remedies, and Iris Python code.",
    diagramId: "kmeans-clusters",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "15–18",
      sectionLabel: "Sec 14.1 The k-Means Algorithm & 14.1.1 Dealing with Noise",
      figureLabel: "Fig. 14.1 Two-Dimensional Clustering via k-Means (Page 17)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-3-3-kmeans.png",
      figureLabel: "Figure 3.3: k-Means Partitioning (k=3) Showing Cluster Assignments and Final Centroids",
      videoPage: "Page 12 (Q3.5)",
    },
    crashFormula: "J = Σₖ Σ_(xᵢ ∈ Cₖ) ||xᵢ − μₖ||²   |   μₖ = (1/|Cₖ|) Σ_(xᵢ ∈ Cₖ) xᵢ",
    crashBullets: [
      "Objective (WCSS / Inertia): Minimize J = Σ_{k=1}^K Σ_{xᵢ ∈ C_k} ||xᵢ − μ_k||² across K clusters.",
      "4 Steps: (1) Choose K & initialize centroids (K-means++), (2) Assignment: cᵢ = argmin_k ||xᵢ − μ_k||², (3) Update: μ_k = mean(C_k), (4) Repeat until assignments stop changing.",
      "Noise & Outliers: Squared Euclidean distance lets faraway outliers drag centroids badly. Remedies: K-Medoids (PAM), Trimmed K-Means, outlier removal (IQR/z-score/LOF), DBSCAN, or extra noise cluster.",
      "Normalization: Features with large numeric ranges (e.g., Salary vs Age) dominate Euclidean distance—always apply z-score or Min-Max scaling first!",
      "Complexity & Choice of K: O(N·K·d·iterations); choose K via Elbow plot or Silhouette score; use K-means++ with multiple restarts.",
    ],
    fullAnswer: {
      definition:
        "k-Means is an unsupervised, partitional clustering algorithm that divides N unlabeled data points into K disjoint clusters, representing each cluster C_k by its centroid (mean) μ_k so as to minimize the Within-Cluster Sum of Squares (WCSS / Inertia) J = Σ_{k=1}^K Σ_{n=1}^N r_{nk} ||x_n − μ_k||².",
      workingSteps: [
        "1. Step-by-Step k-Means Algorithm & Update Derivation:\n• Step 1 (Initialize): Choose K and initialize K centroids μ₁, …, μ_K (randomly or via k-means++ spread initialization).\n• Step 2 (Assignment Step): Assign each point x_n to its nearest centroid (setting r_{nk} = 1 if k = argmin_j ||x_n − μ_j||², else 0).\n• Step 3 (Update Step): Recompute each centroid by minimizing J w.r.t. μ_k with assignments fixed:\n  ∂J/∂μ_k = −2 Σ_n r_{nk} (x_n − μ_k) = 0  ⇒  μ_k = (Σ_n r_{nk} x_n) / (Σ_n r_{nk}) = (1/|C_k|) Σ_{x_n ∈ C_k} x_n.\n• Step 4 (Convergence): Repeat Steps 2–3 until cluster assignments no longer change (or ΔJ < ε). Because each step cannot increase J and finite partitions exist, convergence to a local minimum is guaranteed.",
        "2. Worked 2D Numerical Example (Dec 25/Jan 26 & Jun/Jul 26):\n• Data (4 points, K = 2): A(1,1), B(2,1), C(4,3), D(5,4). Initialize μ₁ = A(1,1), μ₂ = D(5,4).\n• Iteration 1 (Distances):\n  – A(1,1): d₁=0, d₂=5 ⇒ C₁;   B(2,1): d₁=1, d₂=4.24 ⇒ C₁;\n  – C(4,3): d₁=3.61, d₂=1.41 ⇒ C₂;   D(5,4): d₁=5, d₂=0 ⇒ C₂.\n  – Clusters: C₁ = {A, B}, C₂ = {C, D}.\n  – Update Centroids: μ₁ = ((1+2)/2, (1+1)/2) = (1.5, 1.0);  μ₂ = ((4+5)/2, (3+4)/2) = (4.5, 3.5).\n• Iteration 2 (Re-assign): A(0.5 vs 4.95 → C₁), B(0.5 vs 3.54 → C₁), C(3.20 vs 0.71 → C₂), D(4.74 vs 0.71 → C₂). Assignments unchanged → CONVERGED! Final WCSS J = (0.25 + 0.25) + (0.5 + 0.5) = 1.5.",
        "3. Dealing with Noise, Outliers & Feature Normalization (Jun/Jul 25 Q6b & Video Q3.5):\n• Why Noise & Outliers Hurt: Because J squares Euclidean distances, a single distant outlier pulls μ_k away from the true cluster core or creates a singleton outlier cluster.\n• Five Practical Remedies:\n  1) Feature Normalization: Standardize features (z-score (x−μ)/σ or Min-Max) beforehand so large-scale attributes (e.g., Salary in ₹) do not swamp small-scale ones (e.g., Age).\n  2) Pre-processing Removal: Filter outliers via z-score, IQR, Mahalanobis distance, or Local Outlier Factor (LOF).\n  3) K-Medoids (PAM) / K-Medians: Replace means with actual median/medoid points, which resist extreme outliers.\n  4) Trimmed K-Means / Noise Cluster: Ignore the farthest α% of points each iteration or dedicate a noise cluster (or switch to DBSCAN).\n  5) Better Initialization & Selection: Run k-means++ with multiple random restarts (lowest J) and pick K using Elbow plot or Silhouette score.",
      ],
      mathOrCode: `# Lab 4 & Dec 2024 Q5(a): Unsupervised K-Means on Iris Dataset (Tested)
import numpy as np
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

X = StandardScaler().fit_transform(load_iris().data)  # normalize 150x4 features (labels ignored)
km = KMeans(n_clusters=3, init="k-means++", n_init=10, random_state=0).fit(X)
print("Centroids:\n", np.round(km.cluster_centers_, 2))
print("Cluster sizes:", np.bincount(km.labels_))
print("WCSS Inertia: %.2f" % km.inertia_)`,
      applicationsAndLimits: [
        "Limitations: Assumes convex, roughly spherical clusters of similar size; sensitive to initial centroids and outliers; K must be fixed in advance.",
        "Complexity: O(N · K · d · I) for N points, K clusters, d dimensions, and I iterations.",
      ],
    },
  },
  {
    id: "BAI702-M3-KMEANS-NN",
    module: 3,
    topic: "k-Means Neural Network, Competitive Learning & Online Weight Update Rule",
    question:
      "What is the k-Means Neural Network? Explain how it integrates k-Means clustering with competitive learning, derive the online weight update rule, and compare batch vs. online k-Means.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q6(c)"], marks: 9 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q6(b)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 5,
    priority: "3-of-4",
    whyImportant:
      "Asked in 3/5 VTU papers (8–10 marks) + Video Q3.6. Bridges Marsland Sec 14.1.2–14.1.4 (k-Means Neural Network, Normalization, Better Update Rule) directly to SOMs.",
    textbookSource: {
      pdfName: "BAI702-module-3-textbook (1).pdf",
      pdfPage: "18–23",
      sectionLabel: "Sec 14.1.2–14.1.6 The k-Means Neural Network & Competitive Learning",
      figureLabel: "Fig. 14.3 Single-Layer Competitive k-Means Network (Page 19)",
    },
    crashFormula: "k* = argmin_k ||x − w_k||²   (or argmax_k w_kᵀx)   |   w_{k*} ← w_{k*} + η (x − w_{k*})",
    crashBullets: [
      "Architecture: Single-layer competitive network—m input nodes fully connected to K prototype output neurons (no hidden layer, no bias), where neuron k's weight vector w_k stores cluster centroid μ_k.",
      "Winner-Takes-All (Assignment): For input x, neuron k computes distance ||x − w_k||² (or dot-product w_kᵀx when vectors are unit-normalized). Only the winning neuron k* fires (1; all others 0).",
      "Online Weight Update Rule: Only the winner steps toward x: w_{k*}^new = w_{k*}^old + η (x − w_{k*}^old), derived via gradient descent on ½||x − w_{k*}||².",
      "Normalization & Unit Hypersphere (Video Q3.6): Normalizing x and w_k to unit length turns Euclidean distance minimization into fast dot-product maximization w_kᵀx.",
      "Dead Neurons Fix & RBF Link: Initialize weights on real training points (or use conscience mechanism) to prevent dead neurons; learned prototypes act as Gaussian centers in RBF networks.",
    ],
    fullAnswer: {
      definition:
        "The k-Means Neural Network (Marsland Sec 14.1.2) is a single-layer unsupervised competitive (winner-take-all) neural network that implements an online, streaming version of k-Means clustering. Its m input nodes connect directly to K output prototype neurons, where each neuron's weight vector w_k represents a cluster centroid.",
      workingSteps: [
        "1. Neural Architecture & Normalization:\n• Structure: m input features (x₁…x_m) fully connected to K output cluster neurons, with NO hidden layers and NO bias terms.\n• Weight Vectors as Centroids: Weight vector w_k = (w_{k1}, …, w_{km}) represents centroid μ_k.\n• Dot-Product Activation & Unit Normalization: Neuron k computes activation a_k = w_kᵀx. Notice ||x − w_k||² = ||x||² + ||w_k||² − 2w_kᵀx. Whenever both inputs and weights are normalized to unit length (lying on the unit hypersphere), minimizing Euclidean distance is mathematically identical to maximizing dot-product activation w_kᵀx!",
        "2. Step-by-Step Competitive Learning Algorithm (Online k-Means):\n• Step 1 (Initialize): Set K weights w₁, …, w_K to small random values or K randomly chosen data points; choose learning rate η (e.g., 0.1, decaying over time).\n• Step 2 (Present Input): Pick a training vector x.\n• Step 3 (Competition / Winner-Takes-All): Compute d_k = ||x − w_k||² (or activation w_kᵀx). Identify winner k* = argmin_k ||x − w_k||²; set output y_{k*} = 1 and all other y_j = 0.\n• Step 4 (Adaptation / Weight Update): Update ONLY the winning neuron's weights toward x:\n  w_{k*} ← w_{k*} + η · (x − w_{k*})\n  (Derived by gradient descent on instantaneous error E = ½||x − w_{k*}||²: −∂E/∂w_{k*} = x − w_{k*}.)\n• Step 5 (Iterate): Repeat for all inputs and epochs while decaying η → 0. With η(t) = 1/n_k, this converges exactly to the running sample mean of the winning cluster!",
        "3. Numerical Example & Dead Neuron Mitigation:\n• Numerical Trace: Suppose winner w_{k*} = (2, 2), input x = (4, 6), η = 0.25.\n  Update: Δw = 0.25 · [(4,6) − (2,2)] = (0.5, 1.0) ⇒ w_{k*}^new = (2.5, 3.0).\n• Dead Neurons Problem: If a neuron is initialized far from all data points, it never wins competition and never updates ('dead neuron'). Remedies: (i) initialize weights at randomly sampled data points, (ii) add a 'conscience' penalty to neurons that win too frequently, or (iii) use leaky learning (update losers slightly).",
      ],
      comparisonTable: {
        headers: ["Aspect", "Batch k-Means", "Online k-Means Neural Network"],
        rows: [
          ["Weight / Centroid Update", "Once per full pass over dataset (mean of C_k)", "Immediately after every single input x"],
          ["Memory & Streaming", "Requires storing entire dataset in memory", "Handles infinite streaming / large data O(1) memory"],
          ["Noise Sensitivity", "Single outlier affects batch mean directly", "Small η averages out individual noisy points"],
          ["Extensions", "k-Medoids, GMM / EM", "Self-Organising Map (SOM) & RBF Network centers"],
        ],
      },
      applicationsAndLimits: [
        "RBF Network Integration: Learned centroids μ_k serve directly as centers of Gaussian Radial Basis Function hidden units φ_k(x) = exp(−||x − μ_k||² / 2σ²), followed by a supervised linear output layer.",
        "Link to Module 4: Adding topological neighbourhood cooperation h_{cj}(t) around winner k* turns the k-Means Neural Network directly into Kohonen's Self-Organising Map (SOM)!",
      ],
    },
  },
  {
    id: "BAI702-M4-VQ-VORONOI",
    module: 4,
    topic: "Vector Quantisation (VQ), Voronoi Tessellation, Compression & Clustering",
    question:
      "What is Vector Quantisation (VQ)? Explain Voronoi tessellation with a neat 2D diagram, codebook learning (LBG / competitive VQ), and how VQ relates to clustering and lossy compression.",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q7(a)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(a)"], marks: 4 },
      { exam: "June / July 2026", questionNumbers: ["Q7(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q7(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) + Video Q4.1!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q4.1. Guaranteed Module 4 opening topic connecting Voronoi cells, LBG codebook design, clustering, and bit-rate compression.",
    diagramId: "vq-voronoi",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "1–3",
      sectionLabel: "Sec 14.2 Vector Quantisation",
      figureLabel: "Fig. 14.5 Voronoi Tessellation of Space (Page 2)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-4-0-vq-voronoi.png",
      figureLabel: "Figure 4.0: Vector Quantisation Partitioning Input Space into Voronoi Cells",
      videoPage: "Page 13 (Q4.1)",
    },
    crashFormula: "q(x) = c_{k*} where k* = argmin_k ||x − c_k||   |   D = (1/N) Σ ||xᵢ − q(xᵢ)||²   |   Rate = (log₂ K)/d",
    crashBullets: [
      "Vector Quantisation (VQ): Maps continuous d-dimensional input vectors x ∈ ℝᵈ onto a finite codebook C = {c₁, …, c_K} of K prototype vectors (codewords).",
      "Voronoi Tessellation: Prototypes partition space into K convex Voronoi cells V_k = { x : ||x − c_k|| ≤ ||x − c_j|| ∀j ≠ k }, bounded by perpendicular bisectors.",
      "Codebook Learning: Minimize mean distortion D = (1/N) Σ ||xᵢ − q(xᵢ)||² via Batch LBG (= k-Means) or Online Winner-Takes-All update c_{k*} ← c_{k*} + η(x − c_{k*}).",
      "Relation to Clustering: Each Voronoi cell is one cluster and each codeword is a cluster centroid (LBG = k-Means; SOM adds topology).",
      "Relation to Compression: Encoder transmits only the log₂ K-bit index of the nearest codeword; Decoder looks up c_{k*} in the shared codebook. Example: 4×4 blocks (d=16), K=256 ⇒ 8 bits/block = 0.5 bpp (16:1 compression!).",
    ],
    fullAnswer: {
      definition:
        "Vector Quantisation (VQ) is an unsupervised lossy data-compression and prototype-learning technique that maps vectors from a continuous (or high-cardinality) space ℝᵈ to a finite codebook C = {c₁, c₂, …, c_K} of K representative prototype vectors (codewords), replacing each input x by its nearest prototype q(x) = argmin_{c ∈ C} ||x − c||.",
      workingSteps: [
        "1. Voronoi Tessellation of Input Space (Dec 24/Jan 25 Q7a & Dec 25/Jan 26 Q7a):\n• Given K prototype vectors c₁, …, c_K in 2D space, every point x is assigned to the closest prototype.\n• The Voronoi Cell V_k owned by prototype c_k is:\n  V_k = { x ∈ ℝᵈ : ||x − c_k|| ≤ ||x − c_j||  for all j ≠ k }.\n• Boundaries between adjacent Voronoi cells are the perpendicular bisectors of the line segments joining neighboring prototypes. Prototype c_k sits at the center of mass of the data inside V_k.",
        "2. Codebook Design (Batch LBG & Online Competitive Learning):\n• Batch Method (Linde–Buzo–Gray / k-Means):\n  1) Initialize K codebook vectors c₁…c_K (randomly or by centroid splitting).\n  2) Assign each training vector xᵢ to its nearest codeword (Voronoi partition).\n  3) Update each codeword c_k to the centroid (mean) of all vectors in V_k.\n  4) Repeat until average quantization distortion D = (1/N) Σᵢ ||xᵢ − q(xᵢ)||² converges.\n• Online Competitive Learning (Learning VQ):\n  For each incoming vector x, find winner c* = argmin_k ||x − c_k|| and update ONLY the winner:\n  c* ← c* + η · (x − c*)  (derived via gradient descent on ½||x − c*||²).\n• Worked Update Check: Prototypes m₁=(1,1), m₂=(5,5), input x=(2, 1.5), η=0.5. Distances: d₁=√(1²+0.5²)=1.12, d₂=4.61 ⇒ m₁ wins! m₁ ← (1,1) + 0.5(1, 0.5) = (1.5, 1.25).",
        "3. Relation to Clustering & Data Compression (June/July 2026 Q7b):\n• Relation to Unsupervised Clustering: VQ and partitional clustering are mathematically equivalent—each Voronoi region V_k is a cluster, each codeword c_k is a cluster prototype, and minimizing distortion D is identical to minimizing k-Means WCSS objective J/N. LVQ adds class labels for supervised classification, while SOM adds topological grid order.\n• Relation to Lossy Compression: Instead of transmitting d high-precision coordinates, the Encoder sends ONLY the integer index k* (requiring log₂ K bits). The Decoder performs a fast table lookup in codebook C to reconstruct x̂ = c_{k*}.\n• Bit-Rate & Rate–Distortion Trade-off: Rate = (log₂ K) / d bits per sample. For example, quantizing 4×4 grayscale image blocks (d = 16 pixels, originally 8 bpp = 128 bits/block) with K = 256 codewords needs only 8 bits/block = 0.5 bits/pixel (16:1 compression!). Larger K lowers distortion D at the cost of higher bit rate.",
      ],
      applicationsAndLimits: [
        "Applications: Image & video coding, CELP speech compression, feature discretization for discrete HMMs, bag-of-visual-words, and modern neural codecs (VQ-VAE).",
        "Exam Tip: Always sketch a 2D Voronoi polygon diagram with star prototypes and perpendicular bisector boundaries, and quote the 16:1 (0.5 bpp) compression example!",
      ],
    },
  },
  {
    id: "BAI702-M4-SOM-ALGO",
    module: 4,
    topic: "Self-Organising Feature Map (SOM / Kohonen) Algorithm & Worked Examples",
    question:
      "Explain the Self-Organising Feature Map (SOM) architecture, its three core processes (Competition, Cooperation, Adaptation), the step-by-step algorithm, and worked examples for 1D, 2D, and 3D inputs.",
    marksRange: "8–12",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q7(b)"], marks: 12 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(b)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q7(b)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) + Video Q4.2 + IPCC Lab 5!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q4.2. The flagship Module 4 neural algorithm with BMU competition, Gaussian neighbourhood cooperation, weight adaptation, and worked numerical traces.",
    diagramId: "som-lattice",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "3–7",
      sectionLabel: "Sec 14.3 The Self-Organising Feature Map & 14.3.1 SOM Algorithm",
      figureLabel: "Fig. 14.6 SOM Network & Fig. 14.7 1D/2D/3D Mapping (Page 3)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-4-1-som.png",
      figureLabel: "Figure 4.1: Self-Organising Feature Map (SOM) Showing Best Matching Unit (BMU) & Neighbourhood",
      videoPage: "Page 14 (Q4.2)",
    },
    crashFormula: "c = argminⱼ ||x − wⱼ||  |  h_{c,j}(t) = exp(−d_{c,j}² / 2σ(t)²)  |  wⱼ ← wⱼ + η(t)h_{c,j}(t)(x − wⱼ)",
    crashBullets: [
      "SOM Purpose (Kohonen): Unsupervised competitive neural network projecting high-dimensional inputs x ∈ ℝᵈ onto a 1D or 2D discrete neuron grid while PRESERVING TOPOLOGY (similar inputs excite neighbouring neurons).",
      "Three Core Processes: (1) Competition — find Best Matching Unit (BMU) c = argminⱼ ||x − wⱼ||; (2) Cooperation — Gaussian neighbourhood h_{c,j}(t) = exp(−||r_c − rⱼ||² / 2σ(t)²); (3) Adaptation — pull BMU and neighbours toward x.",
      "Two Training Phases: Ordering Phase (first ~1000 steps, large η ≈ 0.1–0.9 and wide σ, unfolds map) → Convergence Phase (small η ≈ 0.01 and tight σ, fine-tunes density).",
      "1D/2D/3D Rule: Input vector & weight vector wⱼ ALWAYS share dimension d, whereas the neuron grid rⱼ is typically 1D (line) or 2D (lattice).",
    ],
    fullAnswer: {
      definition:
        "Introduced by Teuvo Kohonen, a Self-Organising Feature Map (SOM) is an unsupervised competitive neural network that maps high-dimensional continuous inputs x ∈ ℝᵈ onto a low-dimensional (usually 1D or 2D) discrete lattice of neurons while preserving topological neighbourhood relationships: nearby inputs in data space excite nearby neurons on the grid.",
      workingSteps: [
        "1. Architecture & Three Core Self-Organizing Processes:\n• Structure: Input vector x ∈ ℝᵈ connects fully to every neuron j arranged at fixed coordinate rⱼ on a 1D or 2D grid. Each neuron j stores a weight vector wⱼ ∈ ℝᵈ.\n• Process 1 — Competition: For each input x, neurons compete by Euclidean distance; the closest neuron is the Best Matching Unit (BMU): c = argminⱼ ||x − wⱼ||.\n• Process 2 — Cooperation: The BMU excites topologically neighbouring neurons on the grid via a symmetric Gaussian (or Mexican-hat) neighbourhood kernel:\n  h_{c,j}(t) = exp( −||r_c − rⱼ||² / (2 σ(t)²) )\n  where ||r_c − rⱼ|| is grid distance (NOT input-space distance!).\n• Process 3 — Adaptation: Both the BMU and its grid neighbours move toward input x:\n  wⱼ(t + 1) = wⱼ(t) + η(t) · h_{c,j}(t) · ( x(t) − wⱼ(t) ).",
        "2. Complete Step-by-Step SOM Algorithm & Two Phases:\n• Step 1 (Initialize): Set weights wⱼ to small random values (or PCA plane / random samples); pick initial learning rate η₀, neighbourhood radius σ₀, and iterations T.\n• Step 2 (Sampling): Pick an input vector x at random from the training set.\n• Step 3 (Competition): Find BMU c = argminⱼ ||x − wⱼ||.\n• Step 4 (Cooperation & Adaptation): Update all weights wⱼ ← wⱼ + η(t) h_{c,j}(t) (x − wⱼ).\n• Step 5 (Decay & Repeat): Exponentially decay η(t) = η₀ e^(−t/τ₁) and σ(t) = σ₀ e^(−t/τ₂) until stabilized.\n• Ordering vs. Convergence Phase: Early Ordering Phase (~1000 steps, large η ≈ 0.1–0.9, wide σ) unfolds the lattice into proper topological order; later Convergence Phase (tiny η ≈ 0.01, σ → 0–1 neighbour) fine-tunes weights to match input density.",
        "3. Worked Numerical Examples for 1D, 2D & 3D Inputs (June/July 2025 Q7b) + 4-Bit Trace:\n• 1-D Input Example (η = 0.5, h_nbr = 0.6): Weights w = (0.2, 0.5, 0.9), input x = 0.6. Distances: |0.6−0.2|=0.4, |0.6−0.5|=0.1 (WINNER w₂), |0.6−0.9|=0.3. Updates: w₂ ← 0.5 + 0.5(0.6−0.5) = 0.55; neighbour w₃ ← 0.9 + 0.5(0.6)(0.6−0.9) = 0.81.\n• 2-D Input Example (η = 0.5): Weights w₁=(0.2,0.8), w₂=(0.9,0.1), w₃=(0.5,0.5), input x=(1, 0). Squared distances: 1.28, 0.02 (WINNER w₂), 0.50. Update: w₂ ← (0.9 + 0.5(0.1), 0.1 + 0.5(−0.1)) = (0.95, 0.05).\n• 3-D Input Example (RGB Color Map, η = 0.5): Weights w₁=(0.8,0.1,0.1), w₂=(0.1,0.9,0.2), w₃=(0.2,0.2,0.9), red input x=(1, 0, 0). Distances²: 0.06 (WINNER w₁), 1.66, 1.49. Update: w₁ ← (0.9, 0.05, 0.05) — similar RGB colors naturally group adjacently on the 2D color grid!\n• 4-Bit Binary Clustering Trace (Makeup Q7b, η=0.6, R=0): Inputs (1,1,0,0), (0,0,0,1), (1,0,0,0), (0,0,1,1) with w₁=(0.2,0.6,0.5,0.9), w₂=(0.8,0.4,0.7,0.3): Ex1 wins unit 2 → (0.92,0.76,0.28,0.12); Ex2 wins unit 1 → (0.08,0.24,0.20,0.96); Ex3 wins unit 2 → (0.968,0.304,0.112,0.048); Ex4 wins unit 1 → (0.032,0.096,0.680,0.984). Unit 1 learns (0,0,*,1) and Unit 2 learns (1,*,0,0)!",
      ],
      mathOrCode: `# Lab 5: Self-Organising Map (SOM) Weight Update Loop (Python)
import numpy as np

def train_som(X, grid_h=5, grid_w=5, epochs=50, lr0=0.5, sigma0=2.0):
    d = X.shape[1]
    weights = np.random.rand(grid_h, grid_w, d)
    for ep in range(epochs):
        lr = lr0 * np.exp(-ep / epochs)
        sigma = sigma0 * np.exp(-ep / (epochs / np.log(max(sigma0, 1.1))))
        for x in X:
            dists = np.linalg.norm(weights - x, axis=-1)
            r_bmu, c_bmu = np.unravel_index(np.argmin(dists), dists.shape)
            for i in range(grid_h):
                for j in range(grid_w):
                    d2 = (i - r_bmu) ** 2 + (j - c_bmu) ** 2
                    h = np.exp(-d2 / (2 * sigma ** 2))
                    weights[i, j] += lr * h * (x - weights[i, j])
    return weights`,
      applicationsAndLimits: [
        "Exam Tip: Notice June/July 2025 Q7(b) specifically asks for 1D, 2D, and 3D input examples (12 marks!) — keep the concise 1D, 2D, and 3D RGB worked table ready!",
      ],
    },
  },
  {
    id: "BAI702-M4-SOM-PROPERTIES",
    module: 4,
    topic: "SOM Self-Organisation, Neighbourhood, Dimensionality, Boundary Conditions & Use Cases",
    question:
      "Explain with respect to Self-Organising Feature Maps: (i) Self-Organisation, (ii) Neighbourhood connections, (iii) Network dimensionality & boundary conditions (edge effects / toroid), and (iv) Practical use cases.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(c)"], marks: 8 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "2-of-4",
    whyImportant:
      "Asked directly in Dec 25/Jan 26 Q7(c) (8M) and Dec 24/Jan 25 Q7(b) (10M) + Video Q4.3. Covers Marsland Sec 14.3.2–14.3.5.",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "5–10",
      sectionLabel: "Sec 14.3.2–14.3.5 Neighbourhood, Self-Organisation, Dimensionality & Boundaries",
      figureLabel: "Fig. 14.10 Circular Boundary Conditions Turning 1D Line into Ring (Page 9)",
    },
    crashBullets: [
      "Self-Organisation: Global topological order emerges purely from local competitive interactions (Competition + Cooperation + Hebbian-like Adaptation with forgetting) without any external teacher.",
      "Neighbourhood Connections: Rectangular (4/8-neighbour) vs Hexagonal (6-neighbour, avoids directional bias); Gaussian kernel h_{c,j} or Mexican-hat lateral inhibition.",
      "Network Dimensionality: Usually 2D for human visualization (U-matrix), though 1D (TSP) or 3D exist; if grid dim < data intrinsic dim, the map folds like a space-filling curve.",
      "Boundary Conditions (Edge Effects): Edge/corner neurons have fewer neighbours, causing map contraction toward the center. Solved by periodic wrap-around boundaries (1D line → Ring; 2D rectangle → Cylinder / Torus).",
      "Use Cases: High-D data visualization (U-matrix), WEBSOM document organization, Kohonen phonetic typewriter, RGB color quantization, gene-expression bioinformatics, anomaly/fault monitoring.",
    ],
    fullAnswer: {
      definition:
        "In a Self-Organising Feature Map, global topological order emerges spontaneously from local neuron interactions without supervision. How faithfully the map represents data depends on its neighbourhood topology, grid dimensionality, and how border neurons handle boundary conditions.",
      workingSteps: [
        "1. Self-Organisation Mechanism (Dec 25/Jan 26 Q7c-i):\n• Definition: Spontaneous emergence of global spatial order from purely local interactions without an external teacher.\n• Three Interactive Mechanisms: (a) Competition (winner-takes-all selects BMU), (b) Cooperation (winner excites nearby grid nodes via lateral neighbourhood h_{c,j}), and (c) Synaptic Adaptation (Hebbian-like weight movement toward x with forgetting term −η wⱼ).\n• Two-Phase Emergence: During the Ordering Phase (high η, wide σ), neurons untangle and align topologically; during the Convergence Phase (low η, narrow σ), prototypes settle accurately over the input probability density.",
        "2. Neighbourhood Connections & Network Dimensionality (Video Q4.3):\n• Grid Topologies: Rectangular grid (4-connected or 8-connected neighbours; simple indexing) vs. Hexagonal grid (6 equidistant neighbours; eliminates diagonal/axis directional bias).\n• Dimensionality Selection: 2D grids are standard for human visual inspection (e.g., U-matrix heatmaps showing inter-neuron distances as cluster walls); 1D grids solve ordering problems like Travelling Salesman (TSP); 3D grids work for volumetric embeddings.\n• Dimension Mismatch: If data has higher intrinsic dimension than the grid, the SOM folds/twists through data space like a Peano space-filling curve to cover it; larger grid sizes increase resolution but risk dead nodes and higher compute.",
        "3. Boundary Conditions & Edge Effects (Dec 25/Jan 26 Q7c-ii):\n• The Border / Edge Effect Problem: Neurons along edges (3 neighbours) or corners (2 neighbours) receive asymmetrical pull compared to interior neurons (4–8 neighbours), causing edge weights to contract inward away from outer data clusters ('bunching').\n• Periodic (Wrap-Around) Boundary Conditions: Connect opposite borders so every neuron has identical neighbour count—turning a 1D line into a Ring and a 2D rectangle into a Cylinder or Torus (donut). Ideal for cyclic/periodic data (angles, wind directions, hours); otherwise use open boundaries with larger grids.",
        "4. Practical Use Cases & Applications (Dec 24/Jan 25 Q7b):\n• Data Visualization & Exploration: Projecting high-dimensional datasets onto 2D U-matrices.\n• Speech & Document Mining: Kohonen's Phonetic Typewriter (speech phoneme maps) and WEBSOM (organizing millions of text documents).\n• Compression, Robotics & Medicine: RGB color quantization, sensory-motor robot control, gene-expression clustering, and industrial/network intrusion anomaly detection.",
      ],
      comparisonTable: {
        headers: ["Boundary / Grid Type", "Structure", "Advantage", "When to Use"],
        rows: [
          ["Open Rectangular / Hexagonal", "Flat 2D sheet with edges", "Easy 2D plotting & U-matrix display", "General non-cyclic tabular / image features"],
          ["1D Circular (Ring)", "1D chain wrapped end-to-end", "Zero edge contraction", "Cyclic 1D angles or closed-loop TSP tours"],
          ["2D Toroidal (Torus)", "Top/bottom & left/right wrapped", "Every neuron has equal neighbours", "Periodic multi-variable data without edge bias"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always explain the 'edge effect' (fewer neighbours pull border neurons inward) and how Ring / Torus wrap-around fixes it!",
      ],
    },
  },
  {
    id: "BAI702-M4-BOXMULLER-MC",
    module: 4,
    topic: "Random Numbers, Gaussian Sampling (Box–Muller) & Monte Carlo Principle",
    question:
      "Derive and explain the Box–Muller scheme for generating Gaussian random numbers (plus Marsaglia polar & multivariate Cholesky variants), and explain the Monte Carlo principle for estimating integrals and probabilities with Python code.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q8(a)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q8(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers + Video Q4.4 + Lab 6. Covers Marsland Sec 15.1–15.2 (Box–Muller polar proof, numerical example, and Monte Carlo integration).",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "11–15",
      sectionLabel: "Sec 15.1 Sampling, 15.1.2 Gaussian Random Numbers & 15.2 Monte Carlo",
      figureLabel: "Fig. 15.1 Histogram of 1,000 Box–Muller Gaussian Samples (Page 14)",
    },
    crashFormula: "z₁ = √(−2 ln u₁) cos(2π u₂),  z₂ = √(−2 ln u₁) sin(2π u₂)   |   E[f(x)] ≈ (1/N) Σ f(x⁽ⁱ⁾)",
    crashBullets: [
      "Why Box–Muller is Needed: Standard Normal CDF Φ(x) has NO closed-form inverse, so direct inverse-CDF sampling fails.",
      "Polar Derivation: Joint density of independent z₁, z₂ ~ N(0,1) is (1/2π)exp(−(z₁²+z₂²)/2) = (1/2π) e^(−r²/2) r dr dθ ⇒ θ ~ Uniform[0, 2π) and R² ~ Exp(mean 2) ⇒ R = √(−2 ln u₁).",
      "Box–Muller Equations: Draw u₁, u₂ ~ U(0,1) → z₁ = √(−2 ln u₁) cos(2π u₂), z₂ = √(−2 ln u₁) sin(2π u₂). Scale to N(μ, σ²) via x = μ + σ z.",
      "Marsaglia Polar Variant: Sample v₁, v₂ ∈ (−1,1) with s = v₁² + v₂² < 1 → z = v √(−2 ln s / s) (avoids slow sin/cos, ~21.5% rejection).",
      "Monte Carlo Principle: Approximates E[f(x)] = ∫ f(x)p(x)dx ≈ (1/N) Σ f(x⁽ⁱ⁾) with standard error O(1/√N) INDEPENDENT of dimension d!",
    ],
    fullAnswer: {
      definition:
        "The Box–Muller transform converts two independent Uniform(0,1) pseudo-random numbers into two independent standard normal N(0,1) variates via polar coordinates. Monte Carlo sampling uses repeated independent random draws to estimate high-dimensional expectations, definite integrals, and event probabilities with error O(1/√N) independent of dimensionality.",
      workingSteps: [
        "1. Box–Muller Polar Derivation & Algorithm (June/July 2025 Q8a):\n• Why Inverse CDF Fails: For a Gaussian N(0,1), the CDF Φ(z) = ∫_{−∞}^z (1/√2π) e^(−t²/2) dt has no elementary closed-form inverse.\n• 2D Polar Trick: Consider two independent standard normals z₁, z₂ ~ N(0,1). Their joint density is:\n  p(z₁, z₂) = (1 / 2π) exp( −(z₁² + z₂²)/2 ).\n  Substitute polar coordinates z₁ = r cos θ, z₂ = r sin θ (Jacobian r dr dθ):\n  p(r, θ) dr dθ = [ (1 / 2π) dθ ] · [ r e^(−r²/2) dr ].\n  This factors cleanly into: (i) angle θ uniform on [0, 2π), i.e. θ = 2π u₂, and (ii) squared radius r² = z₁² + z₂² exponentially distributed with mean 2, whose inverse CDF for u₁ ~ U(0,1) gives r = √(−2 ln u₁).\n• Algorithm Steps:\n  1) Draw u₁, u₂ independently from Uniform(0, 1).\n  2) Compute R = √(−2 ln u₁) and θ = 2π u₂.\n  3) Return two independent N(0,1) samples: z₁ = R cos θ, z₂ = R sin θ.\n  4) For general N(μ, σ²), output x = μ + σ z. (For multivariate N(μ, Σ), compute Cholesky Σ = LLᵀ and output x = μ + Lz.)\n• Worked Numerical Check: Let u₁ = 0.5, u₂ = 0.25. R = √(−2 ln 0.5) = √1.3863 = 1.177; θ = 2π(0.25) = π/2 ⇒ z₁ = 1.177 cos(π/2) = 0, z₂ = 1.177 sin(π/2) = 1.177.",
        "2. Alternative Gaussian Generators (Dec 24/Jan 25 Q8a):\n• Marsaglia Polar Method: Draw v₁, v₂ ~ U(−1, 1) until s = v₁² + v₂² < 1 (rejects outside unit disk, 1 − π/4 ≈ 21.5% rejection); return z₁ = v₁√(−2 ln s / s), z₂ = v₂√(−2 ln s / s) — avoids trig calls!\n• Central Limit Theorem Trick: Sum 12 uniforms: Z ≈ (Σᵢ₌₁¹² uᵢ) − 6 (mean 0, variance 12·(1/12) = 1).",
        "3. Monte Carlo Principle & Estimating Probabilities (Dec 25/Jan 26 & Jun/Jul 26 Q8a):\n• Principle: Any expectation E_p[f(x)] = ∫ f(x) p(x) dx is approximated by drawing x⁽¹⁾,…,x⁽ᴺ⁾ ~ p(x) and averaging:\n  I_est = (1/N) Σᵢ₌₁ᴺ f(x⁽ⁱ⁾)   (on [a,b] with uniform draws: (b−a)/N · Σ f(x⁽ⁱ⁾)).\n• Convergence Rate: Unbiased by Law of Large Numbers; by Central Limit Theorem, standard error is σ_f / √N — remarkably INDEPENDENT of input dimension d (100× more samples reduces error by 10×).\n• Estimating Probabilities: Express any event probability as indicator expectation P(x ∈ A) = E[I(x ∈ A)] ≈ count(x⁽ⁱ⁾ ∈ A)/N.\n  – Estimating π: Draw (u, v) ~ U(0,1)²; fraction with u² + v² < 1 estimates π/4 ⇒ π ≈ 4 × (inside/N).\n  – Gaussian Tail Probability: To estimate P(X > 1) for X ~ N(0,1), draw N Box–Muller samples and count fraction > 1 (converges to exact 0.1587).",
      ],
      mathOrCode: `# Lab 6: Monte Carlo Integral Estimation on [0, 1] + Box-Muller (Python)
import numpy as np

# 1. Monte Carlo integral of f(x) = x^2 on [0, 1] (exact = 1/3 = 0.3333)
samples = np.random.uniform(0, 1, size=10000)
I_est = np.mean(samples ** 2)
print("MC Integral Estimate:", round(I_est, 4))

# 2. Box-Muller Gaussian Generator
u1 = np.random.uniform(1e-12, 1.0, size=1000)
u2 = np.random.uniform(0.0, 1.0, size=1000)
R = np.sqrt(-2.0 * np.log(u1))
z1 = R * np.cos(2 * np.pi * u2)
z2 = R * np.sin(2 * np.pi * u2)
print("Estimated P(Z > 1):", round(np.mean(z1 > 1.0), 4))  # ~0.1587`,
      applicationsAndLimits: [
        "Applications of Monte Carlo: High-dimensional numerical integration, Bayesian posterior expectations (MCMC) & particle filters, financial option pricing & VaR, physics statistical mechanics (Ising model), computer graphics path tracing, and AlphaGo Monte Carlo Tree Search (MCTS).",
      ],
    },
  },
  {
    id: "BAI702-M4-PROPOSAL-DIST",
    module: 4,
    topic: "Proposal Distribution Methods: Rejection Sampling, Importance Sampling & SIR",
    question:
      "Explain the Proposal Distribution method in detail: (1) Rejection Sampling (with proof of correctness and numerical example), (2) Importance Sampling, and (3) Sampling–Importance–Resampling (SIR), and state their high-dimensional limitations.",
    marksRange: "8–12",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q8(b)"], marks: 12 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q8(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "3-of-4",
    whyImportant:
      "Direct 10M question in Makeup 2026 Q8(a) and part of 12M June/July 2025 Q8(b) + Video Q4.5.",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "16–19",
      sectionLabel: "Sec 15.3 The Proposal Distribution (Rejection, Importance & SIR)",
      figureLabel: "Fig. 15.2 The Proposal Distribution Envelope M·q(x) ≥ p̃(x) (Page 16)",
    },
    crashFormula: "Rejection: Accept x* if u ≤ p̃(x*)/(M·q(x*))   |   Importance: wᵢ = p̃(xᵢ)/q(xᵢ)",
    crashBullets: [
      "Problem: Target p(x) = p̃(x)/Z is hard to sample directly (complex shape, unknown normalizer Z). Solution: sample from an easy proposal q(x) covering p's support.",
      "Rejection Sampling: Pick M such that M·q(x) ≥ p̃(x) ∀x. Sample x* ~ q, u ~ U(0,1); accept iff u ≤ p̃(x*)/(M·q(x*)). Acceptance rate = Z/M.",
      "Importance Sampling: Rejects ZERO samples! Computes weighted average E_p[f(x)] ≈ [Σ wᵢ f(xᵢ)] / [Σ wᵢ] with importance weight wᵢ = p̃(xᵢ)/q(xᵢ).",
      "SIR (Sampling–Importance–Resampling): Draw N samples from q → compute normalized weights wᵢ → resample N points with replacement proportional to wᵢ (basis of Particle Filters!).",
      "Curse of Dimensionality: In high d, M grows exponentially (≈ 100% rejection) and a few Importance weights dominate; solved by MCMC!",
    ],
    fullAnswer: {
      definition:
        "When a target probability distribution p(x) = p̃(x)/Z cannot be sampled directly (because its inverse CDF is intractable or normalizing constant Z is unknown), the Proposal Distribution method draws candidate samples from a simpler, easy-to-sample distribution q(x) (satisfying q(x) > 0 wherever p(x) > 0) and corrects for the mismatch via rejection or importance weighting.",
      workingSteps: [
        "1. Rejection Sampling (Envelope Method) & Proof of Correctness:\n• Setup: Choose proposal q(x) and upper bound constant M > 0 such that M · q(x) ≥ p̃(x) for ALL x.\n• Algorithm Steps:\n  1) Sample candidate x* ~ q(x).\n  2) Sample u ~ Uniform(0, 1).\n  3) Accept x* if u ≤ p̃(x*) / (M · q(x*)); otherwise reject and repeat from Step 1.\n• Proof of Correctness: The probability of proposing x* and accepting it is q(x*) · [p̃(x*)/(M q(x*))] = p̃(x*)/M. Normalizing over all accepted draws gives:\n  p(x | accept) = [p̃(x)/M] / ∫ [p̃(x′)/M] dx′ = p̃(x) / Z = p(x).\n• Worked Example (Makeup Q8a): Target p(x) = 6x(1−x) on [0, 1] with q(x) = U(0,1) = 1. Max of p(x) occurs at x = 0.5 with p(0.5) = 1.5 ⇒ set M = 1.5. Overall acceptance rate = Z/M = 1/1.5 = 66.7%. If x* = 0.2, p(0.2) = 0.96 ⇒ accept if u ≤ 0.96/1.5 = 0.64.",
        "2. Importance Sampling (Zero Rejections):\n• Idea: Rather than discarding rejected samples, compute expectations directly by re-weighting every draw from q(x):\n  E_p[f(x)] = ∫ f(x) [p(x)/q(x)] q(x) dx ≈ (1/N) Σᵢ₌₁ᴺ f(xᵢ) · (p(xᵢ)/q(xᵢ)),   xᵢ ~ q.\n• Self-Normalized Importance Sampling (when Z is unknown): Define unnormalized weights wᵢ = p̃(xᵢ) / q(xᵢ):\n  E_p[f(x)] ≈ [ Σᵢ₌₁ᴺ wᵢ f(xᵢ) ] / [ Σᵢ₌₁ᴺ wᵢ ].\n• Advantage: Never throws away samples and does not need upper bound M. Weakness: High estimator variance if q(x) has thinner tails than p(x).",
        "3. Sampling–Importance–Resampling (SIR):\n• Combines weighting with unweighted sample extraction in 3 steps:\n  1) Draw N samples x₁, …, x_N ~ q(x).\n  2) Compute normalized importance weights Wᵢ = [p̃(xᵢ)/q(xᵢ)] / Σⱼ [p̃(xⱼ)/q(xⱼ)].\n  3) Resample N particles with replacement from {x₁, …, x_N} with probabilities {W₁, …, W_N}.\n• Significance: SIR turns weighted proposal draws into approximate unweighted samples from p(x) and forms the exact resampling engine of the Particle Filter!",
        "4. Curse of Dimensionality (Why MCMC Is Needed):\n• In d dimensions, even a tiny mismatch per coordinate multiplies across dimensions: (c)^d grows exponentially! In Rejection Sampling, Z/M collapses toward 0 (~99.99% rejected); in Importance Sampling, weight degeneracy leaves one sample carrying ~99% weight.",
      ],
      comparisonTable: {
        headers: ["Method", "Output Type", "Needs Constant M?", "Main Limitation"],
        rows: [
          ["Rejection Sampling", "Exact independent samples from p(x)", "Yes (M·q(x) ≥ p̃(x))", "Acceptance Z/M → 0 in high dimensions"],
          ["Importance Sampling", "Weighted samples (expectations only)", "No", "Weight degeneracy if q mismatches p"],
          ["SIR", "Approx. unweighted samples from p(x)", "No", "Sample impoverishment (duplicate particles)"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always show the proof p(x|accept) = p̃(x)/Z AND the 3 methods (Rejection, Importance, SIR) when asked 'Explain Proposal Distribution method in detail'!",
      ],
    },
  },
  {
    id: "BAI702-M4-MCMC-MH",
    module: 4,
    topic: "Markov Chain Monte Carlo (MCMC), Proposal Width & Metropolis–Hastings (+ Python)",
    question:
      "Explain Markov Chain Monte Carlo (MCMC), detailed balance, the Metropolis–Hastings algorithm, how proposal distribution width affects convergence/ESS, Gibbs sampling, and provide a Python implementation.",
    marksRange: "10–12",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q8(b)"], marks: 12 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q8(b)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) + Video Q4.6!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q4.6. The #1 guaranteed Module 4 10-mark question covering detailed balance, MH ratio, proposal tuning, Gibbs sampling, and Python code.",
    diagramId: "mcmc-mh",
    textbookSource: {
      pdfName: "BAI702-module-4-textbook (1).pdf",
      pdfPage: "19–25",
      sectionLabel: "Sec 15.4 Markov Chain Monte Carlo, Metropolis–Hastings & Gibbs Sampling",
      figureLabel: "Fig. 15.5 Metropolis–Hastings Sampling of Bimodal Distribution (Page 22)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-4-2-mcmc.png",
      figureLabel: "Figure 4.2: Metropolis–Hastings MCMC Empirical Samples Converging to a Bimodal Target p(x)",
      videoPage: "Page 16 (Q4.6)",
    },
    crashFormula: "α(x*, x) = min { 1,  [p̃(x*)·q(x | x*)] / [p̃(x)·q(x* | x)] }",
    crashBullets: [
      "MCMC Idea: Overcomes high-D rejection collapse by building an ergodic (irreducible + aperiodic) Markov chain whose stationary distribution equals target p(x).",
      "Detailed Balance Condition: π(x) T(x → x*) = π(x*) T(x* → x) guarantees π is the stationary distribution (Σ_x π(x) T(x* | x) = π(x*)).",
      "Metropolis–Hastings Acceptance Ratio: α(x*, x) = min{ 1, [p̃(x*) q(x|x*)] / [p̃(x) q(x*|x)] }. Notice normalizer Z cancels completely! Symmetric q gives Metropolis α = min(1, p̃(x*)/p̃(x)).",
      "Proposal Width Tuning (June/July 2026 Q8b): Too small σ (0.05) → ~99% accept, tiny random walk crawls slowly (ESS ≈ 8); Too large σ (40) → ~3% accept, chain gets stuck (ESS ≈ 70); Well-tuned σ (2.4) → ~23–44% accept, fast mixing (ESS ≈ 800).",
      "Gibbs Sampling: Special case of M–H updating one coordinate from its exact conditional p(xᵢ | x_{−i}) with acceptance probability α = 1.",
    ],
    fullAnswer: {
      definition:
        "Markov Chain Monte Carlo (MCMC) draws correlated samples from complex or high-dimensional distributions p(x) = p̃(x)/Z by constructing an ergodic Markov chain x⁽⁰⁾, x⁽¹⁾, … whose unique stationary (equilibrium) distribution is p(x). After discarding an initial burn-in period, the chain states behave as valid draws from p(x).",
      workingSteps: [
        "1. Markov Chain Stationarity & Detailed Balance Proof:\n• Markov Property: P(x^(t+1) | x^(t), …, x^(0)) = T(x^(t+1) | x^(t)).\n• Ergodicity: An irreducible (can reach any state from any state) and aperiodic chain converges to a unique stationary distribution π.\n• Detailed Balance Sufficient Condition: π(x) T(x → x′) = π(x′) T(x′ → x).\n  Summing both sides over x proves stationarity: Σ_x π(x) T(x → x′) = Σ_x π(x′) T(x′ → x) = π(x′) Σ_x T(x′ → x) = π(x′).",
        "2. Metropolis–Hastings (M–H) Algorithm Steps:\n• Step 1: Initialize starting state x⁽⁰⁾ and pick proposal distribution q(x* | x), e.g., random-walk Gaussian N(x, σ²).\n• Step 2 (For t = 0, 1, 2, …):\n  a) Propose candidate x* ~ q(x* | x⁽ᵗ⁾).\n  b) Compute acceptance probability (unknown normalizer Z cancels out!):\n     α(x*, x⁽ᵗ⁾) = min { 1,  [ p̃(x*) · q(x⁽ᵗ⁾ | x*) ] / [ p̃(x⁽ᵗ⁾) · q(x* | x⁽ᵗ⁾) ] }.\n  c) Draw u ~ Uniform(0, 1). If u < α, ACCEPT x⁽ᵗ⁺¹⁾ = x*; else REJECT and REPEAT previous state x⁽ᵗ⁺¹⁾ = x⁽ᵗ⁾.\n• Step 3: Discard initial burn-in samples (and optionally thin to cut autocorrelation).\n• Special Cases: (i) Metropolis Algorithm when q is symmetric (q(x|x*)=q(x*|x)) → α = min(1, p̃(x*)/p̃(x)); (ii) Gibbs Sampling draws xᵢ^(t+1) ~ p(xᵢ | x_{−i}) with α = 1 always.",
        "3. Worked Numerical Verification (Transition Matrix & Ratio):\n• Ratio Check (Dec 25 Q8b): p̃(x) = e^(−x²/2), symmetric q, current x = 1. If x* = 2 → α = e^(−2)/e^(−0.5) = e^(−1.5) = 0.22 (accept 22%). If x* = 0.5 → α = e^(−0.125)/e^(−0.5) = 1.45 → 1 (always accept).\n• Discrete Chain Check (Makeup Q8b): Target π = (0.2, 0.3, 0.5), propose either other state with prob 0.5 ⇒ T_{ij} = 0.5 min(1, π_j/π_i). Notice π·T = π exactly!",
        "4. Role of Proposal Distribution q(x* | x) on Convergence & Efficiency (June/July 2026 Q8b):\n• Stationary distribution p(x) is ALWAYS preserved regardless of q (if irreducible), but q controls mixing speed, autocorrelation ρ_k, and Effective Sample Size ESS = N / (1 + 2 Σ_k ρ_k):\n  – Too narrow (e.g., σ = 0.05 on N(0,1)): ~99% acceptance, but tiny steps crawl painfully slowly → huge autocorrelation, tiny ESS ≈ 8.\n  – Too wide (e.g., σ = 40): proposals land in zero-density tails → ~3% acceptance, chain stays frozen for long runs → ESS ≈ 70.\n  – Optimal tuning (σ ≈ 2.4): optimal acceptance ~44% in 1D and ~23.4% in high dimensions (Roberts–Gelman–Gilks optimal scale 2.38/√d · σ_target) → ESS ≈ 800.\n• Multi-modal targets: Use larger jumps, adaptive covariance proposals, or parallel chains checked via trace plots and Gelman–Rubin R̂.",
      ],
      mathOrCode: `# Dec 2024 Q8(b): Python Metropolis-Hastings Sampler for Bimodal Target (Tested)
import numpy as np

def p_tilde(x):
    return 0.3 * np.exp(-0.5 * (x + 2) ** 2) + 0.7 * np.exp(-0.5 * ((x - 3) / 1.5) ** 2)

def metropolis_hastings(n_samples=20000, x0=0.0, step=1.5, burn_in=2000, seed=0):
    rng = np.random.default_rng(seed)
    x = x0
    samples, accepted = [], 0
    for _ in range(n_samples + burn_in):
        x_new = x + rng.normal(0, step)  # symmetric Gaussian proposal
        alpha = min(1.0, p_tilde(x_new) / p_tilde(x))
        if rng.random() < alpha:
            x = x_new
            accepted += 1
        samples.append(x)
    return np.array(samples[burn_in:]), accepted / (n_samples + burn_in)

samples, acc_rate = metropolis_hastings()
print(f"Acceptance rate = {acc_rate:.2f}, Mean = {samples.mean():.3f}, Std = {samples.std():.3f}")`,
      applicationsAndLimits: [
        "Simulated Annealing Connection: Raising p̃(x)^(1/T_i) while cooling temperature T_i → 0 turns MCMC sampling into global optimization for finding the mode.",
        "Exam Tip: Always remember the two key differences from Rejection Sampling: (1) MCMC rejected moves REPEAT the old state x^(t) instead of discarding, and (2) samples are correlated, not i.i.d.!",
      ],
    },
  },
  {
    id: "BAI702-M5-BAYES-NET",
    module: 5,
    topic: "Bayesian Networks, CPT Factorization, Exam-Fear Numerical, Variable Elimination & Markov Blanket",
    question:
      "Explain the structure, construction, and factorization of Bayesian Networks (with Burglar-Alarm & Exam-Fear worked calculations), Variable Elimination algorithm, Markov Blanket, and d-separation.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q9(a)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q9(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q9(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) + Video Q5.1 + IPCC Lab 7–8!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q5.1. Covers BOTH the Burglary-Alarm example AND the exact Exam-Fear numerical (Dec 25/Jan 26 Q9a), plus Variable Elimination & Markov Blanket!",
    diagramId: "bayesian-net",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "1–9",
      sectionLabel: "Sec 16.1 Bayesian Networks, Exam Fear, Variable Elimination & Markov Blanket",
      figureLabel: "Fig. 16.2 Exam Fear Network (Page 3) & Fig. 16.4 Markov Blanket (Page 8)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-5-1-bayesian-net.png",
      figureLabel: "Figure 5.1: Classic Burglary-Alarm Bayesian Network DAG and Compact CPT Factorization",
      videoPage: "Page 16 (Q5.1)",
    },
    crashFormula: "P(X₁,…,Xₙ) = Πᵢ P(Xᵢ | Parents(Xᵢ))   |   MB(X) = Parents(X) ∪ Children(X) ∪ Spouses(X)",
    crashBullets: [
      "Bayesian Network Components: DAG nodes (random variables) + directed causal edges + local CPTs P(Xᵢ | Parents(Xᵢ)).",
      "Compact Factorization: Each node is conditionally independent of non-descendants given its parents ⇒ P(B,E,A,J,M) = P(B)P(E)P(A|B,E)P(J|A)P(M|A) (needs only 10 parameters instead of 2⁵−1 = 31!).",
      "Exam-Fear Numerical (Dec 25/Jan 26 Q9a): B→R, B→A, R,A→S yields P(s) = 0.684, P(r|s) = 0.268/0.684 ≈ 0.392, P(a|s) = 0.051/0.684 ≈ 0.075.",
      "Variable Elimination (VE): Sums out hidden variables one by one using distributive law (pushing Σ inside Π) to avoid exponential enumeration.",
      "Markov Blanket MB(X): Minimal set shielding X from the rest of the network = {Parents(X), Children(X), Co-parents/Spouses of Children(X)}.",
    ],
    fullAnswer: {
      definition:
        "A Bayesian Network (Belief Network) is a Directed Acyclic Graph (DAG) representing conditional dependencies among random variables X₁, …, Xₙ. Each node stores a Conditional Probability Table (CPT) P(Xᵢ | Parents(Xᵢ)), exploiting the local Markov assumption to factorize the full joint distribution as P(X₁, …, Xₙ) = Πᵢ₌₁ⁿ P(Xᵢ | Parents(Xᵢ)).",
      workingSteps: [
        "1. Structure, Construction Process & Burglar-Alarm Factorization (June/July 2026 Q9a):\n• 5 Construction Steps: (1) Choose domain variables and states; (2) Order variables topologically (causes BEFORE effects for sparsity); (3) Add each Xᵢ with minimal direct parents so Xᵢ is independent of earlier non-parents; (4) Populate CPTs from counts/MLE or domain experts; (5) Validate conditional independencies (d-separation).\n• d-Separation Rules: Chain (A→C→B) and Fork (A←C→B) are BLOCKED when C is observed; Collider (A→C←B) is independent UNLESS C (or a descendant) is observed ('explaining away').\n• Burglar-Alarm Example: B, E → A → J, M. Joint = P(B)·P(E)·P(A|B,E)·P(J|A)·P(M|A) uses 1 + 1 + 4 + 2 + 2 = 10 probabilities instead of 2⁵ − 1 = 31! Given P(B)=0.001, P(E)=0.002, evidence J=T, M=T updates P(B | j, m) ≈ 0.284 (28.4%).",
        "2. Worked Numerical — Dec 2025 / Jan 2026 Q9(a) ('Exam Fear' Network):\n• Graph: B (Boring) → R (Revised), B → A (Attended), and (R, A) → S (Scared).\n• Given CPTs: P(b)=0.5, P(¬b)=0.5; P(r|b)=0.3, P(r|¬b)=0.8; P(a|b)=0.1, P(a|¬b)=0.5; P(s|r,a)=0, P(s|r,¬a)=0.8, P(s|¬r,a)=0.6, P(s|¬r,¬a)=1.0.\n• Step 1 — Eliminate B to find joint P(R, A) = Σ_B P(B)P(R|B)P(A|B):\n  – P(r, a)   = 0.5(0.3)(0.1) + 0.5(0.8)(0.5) = 0.015 + 0.200 = 0.215\n  – P(r, ¬a)  = 0.5(0.3)(0.9) + 0.5(0.8)(0.5) = 0.135 + 0.200 = 0.335\n  – P(¬r, a)  = 0.5(0.7)(0.1) + 0.5(0.2)(0.5) = 0.035 + 0.050 = 0.085\n  – P(¬r, ¬a) = 0.5(0.7)(0.9) + 0.5(0.2)(0.5) = 0.315 + 0.050 = 0.365  (Check sum = 1.000!)\n• i) P(scared) = P(s):\n  P(s) = 0.215(0) + 0.335(0.8) + 0.085(0.6) + 0.365(1.0) = 0 + 0.268 + 0.051 + 0.365 = 0.684.\n• ii) P(revised | scared) = P(r, s) / P(s):\n  P(r, s) = 0.215(0) + 0.335(0.8) = 0.268  ⇒  P(r | s) = 0.268 / 0.684 ≈ 0.3918 (39.2%).\n• iii) P(attended | scared) = P(a, s) / P(s):\n  P(a, s) = 0.215(0) + 0.085(0.6) = 0.051  ⇒  P(a | s) = 0.051 / 0.684 ≈ 0.0746 (7.5%).",
        "3. Variable Elimination (VE) Algorithm & Markov Blanket (Dec 24/Jan 25 Q9a):\n• VE Steps: (1) Express joint as product of CPT factors and restrict evidence variables; (2) Pick an elimination ordering (min-degree/min-fill heuristic); (3) For each hidden variable Z: multiply all factors containing Z into f, sum out Z to get f′ = Σ_Z f, replace them with f′; (4) Multiply final factors over query Q and normalize.\n• Chain Example A→B→C: P(C) = Σ_b P(C|b) [Σ_a P(a)P(b|a)] — pushes Σ_a inside to turn O(2ⁿ) exponential cost into O(n) linear cost!\n• Markov Blanket MB(X): Minimal node set making X conditionally independent of all other nodes: P(X | All other nodes) = P(X | MB(X)), consisting of (i) Parents of X, (ii) Children of X, and (iii) Other parents (spouses) of X's children.",
      ],
      mathOrCode: `# Lab 7 & 8: Bayesian Network Inference with pgmpy (Video Page 20)
from pgmpy.models import BayesianNetwork
from pgmpy.inference import VariableElimination

model = BayesianNetwork([
    ("Burglary", "Alarm"),
    ("Earthquake", "Alarm"),
    ("Alarm", "JohnCalls"),
    ("Alarm", "MaryCalls"),
])
# After fitting/attaching TabularCPDs:
infer = VariableElimination(model)
q = infer.query(variables=["Burglary"], evidence={"JohnCalls": 1, "MaryCalls": 1})
print(q)`,
      applicationsAndLimits: [
        "Exam Tip: Notice Dec 25/Jan 26 Q9(a) gives the Exam-Fear DAG (B, R, A, S) directly from Marsland p.3 — memorizing the 4-row P(R,A) table [0.215, 0.335, 0.085, 0.365] lets you verify your arithmetic in seconds!",
      ],
    },
  },
  {
    id: "BAI702-M5-APPROX-MRF",
    module: 5,
    topic: "Approximate Inference in Bayes Nets, Network Construction Difficulty & MRF Denoising",
    question:
      "How is Approximate Inference performed in Bayesian Networks (Prior, Rejection, Likelihood Weighting, Gibbs)? Also explain why constructing Bayesian networks is hard and explain Markov Random Field (MRF) image denoising.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q9(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 5,
    priority: "3-of-4",
    whyImportant:
      "Asked for 10 full marks in BOTH Dec 24/Jan 25 Q9(b) and Makeup 2026 Q9(b) + Video Q5.2.",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "7–12",
      sectionLabel: "Sec 16.1.2 Approximate Inference, 16.1.3 Making BNs & 16.2 Markov Random Fields",
      figureLabel: "Fig. 16.5 MRF Image Denoising (Page 12)",
    },
    crashFormula: "MRF Energy: E(x, y) = h Σ xᵢ − β Σ_{i,j} xᵢxⱼ − η Σ xᵢyᵢ   |   ICM: xᵢ = sign(β Σ_{j∈N(i)} xⱼ + η yᵢ − h)",
    crashBullets: [
      "Why Approximate Inference: Exact inference in general dense Bayesian Networks is NP-hard (exponential treewidth).",
      "4 Approximate Sampling Methods: (1) Direct Prior Sampling (topological order), (2) Rejection Sampling (discard samples disagreeing with evidence e), (3) Likelihood Weighting (clamp evidence e, weight by Π P(eᵢ | Parents)), (4) Gibbs MCMC (resample each non-evidence node given its Markov Blanket).",
      "Why Constructing BNs Is Hard: Super-exponential DAG count (NP-hard structure search), CPT size 2^k grows exponentially with parent count k, causal arrow ambiguity (Markov equivalence), hidden variables require EM.",
      "Markov Random Fields (MRFs): Undirected graphical models factorizing over cliques p(x) = (1/Z) exp(−E(x)).",
      "MRF Image Denoising (ICM): Minimizes energy E(x,y) balancing neighbour smoothness (−β Σ xᵢxⱼ) and noisy observation fidelity (−η Σ xᵢyᵢ) via Iterated Conditional Modes xᵢ = sign(β Σ_{Nbrs} xⱼ + η yᵢ).",
    ],
    fullAnswer: {
      definition:
        "Because exact inference in densely connected Bayesian Networks is NP-hard, Approximate Inference estimates posterior query probabilities P(X | e) via stochastic sampling (Prior, Rejection, Likelihood Weighting, or Gibbs). Conversely, Markov Random Fields (MRFs) replace directed DAGs with undirected clique-potential graphs ideal for symmetric spatial tasks like image denoising.",
      workingSteps: [
        "1. Four Approximate Inference Algorithms in Bayesian Networks (Makeup Q9b):\n• Example Network (Sprinkler): P(C)=0.5; P(S|C)=0.1, P(S|¬C)=0.5; P(R|C)=0.8, P(R|¬C)=0.2; P(W|S,R)=0.99, 0.9, 0.9, 0.\n• Method 1 — Direct (Prior) Sampling: Sample every variable in topological order from roots to leaves given sampled parents; estimate P(x₁…xₙ) ≈ N(x₁…xₙ)/N.\n• Method 2 — Rejection Sampling: Generate prior samples and discard any sample contradicting evidence e; estimate P(X | e) = N(X, e) / N(e). Weakness: wastes nearly all samples when evidence e is rare.\n• Method 3 — Likelihood Weighting: Fix evidence variables E = e, sample only non-evidence nodes in topological order, and weight each sample by w = Π_{eᵢ ∈ E} P(eᵢ | Parents(eᵢ)). Estimate P(X | e) = [Σ_{X=x} w] / [Σ_{all} w].\n• Method 4 — Gibbs Sampling (MCMC): Fix evidence e, initialize non-evidence variables randomly, and iteratively resample each Xᵢ given its Markov Blanket MB(Xᵢ):\n  P(xᵢ | mb(xᵢ)) = α · P(xᵢ | Parents(Xᵢ)) · Π_{Yⱼ ∈ Children(Xᵢ)} P(yⱼ | Parents(Yⱼ)).",
        "2. Why It Is Difficult to Construct Bayesian Networks (Dec 24/Jan 25 Q9b):\n• Super-Exponential Structure Space: Number of possible DAGs grows super-exponentially with variables n; finding optimal DAG structure is NP-hard.\n• Exponential CPT Size: A node with k binary parents requires 2^k CPT entries, causing severe data sparsity.\n• Causal Direction Ambiguity: Observational data cannot distinguish Markov-equivalent DAGs (e.g., A→B vs B→A without interventions), while cycles are forbidden.\n• Hidden Variables & Continuous Features: Latent nodes require iterative EM; continuous values need discretization or parametric assumptions.",
        "3. Markov Random Field (MRF) Image Denoising & ICM Algorithm (Dec 24/Jan 25 Q9b):\n• Undirected MRF Model: Joint factorizes over cliques via Boltzmann distribution p(x) = (1/Z) exp(−E(x)). For binary pixels, hidden true pixel xᵢ ∈ {−1, +1} connects to its 4 spatial neighbours and observed noisy pixel yᵢ ∈ {−1, +1}.\n• Energy Function:\n  E(x, y) = h Σᵢ xᵢ − β Σ_{i,j} xᵢ xⱼ − η Σᵢ xᵢ yᵢ\n  where h = bias (often 0), −β Σ xᵢxⱼ rewards matching neighbouring pixels (smoothness, β > 0), and −η Σ xᵢyᵢ rewards matching the noisy observation (fidelity, η > 0).\n• Iterated Conditional Modes (ICM) Algorithm:\n  1) Initialize denoised image x ← y (noisy image); set β = 1.0, η = 2.1, h = 0.\n  2) Visit each pixel i in raster order; keeping neighbours fixed, pick xᵢ ∈ {−1, +1} minimizing local energy:\n     xᵢ ← sign( β Σ_{j ∈ N(i)} xⱼ + η yᵢ − h ).\n  3) Repeat sweeps until no pixel flips (local energy minimum).\n• Pixel Denoising Check: Suppose an isolated noisy salt pixel has yᵢ = +1 surrounded by four −1 neighbours: β Σ xⱼ + η yᵢ = 1.0(−4) + 2.1(+1) = −1.9 < 0 ⇒ sign gives xᵢ = −1! Isolated noise is wiped cleanly.",
      ],
      comparisonTable: {
        headers: ["Inference / Model", "Evidence Handling / Graph", "Primary Weakness / Property"],
        rows: [
          ["Rejection Sampling", "Ignores e while sampling; filters after", "Rejects too many samples when P(e) is tiny"],
          ["Likelihood Weighting", "Clamps e; weights by P(e | Parents)", "Tiny weights if lots of downstream evidence"],
          ["Gibbs Sampling (MCMC)", "Conditions on full Markov Blanket", "Requires burn-in; slow mixing on deterministic CPTs"],
          ["Bayesian Net vs. MRF", "DAG (causal, P = Π P(Xᵢ|Pa)) vs Undirected", "MRF uses clique potentials (1/Z)exp(−E) — no cycle ban"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Make sure you show the MRF Energy equation E(x,y) = hΣxᵢ − βΣxᵢxⱼ − ηΣxᵢyᵢ AND the ICM sign-update formula for full marks on Dec 24 Q9(b)!",
      ],
    },
  },
  {
    id: "BAI702-M5-HMM-FORWARD",
    module: 5,
    topic: "Hidden Markov Models (HMM) Architecture & Forward Algorithm (Evaluation Problem)",
    question:
      "Explain the architecture and parameters λ = (A, B, π) of a Hidden Markov Model (HMM), list its three fundamental problems, and derive/trace the Forward Algorithm for evaluating P(O | λ).",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q9(b)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q10(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers + Video Q5.3. Core temporal graphical model covering HMM components, the 3 basic problems, and O(N²T) Forward recursion.",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "13–18",
      sectionLabel: "Sec 16.3 Hidden Markov Models & 16.3.1 The Forward Algorithm",
      figureLabel: "Fig. 16.6 HMM Dynamic Bayesian Network & Fig. 16.8 Forward Trellis (Page 18)",
    },
    crashFormula: "α₁(j) = π_j b_j(o₁)  |  α_{t+1}(j) = [Σᵢ α_t(i) a_{ij}] b_j(o_{t+1})  |  P(O|λ) = Σ_j α_T(j)",
    crashBullets: [
      "HMM Components λ = (A, B, π): Hidden states S = {1..N}, transition matrix a_{ij} = P(s_{t+1}=j | s_t=i), emission matrix b_j(o) = P(o_t=o | s_t=j), initial distribution πᵢ = P(s₁=i).",
      "Two Independence Assumptions: (1) Markov property (next state depends ONLY on current state), (2) Output independence (observation depends ONLY on current hidden state).",
      "Three Basic HMM Problems: (1) Evaluation P(O|λ) → Forward Algorithm; (2) Decoding best state path → Viterbi Algorithm; (3) Learning optimal λ → Baum–Welch (EM).",
      "Why Forward Algorithm: Brute-force summation over all N^T state sequences costs O(T · N^T); Dynamic Programming via α_t(j) = P(o₁…o_t, s_t=j | λ) cuts cost to O(N²T)!",
      "Worked Weather Check: π=(0.6,0.4), A=[[0.7,0.3],[0.4,0.6]], O=(0,1) gives α₁=(0.54, 0.08), α₂=(0.041, 0.168) ⇒ P(O|λ) = 0.209.",
    ],
    fullAnswer: {
      definition:
        "A Hidden Markov Model (HMM) is a dynamic Bayesian network modeling sequential observations O = (o₁, o₂, …, o_T) emitted by an unobserved (hidden) Markov chain of discrete states s₁, s₂, …, s_T. An HMM is parameterized by λ = (A, B, π).",
      workingSteps: [
        "1. Architecture & Components of an HMM (June/July 2026 Q9b):\n• Hidden States S = {1, 2, …, N} (e.g., Rainy, Sunny).\n• Observation Alphabet V = {v₁, …, v_M} (e.g., walk, shop, clean) or continuous densities.\n• Initial State Distribution πᵢ = P(s₁ = i), with Σᵢ πᵢ = 1.\n• State Transition Matrix A = [a_{ij}], where a_{ij} = P(s_{t+1} = j | s_t = i) and Σ_j a_{ij} = 1 (First-order Markov assumption).\n• Emission Probability Matrix B = [b_j(k)], where b_j(k) = P(o_t = v_k | s_t = j) (Output independence).\n• Joint Distribution of States & Observations:\n  P(O, S | λ) = π_{s₁} b_{s₁}(o₁) · Π_{t=2}^T a_{s_{t−1}, s_t} b_{s_t}(o_t).",
        "2. The Three Fundamental HMM Problems:\n• Problem 1 — Evaluation: Given model λ and observations O, compute total likelihood P(O | λ) → solved by the Forward (or Backward) Algorithm.\n• Problem 2 — Decoding: Given λ and O, find the single most probable hidden state sequence S* = argmax_S P(S | O, λ) → solved by the Viterbi Algorithm.\n• Problem 3 — Learning: Given observation sequences O, estimate parameters λ = (A, B, π) maximizing P(O | λ) → solved by the Baum–Welch (EM) Algorithm.",
        "3. Forward Algorithm (O(N²T) Evaluation):\n• Why Brute Force Fails: Summing P(O, S | λ) over all N^T state paths requires O(T · N^T) operations—completely intractable for long sequences.\n• Forward Variable Definition: α_t(j) = P(o₁, o₂, …, o_t, s_t = j | λ) — joint probability of emitting the first t observations AND ending in state j at time t.\n• Step 1 (Initialization, t = 1): α₁(j) = π_j · b_j(o₁)   for j = 1, …, N.\n• Step 2 (Induction / Recursion, t = 1…T−1):\n  α_{t+1}(j) = [ Σᵢ₌₁ᴺ α_t(i) · a_{ij} ] · b_j(o_{t+1}).\n• Step 3 (Termination): P(O | λ) = Σ_{j=1}^N α_T(j).",
        "4. Worked Numerical Trellis Examples:\n• Example A (Binary 2-State, O = (0, 1)): π = (0.6, 0.4), A = [[0.7, 0.3], [0.4, 0.6]], B₁=(0: 0.9, 1: 0.1), B₂=(0: 0.2, 1: 0.8).\n  – t = 1 (o₁ = 0): α₁(1) = 0.6×0.9 = 0.54;  α₁(2) = 0.4×0.2 = 0.08.\n  – t = 2 (o₂ = 1): α₂(1) = (0.54×0.7 + 0.08×0.4)×0.1 = 0.410×0.1 = 0.041;\n    α₂(2) = (0.54×0.3 + 0.08×0.6)×0.8 = 0.210×0.8 = 0.168.\n  – Total Likelihood: P(O | λ) = 0.041 + 0.168 = 0.209.\n• Example B (Weather 3-Step, O = (Walk, Shop, Clean), Makeup Q10a): π=(0.6, 0.4), A=[[0.7,0.3],[0.4,0.6]], B_R=(0.1,0.4,0.5), B_S=(0.6,0.3,0.1).\n  – t=1: α₁ = (0.06, 0.24);  t=2: α₂ = (0.0552, 0.0486);  t=3: α₃ = (0.02904, 0.004572) ⇒ P(O|λ) = 0.033612.",
      ],
      comparisonTable: {
        headers: ["HMM Problem", "Given", "Goal", "Algorithm & Complexity"],
        rows: [
          ["1. Evaluation", "λ = (A,B,π) and O", "Compute P(O | λ)", "Forward Algorithm · O(N²T)"],
          ["2. Decoding", "λ = (A,B,π) and O", "Best hidden sequence S*", "Viterbi Algorithm · O(N²T)"],
          ["3. Learning", "Observations O", "Find λ* = argmax P(O | λ)", "Baum–Welch (EM) · O(N²T) per iter"],
        ],
      },
      applicationsAndLimits: [
        "Numerical Scaling Tip: Because α_t(j) shrinks exponentially toward zero for long T, multiply α_t by scaling coefficients c_t = 1 / Σ_j α_t(j) at each step (as done in Baum–Welch).",
      ],
    },
  },
  {
    id: "BAI702-M5-HMM-VITERBI",
    module: 5,
    topic: "HMM Viterbi Algorithm (Decoding Problem), Worked Trellis & Forward Comparison",
    question:
      "Explain the Viterbi algorithm for HMM decoding with its equations, backtracking steps, worked Weather trellis example, system decoding applications, and comparison with the Forward algorithm.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q9(c)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q10(a)"], marks: 10 },
    ],
    crossPaperCount: 5,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked in ALL 5 VTU papers (5/5 frequency) + Video Q5.4!",
    priority: "4-of-4",
    whyImportant:
      "5/5 VTU frequency + Video Q5.4. Guaranteed Module 5 dynamic programming algorithm with worked trellis and Forward vs. Viterbi comparison.",
    diagramId: "viterbi-trellis",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "17–19",
      sectionLabel: "Sec 16.3.2 The Viterbi Algorithm",
      figureLabel: "Fig. 16.9 Viterbi Trellis Showing Optimal Hidden Path (Page 19)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-5-2-viterbi-trellis.png",
      figureLabel: "Figure 5.2: HMM Trellis Highlighting the Maximum-Probability Viterbi State Sequence",
      videoPage: "Page 18 (Q5.4)",
    },
    crashFormula: "δ_t(j) = maxᵢ [ δ_{t−1}(i) a_{ij} ] · b_j(o_t)   |   ψ_t(j) = argmaxᵢ [ δ_{t−1}(i) a_{ij} ]",
    crashBullets: [
      "Viterbi Goal (Decoding Problem): Find the single most probable hidden state sequence S* = argmax_S P(S | O, λ) in O(N²T) dynamic programming time.",
      "Core Difference from Forward: Replaces Forward's SUM (Σ) over previous states with MAX (max) and records backpointers ψ_t(j) for backtracking.",
      "4 DP Steps: (1) Init δ₁(j)=π_j b_j(o₁), ψ₁(j)=0; (2) Recursion δ_t(j) & ψ_t(j); (3) Termination P* = max_j δ_T(j), s_T* = argmax_j δ_T(j); (4) Backtrack s_t* = ψ_{t+1}(s_{t+1}*).",
      "Underflow Prevention: Always sum log-probabilities log δ_t(j) in real systems instead of multiplying tiny numbers.",
      "System Decoding Applications: Convolutional error-correcting codes (satellite/GSM/Wi-Fi), speech recognition, POS tagging in NLP, bioinformatics gene finding, magnetic disk PRML.",
    ],
    fullAnswer: {
      definition:
        "The Viterbi algorithm is an O(N²T) dynamic programming algorithm that solves the HMM Decoding Problem: given observations O = (o₁, …, o_T) and model λ = (A, B, π), find the single most likely hidden state sequence S* = argmax_S P(S, O | λ).",
      workingSteps: [
        "1. Viterbi Dynamic Programming Equations & Backtracking:\n• Define δ_t(j) = max_{s₁…s_{t−1}} P(s₁, …, s_{t−1}, s_t = j, o₁, …, o_t | λ) — highest probability along any single state path ending in state j at step t.\n• Define backpointer ψ_t(j) to store which previous state i maximized δ_t(j).\n• Step 1 (Initialization, t = 1): δ₁(j) = π_j · b_j(o₁),   ψ₁(j) = 0   for j = 1, …, N.\n• Step 2 (Recursion, t = 2…T):\n  δ_t(j) = max_{1 ≤ i ≤ N} [ δ_{t−1}(i) · a_{ij} ] · b_j(o_t)\n  ψ_t(j) = argmax_{1 ≤ i ≤ N} [ δ_{t−1}(i) · a_{ij} ]\n• Step 3 (Termination): P* = max_j δ_T(j),   s_T* = argmax_j δ_T(j).\n• Step 4 (Backtracking, t = T−1 down to 1): s_t* = ψ_{t+1}(s_{t+1}*).\n• Log-Space Practicality: For long sequences, replace products with sums of log probabilities to avoid floating-point underflow.",
        "2. Worked Weather HMM Trellis Example (Dec 24 Q10a & Makeup Q10a):\n• Setup: States {Rainy (R), Sunny (S)}, π = (R: 0.6, S: 0.4), A = [[0.7, 0.3], [0.4, 0.6]], Emissions: R→(walk:0.1, shop:0.4, clean:0.5), S→(walk:0.6, shop:0.3, clean:0.1). Observations O = (walk, shop, clean).\n• t = 1 (walk): δ₁(R) = 0.6×0.1 = 0.06;  δ₁(S) = 0.4×0.6 = 0.24.\n• t = 2 (shop):\n  – δ₂(R) = max(0.06×0.7, 0.24×0.4)×0.4 = max(0.042, 0.096)×0.4 = 0.0384  (ψ₂(R) = S)\n  – δ₂(S) = max(0.06×0.3, 0.24×0.6)×0.3 = max(0.018, 0.144)×0.3 = 0.0432  (ψ₂(S) = S)\n• t = 3 (clean):\n  – δ₃(R) = max(0.0384×0.7, 0.0432×0.4)×0.5 = max(0.02688, 0.01728)×0.5 = 0.01344  (ψ₃(R) = R)\n  – δ₃(S) = max(0.0384×0.3, 0.0432×0.6)×0.1 = max(0.01152, 0.02592)×0.1 = 0.002592  (ψ₃(S) = S)\n• Backtracking: Best final state s₃* = R (0.01344 > 0.002592) ← ψ₃(R) = R at t=2 ← ψ₂(R) = S at t=1. Optimal Sequence = (Sunny → Rainy → Rainy) with probability P* = 0.01344!",
        "3. Applications in System Decoding (June/July 2025 Q9c):\n• Digital Communications: Decoding convolutional codes in satellite links, GSM, and Wi-Fi (trellis states = shift-register encoder states; best path recovers transmitted bit stream).\n• Speech & NLP: Acoustic phoneme/word sequence decoding and Part-of-Speech (POS) tagging.\n• Bioinformatics & Hardware: Gene/exon prediction in DNA sequences and PRML magnetic-disk read-channel detection.",
      ],
      comparisonTable: {
        headers: ["Aspect", "Forward Algorithm", "Viterbi Algorithm"],
        rows: [
          ["HMM Problem Solved", "Evaluation: total likelihood P(O | λ)", "Decoding: single best state sequence S*"],
          ["Recursion Operator", "SUM: Σᵢ α_{t−1}(i) a_{ij}", "MAX: maxᵢ δ_{t−1}(i) a_{ij}"],
          ["Backpointers ψ_t(j)", "Not needed", "Required to reconstruct S*"],
          ["Time Complexity", "O(N²T)", "O(N²T)"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Note that maximizing individual marginal states at each step does NOT always form a valid sequence—Viterbi guarantees the globally most probable joint path!",
      ],
    },
  },
  {
    id: "BAI702-M5-BAUM-WELCH",
    module: 5,
    topic: "Baum–Welch (Forward–Backward EM) Algorithm & Python Implementation",
    question:
      "Describe the Baum–Welch (Forward–Backward) algorithm for HMM parameter estimation with all E-step and M-step equations, worked update check, and complete Python implementation.",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q10(b)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q10(a)"], marks: 10 },
      { exam: "Jun / Jul 2026 (Makeup)", questionNumbers: ["Q10(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    priority: "4-of-4",
    whyImportant:
      "Asked in 4/5 VTU papers (10M in Dec 25, Jun/Jul 26, and explicitly asks Python code in Makeup 26 Q10b) + Video Q5.5!",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "19–22",
      sectionLabel: "Sec 16.3.3 The Baum–Welch or Forward–Backward Algorithm",
    },
    crashFormula: "γ_t(i) = α_t(i)β_t(i)/P(O|λ)  |  ξ_t(i,j) = α_t(i)a_{ij}b_j(o_{t+1})β_{t+1}(j)/P(O|λ)  |  â_{ij} = Σξ_t / Σγ_t",
    crashBullets: [
      "Purpose (HMM Learning Problem): Expectation–Maximisation (EM) algorithm to estimate unknown λ = (A, B, π) from observed sequences O when hidden states are unobserved.",
      "Backward Variable: β_T(i) = 1; β_t(i) = Σ_j a_{ij} b_j(o_{t+1}) β_{t+1}(j) — probability of future observations o_{t+1}…o_T given state i at time t.",
      "E-Step (Expected Counts): State occupancy γ_t(i) = P(s_t=i | O, λ) and transition occupancy ξ_t(i,j) = P(s_t=i, s_{t+1}=j | O, λ).",
      "M-Step (Re-estimation): π̂ᵢ = γ₁(i); â_{ij} = Σ_{t=1}^{T−1} ξ_t(i,j) / Σ_{t=1}^{T−1} γ_t(i); b̂_j(k) = Σ_{t:o_t=v_k} γ_t(j) / Σ_{t=1}^T γ_t(j).",
      "Monotonic Convergence: Guarantees P(O | λ_new) ≥ P(O | λ_old) every iteration, converging to a local maximum (use random restarts & scaling c_t).",
    ],
    fullAnswer: {
      definition:
        "The Baum–Welch (Forward–Backward) algorithm is a specialized Expectation–Maximisation (EM) algorithm that solves the HMM Learning Problem: given only observation sequences O, it iteratively estimates the optimal HMM parameters λ = (A, B, π) maximizing observation likelihood P(O | λ).",
      workingSteps: [
        "1. Forward & Backward Variables:\n• Forward Variable α_t(i) = P(o₁…o_t, s_t = i | λ) (computed left-to-right).\n• Backward Variable β_t(i) = P(o_{t+1}…o_T | s_t = i, λ) (computed right-to-left):\n  – Initialization: β_T(i) = 1   for all states i = 1, …, N.\n  – Recursion (t = T−1 down to 1): β_t(i) = Σ_{j=1}^N a_{ij} · b_j(o_{t+1}) · β_{t+1}(j).",
        "2. EM Iterative Loop (Initialize → E-Step → M-Step → Converge):\n• Step 1 (Initialize): Pick initial λ = (A, B, π) randomly (each row summing to 1).\n• Step 2 (E-Step — Expected State & Transition Occupancies):\n  – γ_t(i) = P(s_t = i | O, λ) = [ α_t(i) · β_t(i) ] / P(O | λ)\n  – ξ_t(i, j) = P(s_t = i, s_{t+1} = j | O, λ) = [ α_t(i) · a_{ij} · b_j(o_{t+1}) · β_{t+1}(j) ] / P(O | λ)\n• Step 3 (M-Step — Parameter Re-estimation via Lagrange Multipliers):\n  – Initial distribution: π̂ᵢ = γ₁(i)\n  – Transition probabilities: â_{ij} = [ Σ_{t=1}^{T−1} ξ_t(i, j) ] / [ Σ_{t=1}^{T−1} γ_t(i) ]  (expected transitions i→j ÷ expected exits from i)\n  – Emission probabilities: b̂_j(k) = [ Σ_{t : o_t = v_k} γ_t(j) ] / [ Σ_{t=1}^T γ_t(j) ]  (expected time in j emitting v_k ÷ total time in j)\n• Step 4 (Convergence Check): Compute log P(O | λ); repeat Steps 2–3 until |Δ log P(O | λ)| < ε.",
        "3. Worked Re-Estimation Check (Dec 25 & Makeup Q10b):\n• Intuition Check: If expected transitions from state 1 to state 2 total 3.2 out of 8.0 expected transitions leaving state 1, then â₁₂ = 3.2 / 8.0 = 0.40.\n• Weather 1-Iteration Check (O = (Walk, Shop, Clean), initial P(O|λ) = 0.0336): Computing β₃=(1,1), β₂=(0.38, 0.26), β₁=(0.1298, 0.1076) gives γ₁=(0.232, 0.768), γ₂=(0.624, 0.376), γ₃=(0.864, 0.136). M-step yields π̂=(0.232, 0.768), Â=[[0.894, 0.106], [0.632, 0.368]], raising P(O | λ) from 0.0336 to 0.0714!",
      ],
      mathOrCode: `# Makeup 2026 Q10(b) & Video Q5.5: Scaled Baum-Welch Algorithm in Python (Tested)
import numpy as np

def forward(O, pi, A, B):
    T, N = len(O), len(pi)
    alpha = np.zeros((T, N))
    c = np.zeros(T)                  # scaling factors prevent underflow
    alpha[0] = pi * B[:, O[0]]
    c[0] = alpha[0].sum()
    alpha[0] /= c[0]
    for t in range(1, T):
        alpha[t] = (alpha[t - 1] @ A) * B[:, O[t]]
        c[t] = alpha[t].sum()
        alpha[t] /= c[t]
    return alpha, c

def backward(O, A, B, c):
    T, N = len(O), A.shape[0]
    beta = np.ones((T, N))
    for t in range(T - 2, -1, -1):
        beta[t] = (A @ (B[:, O[t + 1]] * beta[t + 1])) / c[t + 1]
    return beta

def baum_welch(O, pi, A, B, max_iter=100, tol=1e-6):
    O = np.array(O)
    pi, A, B = pi.copy(), A.copy(), B.copy()
    history = []
    for it in range(max_iter):
        alpha, c = forward(O, pi, A, B)              # E-step
        beta = backward(O, A, B, c)
        history.append(np.log(c).sum())
        gamma = alpha * beta
        xi = np.array([
            alpha[t][:, None] * A * B[:, O[t + 1]] * beta[t + 1] / c[t + 1]
            for t in range(len(O) - 1)
        ])
        pi = gamma[0]                                # M-step
        A = xi.sum(axis=0) / gamma[:-1].sum(axis=0)[:, None]
        for k in range(B.shape[1]):
            B[:, k] = gamma[O == k].sum(axis=0) / gamma.sum(axis=0)
        if it > 0 and abs(history[-1] - history[-2]) < tol:
            break
    return pi, A, B, history`,
      applicationsAndLimits: [
        "Properties & Practicalities: Guaranteed monotonic improvement P(O | λ_new) ≥ P(O | λ_old); reaches local maxima so use multiple random restarts; sum expected counts across multiple training sequences and apply Laplace smoothing on short data.",
        "Applications: Unsupervised training of acoustic models in speech recognition, bioinformatics gene-finding, POS tagging, and handwriting recognition.",
      ],
    },
  },
  {
    id: "BAI702-M5-KALMAN-PARTICLE",
    module: 5,
    topic: "Tracking Methods: Kalman Filter, Extended Kalman Filter (EKF) & Particle Filter",
    question:
      "Explain the graphical model and equations of the Kalman Filter, Extended Kalman Filter (EKF), and Particle Filter (Sequential Monte Carlo) with worked numericals and a comparison table.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q10(a)", "Q10(c)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q10(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 5,
    withinPaperNotes: "Asked TWICE in June/July 2025 (Q10a + Q10c) and in 4/5 papers + Video Q5.6!",
    priority: "4-of-4",
    whyImportant:
      "4/5 VTU frequency + Video Q5.6. Covers linear-Gaussian Kalman Filter, Jacobian-linearized EKF, and non-linear/multi-modal Particle Filter.",
    diagramId: "kalman-particle",
    textbookSource: {
      pdfName: "BAI702-module-5-textbook (1).pdf",
      pdfPage: "23–34",
      sectionLabel: "Sec 16.4 Tracking Methods: 16.4.1 Kalman / EKF & 16.4.2 Particle Filter",
      figureLabel: "Fig. 16.10 Kalman Graphical Model (Page 24) & Fig. 16.16 Particle Filter (Page 31)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bai702/fig-5-3-kalman-filter.png",
      figureLabel: "Figure 5.3: Kalman Filter Tracking a Hidden Trajectory from Noisy Observations",
      videoPage: "Page 19 (Q5.6)",
    },
    crashFormula: "Predict: x̂⁻ = Fx̂, P⁻ = FPFᵀ + Q  |  Gain: K = P⁻Hᵀ(HP⁻Hᵀ + R)⁻¹  |  Update: x̂ = x̂⁻ + K(z − Hx̂⁻)",
    crashBullets: [
      "Shared Recursive Bayes Filter: Predict next hidden state via motion model → Update belief using noisy measurement z_t.",
      "Kalman Filter (Linear-Gaussian): x_t = F x_{t−1} + B u_t + w_t (w_t ~ N(0,Q)); z_t = H x_t + v_t (v_t ~ N(0,R)). Exact Gaussian posterior N(x̂_t, P_t)!",
      "Kalman Gain K_t Intuition: Balances model trust (P⁻) vs sensor trust (R). Large noise R ⇒ K → 0 (trust prediction); tiny R ⇒ K → H⁻¹ (trust measurement).",
      "Extended Kalman Filter (EKF): Handles mild non-linearity x_t = f(x_{t−1})+w_t, z_t = h(x_t)+v_t by linearizing with 1st-order Taylor Jacobians F_t = ∂f/∂x, H_t = ∂h/∂x.",
      "Particle Filter (SIR / Sequential Monte Carlo): Represents arbitrary non-linear & multi-modal posteriors via N weighted particles {x_t^(i), w_t^(i)} using Predict → Weight → Resample (when N_eff < N/2).",
    ],
    fullAnswer: {
      definition:
        "Both the Kalman Filter and Particle Filter are recursive Bayesian state estimators that track an evolving continuous hidden state x_t from noisy sensor measurements z₁…z_t via a Predict–Update loop: p(x_t | z₁:t) ∝ p(z_t | x_t) ∫ p(x_t | x_{t−1}) p(x_{t−1} | z₁:t−1) dx_{t−1}.",
      workingSteps: [
        "1. Kalman Filter (Linear-Gaussian State-Space Model, Jun/Jul 25 Q10a & Dec 25 Q10a):\n• Graphical Structure: Identical Markov chain topology to an HMM (x₁ → x₂ → … → x_T, each emitting z_t), except states x_t and observations z_t are continuous Gaussian vectors.\n• System Equations:\n  – State Transition: x_t = F x_{t−1} + B u_t + w_t,   w_t ~ N(0, Q)\n  – Observation Model: z_t = H x_t + v_t,             v_t ~ N(0, R)\n• Recursive Predict & Update Equations:\n  1) Predict State & Covariance:  x̂_{t|t−1} = F x̂_{t−1} + B u_t,     P_{t|t−1} = F P_{t−1} Fᵀ + Q\n  2) Kalman Gain:                 K_t = P_{t|t−1} Hᵀ ( H P_{t|t−1} Hᵀ + R )⁻¹\n  3) Update State & Covariance:   x̂_t = x̂_{t|t−1} + K_t ( z_t − H x̂_{t|t−1} ),   P_t = ( I − K_t H ) P_{t|t−1}\n• Scalar Worked Check (Dec 25 Q10a): Let F=H=1, Q=0, R=1, prior x̂⁻=10, P⁻=4, measurement z=12. Gain K = 4/(4+1) = 0.8 ⇒ Updated x̂ = 10 + 0.8(12 − 10) = 11.6, P = (1 − 0.8)·4 = 0.8 (uncertainty dropped from 4 to 0.8!).",
        "2. Extended Kalman Filter — EKF (Dec 24/Jan 25 Q10b):\n• Non-Linear Model: x_t = f(x_{t−1}, u_t) + w_t,  z_t = h(x_t) + v_t.\n• Linearization via Jacobians: Compute first-order Taylor Jacobians F_t = ∂f/∂x |_{x̂_{t−1}} and H_t = ∂h/∂x |_{x̂_{t|t−1}}.\n• EKF Steps: (1) Predict x̂_{t|t−1} = f(x̂_{t−1}, u_t) and P_{t|t−1} = F_t P_{t−1} F_tᵀ + Q; (2) Compute innovation y_t = z_t − h(x̂_{t|t−1}) and S_t = H_t P_{t|t−1} H_tᵀ + R; (3) Gain K_t = P_{t|t−1} H_tᵀ S_t⁻¹; (4) Update x̂_t = x̂_{t|t−1} + K_t y_t, P_t = (I − K_t H_t) P_{t|t−1}.\n• Scalar Worked EKF Check: Non-linear measurement z = h(x) = x² + v with R = 0.5, x̂⁻ = 2, P⁻ = 1, observed z = 4.5. Jacobian H = dh/dx = 2x̂⁻ = 4. Innovation y = 4.5 − 2² = 0.5; S = 4(1)(4) + 0.5 = 16.5; K = (1×4)/16.5 = 0.242 ⇒ x̂ = 2 + 0.242(0.5) = 2.121, P = (1 − 0.242×4)·1 = 0.030.",
        "3. Particle Filter — Sequential Monte Carlo (Jun/Jul 25 Q10c & Jun/Jul 26 Q10b):\n• Representation: Approximates arbitrary non-linear, non-Gaussian, multi-modal posteriors by N weighted samples ('particles'): p(x_t | z₁:t) ≈ Σᵢ₌₁ᴺ w_t⁽ⁱ⁾ δ(x_t − x_t⁽ⁱ⁾).\n• Bootstrap / SIR Algorithm (5 Steps):\n  1) Initialize: Draw N particles x₀⁽ⁱ⁾ ~ p(x₀) with equal weights w₀⁽ⁱ⁾ = 1/N.\n  2) Predict (Propagate): Move each particle through non-linear dynamics: x_t⁽ⁱ⁾ ~ p(x_t | x_{t−1}⁽ⁱ⁾).\n  3) Update (Weight): Scale weights by sensor likelihood: w_t⁽ⁱ⁾ ∝ w_{t−1}⁽ⁱ⁾ · p(z_t | x_t⁽ⁱ⁾); normalize Σ w_t⁽ⁱ⁾ = 1.\n  4) Resample (if N_eff = 1/Σ(w_t⁽ⁱ⁾)² < N/2): Draw N particles with replacement proportional to w_t⁽ⁱ⁾ and reset weights to 1/N (culls dead particles, duplicates high-likelihood hypotheses).\n  5) Estimate: Output weighted mean x̂_t = Σ w_t⁽ⁱ⁾ x_t⁽ⁱ⁾ and repeat.",
      ],
      comparisonTable: {
        headers: ["Aspect", "Kalman Filter (KF / EKF)", "Particle Filter (Sequential MC)"],
        rows: [
          ["System & Noise Model", "Linear (or EKF Jacobian), Gaussian noise", "Arbitrary non-linear & non-Gaussian"],
          ["Posterior Distribution", "Single unimodal Gaussian N(x̂, P)", "Arbitrary multi-modal weighted particle cloud"],
          ["Optimality / Accuracy", "Exact & optimal for linear-Gaussian", "Asymptotically exact as N → ∞"],
          ["Multiple Hypotheses", "Cannot track multi-modal ambiguity", "Naturally handles global robot localization"],
          ["Compute Complexity", "Low: O(d³) matrix inversion", "Higher: scales with particles N (parallelizable)"],
        ],
      },
      applicationsAndLimits: [
        "Applications: Radar/missile & vehicle tracking, autonomous navigation & SLAM, financial volatility tracking, and visual object tracking under occlusion.",
      ],
    },
  },
];
