import { QuestionItem } from "@/types/study";

export const M1_M2_QUESTIONS: QuestionItem[] = [
  {
    id: "M1-ML-VS-DL",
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
    crashBullets: [
      "Shallow ML (SVM, Decision Trees, Logistic Regression) needs manual, hand-crafted feature extraction before classification.",
      "Deep Learning learns hierarchical representations end-to-end directly from raw pixels/text/audio across multiple hidden layers.",
      "Early layers learn low-level edges/textures; deeper layers compose shapes, object parts, and semantics.",
      "DL scales up in accuracy with massive datasets & GPUs, whereas shallow ML plateaus early.",
      "Always draw the two-row pipeline diagram: [Input → Handcrafted Features → Classifier] vs [Input → Layer 1..N Features + Classifier].",
    ],
    fullAnswer: {
      definition:
        "Machine Learning algorithms build mathematical models from sample data to make predictions without explicit rule programming. Shallow architectures typically contain 0–2 nonlinear transformations and rely on human-engineered features, whereas Deep Learning uses multi-layer neural networks to automatically learn hierarchical feature representations directly from raw input.",
      workingSteps: [
        "1. Conventional (Shallow) ML Pipeline: Raw input (e.g., image) → Domain expert designs hand-crafted features (SIFT, HOG, TF-IDF) → Shallow classifier (SVM, Random Forest) maps features to label.",
        "2. Deep Learning Pipeline: Raw input enters Layer 1 (detects simple edges/gradients) → Layer 2 combines edges into corners/contours → Deeper layers combine parts into objects → Output layer predicts class probabilities.",
        "3. Representation Learning Advantage: If a task changes or raw data is unstructured (vision, speech, NLP), hand-crafting features breaks down; DL discovers optimal representations jointly with the classifier via backpropagation.",
        "4. Data & Compute Trade-off: Shallow models perform well on small tabular datasets with low compute; DL shines with large labeled/unlabeled datasets and GPU/TPU parallelism.",
      ],
      comparisonTable: {
        headers: ["Dimension", "Conventional / Shallow ML", "Deep Learning"],
        rows: [
          ["Feature Engineering", "Manual, domain-expert dependent", "Automatic hierarchical representation learning"],
          ["Depth", "0–2 nonlinear transformation levels", "Many stacked hidden layers (10s to 100s+)"],
          ["Data Requirement", "Works well on small/medium structured data", "Requires large datasets for high accuracy"],
          ["Hardware", "Runs efficiently on standard CPU", "Requires GPUs / TPUs for matrix ops"],
          ["Interpretability", "Higher (feature weights inspectable)", "Lower (black-box distributed representations)"],
        ],
      },
      applicationsAndLimits: [
        "Real-world applications: Image classification, speech recognition, autonomous driving, medical diagnosis, NLP translation.",
        "Challenges: Large data appetite, high compute cost, hyperparameter tuning, black-box interpretability, overfitting on small data.",
      ],
    },
  },
  {
    id: "M1-OPT-CHALLENGES",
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
        "Training a deep neural network minimizes a highly non-convex, high-dimensional objective function J(θ). Unlike convex optimization, neural network optimization faces geometric pathologies of the loss landscape that stall or destabilize gradient descent.",
      workingSteps: [
        "1. Ill-Conditioning of the Hessian (H): When the condition number of H is very large, gradient steps overshoot along steep directions and make negligible progress along shallow valleys. Monitored via gᵀHg vs ||g||².",
        "2. Local Minima & Non-Identifiability: Weight-space symmetry (swapping hidden units or scaling weights in ReLU) produces infinitely many equivalent local minima. Most local minima in large networks have loss close to the global minimum.",
        "3. Saddle Points & Flat Regions: In n-dimensional spaces, critical points with ∇J(θ)=0 are exponentially more likely to be saddle points (mixed positive/negative Hessian eigenvalues) than true local minima. SGD escapes saddle points due to gradient noise.",
        "4. Cliffs & Exploding Gradients: Deep products of large weights produce abrupt steep cliffs; a large gradient step catapults parameters far off the valley. Mitigation: Gradient Clipping (capping ||g|| ≤ threshold).",
        "5. Vanishing Gradients & Long-Term Dependencies: Backpropagating through depth L or time t multiplies Jacobians repeatedly (W^t). Eigenvalues |λ_i| < 1 vanish exponentially, preventing early layers/timesteps from learning. Mitigation: ReLU, BatchNorm, Residual skip connections, LSTM/GRU.",
        "6. Inexact Gradients: Mini-batch sampling introduces variance in gradient estimates, requiring decaying learning rates or adaptive optimizers (Momentum, Adam).",
      ],
      applicationsAndLimits: [
        "Solutions summary: Use ReLU/LeakyReLU, Xavier/He initialization, Batch Normalization, Momentum/Adam, Gradient Clipping, and Skip Connections.",
      ],
    },
  },
  {
    id: "M1-MINIBATCH-GD",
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
      "6 Factors choosing mini-batch size: (1) Larger batches give more accurate gradient estimates with sublinear returns; (2) Very small batches underutilize GPU/multicore vectorization; (3) Memory scales with batch size; (4) GPU hardware prefers powers of 2 (32, 64, 128, 256); (5) Small batches add regularizing noise that improves generalization; (6) Compute architecture constraints.",
    ],
    crashFormula: "θ_ML = arg max_θ Σ_{i=1..m} log p_model(x^(i), y^(i); θ)",
    fullAnswer: {
      definition:
        "Because machine learning objectives like Maximum Likelihood Estimation (MLE) decompose as an expectation/sum over m training examples, gradient descent can estimate parameter updates from the entire dataset (Batch), a single example (Stochastic), or a small subset of size b (Mini-Batch).",
      workingSteps: [
        "1. MLE Decomposition: Maximizing likelihood ∏ p_model(x^(i), y^(i); θ) in log-space yields ∑_{i=1}^m log p_model(x^(i), y^(i); θ) = m · E_{x,y~p_data}[log p_model(x, y; θ)]. Thus an unbiased gradient estimate can be computed using a mini-batch of b examples instead of all m.",
        "2. Batch Gradient Descent (b = m): Computes exact gradient over all training data. Smooth convergence but slow per step and infeasible for huge datasets.",
        "3. Stochastic Gradient Descent (b = 1): Updates weights after every single sample. High variance/oscillation helps escape shallow local minima, but cannot leverage vectorized matrix hardware.",
        "4. Mini-Batch Gradient Descent (typically b = 32 to 256): Balances statistical efficiency and hardware parallelism (GPUs/TPUs).",
        "5. Factors Influencing Mini-Batch Size: (a) Variance vs Accuracy — standard error drops as 1/√b (diminishing returns beyond a point); (b) Hardware vectorization & memory limits; (c) Powers of 2 alignment (32, 64, 128, 256) for GPU memory coalescing; (d) Regularization effect — small noisy batches generalize better (requiring smaller learning rate).",
      ],
      comparisonTable: {
        headers: ["Variant", "Samples / Step", "Convergence Path", "Hardware Parallelism", "Memory Cost"],
        rows: [
          ["Batch GD", "All m examples", "Smooth, deterministic", "Good, but slow per update", "Very High"],
          ["Stochastic GD", "1 example", "Noisy, zig-zag", "Poor (no vectorization)", "Minimal"],
          ["Mini-Batch GD", "b examples (32–256)", "Controlled noise + fast", "Optimal on GPUs/TPUs", "Moderate"],
        ],
      },
      applicationsAndLimits: [
        "Always decay learning rate when using SGD/Mini-batch so noise does not prevent settling near the minimum.",
      ],
    },
  },
  {
    id: "M1-WHY-DL-PARADIGMS",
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
    crashBullets: [
      "Supervised Learning: Labeled (x, y) pairs → classification (spam detection) & regression (house price).",
      "Unsupervised Learning: Unlabeled x only → clustering (k-means), dimensionality reduction (PCA), density estimation.",
      "Semi-Supervised Learning: Few labeled + many unlabeled samples (e.g., medical scans where labeling is expensive).",
      "Reinforcement Learning: Agent learns via rewards/penalties from environment interaction.",
      "Why DL: Big data availability, GPU/TPU compute, automatic feature hierarchy, superior accuracy in vision/NLP/speech.",
    ],
    fullAnswer: {
      definition:
        "Deep Learning is a subfield of Machine Learning based on multi-layer artificial neural networks capable of learning hierarchical representations from raw data. Depending on supervision signal availability, learning tasks are categorized as Supervised, Unsupervised, Semi-supervised, or Reinforcement Learning.",
      workingSteps: [
        "1. Supervised Learning: Learns mapping f: X → Y from labeled pairs {(x_i, y_i)}. Examples: Image classification, spam filtering.",
        "2. Unsupervised Learning: Discovers hidden structure from unlabeled data {x_i}. Examples: Customer segmentation (clustering), anomaly detection, autoencoders.",
        "3. Semi-Supervised Learning: Combines a small labeled set with a large unlabeled corpus to improve generalization at lower labeling cost.",
        "4. Why Deep Learning Works Today: (i) Massive datasets (ImageNet, web text); (ii) High-performance GPUs/TPUs; (iii) Better activations (ReLU), normalization (BatchNorm), and residual architectures; (iv) End-to-end representation learning.",
      ],
      mathOrCode: `import tensorflow as tf
from tensorflow.keras import layers, models

# Deep Neural Network for Multi-class Classification (e.g., MNIST 28x28)
model = models.Sequential([
    layers.Flatten(input_shape=(28, 28)),
    layers.Dense(256, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(128, activation="relu"),
    layers.Dense(10, activation="softmax")
])

model.compile(optimizer="adam",
              loss="sparse_categorical_crossentropy",
              metrics=["accuracy"])
# model.fit(x_train, y_train, epochs=10, batch_size=64, validation_split=0.1)`,
      applicationsAndLimits: [
        "Applications: Computer vision, machine translation, speech-to-text, medical imaging, recommendation engines.",
      ],
    },
  },
  {
    id: "M1-LEARNING-VS-OPT",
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
        "In pure mathematical optimization, minimizing an objective J(θ) is an end in itself. In machine learning, we care about performance on unseen test data (generalization), which we only approximate indirectly by minimizing an empirical training objective.",
      workingSteps: [
        "1. True Risk (Expected Risk): J(θ) = E_{(x,y)~p_data}[L(f(x; θ), y)], where L is the per-example loss and p_data is the true data-generating distribution.",
        "2. Empirical Risk Minimization (ERM): Because p_data is unknown, we replace it with the empirical training distribution p̂_data of m samples: Ĵ(θ) = (1/m) ∑_{i=1}^m L(f(x^(i); θ), y^(i)).",
        "3. Generalization Gap: Minimizing Ĵ(θ) strictly to zero can memorize training noise (overfitting), increasing true test error J(θ).",
        "4. Non-Differentiable Target Losses: Metrics like 0-1 classification error are intractable to optimize directly, so ML optimizes smooth surrogate losses (cross-entropy / negative log-likelihood) and stops early based on validation loss.",
      ],
      applicationsAndLimits: [
        "Practical takeaway: Stop training at minimum validation error, not minimum training loss.",
      ],
    },
  },
  {
    id: "M1-SURROGATE-EARLYSTOP",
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
        "A Surrogate Loss Function is a tractable, differentiable proxy objective optimized in place of an intractable target metric (such as 0-1 classification error). Early Stopping is a regularization and optimization stopping strategy that terminates training when validation error stops improving.",
      workingSteps: [
        "1. Why Surrogate Loss is Needed: Exact minimization of 0-1 loss is discontinuous and intractable even for linear classifiers. Negative log-likelihood (-log P(y|x; θ)) provides smooth gradients everywhere and drives the model to output well-calibrated class probabilities.",
        "2. Bonus Benefit of Surrogates: Even after 0% training classification error is reached, continuing to minimize negative log-likelihood pushes class margins wider and improves test confidence.",
        "3. Early Stopping Mechanism: Track validation loss after every epoch. Initially both training and validation errors drop; eventually validation error plateaus and rises (overfitting). Save checkpoint θ* at the lowest validation error and stop after 'patience' epochs without improvement.",
      ],
      applicationsAndLimits: [
        "Early stopping acts like L2 weight decay by restricting the effective optimization trajectory radius from initialization.",
      ],
    },
  },
  {
    id: "M2-CONV-OP",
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
        "The convolution operation is the core mathematical building block of CNNs. A small learnable weight matrix called a kernel (or filter) slides across the input image/feature map, computing dot products over local regions to produce an activation (feature) map.",
      workingSteps: [
        "1. Mathematical Formula (2D Cross-Correlation / Conv): S(i, j) = Σ_m Σ_n I(i + m, j + n) · K(m, n) + b.",
        "2. Worked Numerical Example (Input 4×4, Kernel 3×3, Stride=1, Padding=0):",
        "   Input I = [[1,2,0,1], [0,1,3,2], [1,0,2,1], [2,1,0,1]]; Kernel K = [[1,0,1], [0,1,0], [1,0,1]].",
        "   Top-left (0,0) patch [[1,2,0],[0,1,3],[1,0,2]]: (1·1 + 2·0 + 0·1) + (0·0 + 1·1 + 3·0) + (1·1 + 0·0 + 2·1) = 1 + 1 + 3 = 5.",
        "   Top-right (0,1) patch [[2,0,1],[1,3,2],[0,2,1]]: 2 + 3 + 1 = 6.",
        "   Bottom-left (1,0) patch [[0,1,3],[1,0,2],[2,1,0]]: 3 + 0 + 2 = 5.",
        "   Bottom-right (1,1) patch [[1,3,2],[0,2,1],[1,0,1]]: 3 + 2 + 2 = 7. Output Feature Map = [[5, 6], [5, 7]].",
        "3. Output Size Rule: O = floor((W - F + 2P) / S) + 1. Here (4 - 3 + 0)/1 + 1 = 2.",
      ],
      applicationsAndLimits: [
        "Deep learning applications: Object detection, medical X-ray analysis, autonomous driving perception, face recognition, OCR.",
      ],
    },
  },
  {
    id: "M2-CNN-LAYERS",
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
        "A Convolutional Neural Network (CNN) is a specialized neural architecture for grid-like data (images, spectrograms) that replaces dense matrix multiplication with sparse local convolution filters, non-linear activations, spatial pooling, and dense classification layers.",
      workingSteps: [
        "1. Input Layer: Accepts raw pixel volume W × H × D (e.g., 32×32×3).",
        "2. Convolutional Layer: Computes dot products between small F×F×D kernels and local input patches. Uses weight sharing across the spatial plane, drastically cutting parameters compared to MLPs.",
        "3. Non-Linear Activation Layer (ReLU): Element-wise max(0, x) removes negative activations and prevents vanishing gradients.",
        "4. Pooling (Subsampling) Layer: Aggregates 2×2 neighborhoods via Max or Average pooling, shrinking spatial size by 75% and making features invariant to small shifts.",
        "5. Fully Connected (FC) Layers: Flattened feature vector connects densely to combine global spatial features for final decision.",
        "6. Loss / Softmax Layer: Softmax normalizes scores into probabilities P(y=c|x) summing to 1, and Cross-Entropy Loss measures prediction error during training.",
      ],
      applicationsAndLimits: [
        "Significance: CNNs preserve 2D spatial topology and exploit translation invariance, unlike MLPs that flatten pixels immediately.",
      ],
    },
  },
  {
    id: "M2-ACTIVATIONS",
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
        "Activation functions introduce non-linearity into neural network neurons so the network can approximate arbitrary complex decision boundaries rather than collapsing into a single linear matrix product.",
      workingSteps: [
        "1. ReLU (Rectified Linear Unit): f(x) = max(0, x). Derivative is 1 for x > 0 and 0 for x ≤ 0. Eliminates positive saturation, accelerates SGD/CNN convergence (e.g., AlexNet), though neurons stuck at x < 0 can 'die'.",
        "2. Logistic / Sigmoid: σ(x) = 1 / (1 + e^{-x}). Maps inputs to (0, 1). Ideal for binary probability outputs, but gradients peak at 0.25 and vanish for large |x|, and outputs are not zero-centered.",
        "3. Hyperbolic Tangent (Tanh): tanh(x) = (e^x - e^{-x}) / (e^x + e^{-x}) = 2σ(2x) - 1. Maps inputs to (-1, 1). Zero-centered outputs speed up hidden-layer learning compared to Sigmoid, though saturation remains at extremes.",
        "4. Softmax: Softmax(z_i) = e^{z_i} / ∑_{j=1}^K e^{z_j}. Used in the final layer for K-class classification so outputs lie in (0, 1) and sum to 1.",
      ],
      comparisonTable: {
        headers: ["Function", "Equation", "Range", "Main Advantage", "Limitation"],
        rows: [
          ["ReLU", "max(0, x)", "[0, ∞)", "No vanishing gradient for x>0, fast", "Dying ReLU for negative inputs"],
          ["Sigmoid", "1 / (1 + e⁻ˣ)", "(0, 1)", "Smooth binary probability", "Vanishing gradient, non-zero-centered"],
          ["Tanh", "(eˣ−e⁻ˣ)/(eˣ+e⁻ˣ)", "(-1, 1)", "Zero-centered output", "Saturates for large |x|"],
          ["Softmax", "e^{z_i} / Σ e^{z_j}", "(0, 1), Σ=1", "Multi-class probability vector", "Output layer only"],
        ],
      },
      applicationsAndLimits: [
        "Exam tip: Always sketch small clean x-y axes for ReLU, Sigmoid, and Tanh alongside their formulas.",
      ],
    },
  },
  {
    id: "M2-CNN-EVOLUTION",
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
      "LeNet-5 (1998, LeCun): First practical CNN for handwritten digit recognition (32×32 input, 5×5 filters, average pooling).",
      "AlexNet (2012, Krizhevsky): Won ILSVRC 2012 (15.3% top-5 error); introduced ReLU, Dropout, Data Augmentation, Dual-GPU training.",
      "ZFNet (2013): ILSVRC 2013 winner; shrank AlexNet first layer 11×11 stride 4 → 7×7 stride 2 to retain finer features.",
      "VGGNet (2014): Proved depth matters (16/19 layers, 7.32% error) using uniform stacked 3×3 filters + 2×2 max pooling.",
      "GoogLeNet (2014/2015): 22 layers, Inception module (parallel 1×1, 3×3, 5×5 convs + pooling) with 1×1 bottlenecks.",
      "ResNet (2015): 152 layers with residual skip connections (H(x) = F(x) + x) solving degradation/vanishing gradients.",
    ],
    fullAnswer: {
      definition:
        "Modern CNNs evolved from early digit-recognition networks into ultra-deep architectures capable of superhuman ImageNet recognition by refining filter sizes, activations, multi-scale modules, and skip connections.",
      workingSteps: [
        "1. LeNet-5 (1998): Pioneered Conv + Subsampling + FC stack for MNIST digits (32×32 grayscale).",
        "2. AlexNet (2012): Scaled CNNs to 8 learned layers (5 conv, 3 FC) on ImageNet with ReLU, Dropout, and dual-GPU parallelism.",
        "3. ZFNet (2013): Visualized feature maps via DeconvNet and replaced 11×11 stride-4 filters with 7×7 stride-2.",
        "4. VGGNet (2014): Standardized deep homogeneous stacks of 3×3 convolutions (16 & 19 layers), cutting parameters per receptive field.",
        "5. GoogLeNet / Inception v1 (2014/2015): Introduced Inception modules combining 1×1, 3×3, and 5×5 filters in parallel and replacing heavy FC layers with Global Average Pooling.",
        "6. ResNet (2015): Introduced identity shortcut/skip connections (y = F(x) + x), enabling 152-layer training with ~3.57% ImageNet error.",
      ],
      applicationsAndLimits: [
        "Trend summary: Smaller filters (3×3), deeper networks, multi-branch modules, and skip connections.",
      ],
    },
  },
  {
    id: "M2-RECEPTIVE-STRIDE",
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
      "Subsampling (Pooling): Max or Average pooling shrinks feature map size, cuts compute, and adds translation invariance.",
      "Stride (S): Step size of kernel shift. S=1 preserves detail; S=2 halves output dimensions.",
      "Padding (P): Adding zeros around borders ('same' padding preserves spatial size and retains edge pixel information).",
      "CNN vs FC: For a 200×200 RGB image to 100 units, FC needs 12M weights per layer vs a few thousand in CNN.",
    ],
    fullAnswer: {
      definition:
        "CNNs achieve high efficiency on spatial grids through three architectural principles—Local Receptive Fields, Weight Sharing, and Subsampling—controlled by Stride and Padding.",
      workingSteps: [
        "1. Local Receptive Field: Neurons inspect only a small local neighborhood (e.g., 3×3 or 5×5), mimicking biological visual cortex fields.",
        "2. Weight Sharing: One filter's weights are reused across every spatial location, detecting the same edge/motif anywhere in the image and cutting parameter count drastically.",
        "3. Stride: Number of pixels the filter moves per step. Larger stride downsamples the output map.",
        "4. Zero Padding: Appends border zeros so edge features are sampled equally often and output spatial size is preserved ('same' vs 'valid' padding).",
        "5. Pooling (Max vs Avg): 2×2 max pooling outputs maximum activation per window, providing local shift invariance and dimensionality reduction.",
        "6. CNN vs Fully Connected Network: FC flattens images, destroying 2D spatial proximity and exploding parameters; CNN preserves 2D structure with shared sparse kernels.",
      ],
      applicationsAndLimits: [
        "Pool layers have 0 learnable parameters.",
      ],
    },
  },
  {
    id: "M2-GOOGLENET",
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
    ],
    fullAnswer: {
      definition:
        "GoogLeNet (Inception-v1) is a 22-layer convolutional architecture developed by Google that won ILSVRC 2014 by stacking parallel multi-scale 'Inception modules' while keeping parameters drastically lower than AlexNet or VGG.",
      workingSteps: [
        "1. Motivation: Objects appear at varying scales; choosing a single fixed kernel (3×3 vs 5×5) is suboptimal.",
        "2. Inception Module: Feeds the previous layer's output in parallel into four branches—(a) 1×1 conv, (b) 1×1 conv → 3×3 conv, (c) 1×1 conv → 5×5 conv, (d) 3×3 max-pool → 1×1 conv—and concatenates their feature maps along the channel axis.",
        "3. 1×1 Bottleneck Role: Compresses channel depth before expensive 3×3 and 5×5 convolutions, preventing computational explosion.",
        "4. Auxiliary Classifiers & Global Average Pooling: Intermediate auxiliary softmax heads combat vanishing gradients during training; final Global Average Pooling eliminates millions of FC parameters.",
      ],
      applicationsAndLimits: [
        "Achieved 6.67% top-5 error on ImageNet with ~12× fewer parameters than AlexNet.",
      ],
    },
  },
];
