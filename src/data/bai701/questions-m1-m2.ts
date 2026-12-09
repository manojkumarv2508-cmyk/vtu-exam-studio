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
        "Machine Learning systems—whether shallow or deep—learn from raw experience data to extract useful patterns for decision-making instead of relying on hard-coded rules. Shallow architectures (such as logistic regression, decision trees, or kernel SVMs) focus on only one or two layers of representation and depend on human domain experts to hand-design feature vectors. Deep Learning refers to neural architectures with many stacked hidden layers (tens to hundreds) that discover hierarchical, increasingly abstract representations automatically from raw inputs such as pixels, audio waveforms, or text.",
      workingSteps: [
        "1. Conventional (Shallow) Machine Learning Pipeline (PDF pp. 2–3, Fig. 1.1a): For decades, building a pattern recognition system required considerable domain expertise and careful manual engineering to design a feature extractor that converts raw data (e.g., pixel intensities) into an internal feature vector. A shallow classifier (SVM, Decision Tree, or 1-layer neural network) then classifies these hand-crafted features. Shallow models work well on structured/tabular tasks, but struggle with complex raw sensory problems like image analysis or natural language understanding.",
        "2. Deep Learning Pipeline — Hierarchical Feature Learning (PDF pp. 2–4, Fig. 1.1b): Deep learning feeds raw data (such as image pixel values) directly into stacked hidden layers without manual feature engineering. The lower layers detect simple local primitives such as edges; middle layers combine edges to define corners (where edges intersect) and contours (object outlines); higher layers combine corners and contours into abstract object parts; finally, the output layer uses all learned features to classify the image.",
        "3. Multistage Information Distillation (PDF pp. 5–6, Fig. 1.3–1.4): A deep network acts as a multistage distillation operation in which each successive layer applies learned filters to transform its input into representations that are increasingly different from the raw input and increasingly informative for the target classification task (illustrated by digit recognition in Fig. 1.3 and layer representations in Fig. 1.4).",
        "4. Relationship Between AI, ML & Deep Learning (PDF p. 4, Fig. 1.2): Artificial Intelligence is the broad field of intelligent machines; Machine Learning is the subfield that learns patterns from data; Deep Learning is the specialized subfield of ML built on multi-layer representation learning.",
        "5. Inspiration vs Literal Brain Model (PDF p. 5): Although deep networks draw loose inspiration from neuroscience, they are not literal biological brain simulations—their components arise from mathematical representation learning, empirical exploration, and theory.",
        "6. Two Historical Catalysts for Deep Learning's Rise (PDF pp. 4–5): Although deep architectures existed since the 1980s, early adoption stalled due to small datasets and slow computers. Deep learning re-emerged through (i) vastly improved computational resources (GPUs and distributed training over huge datasets) and (ii) automatic end-to-end feature extraction.",
        "7. Data, Depth & Domain-Oblivious Trade-off (PDF pp. 4, 8): Conventional ML performs strongly when datasets are small and CPU budgets are tight, whereas deep learning excels when large data volumes exist and exhibits 'domain-obliviousness'—the same generic stacked architecture adapts across vision, speech, and language with minimal domain-specific rewriting.",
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
        "Neural network training minimizes a high-dimensional, non-convex cost function J(θ) over millions of parameters. Unlike classical convex optimization where any local minimum is global and gradient norms cleanly shrink to zero, deep neural optimization confronts geometric pathologies of the loss surface (PDF Chapter 8, Section 8.2, pp. 19–29).",
      workingSteps: [
        "1. Ill-Conditioning of the Hessian Matrix H (PDF Sec. 8.2.1, pp. 19–20): Even convex objectives suffer when the Hessian has both very large and very small eigenvalues. By second-order Taylor expansion, a gradient step −εg adds (−ε gᵀg + ½ ε² gᵀHg) to J(θ). Ill-conditioning occurs when ½ ε² gᵀHg exceeds ε gᵀg, causing even tiny SGD steps to increase cost and forcing learning to slow dramatically despite strong gradient norms (shown in Fig. 8.1).",
        "2. Local Minima & Model Identifiability (PDF Sec. 8.2.2, pp. 20–22): Models with latent units are non-identifiable due to weight-space symmetry—swapping incoming/outgoing weights between units in a hidden layer gives an identical function, yielding n!^m equivalent local minima across m layers of n units (and α / (1/α) hyperbola rescaling invariance in ReLU networks). Such symmetry minima share the same cost and are benign; however, small networks can harbor spurious high-cost local minima. Empirically in large deep nets, most local minima have near-global low cost. A diagnostic test is plotting ||g||: if ||g|| does not approach zero, the stall is NOT due to a local minimum.",
        "3. Plateaus, Saddle Points & Flat Regions (PDF Sec. 8.2.3, pp. 22–25, Fig. 8.2): In high-dimensional n-parameter spaces, true critical points (∇J = 0) are exponentially more likely to be saddle points—where Hessian H has a mix of positive eigenvalues (curving upward) and negative eigenvalues (curving downward)—than local minima (all positive eigenvalues, like flipping n heads in a row). High-cost critical points tend to be saddle points while low-cost regions concentrate positive eigenvalues. First-order SGD typically escapes saddle points (Fig. 8.2), whereas unmodified Newton's method actively jumps into saddle points (motivating Saddle-Free Newton).",
        "4. Cliffs & Exploding Gradients (PDF Sec. 8.2.4, pp. 25–26, Fig. 8.3): Multiplying many large layer weights or recurrent parameters across steps creates sharp nonlinear cliff walls in parameter space. Near a cliff, a steep gradient update can catapult θ wildly off the cliff face, destroying prior learning. Applying the Gradient Clipping heuristic limits the step magnitude while preserving the downhill direction.",
        "5. Vanishing Gradients & Long-Term Dependencies (PDF Sec. 8.2.5, pp. 26–27): Repeatedly applying the same parameter matrix W across t temporal steps (as in RNNs) scales both states and gradients according to W^t = V diag(λ)^t V⁻¹ (Eq. 8.11). Eigenvalues with |λ_i| > 1 explode exponentially, while eigenvalues with |λ_i| < 1 vanish exponentially toward 0—erasing gradient signals from distant past events. Feedforward networks avoid identical repeated W, whereas RNNs require LSTM/GRU gating or skip paths.",
        "6. Inexact Gradients (PDF Sec. 8.2.6, pp. 27–28): Practical optimizers almost never observe exact ∇J(θ); minibatch sampling adds variance, and probabilistic models like Boltzmann machines have intractable log-likelihoods requiring Monte Carlo approximations such as Contrastive Divergence.",
        "7. Poor Local–Global Structure Correspondence (PDF Sec. 8.2.7, pp. 28–30, Fig. 8.4): Even without local minima or saddle points, local steepest descent can follow flat asymptotes (e.g., negative log-likelihood pushing confidence toward ∞) or start on the wrong side of a high-cost 'mountain' (Fig. 8.4), forcing extremely long trajectories unless parameters are well initialized.",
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
        "Unlike pure numerical optimization, machine learning objectives—such as Maximum Likelihood Estimation (MLE)—decompose into an average or expectation over m training examples (PDF Sec. 8.1.3, pp. 14–18). This additive structure allows optimization algorithms to compute unbiased gradient estimates from randomly sampled subsets rather than evaluating the full dataset before every single step.",
      workingSteps: [
        "1. MLE Sum Decomposition (PDF pp. 14–15, Eq. 8.4–8.6): In log-space, MLE parameter estimation becomes θ_ML = arg max_θ ∑_{i=1}^m log p_model(x^(i), y^(i); θ), equivalent to maximizing empirical expectation J(θ) = E_{x,y~p̂_data}[log p_model(x, y; θ)]. Consequently, the exact gradient ∇_θ J(θ) = E[∇_θ log p_model] can be estimated as an unbiased sample mean ĝ = (1/m') ∑ ∇_θ L(f(x^(i); θ), y^(i)) over a sampled minibatch.",
        "2. Sublinear Variance Returns & Redundancy (PDF p. 15): The standard error of a mean over n samples is σ/√n. Estimating gradients on 10,000 samples instead of 100 samples costs 100× more compute but shrinks gradient error by only 10× (√100). Moreover, real datasets contain redundancy (similar examples making nearly identical gradient contributions), so rapid noisy updates converge much faster in wall-clock time.",
        "3. Batch (Deterministic) Gradient Methods (PDF p. 15): Process all m training samples per parameter update. Produces smooth, deterministic steps toward local minima, but is prohibitively slow and memory-intensive on massive datasets.",
        "4. Stochastic / Online Methods (PDF p. 15): Process a single sample (b = 1) per step. Provides immediate updates with high noise that helps escape shallow basins; 'online' strictly refers to data drawn from a continuous stream without reuse.",
        "5. Minibatch Stochastic Methods (PDF p. 16): Sample 1 < b < m examples (now commonly called stochastic methods or SGD). Balances gradient accuracy with vectorized hardware throughput.",
        "6. Six Factors Governing Minibatch Size (PDF Sec. 8.3.1, pp. 16–17): (i) Accuracy vs Compute: larger batches give lower-variance gradients with sublinear returns; (ii) Multicore Utilization: tiny batches underutilize parallel cores, imposing a hardware minimum; (iii) Memory Scaling: parallel activation memory grows linearly with batch size, often setting the upper cap; (iv) Power-of-2 GPU Alignment: GPUs run fastest with power-of-2 sizes (typically 32 to 256, or 16 for huge models); (v) Regularizing Noise Effect: small batches (down to b = 1) inject beneficial noise that reduces generalization error (requiring smaller learning rates & more steps); (vi) Optimizer Sensitivity: first-order gradient methods work well with b ≈ 100, whereas second-order Hessian methods (H⁻¹g) amplify sampling noise due to Hessian conditioning and require b ≈ 10,000.",
        "7. Importance of Random Shuffling & Epoch Reuse (PDF pp. 17–19): Consecutive samples in raw logs (e.g., multiple blood tests from Patient 1, then Patient 2) are correlated and bias minibatch gradients unless shuffled. Shuffling once before training and partitioning into minibatches avoids severe bias. Only the first epoch computes an unbiased gradient of true generalization error; later epochs reuse samples to drive down training error.",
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
        "Machine Learning systems begin with raw data and adapt parameters through experience to support decision-making across three primary paradigms (Supervised, Unsupervised, Semi-Supervised / Reinforcement Learning, PDF Sec. 1.1, pp. 1–2). Deep Learning gained dominance after 2007 because multi-layer networks automate feature discovery with superior generalization across massive perceptual datasets (PDF Sec. 1.3–1.5, pp. 5–9).",
      workingSteps: [
        "1. Supervised Learning (PDF p. 1): Adapts a system so that for given input data it predicts target output. Training tuples are formatted as (attributes, label), where attributes hold features/inputs and label holds ground-truth targets (supporting both continuous regression and discrete classification). Goal: accurately predict labels for unseen inputs.",
        "2. Unsupervised Learning (PDF p. 1): Uses input vectors without any target output labels. Major objectives include (a) Clustering (discovering groups of similar items via similarity measures), (b) Density Estimation (determining input data probability distribution), and (c) Visualization (projecting high-dimensional data into 2D/3D views).",
        "3. Semi-Supervised & Reinforcement Learning (PDF pp. 1–2): Semi-supervised learning splits training samples into labeled and unlabeled parts—using abundant unlabeled data first to learn feature representations before solving the supervised task. When explicit step-by-step errors are absent and only generalized reward signals guide behavior changes, it forms Reinforcement Learning (used in helicopter flight, legged robotics, network routing, factory control).",
        "4. Why Deep Learning Surpassed Conventional ML (PDF Sec. 1.4, pp. 6–8): Feature choice strongly governs ML success, previously demanding decades of collaboration between domain and ML experts. Deep learning automates feature extraction from raw images/audio/text, harnesses massive labeled/unlabeled corpora + GPU compute, represents complex nonlinear functions flexibly, generalizes well via regularization, and offers domain-oblivious reusability across tasks.",
        "5. Key Breakthrough Domains Mentioned in Textbook (PDF p. 7): Near-human image classification, speech recognition, handwriting transcription, self-driving cars, digital assistants (Siri, Alexa, Cortana, Google Now), search & ad targeting, customer-service chatbots, natural language QA, and superhuman game playing (Go, Shogi, Chess).",
        "6. How Deep Learning Trains Internally (PDF Sec. 1.5, pp. 8–9): A network maps inputs to targets via sequences of parameterized weight transformations. Weights start randomly (high loss); a Loss/Objective Function measures error against true targets, and the Backpropagation Optimizer uses this feedback signal to iteratively nudge weights downhill until predictions match targets.",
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
        "Pure mathematical optimization treats minimizing an explicitly known objective J(θ) as its sole goal. In contrast, Machine Learning acts indirectly: we care about a generalization performance measure P defined on the unseen test set (which may also be intractable), so we minimize a different training cost function J(θ) in the hope that reducing J(θ) improves test performance P (PDF Sec. 8.1, pp. 12–13).",
      workingSteps: [
        "1. Training Cost Function J(θ) (PDF p. 12, Eq. 8.1): Deep optimization leverages the additive structure of training objectives expressed as an expectation over empirical distribution p̂_data: J(θ) = E_{(x,y)~p̂_data}[L(f(x; θ), y)], where f(x; θ) is the model output, y is the target, and L is the per-example loss function (easily extended to include θ for regularization or exclude y for unsupervised learning).",
        "2. True Risk J*(θ) — The Ideal Goal (PDF p. 12, Eq. 8.2): We would prefer to minimize expected generalization error—called the Risk—taken over the true underlying data-generating distribution p_data: J*(θ) = E_{(x,y)~p_data}[L(f(x; θ), y)]. If p_data(x, y) were known, learning would reduce purely to optimization.",
        "3. Empirical Risk Minimization (ERM) Conversion (PDF pp. 12–13, Eq. 8.3): Because p_data is unknown and we only hold m training samples, we replace p(x, y) with empirical distribution p̂(x, y) and minimize Empirical Risk: (1/m) ∑_{i=1}^m L(f(x^(i); θ), y^(i)), hoping true risk decreases accordingly.",
        "4. Why Pure ERM Fails in Deep Learning (PDF p. 13): First, high-capacity deep models under pure ERM can easily overfit by memorizing all m training samples. Second, gradient-based optimization cannot minimize important discrete target metrics like 0-1 classification loss because its derivatives are zero or undefined everywhere.",
        "5. Indirect Surrogate & Halting Criterion Differences (PDF pp. 13–14): Instead of pure ERM to a local minimum (where gradient ≈ 0), deep learning minimizes a differentiable surrogate loss (e.g., negative log-likelihood) and halts early via validation-set early stopping—often while surrogate gradients are still large!",
        "6. Subsample Gradient Approximation (PDF p. 14): Unlike pure optimization evaluating exact full objectives every step, ML exploits objective sum decomposition to compute fast noisy gradient steps over minibatches.",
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
        "Often the performance loss we truly care about minimizing—such as discrete 0-1 classification error—cannot be optimized efficiently by gradient descent. A Surrogate Loss Function acts as a smooth, differentiable proxy objective optimized in its place, while Early Stopping defines a validation-based stopping rule that prevents overfitting by halting training before reaching a surrogate local minimum (PDF Sec. 8.1.2, pp. 13–14).",
      workingSteps: [
        "1. Intractability of 0-1 Loss (PDF p. 13): Exactly minimizing expected 0-1 classification loss is computationally intractable (exponential in the input dimension even for linear classifiers) and yields zero or undefined derivatives almost everywhere, blocking backpropagation.",
        "2. Negative Log-Likelihood as a Surrogate Loss (PDF p. 13): Instead of minimizing 0-1 error directly, classifiers optimize the negative log-likelihood (−log P(y | x; θ)) of the correct class as a surrogate. This enables the network to estimate conditional class probabilities so Bayes-optimal class predictions minimize expected classification error.",
        "3. Secondary Robustness Benefit — 'Learning More' (PDF p. 14): Empirically, test-set 0-1 error often keeps improving long after training 0-1 error hits 0% when using negative log-likelihood. Even after every training point is classified correctly, minimizing the surrogate pushes decision margins wider apart—extracting more signal from data and making predictions confident and robust.",
        "4. Contrast with Pure Optimization Halting Criteria (PDF p. 14): Classical numerical optimization halts at a stationary point where the gradient Norm shrinks near zero. Deep learning algorithms instead halt using Early Stopping (Sec. 7.8) governed by the true target metric (e.g., 0-1 classification error or validation loss) evaluated on a held-out validation set.",
        "5. How Early Stopping Works Step by Step (PDF p. 14): During training epochs, training loss falls steadily while validation error initially falls and then begins to rise as overfitting starts. Early stopping snapshots the weights θ* achieving minimum validation error and stops training once overfitting begins—often while the surrogate loss still has large derivatives.",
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
        "Convolution is a mathematical operation on two functions written (f * g), forming the core linear operation inside Convolutional Neural Networks in place of general matrix multiplication (PDF Sec. 2.4, pp. 18–19). For 2D images, a small learnable filter/kernel K slides across the 2D input matrix A, multiplying overlapping pixels element-wise and summing them to build an output 2D feature map F (Fig. 2.4).",
      workingSteps: [
        "1. Discrete 1D & 2D Convolution Equations (PDF p. 6, Eq. 2.1–2.2): For domain n, (f * g)(n) = ∑_m f(m)g(n − m) = ∑_m f(n − m)g(m) (commutative). Extending to 2D input image A and m×n kernel K gives feature map F(i, j) = (A * K)(i, j) = ∑_m ∑_n A(m, n) K(i − m, j − n) = ∑_m ∑_n A(i − m, j − n) K(m, n).",
        "2. Convolution vs Cross-Correlation (PDF p. 7, Eq. 2.3): True mathematical convolution flips kernel K relative to input A. If K is NOT flipped, the operation is Cross-Correlation: F(i, j) = ∑_m ∑_n A(i + m, j + n) K(m, n). Many CNN libraries implement cross-correlation directly under the name 'convolution' because it computes simple inner products at every spatial location without indexing reversals.",
        "3. Output Feature Map Size Formula (PDF p. 10): Given input width A (or W), filter size K (or F), zero padding P, and stride S, each filter outputs a spatial map of dimension O = ((A − K + 2P) / S) + 1. Textbook numerical example (p. 10): 128×128 input with 5 filters of 5×5, S=1, P=0 yields ((128 − 5 + 0)/1) + 1 = 124, so output volume is 124 × 124 × 5.",
        "4. Step-by-Step Worked 4×4 Matrix Exam Example (Draw in Exam): Let Input A = [[1,2,0,1], [0,1,3,2], [1,0,2,1], [2,1,0,1]], Filter K = [[1,0,1], [0,1,0], [1,0,1]], P=0, S=1. Output size = (4−3)/1 + 1 = 2×2.",
        "5. Computing All Four Output Cells (Cross-Correlation Inner Products): (0,0) patch [[1,2,0],[0,1,3],[1,0,2]] · K = (1+0+0)+(0+1+0)+(1+0+2) = 5; (0,1) patch [[2,0,1],[1,3,2],[0,2,1]] · K = 2(1)+0(0)+1(1)+0(1)+1(3)+0(2)+1(0)+0(2)+1(1) = 7; (1,0) patch [[0,1,3],[1,0,2],[2,1,0]] · K = (0+3)+(0)+(2+0) = 5; (1,1) patch [[1,3,2],[0,2,1],[1,0,1]] · K = (1+2)+(2)+(1+1) = 7 → Output Feature Map F = [[5, 7], [5, 7]].",
        "6. Video Q2.4 Vertical-Edge Detector Example (4×4 * 3×3, P=0, S=1): Given I = [[1,2,0,1], [3,1,2,0], [0,1,3,2], [2,0,1,1]] and vertical edge kernel K = [[1,0,-1], [1,0,-1], [1,0,-1]], sliding across valid windows gives Out[0,0] = (1+3+0) − (0+2+3) = −1, Out[0,1] = (2+1+1) − (1+0+2) = +1, Out[1,0] = (3+0+2) − (2+3+1) = −1, Out[1,1] = (1+1+0) − (0+2+1) = −1 → Output Map = [[-1, 1], [-1, -1]].",
        "7. Physical Meaning & Adding Bias + Nonlinearity (PDF p. 9): Each filter encodes a local pattern such as an edge or corner; adding a bias term b and passing F(i, j) through ReLU produces the final activation map.",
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
        "A Convolutional Neural Network (ConvNet / CNN) is a deep architecture inspired by the biological visual cortex—where localized cells fire selectively for vertical, horizontal, or diagonal edges—specifically designed for grid-like inputs such as 1D time-series, 2D/3D images and speech, or 4D video (PDF Sec. 2.2 & 2.5, pp. 1, 7–15). CNNs replace dense fully connected layers with two main stages: a Feature Extraction Stage (stacked Convolution, Activation, and Pooling layers) and a Classification Stage (Fully Connected + Softmax/SVM + Dropout).",
      workingSteps: [
        "1. Biological Inspiration & Failure of Pure FC Networks (PDF pp. 1, 7): Unlike standard fully connected neural networks where every neuron connects to every pixel (which fails to scale parameter-wise to large images), CNNs rely on three structural pillars: Local Receptive Fields, Weight Sharing, and Subsampling (Pooling).",
        "2. Convolutional Layer (PDF pp. 8–10, Sec. 2.5.1): Uses convolution (*) instead of dense matrix multiplication. Each filter/kernel extracts an elementary visual feature (edge, corner) over a local receptive field, adds bias, and outputs a feature map. Multiple filters run in parallel (e.g., AlexNet uses 96 filters of 11×11; VGGNet uses 96 filters of 7×7 or 64 filters). Governed by four hyperparameters: Filter Size, Number of Filters, Stride, and Zero Padding.",
        "3. Activation Function Layer (PDF pp. 10–13, Sec. 2.5.2): Feeds each feature map through a continuous differentiable non-linear squashing/thresholding function (primarily ReLU f(x)=max(0,x), plus Sigmoid, Tanh, or Swish) so the network models nonlinear concepts and learns fast via gradient descent.",
        "4. Pooling / Subsampling Layer (PDF pp. 13–14, Sec. 2.5.3, Fig. 2.10): Optional spatial down-sampling following Conv+ReLU (e.g., 2×2 Max-Pooling, Average Pooling, or L2-norm Pooling). Discards exact positional noise while retaining feature presence ('feature detection is more important than exact location'), slashing parameter counts and computation.",
        "5. Fully Connected (FC) Classification Layers (PDF pp. 14–15, Sec. 2.5.4, Fig. 2.11): After repeated Conv+Pool extraction detects rich features, one or more FC layers connect every spatial neuron densely to combine global features into raw class scores.",
        "6. Classifier Head — Softmax or SVM (PDF p. 14): The output of the last FC layer feeds into a Softmax classifier (normalizing outputs into class probabilities summing to 1) or a Support Vector Machine (picking the highest class score).",
        "7. Dropout & Optional Batch Normalization Layers (PDF pp. 8, 15, Sec. 2.5.5, Fig. 2.12): Because densely connected FC layers are highly prone to overfitting, a Dropout layer randomly drops selected neurons and all their incoming/outgoing connections during training (reinserting weights afterward) to force robust generalization; Batch Normalization can also be added to speed training.",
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
        "An activation layer follows each convolutional or dense layer to transform linear activation sums into non-linear output signals, preventing multi-layer networks from collapsing into a single linear mapping (PDF Sec. 2.5.2, pp. 10–13). Because ConvNets train with gradient-based backpropagation, typical activations are chosen to be continuous and differentiable (Fig. 2.6–2.9).",
      workingSteps: [
        "1. Role & Mathematical Requirement (PDF p. 10): Activation functions often squash real-valued inputs into bounded intervals such as [0, 1] or [−1, 1] and must support gradient calculation (continuous and differentiable) when using gradient descent.",
        "2. Logistic / Sigmoid Function (PDF p. 11, Fig. 2.6): Defined as σ(x) = 1 / (1 + e^{−x}), producing an S-shaped curve that squashes any real number into [0, 1]. Suitable for probability outputs, but saturates at both tails (derivative peaks at 0.25), causing vanishing gradients in deep architectures.",
        "3. Hyperbolic Tangent — Tanh (PDF pp. 11–12, Fig. 2.7): Defined as tanh(x) = (e^x − e^{−x}) / (e^x + e^{−x}), mapping inputs into [−1, 1]. Its key advantage over Sigmoid is zero-centering: negative inputs map strongly negative and zero inputs map near zero, accelerating hidden-layer learning, though tail saturation still persists.",
        "4. Softmax (Exponential) Function (PDF p. 11): Defined for K output classes as σ(x_j) = e^{x_j} / ∑_{k=1}^n e^{x_k}. Generalizes logistic regression to multi-class classification in the output layer, producing non-negative probabilities summing cleanly to 1.",
        "5. Rectified Linear Unit — ReLU (PDF pp. 11–12, Fig. 2.8): Most popular deep network activation today. Computed simply by thresholding at zero: f(x) = max(0, x) (0 when x < 0, linear slope 1 when x > 0). Networks using ReLU train several times faster than Sigmoid or Tanh and avoid vanishing gradients in positive regions.",
        "6. Self-Gated Activation — SWISH (PDF p. 13, Fig. 2.9): A smooth sigmoid-gated variant defined as f(x) = x · σ(x), where σ(x) = 1 / (1 + e^{−x}). Unlike ReLU or Sigmoid, Swish is smooth and slightly non-monotonic for small negative inputs.",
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
        "The rapid evolution of Convolutional Neural Network models (PDF Sec. 2.3, pp. 2–6, Table 2.1 & Fig. 2.3) tracks how researchers overcame small datasets, slow CPUs, vanishing gradients, and parameter bloat—driving ImageNet ILSVRC Top-5 classification error down from 26% (2010–2011) to 3.6% (ResNet 2015), surpassing human accuracy (~5–10%).",
      workingSteps: [
        "1. LeNet (1998): First practical backpropagation-trained CNN for handwritten digit recognition (MNIST) and US bank check reading. Failed to scale to large complex vision tasks due to (a) small labeled datasets, (b) slow computers, and (c) Sigmoid/Tanh nonlinearities causing vanishing gradients in deeper layers.",
        "2. AlexNet (2012): Triggered the modern deep learning breakthrough at ILSVRC 2012, slashing error from 26% to ~15% (15.3%). Succeeded via (a) ImageNet (15M labeled images across 22,000+ categories), (b) training on fast GTX 580 GPUs for 5–6 days, and (c) ReLU activation preventing vanishing gradients. Architecture: 5 Conv + 3 Pooling + 3 FC + 1000-way Softmax.",
        "3. ZFNet (2013): Won ILSVRC 2013 by refining AlexNet's first layer—reducing kernel size from 11×11 (stride 4) down to 7×7 (stride 2), yielding more distinctive features and fewer dead neurons.",
        "4. VGGNet (2014): Proved greater depth boosts representation power—scaling to 16/19 layers using uniform small 3×3 convolutional filters stacked with 2×2 max pooling (stride 1, padding 1). Achieved 7.32% error (ILSVRC 2014 runner-up).",
        "5. GoogLeNet / Inception (2014/2015): 22 layers deep (2 conv, 4 max-pool, 9 Inception modules, Softmax), achieving 6.7% error with 12× fewer parameters than AlexNet by running parallel multi-scale convolutions (1×1, 3×3, 5×5 + pool) with 1×1 bottleneck reductions (Fig. 2.1). Later refined into Inception-v3 (2016).",
        "6. ResNet (2015, Fig. 2.2): Microsoft Research pushed depth to 152 layers by adding Residual Shortcut Connections where input x skips across a conv-ReLU-conv block and adds directly to its output (F(x) + x) before ReLU. Addition paths let gradients distribute cleanly backward without vanishing, winning ILSVRC 2015 at 3.6% top-5 error (better than human 5–10%) with fewer parameters than VGG-16.",
        "7. Hybrid & Mobile Efficiency Models — Inception-ResNet, Xception, SqueezeNet & ShuffleNet (2017, pp. 4–6): Inception-ResNet combines parallel Inception paths with residual skips; Xception ('Extreme Inception') uses 36 conv layers organized as 14 depthwise-separable modules with residual links; SqueezeNet achieves AlexNet accuracy with 50× fewer parameters (replacing 3×3 with 1×1, shrinking channels, delaying downsampling); ShuffleNet introduces pointwise group convolutions + channel shuffle for mobile devices.",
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
        "Traditional densely connected MLPs connect every hidden neuron to every single pixel in the previous layer, causing massive parameter explosion and ignoring 2D image structure. CNNs solve this through three foundational concepts—Local Receptive Fields, Weight Sharing, and Subsampling—tuned spatially via Filter Size, Number of Filters, Stride, and Zero Padding (PDF Sec. 2.5, pp. 7–14).",
      workingSteps: [
        "1. Local Receptive Field (PDF pp. 8–9): Instead of connecting each hidden neuron to the entire image, it connects only to a small local spatial patch matching the filter size (e.g., 3×3 or 5×5). This sparse connectivity lets early neurons detect localized edges, corners, and endpoints.",
        "2. Weight Sharing (PDF p. 8): The same learnable filter weights are slid across every receptive field across the spatial plane. If an edge-detector kernel works in the top-left corner, sharing its weights detects edges anywhere in the image—massively reducing trainable parameters and memory.",
        "3. Subsampling / Pooling & Max vs Average Pooling (PDF pp. 8, 13–14, Fig. 2.10): Reduces spatial dimensions by summarizing each neighborhood. Max Pooling outputs the maximum activation in each k × k window (preserving sharp edges and strongest detections), whereas Average Pooling computes the arithmetic mean (smoothing background context). For example, on the 2 × 2 window [[1, 5], [2, 4]], Max Pooling outputs 5 while Average Pooling outputs (1+5+2+4)/4 = 3.0.",
        "4. Filter Size & Number of Filters Hyperparameters (PDF p. 10): Conventional filter sizes lie between 3×3 and 11×11 (independent of image size). Each filter produces one dedicated feature map (e.g., AlexNet Layer 1 uses 96 filters of 11×11; VGGNet uses 96 of 7×7 or 64 filters).",
        "5. Stride Hyperparameter (PDF p. 10): Defines how many pixels the filter jumps between receptive fields (S=1 steps pixel by pixel). Too large a stride reduces spatial overlap and shrinks output dimensions aggressively.",
        "6. Zero Padding Hyperparameter (PDF p. 10): Pads image borders with zeros to preserve edge pixel contributions and maintain desired output spatial volume, governed by O = ((A − K + 2P)/S) + 1.",
        "7. Why CNN Beats Fully Connected (FC) Networks on Images (PDF pp. 7–8, 14–15): FC flattens 2D grids immediately, destroying spatial locality and exploding weights (millions per layer). CNN preserves 2D/3D spatial topology across extraction layers and uses FC only at the compressed final classification stage.",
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
        "GoogLeNet (developed by Google in 2014/2015) is a 22-layer convolutional network that achieved a 6.7% Top-5 ImageNet error rate using 12× fewer parameters than AlexNet by replacing purely sequential Conv+Pool stacks with parallel multi-scale 'Inception Modules' (PDF Sec. 2.3, pp. 3–4, Fig. 2.1).",
      workingSteps: [
        "1. Architectural Motivation (PDF p. 3): Visual objects vary dramatically in scale, so picking one fixed filter size (3×3 or 5×5) at each layer is suboptimal. Simultaneously, naively making sequential CNNs deeper increases parameters, optimization difficulty, and dying neurons.",
        "2. Parallel Structure of the Inception Module (PDF p. 3, Fig. 2.1): Instead of stacking layers sequentially, the Inception module runs four branches in parallel on the previous layer's output—(a) 1×1 convolution, (b) 1×1 → 3×3 convolution, (c) 1×1 → 5×5 convolution, and (d) 3×3 max-pooling → 1×1 convolution—and concatenates all four output filter banks depth-wise into one combined input vector for the next stage.",
        "3. Crucial Role of 1×1 Bottleneck Convolutions (PDF p. 3): Applying 3×3 and 5×5 filters directly over deep input channels is computationally expensive. Placing 1×1 convolutions immediately before the 3×3 and 5×5 layers compresses channel depth (dimensionality reduction), drastically lowering FLOPs and parameters without hurting representational power.",
        "4. Full GoogLeNet Layer Composition (PDF p. 3): Contains 2 standard convolutional layers, 4 max-pooling layers, 9 stacked Inception modules, and a final softmax output classifier—22 parameterized layers deep.",
        "5. Massive Parameter Reduction (PDF p. 3 & Table 2.1): By using Inception bottlenecks and removing dense FC layers before classification, GoogLeNet achieves 78.2% Top-1 / 94.1% Top-5 accuracy with 12× fewer parameters than AlexNet.",
        "6. Later Refinements (PDF p. 4): Refined into Inception-v3 (2016), Inception-ResNet (2017, combining Inception branches with residual skip connections), and Xception ('Extreme Inception').",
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
        "Sections 8.1.1 and 8.2.6–8.2.8 of Goodfellow et al. (PDF pp. 12–13, 27–30) formulate supervised learning as Empirical Risk Minimization (ERM) and analyze three advanced barriers—Inexact Gradients, Poor Local–Global Structure Correspondence, and Theoretical Optimization Limits—that can cause local gradient search to fail or stall even without true local-minimum traps.",
      workingSteps: [
        "1. Empirical Risk Minimization — ERM (PDF Sec. 8.1.1, pp. 12–13, Eq. 8.2–8.3): Ideally we minimize true Risk J*(θ) = E_{(x,y)~p_data}[L(f(x;θ),y)], but p_data is unknown. ERM substitutes empirical distribution p̂(x,y) over m samples and minimizes average training loss (1/m) ∑_{i=1}^m L(f(x^(i);θ), y^(i)). Pure ERM fails in deep learning because high-capacity nets overfit by memorizing the training set, and discrete losses like 0-1 error lack useful derivatives.",
        "2. Inexact Gradients (PDF Sec. 8.2.6, pp. 27–28): Classical optimizers assume exact gradients and Hessians, whereas deep learning computes noisy sampled estimates via minibatches. Worse, probabilistic deep models (like Boltzmann machines) have intractable partition functions, making log-likelihood gradients intractable and forcing Monte Carlo approximations such as Contrastive Divergence.",
        "3. Poor Correspondence Between Local and Global Structure (PDF Sec. 8.2.7, pp. 28–30, Fig. 8.4): Even if a surface has zero local minima, zero saddle points, and smooth conditioning at point θ, greedy local downhill moves can still fail if the local slope does not point toward distant low-cost basins. Figure 8.2 illustrates trajectories forced to take a long arcing path around a cost 'mountain'.",
        "4. Asymptotic Objectives Without Critical Points (PDF pp. 28–29, Fig. 8.4): Softmax negative log-likelihood (−log P(y|x; θ)) and Gaussian output models approach zero loss only asymptotically as weights grow to infinity, meaning no finite critical point exists. As shown in Fig. 8.4, initialization on the wrong side of the mountain causes local downhill search to get stuck in a high plateau away from the global asymptote.",
        "5. Step-Size vs Trajectory Length Bottleneck (PDF pp. 29–30): When discontinuous gradients or poor conditioning restrict valid gradient steps to δ ≪ ε, following local descent requires vastly more iterations—explaining why initialization strategies (finding well-behaved basins connected directly to good solutions) are heavily researched.",
        "6. Theoretical Limits of Optimization (PDF Sec. 8.2.8, p. 30): Formal worst-case complexity theorems prove exact training of fixed-size networks can be NP-hard. Practically, deep networks sidestep these bounds because units use smooth continuous activations (not discrete steps) and larger over-parameterized networks admit many acceptable low-error parameter configurations.",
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
        "Deep Learning is a subset of Machine Learning (itself a subset of Artificial Intelligence) that stacks multiple non-linear hidden layers to learn hierarchical features directly from raw inputs. As summarized in Q1.2 and Q1.7 of the passing package, training operates through a repeating four-stage loop—forward layered transformation, loss measurement, chain-rule backpropagation, and mini-batch gradient updates.",
      workingSteps: [
        "1. AI vs. Machine Learning vs. Deep Learning Hierarchy (Q1.7): Artificial Intelligence encompasses all systems exhibiting intelligent behavior. Machine Learning narrows this to algorithms learning patterns from data without explicit rules (often relying on manual features). Deep Learning specializes ML using deep multi-layer neural networks that learn nested feature hierarchies automatically.",
        "2. Stage 1 — Input & Layered Forward Transformation (z = Wx + b, a = f(z)): Raw data vectors enter the input layer and flow sequentially through hidden layers. Each layer applies an affine linear combination followed by a non-linear activation (e.g., ReLU) to extract increasingly abstract representations.",
        "3. Layered Digit Classification Example (MNIST 28×28, Q1.7): Raw 784 pixel intensities pass into Hidden Layer 1 (detecting oriented edges/strokes), Hidden Layer 2 (combining edges into loops and corners), Hidden Layer 3 (identifying digit parts), and an Output Softmax layer emitting 10 calibrated probabilities for digits 0–9.",
        "4. Stage 2 — Loss Function Evaluation L(y, ŷ): At the output layer, a differentiable objective compares predicted values ŷ against ground truth y—typically Cross-Entropy for classification or Mean Squared Error (MSE) for regression.",
        "5. Stage 3 & 4 — Backpropagation & Optimizer Update: Backpropagation applies the multivariable chain rule backward from output to input to compute parameter gradients ∂L/∂W, and an optimizer (SGD, Momentum, or Adam) updates weights iteratively via W ← W − η ∇_W L across mini-batches until convergence.",
        "6. Five Major Deep Learning Challenges (Q1.2): (1) Requires massive labeled training corpora; (2) Heavy GPU/TPU compute and electrical energy costs; (3) Overfitting risk on small datasets; (4) Sensitivity to hyperparameters (learning rate, depth, architecture); (5) Limited 'black-box' interpretability and vulnerability to adversarial input perturbations.",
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
        "A T-shape filter is a specialized 3 × 3 convolutional kernel designed to detect vertical stems topped by a horizontal bar ('T' junctions) inside binary or grayscale images. Sliding the kernel across the image produces peak scalar activations strictly at patches matching that geometric 'T' motif (Video Passing Package Q2.6).",
      workingSteps: [
        "1. Deriving Output Spatial Dimension Formula: Suppose a 2D input map has width W (and height H), kernel size is K × K, symmetric zero-padding adds P pixels on each edge (effective padded width W + 2P), and the kernel advances by stride S pixels per step. The first window occupies indices [0 .. K−1], leaving W + 2P − K remaining spatial steps divisible into ⌊(W + 2P − K)/S⌋ additional jumps, giving total output dimension O = ⌊(W − K + 2P)/S⌋ + 1.",
        "2. Setup of Worked Numerical Example: Take binary 4 × 4 input image I, 3 × 3 T-shape filter K, zero-padding P = 0, and stride S = 1. Substituting into the formula yields output size O = (4 − 3 + 0)/1 + 1 = 2, so the resulting feature map is 2 × 2.",
        "3. Top-Left Patch Out[0, 0] (Exact Match): Multiplying rows 0..2, cols 0..2 of I ([[1,1,1], [0,1,0], [0,1,0]]) element-wise with K ([[1,1,1], [0,1,0], [0,1,0]]) gives (1+1+1) + (0+1+0) + (0+1+0) = 5—the maximum possible score because every '1' aligns with the 'T'.",
        "4. Top-Right Patch Out[0, 1]: Sliding 1 column right over rows 0..2, cols 1..3 ([[1,1,0], [1,0,0], [1,0,1]]) yields (1+1+0) + 0 + 0 = 2.",
        "5. Bottom-Left Patch Out[1, 0]: Sliding 1 row down over rows 1..3, cols 0..2 ([[0,1,0], [0,1,0], [0,0,1]]) yields (0+1+0) + (1) + 0 = 2.",
        "6. Bottom-Right Patch Out[1, 1]: Over rows 1..3, cols 1..3 ([[1,0,0], [1,0,1], [0,1,0]]) yields (1+0+0) + (1) + (1) = 3. Final output feature map = [[5, 2], [2, 3]].",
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
