import { QuestionItem } from "@/types/study";

export const M1_M2_QUESTIONS: QuestionItem[] = [
  {
    id: "M1-ML-VS-DL",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "3–4",
      sectionLabel: "Section 1.3 · Deep Learning",
      figureLabel: "Fig. 1.1 Conventional ML vs Deep Learning (Page 3)",
      screenshotPath: "/textbook-pages/m1-p3-fig1-1.png",
    },
    module: 1,
    topic: "Shallow / Conventional ML vs Deep Learning",
    question: "Differentiate conventional Machine Learning (Shallow Architectures) and Deep Learning in feature extraction and representation learning; draw a block diagram.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q1(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q1(a)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "Appeared in ALL 4 VTU papers (100% frequency). Easy 6–10 mark anchor question with a clear block diagram + comparison table.",
    diagramId: "ml-vs-dl",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-1-1-ml-vs-dl.png",
      figureLabel: "Figure 1.1: Conventional ML vs. Deep Learning Feature Pipeline",
      videoPage: "Page 2 (Q1.1)",
    },
    crashBullets: [
      "Shallow ML (SVM, Decision Trees, Logistic Regression) needs manual, hand-crafted feature extraction before classification.",
      "Deep Learning learns hierarchical representations end-to-end directly from raw pixels/text/audio across multiple hidden layers.",
      "Early layers learn low-level edges/textures; deeper layers compose shapes, object parts, and semantics.",
      "DL scales up in accuracy with massive datasets & GPUs, whereas shallow ML plateaus early.",
      "Interpretability & Compute (Video Q1.1): Shallow ML offers transparent weights/tree splits on CPUs; DL operates mostly as a black-box needing GPUs/TPUs.",
      "Always draw the two-row pipeline diagram: [Input → Handcrafted Features → Classifier] vs [Input → Layer 1..N Features + Classifier].",
    ],
    fullAnswer: {
      definition:
        "Machine Learning systems learn patterns from experience data rather than relying on fixed hand-coded rules. Conventional (shallow) ML uses 1–2 simple layers and depends on domain experts to manually engineer features first, whereas Deep Learning stacks dozens or hundreds of hidden layers to learn hierarchical, increasingly abstract representations automatically from raw inputs like pixels, audio, or text.",
      workingSteps: [
        "1. Conventional (Shallow) Machine Learning Pipeline:\n• How it works: Human experts analyze raw data and hand-craft a feature extractor (such as edges, color histograms, or HOG/SIFT descriptors) before feeding that vector to a shallow classifier like Logistic Regression, SVM, or a Decision Tree.\n• Strength & limitation: Works very well on structured/tabular data with smaller datasets, but fails easily on raw high-dimensional inputs like images or speech where designing rules by hand is brittle.",
        "2. Deep Learning Pipeline (End-to-End Hierarchical Learning):\n• How it works: Raw inputs (such as pixel intensities) go straight into stacked hidden layers with zero manual feature coding.\n• Step-by-step abstraction: Lower layers learn simple edges → middle layers combine edges into corners (where edges meet) and contours (object outlines) → higher layers assemble corners/contours into object parts → the final output layer classifies the object.",
        "3. Multistage Information Distillation:\n• Concept: Think of a deep network as a multi-stage filter. Each layer distills raw input into cleaner, more task-relevant signals (for example, turning 28×28 digit pixels step-by-step into stroke loops and finally classes 0–9).",
        "4. AI vs. Machine Learning vs. Deep Learning Hierarchy:\n• Relationship: Artificial Intelligence is the broadest goal of building intelligent machines; Machine Learning is the subfield that learns from data; Deep Learning is the specialized branch of ML using multi-layer neural representations.",
        "5. Loose Brain Inspiration vs. Math Reality:\n• Clarification: Although loosely inspired by biological neurons, deep networks are not literal brain simulations—their layers are grounded in mathematical representation learning, optimization theory, and empirical testing.",
        "6. Two Historical Catalysts Behind Deep Learning's Rise:\n• Why after 2007: Deep nets existed in the 1980s, but failed early due to small datasets and slow CPUs. Two breakthroughs unlocked them: (i) fast GPUs paired with massive labeled datasets, and (ii) automatic end-to-end feature extraction replacing hand-engineered pipelines.",
        "7. Data Scale & Domain-Oblivious Trade-off:\n• Practical rule: Shallow ML wins on small tabular data and limited CPUs with high interpretability (readable weights/trees). Deep Learning excels on huge corpora and is 'domain-oblivious'—nearly the same stacked architecture works across vision, speech, and text without rewriting feature extractors.",
      ],
      comparisonTable: {
        headers: ["Dimension", "Conventional / Shallow ML", "Deep Learning"],
        rows: [
          ["Feature Engineering", "Manual, domain-expert handcrafted extractors", "Automatic hierarchical representation learning from raw data"],
          ["Model Depth", "1–2 representation/transformation layers", "Tens to hundreds of stacked hidden layers"],
          ["Information Flow", "Raw Input → Hand-designed Features → Classifier", "Input → Edges → Corners/Contours → Object Parts → Output"],
          ["Data & Compute", "Effective on small data; runs on standard CPUs", "Needs large datasets; relies on GPUs / distributed compute"],
          ["Adaptability", "Feature pipeline must be redesigned per domain", "Domain-oblivious generic learning across vision, speech, NLP"],
        ],
      },
      applicationsAndLimits: [
        "Text-verified Applications (PDF p. 7): Image classification, speech recognition, handwriting transcription, self-driving cars, machine translation, digital assistants, natural language QA, and board games (Go/Chess).",
        "Key Textbook Limitations (PDF pp. 9–10): Slow/expensive non-convex training on GPUs, heavy dependence on large labeled datasets, difficulty adapting one trained model cleanly to multitask problems without retraining.",
      ],
    },
  },
  {
    id: "M1-OPT-CHALLENGES",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "19–29",
      sectionLabel: "Section 8.2 · Challenges in Neural Network Optimization",
      figureLabel: "Figure 8.2 Cost function surface visualization (Page 24)",
      screenshotPath: "/textbook-pages/m1-p24-opt-surface.png",
    },
    module: 1,
    topic: "Optimization Challenges in Deep Networks",
    question: "Discuss the prominent optimization challenges in training deep neural networks (Ill-conditioning, Local Minima, Saddle Points, Cliffs, Vanishing/Exploding Gradients, Long-Term Dependencies).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(c)", "Q2(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q2(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(b)"], marks: 7 },
      { exam: "June / July 2026", questionNumbers: ["Q1(c)", "Q2(b)", "Q2(c)"], marks: 8 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in both Q1 and Q2 choices in Dec 24/Jan 25 and Jun/Jul 26!",
    priority: "4-of-4",
    whyImportant: "Appeared in ALL 4 papers (multiple times within the same paper!). Central Chapter 8 topic in Module 1.",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-1-3-opt-obstacles.png",
      figureLabel: "Figure 1.3: Key Optimization Obstacles — Ill-Conditioning, Saddle Points, and Cliffs",
      videoPage: "Page 5 (Q1.5)",
    },
    crashBullets: [
      "1. Ill-Conditioning: Steep curvature in one direction & flat in another causes SGD to oscillate across valleys instead of moving toward the minimum.",
      "2. Local Minima & Model Identifiability: Non-convex loss surfaces have countless equivalent minima (weight symmetries); saddle points are far more common in high dimensions.",
      "3. Plateaus, Saddle Points & Flat Regions: Zero gradient where Hessian has both positive and negative eigenvalues slows down first-order optimizers.",
      "4. Cliffs & Exploding Gradients: Repeated multiplication of large weights creates steep cliff walls; solved via gradient clipping.",
      "5. Vanishing Gradients & Long-Term Dependencies: Repeated multiplication by factors < 1 shrinks gradients exponentially (λ^t → 0); mitigated by ReLU, ResNet skip connections, LSTM gates.",
    ],
    crashFormula: "W^t = V diag(λ)^t V⁻¹  (λ > 1 explodes; λ < 1 vanishes)",
    fullAnswer: {
      definition:
        "Training a deep neural network means minimizing a complex, non-convex cost function J(θ) over millions of weights. Unlike smooth bowl-shaped convex problems where gradient descent rolls straight to one global minimum, deep loss landscapes suffer from seven geometric obstacles that slow down, oscillate, or destabilize learning.",
      workingSteps: [
        "1. Ill-Conditioning of the Hessian Matrix H (The Narrow Canyon Problem):\n• Simple intuition: Imagine walking down a steep, narrow canyon—slopes on the left/right walls are huge, while the slope forward along the floor is gentle. Standard SGD keeps bouncing violently between opposite canyon walls instead of walking smoothly down the valley.\n• Mathematical reason: By second-order Taylor expansion, a gradient step −εg changes cost by (−ε gᵀg + ½ ε² gᵀHg). Whenever high curvature makes ½ ε² gᵀHg exceed ε gᵀg, even tiny SGD steps increase the cost!\n• How to diagnose: Loss stops dropping even though gradient norm ||g|| stays large (proving it is NOT stuck at a local minimum).",
        "2. Local Minima & Model Identifiability (Weight Symmetry Traps):\n• Simple intuition: Hidden neurons in the same layer are interchangeable—swapping incoming/outgoing weights between two units produces the exact same mathematical function.\n• Why countless minima exist: Across m layers with n units each, permutation symmetry gives n!^m equivalent minima, and ReLU networks also have scaling symmetry (multiplying incoming weights by α and outgoing weights by 1/α gives the same output).\n• Key exam point: In large deep networks, most local minima have low, near-global cost and are harmless (only small nets risk bad high-cost local minima).",
        "3. Plateaus, Saddle Points & Flat Regions (Most Common Critical Points):\n• Simple intuition: A saddle point looks like a Pringles chip or horse saddle—curving upward along one direction and downward along another—so gradient ∇J = 0 even though it is NOT a minimum.\n• Why they dominate high dimensions: Getting a local minimum across n weights requires all n Hessian eigenvalues to be positive (like flipping n heads in a row, exponentially rare). Most zero-gradient critical points in high dimensions are saddle points with mixed positive and negative eigenvalues.\n• Optimizer behavior: First-order SGD naturally rolls off saddle points downward, whereas basic Newton's method gets pulled toward saddle points (motivating Saddle-Free Newton).",
        "4. Cliffs & Exploding Gradients:\n• Simple intuition: Multiplying large weights repeatedly across deep layers or recurrent steps creates near-vertical cliff walls in the loss surface.\n• What happens: If a step lands on a steep cliff wall, a massive gradient catapults the parameters far away, wiping out earlier progress.\n• Fix: Apply Gradient Clipping—cap the maximum step norm while keeping the downhill direction intact.",
        "5. Vanishing Gradients & Long-Term Dependencies:\n• Simple intuition: Just as multiplying 2 repeatedly explodes, multiplying numbers smaller than 1 (like 0.5^50 ≈ 0) shrinks signals to zero.\n• Mathematical proof: Applying recurrent weight matrix W across t steps scales signals by W^t = V diag(λ)^t V⁻¹. Eigenvalues with |λ_i| > 1 explode exponentially; eigenvalues with |λ_i| < 1 vanish toward zero, erasing gradient credit from distant past inputs.\n• Fix: Feedforward CNNs avoid repeating the same W; RNNs solve it using LSTM/GRU gates and skip connections.",
        "6. Inexact Gradients (Sampling Noise & Intractable Models):\n• Why gradients aren't exact: Computing gradients on small mini-batches introduces sampling variance, and probabilistic models (like Boltzmann machines) have intractable partition functions requiring Monte Carlo approximations such as Contrastive Divergence.",
        "7. Poor Local–Global Structure Correspondence:\n• Simple intuition: Even without local minima or saddle points, local downhill directions may point along a plateau or loop completely around a cost 'mountain' (for instance, softmax −log P(y|x) only reaches zero asymptotically at infinity).\n• Fix: Careful weight initialization places parameters inside a well-connected low plateau from the start.",
      ],
      applicationsAndLimits: [
        "Mitigation Summary from Chapter 8: Use Gradient Clipping for cliffs, ReLU/skip connections & LSTM/GRU for vanishing gradients, Xavier/He initialization for local–global structure, and Momentum/Adam for ill-conditioned ravines.",
        "Negative Diagnostic Test (PDF p. 22): Monitor ||g||² and gᵀHg over epochs; persistent large gradients indicate ill-conditioning rather than local-minimum trapping.",
      ],
    },
  },
  {
    id: "M1-MINIBATCH-GD",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "14–18",
      sectionLabel: "Section 8.1.3 · Batch and Minibatch Algorithms (Text & equations only — no diagram in PDF)",
    },
    module: 1,
    topic: "Batch, Stochastic & Mini-Batch Gradient Descent + Factors",
    question: "Differentiate Batch, Stochastic (SGD) and Mini-Batch Gradient Descent. Explain the key factors influencing mini-batch size and MLE sum decomposition.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(b) (M3)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q5(b) (M3)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(c)", "Q2(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q2(a)", "Q6(c)"], marks: 8 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Appeared twice in Dec 25/Jan 26 (Q1c & Q2b) and twice in Jun/Jul 26 (Q2a & Q6c)!",
    priority: "4-of-4",
    whyImportant: "Appears across Modules 1 & 3 in ALL 4 papers. Mastering this single card covers questions in BOTH Module 1 and Module 3!",
    diagramId: "gd-variants",
    crashBullets: [
      "MLE decomposes into a sum over m examples: θ_ML = arg max_θ ∑ log p_model(x^(i), y^(i); θ), allowing gradient estimation from a subset.",
      "Batch GD uses all m samples per update (stable, exact gradient, slow & memory-heavy). SGD uses 1 sample (fast updates, noisy, escapes shallow minima). Mini-batch uses b samples (32–256).",
      "6 Factors choosing mini-batch size: (1) Larger batches give more accurate gradient estimates with sublinear returns; (2) Very small batches underutilize GPU/multicore vectorization; (3) Memory scales with batch size; (4) GPU hardware prefers powers of 2 (32, 64, 128, 256); (5) Small batches add regularizing noise that improves generalization; (6) Learning-rate coupling (larger batches allow higher LR, while small noisy batches require smaller LR).",
    ],
    crashFormula: "θ_ML = arg max_θ Σ_{i=1..m} log p_model(x^(i), y^(i); θ)",
    fullAnswer: {
      definition:
        "Machine learning loss functions (such as Maximum Likelihood Estimation) are sums or averages over m training samples. Because the total gradient is simply the average of individual sample gradients, we can estimate it accurately using a small random subset (a mini-batch) instead of scanning all m samples before taking a single step.",
      workingSteps: [
        "1. How MLE Decomposes Into a Sum Over Examples:\n• Equation: θ_ML = arg max_θ ∑_{i=1}^m log p_model(x^(i), y^(i); θ), which equals maximizing empirical expectation J(θ) = E_{x,y~p̂_data}[log p_model(x, y; θ)].\n• Why this matters: Because expectation is linear, the exact gradient ∇_θ J(θ) is simply the average gradient across samples, so averaging gradients over a small random mini-batch b (ĝ = (1/m') ∑ ∇_θ L) gives a fast, unbiased estimate.",
        "2. Sublinear Variance Returns & Data Redundancy:\n• Simple intuition: Standard error of an average over n samples is σ / √n. Using 10,000 samples instead of 100 costs 100× more compute, yet cuts error by only 10× (√100)!\n• Why mini-batches win: Real datasets have duplicate/similar patterns, so fast noisy updates reach good accuracy in a fraction of the wall-clock time.",
        "3. Batch Gradient Descent (All m Samples per Step):\n• Working: Evaluates every training example before updating weights once.\n• Trade-off: Gives a smooth, deterministic descent path, but is painfully slow and memory-heavy on large datasets.",
        "4. Stochastic / Online Gradient Descent (b = 1 Sample per Step):\n• Working: Updates weights after every single sample ('online' strictly means learning from a live stream without storing past examples).\n• Trade-off: Immediate updates with high variance noise that helps jump out of shallow traps, but misses GPU matrix parallelism.",
        "5. Mini-Batch Gradient Descent (b = 32 to 256 Samples):\n• Working: Processes a balanced batch (1 < b < m) per step—combining vectorized GPU speed with mild regularizing noise.",
        "6. Six Key Factors Choosing Mini-Batch Size:\n• (i) Gradient accuracy vs compute: Larger batches give lower variance with diminishing sublinear returns.\n• (ii) Multicore/GPU underutilization: Very small batches waste parallel hardware cores, creating a practical lower limit.\n• (iii) Memory ceiling: Storing layer activations scales linearly with batch size, setting the upper memory limit.\n• (iv) Power-of-2 hardware alignment: GPUs execute matrix tiles fastest on powers of 2 (32, 64, 128, 256; or 16 for huge models).\n• (v) Regularizing noise effect: Small batches (even b = 1) inject sampling noise that reduces overfitting and improves generalization, though requiring a smaller learning rate.\n• (vi) Optimizer sensitivity: First-order SGD/Adam work well around b ≈ 100, whereas second-order Hessian methods (H⁻¹g) amplify sampling noise and need huge batches (b ≈ 10,000).",
        "7. Why Random Shuffling Matters:\n• Exam rule: Sequential data logs (e.g., all blood tests from Patient 1, then Patient 2) create biased mini-batches. Always shuffle data before training; note that only Epoch 1 sees truly unbiased fresh samples before epochs reuse data.",
      ],
      comparisonTable: {
        headers: ["Variant", "Samples / Step", "Convergence Path", "Hardware Parallelism", "Memory Cost"],
        rows: [
          ["Batch GD", "All m examples", "Smooth, deterministic", "Underutilized if dataset exceeds RAM", "Very High"],
          ["Stochastic GD", "1 example (online)", "Noisy, high-variance", "Poor (cannot vectorize across GPU)", "Minimal"],
          ["Mini-Batch GD", "b examples (32–256)", "Fast convergence + regularizing noise", "Optimal GPU/TPU matrix utilization", "Moderate (power-of-2)"],
        ],
      },
      applicationsAndLimits: [
        "Second-order optimizers (computing H⁻¹g) amplify small gradient estimation errors when H is poorly conditioned, demanding very large minibatches (~10,000).",
        "Always shuffle correlated datasets (such as patient records or ordered classes) before constructing minibatches.",
      ],
    },
  },
  {
    id: "M1-WHY-DL-PARADIGMS",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "5–10",
      sectionLabel: "Sections 1.3–1.5 · Why Deep Learning & Classification",
      figureLabel: "Fig. 1.3 Deep learning network for digit classification (Page 5)",
      screenshotPath: "/textbook-pages/m1-p5-digit-nn.png",
    },
    module: 1,
    topic: "Machine Learning Paradigms, Why DL & Classification Code",
    question: "Explain Supervised, Unsupervised and Semi-supervised learning with examples; why Deep Learning is widely used; and write a Python DNN program for classification.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(b)", "Q2(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q1(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(a)"], marks: 7 },
      { exam: "June / July 2026", questionNumbers: ["Q1(b)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "Appeared in ALL 4 papers in different combinations (ML paradigms, Why DL, DNN classification snippet).",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-1-4-ai-ml-dl.png",
      figureLabel: "Figure 1.4: AI ⊃ ML ⊃ DL Hierarchy and Layered Digit Classification",
      videoPage: "Page 6 (Q1.7)",
    },
    crashBullets: [
      "Supervised Learning: Labeled (x, y) pairs → classification (spam detection) & regression (house price).",
      "Unsupervised Learning: Unlabeled x only → clustering (k-means), dimensionality reduction (PCA), density estimation.",
      "Semi-Supervised Learning: Few labeled + many unlabeled samples (e.g., medical scans where labeling is expensive).",
      "Reinforcement Learning: Agent learns via rewards/penalties from environment interaction (robotics, Atari/Go).",
      "Why DL & Video Q1.3 Binary Classifier: Big data + GPU/TPU + automatic feature hierarchy; Q1.3 uses make_classification → Dense(64, relu) → Dense(32, relu) → Dense(16, relu) → Dense(1, sigmoid) with binary_crossentropy & Adam.",
    ],
    fullAnswer: {
      definition:
        "Machine Learning solves problems by adapting parameters from experience across four main paradigms—Supervised, Unsupervised, Semi-Supervised, and Reinforcement Learning. Deep Learning became the leading approach after 2007 because multi-layer networks automate feature discovery directly from raw data and scale cleanly with GPUs and big data.",
      workingSteps: [
        "1. Supervised Learning (Learning with a Teacher):\n• How it works: Every training example is a labeled pair (attributes, label). The model predicts outputs for given inputs and compares against true labels to minimize error.\n• Types & goal: Supports discrete Classification (e.g., spam vs not-spam) and continuous Regression (e.g., house price prediction), aiming to generalize accurately to unseen inputs.",
        "2. Unsupervised Learning (Finding Hidden Structure Without Labels):\n• How it works: Only raw input vectors x are provided—zero target labels.\n• Three core tasks: (a) Clustering (grouping similar items by similarity, e.g., k-means), (b) Density Estimation (learning the input probability distribution), and (c) Visualization / Dimensionality Reduction (projecting complex data to 2D/3D).",
        "3. Semi-Supervised Learning & Reinforcement Learning:\n• Semi-Supervised: Combines a small set of expensive labeled samples with abundant unlabeled samples—using unlabeled data first to learn good representations before fine-tuning on labels.\n• Reinforcement Learning: No explicit correct-answer labels exist at each step; instead, an agent explores actions and adapts its strategy using delayed reward/penalty signals (used in helicopter control, legged robotics, network routing, and factory automation).",
        "4. Why Deep Learning Outperforms Conventional ML:\n• Core reasons: Automates feature engineering from raw pixels/audio/text; leverages huge labeled/unlabeled corpora + GPU/TPU hardware; captures intricate nonlinear functions; generalizes well with regularization; and is 'domain-oblivious' across vision, speech, and NLP.",
        "5. Real-World Breakthroughs Achieved:\n• Examples: Near-human image classification, speech recognition, handwriting transcription, autonomous driving, digital assistants (Siri, Alexa, Cortana, Google Now), search/ad targeting, chatbots, natural language QA, and superhuman Go/Shogi/Chess play.",
        "6. How a Deep Neural Network Trains Internally:\n• Step-by-step cycle: Inputs pass through sequences of parameterized weight layers (starting random with high error) → a Loss/Objective function scores prediction error against targets → Backpropagation + Optimizer iteratively nudges weights downhill until predictions match targets (see both Python Keras binary & multi-class snippets below).",
      ],
      mathOrCode: `import tensorflow as tf
from tensorflow.keras import layers, models
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split

# 1. Video Q1.3: Binary Classification DNN on Synthetic Tabular Dataset
X, y = make_classification(n_samples=1000, n_features=20, n_classes=2, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
bin_model = models.Sequential([
    layers.Dense(64, activation='relu', input_shape=(20,)),
    layers.Dense(32, activation='relu'),
    layers.Dense(16, activation='relu'),
    layers.Dense(1, activation='sigmoid')
])
bin_model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
bin_model.fit(X_train, y_train, epochs=15, batch_size=32, validation_split=0.1)

# 2. Multi-Class Digit Classifier (Fig. 1.4 / 28x28 MNIST -> 10 Softmax classes)
mnist_model = models.Sequential([
    layers.Flatten(input_shape=(28, 28)),
    layers.Dense(256, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(128, activation="relu"),
    layers.Dense(10, activation="softmax")
])
mnist_model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])`,
      applicationsAndLimits: [
        "Main Challenges (PDF Sec. 1.6, pp. 9–10): High-parameter non-convex optimization is ill-posed; scarce labeled data in niche fields remains hard; retraining/reassessment is required when transferring across distinct tasks.",
      ],
    },
  },
  {
    id: "M1-LEARNING-VS-OPT",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "11–13",
      sectionLabel: "Section 8.1 · How Learning Differs from Pure Optimization (Text & equations only — no diagram in PDF)",
    },
    module: 1,
    topic: "How Learning Differs from Pure Optimization",
    question: "With appropriate mathematical equations, explain how Machine Learning differs from Pure Optimization.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q2(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q2(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Direct Section 8.1 question from Module 1 textbook; tests the core risk-minimization equations.",
    crashBullets: [
      "Pure optimization directly minimizes a known objective function f(θ). ML wants to minimize expected generalization error (Risk J(θ)) over an UNKNOWN true data distribution p_data.",
      "True Risk: J(θ) = E_{(x,y) ~ p_data} [ L(f(x; θ), y) ] — cannot be computed directly because p_data is unknown.",
      "Empirical Risk: J_hat(θ) = (1/m) Σ L(f(x^(i); θ), y^(i)) over finite training set.",
      "Overfitting risk: Driving empirical risk J_hat(θ) to zero can hurt generalization on unseen test data.",
      "Therefore ML uses Surrogate Losses + Early Stopping + Regularization rather than blind exact minimization.",
    ],
    crashFormula: "J(θ) = E_{(x,y)~p_data}[L(f(x;θ),y)]  vs  Ĵ(θ) = (1/m) Σ L(f(x^(i);θ), y^(i))",
    fullAnswer: {
      definition:
        "Pure optimization has one direct goal: find parameters θ that minimize a known function J(θ) as low as possible. Machine Learning is indirect: our real goal is low error on unseen test data (called Risk P), which we cannot measure directly during training—so we minimize a training cost J(θ) hoping test performance P improves alongside it.",
      workingSteps: [
        "1. Training Cost Function J(θ) (What We Actually Optimize):\n• Formula: J(θ) = E_{(x,y)~p̂_data}[L(f(x; θ), y)], where f(x; θ) is the network prediction, y is the true label, and L is the per-sample loss (we can also add θ inside L for regularization, or omit y for unsupervised tasks).\n• Meaning: Averages loss across the empirical training distribution p̂_data.",
        "2. True Risk J*(θ) (The Ideal Goal Over All Future Data):\n• Formula: J*(θ) = E_{(x,y)~p_data}[L(f(x; θ), y)].\n• Key insight: Here the expectation is taken over the true underlying data-generating distribution p_data. If we knew p_data completely, learning would simply be pure optimization!",
        "3. Empirical Risk Minimization — ERM (Practical Approximation):\n• Formula: Substitute unknown p_data with the empirical distribution p̂ over our m training samples: (1/m) ∑_{i=1}^m L(f(x^(i); θ), y^(i)).\n• Hope: By driving training error down on m representative samples, true unseen Risk also drops.",
        "4. Two Reasons Naive ERM Breaks Down in Deep Learning:\n• Overfitting: High-capacity deep networks can memorize all m training samples (zero training loss) while failing completely on unseen test data.\n• Non-differentiable metrics: Key exam/task metrics like 0-1 classification error have zero or undefined slopes everywhere, so gradient descent cannot optimize them directly.",
        "5. Different Stopping & Loss Rules (Surrogate Loss + Early Stopping):\n• Pure optimization vs ML: Pure optimization runs until gradients hit zero (∇J ≈ 0). Deep learning swaps hard metrics for a smooth surrogate loss (negative log-likelihood / cross-entropy) and stops early when validation error starts rising—often while training gradients are still large!",
        "6. Mini-Batch Sampling Instead of Exact Gradients:\n• Practical difference: Rather than computing exact gradients over the whole dataset before each move, ML takes fast noisy steps using randomly sampled mini-batches.",
      ],
      mathOrCode: `Training Objective:  J(θ)  = E_{(x,y)~p̂_data}[ L(f(x;θ), y) ] = (1/m) Σ L(f(x^(i);θ), y^(i))   (Eq. 8.1 / 8.3)
True Risk (Ideal):   J*(θ) = E_{(x,y)~p_data}[ L(f(x;θ), y) ]                                 (Eq. 8.2)`,
      applicationsAndLimits: [
        "Key Exam Distinction: Pure optimization minimizes J(θ) directly until ∇J ≈ 0; ML indirectly optimizes test performance P via surrogate loss + early stopping on validation error.",
      ],
    },
  },
  {
    id: "M1-SURROGATE-EARLYSTOP",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "13–14",
      sectionLabel: "Section 8.1.2 · Surrogate Loss Functions & Early Stopping (Text & equations only — no diagram in PDF)",
    },
    module: 1,
    topic: "Surrogate Loss Functions & Early Stopping",
    question: "Define Surrogate Loss function and Early Stopping with a neat curve, and explain why they are needed in deep learning.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(b)"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant: "Direct Section 8.1.2 question in Dec 2025/Jan 2026 (10 marks paired with mini-batch factors).",
    diagramId: "surrogate-early-stop",
    crashBullets: [
      "0-1 classification loss is step-like (zero gradient almost everywhere) and NP-hard/exponential to minimize directly.",
      "Surrogate Loss: Smooth, differentiable proxy loss (e.g., Negative Log-Likelihood / Cross-Entropy) that estimates class probabilities and upper-bounds classification error.",
      "Early Stopping: Monitor validation error during training; halt and restore weights when validation loss starts rising while training loss still falls.",
      "Acts as an effective hyperparameter-free regularizer limiting model capacity.",
    ],
    fullAnswer: {
      definition:
        "A Surrogate Loss Function is a smooth, differentiable proxy objective (such as Cross-Entropy / Negative Log-Likelihood) trained in place of a non-differentiable target metric like 0-1 classification error. Early Stopping is a validation-based stopping rule that halts training at the lowest validation error before the network begins memorizing training noise.",
      workingSteps: [
        "1. Why 0-1 Classification Loss Cannot Be Optimized Directly:\n• Problem: Exact 0-1 loss counts 0 for right answers and 1 for wrong answers—a flat staircase whose derivative is zero almost everywhere, leaving backpropagation with zero learning signal.\n• Complexity: Finding the exact global minimum of expected 0-1 loss is intractable (exponential in input dimension even for linear classifiers).",
        "2. Negative Log-Likelihood as a Surrogate Loss:\n• How it works: Instead of step-shaped 0-1 error, classifiers minimize −log P(y | x; θ) (negative log-likelihood of the true class).\n• Why it helps: It gives smooth, informative gradients everywhere and pushes the model to output accurate class probabilities so Bayes-optimal decisions minimize expected errors.",
        "3. Hidden Bonus — 'Learning More' Past Zero Training Error:\n• Intuition: Even after every training example is already classified 100% right (0% training error), minimizing the surrogate loss continues widening decision margins—making predictions more confident and noticeably boosting unseen test accuracy.",
        "4. Pure Optimization Halting vs. Deep Learning Early Stopping:\n• Contrast: Pure optimizers stop only when gradients reach zero (stationary critical point). Deep learning monitors true validation metrics (0-1 error or validation loss) and stops early—frequently while the surrogate gradient norm is still large.",
        "5. How Early Stopping Works Step by Step:\n• Curve behavior: During early epochs, both training error and validation error decrease together. After an optimal point, training error keeps dropping while validation error bends upward (the U-curve of overfitting).\n• Action: Track validation loss every epoch, snapshot weights θ* at the lowest validation score, and restore θ* once validation error climbs (acting as an effective regularizer similar to L2 weight decay).",
      ],
      applicationsAndLimits: [
        "Acts as an effective capacity regularizer similar to L2 weight decay by bounding total distance moved from initialization.",
        "Requires setting aside a clean validation split from training data.",
      ],
    },
  },
  {
    id: "M2-CONV-OP",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "6–8",
      sectionLabel: "Section 2.4 · Convolution Operation",
      figureLabel: "Fig. 2.4 Convolution operation (Page 7)",
      screenshotPath: "/textbook-pages/m2-p7-conv.png",
    },
    module: 2,
    topic: "Convolution Operation with Worked Example",
    question: "Explain the complete working of the 2D Convolution Operation with a numerical example and output-size formula.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q4(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q4(c)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "Appeared in ALL 4 VTU papers! Guaranteed numerical/diagram marks if you trace a clean 4×4 or 5×5 input with a 3×3 filter.",
    diagramId: "conv-operation",
    crashBullets: [
      "Convolution slides a small learnable filter/kernel K (e.g., 3×3) across an input matrix I, computing element-wise multiplication + sum at each spatial position to build a Feature Map.",
      "Output dimension formula: O = floor((W - F + 2P) / S) + 1 (W=input, F=filter, P=padding, S=stride).",
      "Example: 4×4 input with 3×3 filter, P=0, S=1 → O = (4 - 3)/1 + 1 = 2×2 feature map.",
      "Detects local spatial patterns (edges, corners) regardless of position (translation equivariance).",
    ],
    crashFormula: "O = ⌊(W − F + 2P) / S⌋ + 1",
    fullAnswer: {
      definition:
        "In a Convolutional Neural Network, 2D Convolution is the core mathematical filter operation where a small learnable matrix K (called a kernel or filter) slides across a 2D input image A, multiplying overlapping pixels and summing them into a single activation map value showing where visual features (edges, corners) appear.",
      workingSteps: [
        "1. Discrete 1D & 2D Convolution Equations:\n• 1D Convolution: (f * g)(n) = ∑_m f(m) g(n − m) = ∑_m f(n − m) g(m) (symmetric/commutative).\n• 2D Image Convolution: For input image A and m×n kernel K, F(i, j) = (A * K)(i, j) = ∑_m ∑_n A(m, n) K(i − m, j − n) = ∑_m ∑_n A(i − m, j − n) K(m, n).",
        "2. Convolution vs. Cross-Correlation (Why Libraries Don't Flip K):\n• Key difference: True mathematical convolution flips the kernel K horizontally and vertically before sliding. Cross-correlation skips flipping: F(i, j) = ∑_m ∑_n A(i + m, j + n) K(m, n).\n• Why CNNs use cross-correlation: Since kernels are learned from data anyway (a flipped filter learns the flipped weights directly), frameworks like TensorFlow/PyTorch implement cross-correlation under the name 'convolution' for simple inner-product speed.",
        "3. Output Feature Map Size Formula & 128×128 Textbook Example:\n• Formula: O = ⌊(A − K + 2P) / S⌋ + 1 (where A = input width, K = filter width, P = zero-padding, S = stride).\n• Numerical check: A 128×128 input convolved with 5 filters of size 5×5, S = 1, P = 0 produces O = ((128 − 5 + 0) / 1) + 1 = 124, so the output volume is 124 × 124 × 5.",
        "4. Worked 4×4 Matrix Check (#1 Symmetric Kernel):\n• Setup: Input A = [[1,2,0,1], [0,1,3,2], [1,0,2,1], [2,1,0,1]], Filter K = [[1,0,1], [0,1,0], [1,0,1]], P = 0, S = 1 → Output size (4 − 3)/1 + 1 = 2 × 2.\n• All 4 dot products: Top-left (0,0) = 5; Top-right (0,1) = (2·1 + 0·0 + 1·1) + (0·1 + 1·3 + 0·2) + (1·0 + 0·2 + 1·1) = 7; Bottom-left (1,0) = 5; Bottom-right (1,1) = 7 → Feature map F = [[5, 7], [5, 7]].",
        "5. Video Q2.4 Worked 4×4 Vertical-Edge Detector Example:\n• Setup: Given I = [[1,2,0,1], [3,1,2,0], [0,1,3,2], [2,0,1,1]] and vertical edge kernel K = [[1,0,-1], [1,0,-1], [1,0,-1]] with P = 0, S = 1.\n• All 4 dot products: Out[0,0] = (1+3+0) − (0+2+3) = −1; Out[0,1] = (2+1+1) − (1+0+2) = +1; Out[1,0] = (3+0+2) − (2+3+1) = −1; Out[1,1] = (1+1+0) − (0+2+1) = −1 → Output Map = [[-1, 1], [-1, -1]].",
        "6. Bias Addition & Activation:\n• Final step: After computing weighted sums F(i, j), add a learnable bias term b and apply a non-linear activation such as ReLU f(x) = max(0, x) before forwarding to pooling.",
      ],
      mathOrCode: `Convolution (flipped kernel, Eq. 2.1):       F(i,j) = Σ_m Σ_n A(m,n) · K(i−m, j−n)
Cross-Correlation (no flip, Eq. 2.3):     F(i,j) = Σ_m Σ_n A(i+m, j+n) · K(m,n)
Output Map Size Formula (PDF p. 10):       O = ⌊(A − K + 2P) / S⌋ + 1
Textbook 128×128 Example (PDF p. 10):      5 filters of 5×5, P=0, S=1 → O = ((128−5)/1)+1 = 124 → 124×124×5

Video Q2.4 Worked 4×4 Vertical Edge Example (P=0, S=1):
  Input I = [[1,2,0,1], [3,1,2,0], [0,1,3,2], [2,0,1,1]]
  Kernel K = [[1,0,-1], [1,0,-1], [1,0,-1]]
  Out[0,0] = (1+3+0) - (0+2+3) = -1   |  Out[0,1] = (2+1+1) - (1+0+2) = +1
  Out[1,0] = (3+0+2) - (2+3+1) = -1   |  Out[1,1] = (1+1+0) - (0+2+1) = -1
  Final Output Feature Map = [[-1, 1], [-1, -1]]`,
      applicationsAndLimits: [
        "Used across digital signal processing, statistics, NLP (1D), computer vision (2D), speech spectrograms, and video analysis (4D).",
      ],
    },
  },
  {
    id: "M2-CNN-LAYERS",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "9–15",
      sectionLabel: "Section 2.5 · Architecture of CNN",
      figureLabel: "Fig. 2.5 Convolution filter & feature map (Page 9)",
      screenshotPath: "/textbook-pages/m2-p9-cnn-arch.png",
    },
    module: 2,
    topic: "CNN Architecture & Major Layers",
    question: "What is a Convolution Layer? Explain the major layers of a Convolutional Neural Network (Input, Conv, ReLU, Pooling, Fully Connected, Softmax/Loss) and their roles.",
    marksRange: "6–12",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(a)", "Q4(a)", "Q4(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q5(a) (M3)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q3(b)"], marks: 12 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "Appeared in ALL 4 papers (6 to 12 marks). Core architecture question across Modules 2 & 3.",
    diagramId: "cnn-stack",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-2-1-cnn-arch.png",
      figureLabel: "Figure 2.1: Standard Convolutional Neural Network Architecture",
      videoPage: "Page 7 (Q2.2)",
    },
    crashBullets: [
      "Input Layer: Holds raw image tensor (H × W × C, e.g., 224×224×3 RGB).",
      "Convolution Layer: Applies learnable K×K filters to extract spatial feature maps (edges → textures → parts).",
      "Activation Layer (ReLU): f(x) = max(0, x) introduces non-linearity & speeds convergence.",
      "Pooling / Subsampling Layer: Max/Avg pooling (e.g., 2×2 stride 2) halves H & W, reducing parameters & giving translation invariance.",
      "Fully Connected (FC) Layer: Flattens spatial maps into a 1D vector for high-level reasoning.",
      "Output / Loss Layer: Softmax converts logits to class probabilities; Cross-Entropy computes loss.",
    ],
    fullAnswer: {
      definition:
        "A Convolutional Neural Network (CNN) is a deep architecture modeled after the visual cortex—where localized neurons react to vertical, horizontal, or diagonal edges—tailored for grid-structured inputs like 2D images, 1D time-series, and 4D video. Every CNN splits cleanly into a Feature Extraction stage (Conv + ReLU + Pooling) and a Classification stage (Flattened Fully Connected + Softmax/SVM).",
      workingSteps: [
        "1. Why Fully Connected Networks Fail on Images & CNN's 3 Pillars:\n• The problem: Connecting every pixel of a 200×200 RGB image to dense hidden neurons explodes weight counts into millions and ignores 2D spatial layout.\n• Three structural pillars: CNNs fix this using Local Receptive Fields (sparse local patches), Weight Sharing (one sliding filter across the image), and Subsampling/Pooling.",
        "2. Convolutional Layer (Feature Detector):\n• Role: Slides multiple learnable K×K filters across the input to extract edges, corners, and textures into 2D feature maps, plus bias.\n• Scale & hyperparameters: For instance, AlexNet layer 1 uses 96 filters of 11×11 and VGGNet uses 96 filters of 7×7 or 64 filters. Controlled by 4 settings: Filter Size, Number of Filters, Stride (S), and Zero Padding (P).",
        "3. Activation Function Layer (Adding Non-Linearity):\n• Role: Applies an element-wise continuous, differentiable non-linear function to every feature map so stacked layers learn complex curves instead of collapsing into a single linear transform.\n• Common choices: ReLU f(x) = max(0, x) is the primary choice alongside Sigmoid, Tanh, and Swish.",
        "4. Pooling / Subsampling Layer (Spatial Shrinking):\n• Role: Down-samples spatial width and height (e.g., 2×2 Max Pooling, Average Pooling, or L2-norm Pooling) after Conv+ReLU.\n• Why it helps: Exact pixel coordinates matter less than whether a feature exists—shrinking resolution cuts computation, memory, and makes predictions shift-tolerant.",
        "5. Fully Connected (FC) Classification Layers:\n• Role: After stacked Conv+Pool layers distill rich object parts, FC layers flatten spatial maps into a 1D vector where every neuron connects densely to weigh global evidence across all features.",
        "6. Output Head — Softmax or SVM Classifier:\n• Role: Converts final FC logits into class probabilities summing to 1 (Softmax) or selects the top margin class score (SVM).",
        "7. Dropout & Batch Normalization (Overfitting Protection):\n• Role: Because dense FC layers hold the most parameters, Dropout randomly turns off a fraction p of neurons during training (restoring them for inference) to prevent co-adaptation, while Batch Normalization keeps layer activations balanced for faster convergence.",
      ],
      applicationsAndLimits: [
        "Two-Stage Summary (PDF p. 14): Conv + ReLU + Pooling = Feature Extraction Stage; Flattened FC + Softmax/SVM = Classification Stage.",
        "Applications (PDF p. 1): Image classification, object detection, speech recognition, NLP, medical imaging, robotics, and self-driving vision.",
      ],
    },
  },
  {
    id: "M2-ACTIVATIONS",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "11–13",
      sectionLabel: "Section 2.5 · Activation Functions (Sigmoid, Tanh, ReLU, Swish)",
      figureLabel: "Fig. 2.7 Tanh & Fig. 2.8 ReLU activation functions (Page 12)",
      screenshotPath: "/textbook-pages/m2-p12-tanh-relu.png",
    },
    module: 2,
    topic: "Activation Functions (ReLU, Sigmoid, Tanh, Softmax)",
    question: "Explain Activation Functions in Neural Networks with expressions and graphs: (i) ReLU, (ii) Logistic / Sigmoid, (iii) Tanh, and (iv) Softmax.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q4(a)"], marks: 8 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Predictable, structured 8–10 mark question with 4 crisp equations, output ranges, and plots.",
    diagramId: "activations",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-2-2-activations.png",
      figureLabel: "Figure 2.2: Comparison of ReLU, Sigmoid, and Tanh Activation Functions",
      videoPage: "Page 8 (Q2.3)",
    },
    crashBullets: [
      "Without non-linear activations, stacked layers collapse into a single linear transformation.",
      "ReLU: f(x) = max(0, x), range [0, ∞). Fast, avoids positive-side vanishing gradient; risk of dying ReLU for x < 0.",
      "Sigmoid: σ(x) = 1 / (1 + e^-x), range (0, 1). Good for binary output probabilities; saturates & causes vanishing gradients.",
      "Tanh: tanh(x) = (e^x - e^-x) / (e^x + e^-x), range (-1, 1). Zero-centered (better than sigmoid in hidden layers), still saturates.",
      "Softmax: σ(z)_i = e^{z_i} / Σ_j e^{z_j}, outputs probability distribution summing to 1 for multi-class output.",
    ],
    crashFormula: "ReLU: max(0,x) | Sigmoid: 1/(1+e⁻ˣ) | Tanh: (eˣ−e⁻ˣ)/(eˣ+e⁻ˣ) | Softmax: e^{z_i}/Σe^{z_j}",
    fullAnswer: {
      definition:
        "An activation function sits immediately after a convolution or dense layer and applies a non-linear curve to weighted sums. Without activation functions, even a 100-layer neural network mathematically collapses into a single flat linear equation and cannot learn real-world curved decision boundaries.",
      workingSteps: [
        "1. Why Non-Linearity & Differentiability Matter:\n• Core rule: Activation functions squash or threshold raw weighted sums and must be continuous/differentiable so backpropagation can compute gradients cleanly.",
        "2. Logistic / Sigmoid Function:\n• Formula & range: σ(x) = 1 / (1 + e^{−x}), squashing any real value into an S-curve between (0, 1).\n• When to use & flaw: Great for binary output probabilities, but fails in deep hidden layers because both tails go flat (maximum slope is only 0.25 at x = 0), causing vanishing gradients.",
        "3. Hyperbolic Tangent — Tanh:\n• Formula & range: tanh(x) = (e^x − e^{−x}) / (e^x + e^{−x}), mapping inputs into (−1, 1).\n• Why better than Sigmoid: Zero-centered (negative inputs stay negative and 0 stays 0), speeding hidden-layer updates—though extreme positive/negative values still saturate.",
        "4. Softmax (Normalized Exponential) Function:\n• Formula: σ(x_j) = e^{x_j} / ∑_{k=1}^n e^{x_k}.\n• Role: Used specifically in multi-class output layers (like 10 digits or 1,000 ImageNet classes) to turn raw scores into clean probabilities summing to 1.",
        "5. Rectified Linear Unit — ReLU:\n• Formula & range: f(x) = max(0, x) — outputs 0 for negative inputs and passes positive values straight through with slope 1 ([0, ∞)).\n• Why it dominates deep learning: Trains several times faster than Sigmoid/Tanh with zero positive saturation (watch out only for 'dying ReLUs' when inputs stay negative).",
        "6. Self-Gated Activation — SWISH:\n• Formula: f(x) = x · σ(x) where σ(x) = 1 / (1 + e^{−x}), forming a smooth curve that dips slightly below zero for negative inputs before rising linearly.",
      ],
      comparisonTable: {
        headers: ["Function", "Equation", "Range", "Main Advantage", "Limitation"],
        rows: [
          ["ReLU", "max(0, x)", "[0, ∞)", "Trains several times faster; no positive saturation", "Zero gradient for x < 0 (dying units)"],
          ["Sigmoid", "1 / (1 + e⁻ˣ)", "[0, 1]", "Smooth S-curve; interprets binary probabilities", "Vanishing gradient in deep layers; not zero-centered"],
          ["Tanh", "(eˣ−e⁻ˣ)/(eˣ+e⁻ˣ)", "[−1, 1]", "Maps 0 near 0 & negatives strongly negative", "Still saturates for large |x|"],
          ["Softmax", "e^{x_j} / Σ e^{x_k}", "(0, 1), Σ=1", "Generalized multi-class output probability distribution", "Used at final classification head only"],
          ["Swish", "x · σ(x)", "(≈−0.28, ∞)", "Smooth non-monotonic self-gated curve", "Slightly higher compute than ReLU"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always sketch Fig. 2.6 (Sigmoid S-curve), Fig. 2.7 (Tanh centered at origin), Fig. 2.8 (ReLU hinge at 0), and write all four equations cleanly.",
      ],
    },
  },
  {
    id: "M2-CNN-EVOLUTION",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "2–5",
      sectionLabel: "Section 2.3 · Evolution of CNN Models",
      figureLabel: "Fig. 2.2 Residual connection in ResNet (Page 4)",
      screenshotPath: "/textbook-pages/m2-p4-resnet.png",
    },
    module: 2,
    topic: "Evolution of CNN Architectures",
    question: "List and explain the historical evolution of CNN models (LeNet → AlexNet → ZFNet → VGGNet → GoogLeNet → ResNet).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Easy timeline story with years, ImageNet error rates, and key innovations from Chapter 2.",
    crashBullets: [
      "Biological & Early Origins (Video Q2.1): Hubel & Wiesel (1959–1962) discovered simple/complex visual cortex cells; Fukushima (1980) introduced Neocognitron (S-cells & C-cells).",
      "LeNet-5 (1998, LeCun): First practical CNN for handwritten digit recognition (32×32 input, 5×5 filters, average pooling).",
      "AlexNet (2012, Krizhevsky): Won ILSVRC 2012 (15.3% top-5 error); introduced ReLU, Dropout, Data Augmentation, Dual-GPU training.",
      "ZFNet (2013): ILSVRC 2013 winner; shrank AlexNet first layer 11×11 stride 4 → 7×7 stride 2 to retain finer features.",
      "VGGNet (2014): Proved depth matters (16/19 layers, 7.32% error) using uniform stacked 3×3 filters + 2×2 max pooling.",
      "GoogLeNet (2014/2015): 22 layers, Inception module (parallel 1×1, 3×3, 5×5 convs + pooling) with 1×1 bottlenecks.",
      "ResNet (2015): 152 layers with residual skip connections (H(x) = F(x) + x) solving degradation/vanishing gradients.",
    ],
    fullAnswer: {
      definition:
        "Modern Convolutional Neural Networks evolved from Hubel & Wiesel's visual cortex discovery (1959–1962) and Fukushima's Neocognitron (1980) through modern ILSVRC breakthroughs—cutting ImageNet Top-5 error from 26% (2010–2011) down to 3.6% (ResNet 2015), beating human error (~5–10%).",
      workingSteps: [
        "1. Biological Origins & LeNet (1998):\n• Early foundations: Inspired by Hubel & Wiesel (simple/complex visual cortex cells) and Fukushima's Neocognitron (1980, S-cells & C-cells), Yann LeCun's LeNet (1998) became the first practical backprop CNN for MNIST digits & bank checks.\n• Why it couldn't scale yet: Limited small datasets, slow CPUs, and vanishing gradients from Sigmoid/Tanh activations.",
        "2. AlexNet (2012 — The Modern Deep Learning Breakthrough):\n• Impact: Won ILSVRC 2012, dropping Top-5 error from 26% to ~15% (15.3%).\n• How it succeeded: Combined ImageNet (15M images across 22,000+ categories), dual GTX 580 GPUs trained 5–6 days, ReLU activation to stop gradient decay, and Dropout across 5 Conv + 3 Pool + 3 FC + 1000-Softmax layers.",
        "3. ZFNet (2013 — Visualizing & Refining Kernels):\n• Improvement: Won ILSVRC 2013 by shrinking AlexNet's first layer filter from 11×11 (stride 4) to 7×7 (stride 2), keeping finer edge features with fewer dead neurons.",
        "4. VGGNet (2014 — Deeper Uniform Filters):\n• Core idea: Replaced mixed large kernels with uniform stacked 3×3 convolutions + 2×2 max pooling (stride 1, padding 1) across 16–19 layers, cutting Top-5 error to 7.32%.",
        "5. GoogLeNet / Inception (2014/2015 — Multi-Scale Parallelism):\n• Core idea: 22 layers deep (2 conv, 4 max-pool, 9 Inception modules, Softmax), hitting 6.7% error with 12× fewer weights than AlexNet by running parallel 1×1, 3×3, 5×5, and pool paths compressed by 1×1 bottlenecks (later refined into Inception-v3, 2016).",
        "6. ResNet (2015 — 152 Layers via Skip Connections):\n• Problem solved: Stacking too many sequential layers causes degradation and dying neurons. Microsoft Research added shortcut skip connections computing F(x) + x directly across Conv-ReLU-Conv blocks, letting gradients pass unimpeded to win ILSVRC 2015 at 3.6% Top-5 error (fewer weights than VGG-16!).",
        "7. Lightweight & Hybrid Models (2017 — Mobile Efficiency):\n• Key models: Inception-ResNet (Inception + skips); Xception (36 layers across 14 depthwise-separable modules); SqueezeNet (AlexNet accuracy with 50× fewer parameters using 1×1 substitutions and delayed pooling); ShuffleNet (group convolutions + channel shuffle for mobile).",
      ],
      comparisonTable: {
        headers: ["Model (Table 2.1)", "Year / Depth", "Top-1 Accuracy", "Top-5 Accuracy", "Defining Breakthrough"],
        rows: [
          ["AlexNet", "2012 · 8 layers", "62.5%", "86.0%", "ImageNet scale, GPUs, ReLU, Dropout"],
          ["VGG-16", "2014 · 16–19 layers", "71.5%", "90.1%", "Deep uniform 3×3 stacked filters"],
          ["Inception (GoogLeNet)", "2015 · 22 layers", "78.2%", "94.1%", "Parallel multi-scale Inception + 1×1 bottlenecks"],
          ["ResNet-152", "2015 · 152 layers", "87.0%", "96.3%", "Residual skip connections F(x)+x (3.6% error)"],
          ["Xception", "2017 · 36 layers", "79.0%", "94.5%", "Depthwise-separable convs + residual links"],
        ],
      },
      applicationsAndLimits: [
        "Deep Depth Limits Noted in Textbook (pp. 3–4): Naively stacking too many layers without residual skips triggers dying neurons (vanishing gradients) and optimization difficulty.",
      ],
    },
  },
  {
    id: "M2-RECEPTIVE-STRIDE",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "9–14",
      sectionLabel: "Section 2.5 · Receptive Field, Stride, Padding & Pooling",
      figureLabel: "Fig. 2.10 Max-pooling with 2×2 input filter (Page 14)",
      screenshotPath: "/textbook-pages/m2-p14-maxpool.png",
    },
    module: 2,
    topic: "Local Receptive Field, Weight Sharing, Stride, Padding, Pooling & CNN vs FC",
    question: "Explain Local Receptive Field, Weight Sharing, Subsampling (Pooling), Stride, Padding, and how a CNN differs from a Fully Connected network.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q4(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q3(a)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Covers the three pillars of CNNs + hyperparameter mechanics.",
    crashBullets: [
      "Local Receptive Field: Each CNN neuron connects only to a small K×K local patch instead of the whole image (sparse connectivity).",
      "Weight Sharing: The same kernel weights slide across the entire spatial plane → massive parameter reduction + shift equivariance.",
      "Subsampling (Pooling, Video Q2.5): Max or Average pooling shrinks feature map size, cuts compute, and adds translation invariance (on [[1,5],[2,4]]: Max = 5, Avg = 3.0).",
      "Stride (S): Step size of kernel shift. S=1 preserves detail; S=2 halves output dimensions.",
      "Padding (P): Adding zeros around borders ('same' padding preserves spatial size and retains edge pixel information).",
      "CNN vs FC: For a 200×200 RGB image to 100 units, FC needs 12M weights per layer vs a few thousand in CNN.",
    ],
    fullAnswer: {
      definition:
        "Standard Fully Connected networks wire every hidden neuron to every image pixel, wasting millions of parameters and destroying 2D spatial structure. CNNs solve this using three core principles—Local Receptive Fields, Weight Sharing, and Subsampling (Pooling)—tuned spatially via Filter Size, Filter Count, Stride, and Zero Padding.",
      workingSteps: [
        "1. Local Receptive Field (Sparse Local Wiring):\n• Simple meaning: Instead of looking at the whole 200×200 image at once, each hidden neuron only observes a tiny K×K patch (like 3×3 or 5×5) directly beneath it—detecting local edges, corners, and endpoints.",
        "2. Weight Sharing (One Filter Everywhere):\n• Simple meaning: An edge detector useful in the top-left corner works identically in the bottom-right corner. Sliding the exact same kernel weights across all positions cuts trainable weights dramatically and gives shift equivariance.",
        "3. Subsampling / Pooling (Max vs. Average Pooling):\n• How both work: Pooling shrinks spatial dimensions over k×k windows. Max Pooling outputs the largest value (preserving strong edges), whereas Average Pooling outputs the arithmetic mean (smoothing background context).\n• Video Q2.5 numerical example: On 2×2 window [[1, 5], [2, 4]], Max Pooling outputs 5, while Average Pooling outputs (1+5+2+4)/4 = 3.0.",
        "4. Filter Size & Number of Filters Hyperparameters:\n• Rule: Typical kernel sizes range from 3×3 up to 11×11 regardless of input image width, and each independent filter outputs one dedicated 2D feature map (e.g., AlexNet layer 1 applies 96 filters of 11×11; VGGNet uses 96 of 7×7 or 64 filters).",
        "5. Stride Hyperparameter (S):\n• Meaning: Step size in pixels between filter positions. S = 1 slides 1 pixel at a time for dense detail; S = 2 jumps 2 pixels and halves output width/height.",
        "6. Zero Padding Hyperparameter (P):\n• Meaning: Adding P rings of zeros around image borders keeps edge pixels active and lets output spatial width match input width ('same' padding), following O = ((A − K + 2P)/S) + 1.",
        "7. Why CNNs Beat Fully Connected (FC) Networks on Vision:\n• Comparison: Flattening an image for an FC layer throws away neighbor geometry and explodes weights into millions per layer. A CNN preserves 2D spatial topology through stacked Conv+Pool blocks and only uses FC at the compact final classification stage.",
      ],
      applicationsAndLimits: [
        "Pooling Trade-off (PDF p. 14): Zero learnable parameters and helpful shift invariance for classification, though discarding fine coordinates can hurt exact localization tasks.",
      ],
    },
  },
  {
    id: "M2-GOOGLENET",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "3",
      sectionLabel: "Section 2.3 · GoogLeNet & Inception Module",
      figureLabel: "Fig. 2.1 Inception module in GoogLeNet (Page 3)",
      screenshotPath: "/textbook-pages/m2-p3-inception.png",
    },
    module: 2,
    topic: "GoogLeNet & Inception Module",
    question: "Explain GoogLeNet and the Inception Module with a neat architectural diagram.",
    marksRange: "6",
    appearances: [{ exam: "June / July 2026", questionNumbers: ["Q4(b)"], marks: 6 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant: "Specifically asked as a 6-mark diagram question in June/July 2026.",
    diagramId: "googlenet-inception",
    crashBullets: [
      "GoogLeNet (2014/2015, 22 layers deep) introduced the Inception module to capture multi-scale features simultaneously.",
      "Parallel branches inside an Inception block: 1×1 conv, 3×3 conv, 5×5 conv, and 3×3 max pooling, concatenated depth-wise.",
      "1×1 convolutions act as dimensionality-reduction bottlenecks before 3×3 and 5×5 layers to slash FLOPs.",
      "Replaced massive FC layers with Global Average Pooling → only ~5M–6.8M parameters (12× fewer than AlexNet!).",
      "ResNet Extension (Video Q3.5): Introduces identity skip connections H(x) = F(x) + x so gradients flow directly across 152+ layers without degradation.",
    ],
    fullAnswer: {
      definition:
        "GoogLeNet (Google, 2014/2015) is a 22-layer CNN that achieved a 6.7% Top-5 ImageNet error rate using 12× fewer parameters than AlexNet. Instead of guessing one fixed filter size per layer, it introduced the parallel multi-scale 'Inception Module' powered by 1×1 dimensionality-reduction bottlenecks.",
      workingSteps: [
        "1. Why GoogLeNet Replaced Purely Sequential Stacks:\n• Core motivation: Objects in photos appear at vastly different scales, so picking just 3×3 or 5×5 at one layer misses details. Meanwhile, simply stacking deeper sequential layers causes parameter bloat, high compute cost, and vanishing gradients.",
        "2. Inside an Inception Module (Four Parallel Branches):\n• How it works: Every branch runs side-by-side on the previous layer's output: (a) 1×1 convolution, (b) 1×1 → 3×3 convolution, (c) 1×1 → 5×5 convolution, and (d) 3×3 max-pooling → 1×1 convolution.\n• Combining results: All four output filter banks are stacked depth-wise (Filter Concatenation) into one multi-scale tensor for the next layer.",
        "3. Crucial Role of 1×1 Bottleneck Convolutions:\n• Why 1×1 matters: Running 3×3 and 5×5 kernels directly over deep feature volumes is hugely expensive. Placing 1×1 convolutions immediately before 3×3 and 5×5 squeezes channel depth down first (dimensionality reduction), slashing FLOPs while keeping representational quality.",
        "4. Full GoogLeNet Layer Architecture:\n• Structure: 22 parameterized layers deep—2 standard convolutional layers, 4 max-pooling layers, 9 stacked Inception modules, Global Average Pooling (replacing dense FC layers), and a final Softmax output head.",
        "5. Massive Accuracy with Tiny Parameter Budget:\n• Performance: Hits 78.2% Top-1 / 94.1% Top-5 accuracy with ~5M–6.8M parameters (12× fewer than AlexNet's 60M weights).",
        "6. Later Inception & Residual Extensions:\n• Evolution: Refined into Inception-v3 (2016), Inception-ResNet (2017, adding ResNet shortcut connections H(x) = F(x) + x), and Xception ('Extreme Inception' using depthwise-separable convolutions).",
      ],
      applicationsAndLimits: [
        "Key Exam Drawing Checklist: Show Previous Layer → 4 parallel paths (1×1 conv, 1×1→3×3, 1×1→5×5, 3×3 MaxPool→1×1) → Filter Concatenation block.",
      ],
    },
  },
  {
    id: "M1-ERM-INEXACT-GRAD",
    textbookSource: {
      pdfName: "BAI701-module-1-textbook (1).pdf",
      pdfPage: "12, 27–30",
      sectionLabel: "Sections 8.1.1 & 8.2.6–8.2.8 · Empirical Risk Minimization, Inexact Gradients & Limits",
      figureLabel: "Figure 8.4 Optimization based on local downhill moves failing global correspondence (Page 29)",
      screenshotPath: "/textbook-pages/m1-p29-local-global.png",
    },
    module: 1,
    topic: "Empirical Risk Minimization, Inexact Gradients & Local-Global Limits",
    question: "Explain Empirical Risk Minimization (ERM) and the additional neural network optimization challenges: Inexact Gradients, Poor Local–Global Correspondence, and Theoretical Limits.",
    marksRange: "8–10",
    appearances: [],
    crossPaperCount: 0,
    totalPapersInDataset: 4,
    priority: "syllabus",
    whyImportant: "Uncovered Chapter 8 textbook safety topic (pp. 12, 27–30) protecting against fresh Module 1 setter questions.",
    crashBullets: [
      "Empirical Risk Minimization (ERM, Sec. 8.1.1): Replaces intractable true data-generating expectation E_{(x,y)~p_data}[L(f(x;θ),y)] with empirical training average (1/m) Σ L(f(x^(i);θ), y^(i)). Prone to overfitting if high-capacity models memorize the finite sample.",
      "Inexact Gradients (Sec. 8.2.6): Practically, true gradients ∇J(θ) are noisy minibatch estimates—or completely intractable in probabilistic models (Boltzmann machines)—requiring variance reduction or Contrastive Divergence.",
      "Poor Correspondence Between Local & Global Structure (Sec. 8.2.7): Even without local minima or saddle points, local downhill steps can lead to a flat/wrong side of a 'mountain' asymptote instead of the global minimum (Fig. 8.4).",
      "Theoretical Limits (Sec. 8.2.8): Worst-case neural network training is NP-hard, though over-parameterized networks often succeed in practice via smoother loss basins.",
    ],
    crashFormula: "J(θ) = E_{p̂_data}[L(f(x;θ), y)] = (1/m) ∑_{i=1..m} L(f(x^(i);θ), y^(i))",
    fullAnswer: {
      definition:
        "Empirical Risk Minimization (ERM) approximates the unknown true population loss by averaging loss over our m finite training examples. Even on surfaces free of saddle points or bad local minima, three deeper obstacles—Inexact Gradients, Poor Local–Global Correspondence, and Theoretical Complexity Limits—can still stall gradient search.",
      workingSteps: [
        "1. Empirical Risk Minimization (ERM):\n• Formula: Since true data distribution p_data is unknown, ERM swaps true Risk J*(θ) = E_{(x,y)~p_data}[L(f(x;θ), y)] for average training error J(θ) = (1/m) ∑_{i=1}^m L(f(x^(i); θ), y^(i)).\n• Limitation: High-capacity deep networks memorize finite datasets (overfit) under pure ERM, and discrete metrics like 0-1 error lack smooth derivatives.",
        "2. Inexact Gradients (Noise & Intractable Expectations):\n• Why gradients are noisy: Mini-batch sampling computes noisy estimates instead of exact ∇J(θ). Even harder, probabilistic models such as Boltzmann machines have intractable partition functions, forcing Monte Carlo approximations like Contrastive Divergence.",
        "3. Poor Correspondence Between Local and Global Structure:\n• Simple intuition: Even with zero local minima and zero saddle points, following the local downhill slope can force a long curved detour around a cost 'mountain' (just like walking straight downhill in fog into a closed dead-end valley instead of around the ridge).",
        "4. Asymptotic Objectives Without Finite Critical Points:\n• How it traps optimizers: Softmax negative log-likelihood (−log P(y|x; θ)) and Gaussian output layers approach zero cost only asymptotically as weights grow to infinity—meaning no finite minimum exists. Starting on the wrong side of the mountain pushes steepest descent onto a high plateau far from the global optimum.",
        "5. Step-Size Bottleneck & Why Initialization Matters:\n• Takeaway: When discontinuities or steep curvature restrict valid step sizes to tiny δ ≪ ε, taking winding downhill paths becomes too slow—which is why smart initialization strategies (finding good starting basins directly linked to strong solutions) are vital.",
        "6. Theoretical Limits of Optimization:\n• Worst-case vs practice: Theoretical complexity results show exact training of fixed-size networks is NP-hard in the worst case. Deep networks succeed in practice because they use smooth continuous activations (not discrete threshold gates) and over-parameterization creates many smooth, reachable low-loss basins.",
      ],
      applicationsAndLimits: [
        "Why It Matters for Exams: Explains why initialization, over-parameterization, and surrogate losses are theoretically required alongside optimizers.",
      ],
    },
  },
  {
    id: "M1-HOW-DL-WORKS",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "2 & 5 (Q1.2 & Q1.7)",
      sectionLabel: "Video Q1.2 & Q1.7 · How Deep Learning Works, AI/ML/DL Hierarchy & Major Challenges",
    },
    videoDiagram: {
      imagePath: "/video-diagrams/fig-1-2-dl-loop.png",
      figureLabel: "Figure 1.2: Deep Learning Forward Propagation, Loss Evaluation, and Backpropagation Loop",
      videoPage: "Page 3 (Q1.2)",
    },
    module: 1,
    topic: "How Deep Learning Works, AI vs ML vs DL & Major DL Challenges",
    question: "Explain how Deep Learning works with a block diagram, illustrate the AI–ML–DL relationship on layered digit classification, and list major Deep Learning challenges.",
    marksRange: "8–10",
    appearances: [{ exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(a)"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q1.2 & Q1.7—gives examiners the complete Input → Layers → Loss → Backprop → Optimizer cycle plus AI⊃ML⊃DL digit hierarchy.",
    diagramId: "ml-vs-dl",
    crashBullets: [
      "4-Stage DL Cycle (Q1.2): (1) Input & Layered Transforms (z = Wx + b, a = f(z)) → (2) Loss Function L(y, ŷ) (Cross-Entropy / MSE) → (3) Backpropagation ∂L/∂W via chain rule → (4) Optimizer Update W ← W − η∇_W L.",
      "AI ⊃ ML ⊃ DL (Q1.7): Artificial Intelligence (broad intelligent systems) ⊃ Machine Learning (pattern learning from data) ⊃ Deep Learning (multi-layer representation learning).",
      "MNIST Layered Digit Pipeline: 784 raw pixels (28×28) → L1 (Edgelets) → L2 (Loops/Strokes) → L3 (Digit Parts) → Softmax (0–9).",
      "5 Major DL Challenges: (1) Massive labeled data demand; (2) High GPU compute & energy cost; (3) Overfitting on small sets; (4) Hyperparameter sensitivity; (5) Black-box interpretability & adversarial examples.",
    ],
    crashFormula: "Forward: a^(l) = f(W^(l) a^(l-1) + b^(l))  →  Loss L(y, ŷ)  →  Update: W ← W − η ∇_W L",
    fullAnswer: {
      definition:
        "Deep Learning is the subset of Machine Learning (inside Artificial Intelligence) that stacks multiple non-linear hidden layers to learn hierarchical features from raw inputs. Every training step runs through one clear four-stage loop: Forward Propagation, Loss Evaluation, Backpropagation, and Optimizer Weight Update.",
      workingSteps: [
        "1. AI vs. Machine Learning vs. Deep Learning Hierarchy:\n• Concentric circles: Artificial Intelligence is the broad field of intelligent systems → Machine Learning learns patterns from data without explicit coding → Deep Learning specializes ML using multi-layer neural representation learning.",
        "2. Stage 1 — Input & Layered Forward Transformation:\n• Equation & flow: Raw inputs enter the input layer and flow forward layer by layer via affine sum z = Wx + b and non-linear activation a = f(z) (e.g., ReLU) to detect progressively richer patterns.",
        "3. Layered Digit Classification Example (MNIST 28×28):\n• How layers build meaning: 784 pixel intensities enter Layer 1 (detecting tiny edges & strokes) → Layer 2 (combining strokes into loops & corners) → Layer 3 (forming digit parts) → Output Softmax emits 10 probabilities for digits 0–9.",
        "4. Stage 2 — Loss Function Evaluation L(y, ŷ):\n• Purpose: Scores how far the predicted output ŷ is from the ground-truth answer y—using Cross-Entropy for classification or Mean Squared Error (MSE) for continuous values.",
        "5. Stages 3 & 4 — Backpropagation & Optimizer Update:\n• Learning update: Backpropagation computes gradients ∂L/∂W backward from output to input using the chain rule, and an optimizer (SGD, Momentum, or Adam) updates weights via W ← W − η ∇_W L over mini-batches until convergence.",
        "6. Five Major Deep Learning Challenges:\n• Key hurdles: (1) Needs large labeled datasets; (2) High GPU/TPU compute & power cost; (3) Overfitting risk on small datasets; (4) Sensitivity to hyperparameters (learning rate, depth, width); (5) Limited 'black-box' interpretability & vulnerability to adversarial perturbations.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Video Q1.2 & Q1.7): Draw the 4-box forward/backward feedback loop (Input x → Hidden Layers → Prediction ŷ → Loss L(y,ŷ) with Backprop arrow back to Hidden Layers) and concentric AI ⊃ ML ⊃ DL circles.",
      ],
    },
  },
  {
    id: "M2-TSHAPE-CONV",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "9 (Q2.6)",
      sectionLabel: "Video Q2.6 · T-Shape Filter Convolution & Spatial Dimension Derivation",
    },
    module: 2,
    topic: "Convolution with T-Shape Filter & Output Spatial Dimensions",
    question: "Explain 2D Convolution with a 3×3 T-shape Filter using a worked 4×4 numerical example and derive the output spatial dimension formula.",
    marksRange: "6–10",
    appearances: [{ exam: "VTU Syllabus / QB", questionNumbers: ["M2 Q.6"], marks: 8 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q2.6—popular numeric question testing both T-junction feature detection and exact floor dimension math.",
    diagramId: "conv-operation",
    crashBullets: [
      "T-Shape Filter K (3×3): [[1, 1, 1], [0, 1, 0], [0, 1, 0]]—fires highest wherever a horizontal top bar meets a centered vertical stem ('T' junction).",
      "Output Dimension Formula: O = ⌊(W − K + 2P) / S⌋ + 1 (for square W×W input, K×K kernel, zero-padding P, stride S).",
      "Worked 4×4 Input (P=0, S=1): Output size = (4 − 3)/1 + 1 = 2 × 2.",
      "Exact 2×2 Feature Map Result: Out[0,0] = 5 (top-left exact 'T' match!), Out[0,1] = 2, Out[1,0] = 2, Out[1,1] = 3 → [[5, 2], [2, 3]].",
    ],
    crashFormula: "O = ⌊(W − K + 2P) / S⌋ + 1   |   T-Filter Output = [[5, 2], [2, 3]]",
    fullAnswer: {
      definition:
        "A 3×3 T-shape filter is a geometric convolutional kernel designed to spot T-junction patterns (a horizontal top bar meeting a centered vertical stem). Sliding it across a 4×4 input produces its strongest numeric activation at the exact patches matching the 'T' shape.",
      workingSteps: [
        "1. Deriving the Output Spatial Dimension Formula Step by Step:\n• Setup: Consider input width W, kernel width K, symmetric zero-padding P on each border (giving effective width W + 2P), and stride S.\n• Counting steps: The first window spans indices [0 .. K−1]. The remaining (W + 2P − K) pixels fit ⌊(W + 2P − K) / S⌋ full filter shifts—giving total output dimension O = ⌊(W − K + 2P) / S⌋ + 1.",
        "2. Applying Formula to the 4×4 Worked Numerical:\n• Given: Binary 4×4 image I, 3×3 T-filter K = [[1,1,1], [0,1,0], [0,1,0]], padding P = 0, stride S = 1.\n• Size check: O = (4 − 3 + 0)/1 + 1 = 2 → output feature map is 2 × 2.",
        "3. Patch Out[0, 0] (Top-Left — Exact 'T' Match):\n• Calculation: Multiply rows 0..2, cols 0..2 ([[1,1,1], [0,1,0], [0,1,0]]) with K → (1+1+1) + (0+1+0) + (0+1+0) = 5 (maximum score because every '1' aligns with the 'T').",
        "4. Patch Out[0, 1] (Top-Right):\n• Calculation: Slide 1 column right over [[1,1,0], [1,0,0], [1,0,1]] → (1+1+0) + 0 + 0 = 2.",
        "5. Patch Out[1, 0] (Bottom-Left):\n• Calculation: Slide 1 row down over [[0,1,0], [0,1,0], [0,0,1]] → (0+1+0) + 1 + 0 = 2.",
        "6. Patch Out[1, 1] (Bottom-Right):\n• Calculation: Over [[1,0,0], [1,0,1], [0,1,0]] → (1+0+0) + 1 + 1 = 3. Final output feature map = [[5, 2], [2, 3]].",
      ],
      mathOrCode: `Input I (4×4)          T-Filter K (3×3)
[[1, 1, 1, 0],         [[1, 1, 1],
 [0, 1, 0, 0],          [0, 1, 0],
 [0, 1, 0, 1],          [0, 1, 0]]
 [0, 0, 1, 0]]

P = 0, S = 1  →  Output Size = (4 - 3)/1 + 1 = 2×2
Out[0,0] = (1+1+1) + 1 + 1 = 5   (Strongest T-match!)
Out[0,1] = (1+1+0) + 0 + 0 = 2
Out[1,0] = (0+1+0) + 1 + 0 = 2
Out[1,1] = (1+0+0) + 1 + 1 = 3
Feature Map = [[5, 2], [2, 3]]`,
      applicationsAndLimits: [
        "Exam Tip: Always write out all 4 dot-product sums explicitly so full step-marking is guaranteed.",
      ],
    },
  },
];
