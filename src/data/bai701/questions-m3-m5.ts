import { QuestionItem } from "@/types/study";

export const M3_M5_QUESTIONS: QuestionItem[] = [
  {
    id: "M3-LENET5",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "1–2",
      sectionLabel: "Section 3.1 · CNN Architecture (LeNet-style network)",
      figureLabel: "Fig. 3.1 CNN architecture (Page 2)",
      screenshotPath: "/textbook-pages/m3-p2-lenet.png",
    },
    module: 3,
    topic: "LeNet-5 Architecture & 32×32 Feature Map Transformations",
    question: "Illustrate the architecture and feature-map transformations of LeNet-5 for a 32 × 32 input image (5×5 filters, stride=1) and compare LeNet-5 with AlexNet.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q6(a)", "Q6(c)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q5(a)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Memorizing the exact 32→28→14→10→5→120→84→10 progression guarantees easy 8–10 marks.",
    diagramId: "lenet5",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-3-1-lenet5.png",
      figureLabel: "Figure 3.1: LeNet-5 Layer-by-Layer Architecture (32×32 → 10)",
      videoPage: "Page 9 (Q3.3)",
    },
    crashBullets: [
      "Input: 32 × 32 × 1 grayscale digit image.",
      "C1: 6 filters of 5×5 (stride 1) → 28 × 28 × 6.",
      "S2 (Pool): 2×2 subsampling (stride 2) → 14 × 14 × 6.",
      "C3: 16 filters of 5×5 (stride 1) → 10 × 10 × 16.",
      "S4 (Pool): 2×2 subsampling (stride 2) → 5 × 5 × 16.",
      "C5: 120 filters of 5×5 → 1 × 1 × 120 → F6 (84 units) → Output (10 classes).",
    ],
    crashFormula: "32×32×1 → C1(28×28×6) → S2(14×14×6) → C3(10×10×16) → S4(5×5×16) → C5(120) → F6(84) → 10",
    fullAnswer: {
      definition:
        "LeNet-5 (introduced by Yann LeCun et al., 1998) is the pioneering 7-layer Convolutional Neural Network built for handwritten digit classification (MNIST & bank checks). It alternates Convolution and Pooling layers to extract spatial features progressively from a 32×32 image before dense layers classify digits 0–9.",
      workingSteps: [
        "1. Input Layer (32 × 32 × 1 Grayscale Digit):\n• Setup: Takes a 32×32 single-channel image (a 28×28 MNIST digit zero-padded to 32×32 so corner strokes still fall cleanly inside the first filter receptive fields).",
        "2. Layer C1 — First Convolution (32×32×1 → 28×28×6):\n• Math: Applies 6 filters of size 5×5 (stride S = 1, padding P = 0). By output size formula (32 − 5)/1 + 1 = 28, giving 6 feature maps of 28×28 followed by non-linear activation.",
        "3. Layer P2 / S2 — First Pooling (28×28×6 → 14×14×6):\n• Math: Applies 2×2 subsampling with stride 2 across all 6 maps, halving dimensions to (28 − 2)/2 + 1 = 14 → volume 14×14×6 (cutting computation and adding slight shift tolerance).",
        "4. Layer C3 — Second Convolution (14×14×6 → 10×10×16):\n• Math: Applies 16 filters of 5×5 (stride 1, padding 0) across P2's 6 channels → (14 − 5)/1 + 1 = 10 → 16 maps of 10×10 capturing higher-level curves and strokes.",
        "5. Layer P4 / S4 — Second Pooling (10×10×16 → 5×5×16):\n• Math: Another 2×2 stride-2 pooling shrinks maps from 10×10 down to 5×5×16.",
        "6. Layers C5, F6 & Output Classifier (5×5×16 → 120 → 84 → 10):\n• Dense mapping: C5 applies 120 kernels of size 5×5 across all 16 channels (120×1×1 vector) → F6 maps 120 units to 84 dense units → Output layer maps 84 units to 10 Softmax probabilities Z_k = exp(y_k) / ∑ exp(y_j) for digits 0–9.",
        "7. Forward & Backward Training Loop:\n• Training rule: Forward pass runs C1 → P2 → C3 → P4 → C5 → F6 and scores loss (Cross-Entropy or MSE E = (1/10) ∑ (Z_k − target_k)²); backpropagation passes error backward from F6 to C1 to update all filter weights.",
      ],
      comparisonTable: {
        headers: ["Feature", "LeNet-5 (1998)", "AlexNet (2012)"],
        rows: [
          ["Input Size", "32 × 32 × 1 (Grayscale)", "224 × 224 × 3 (RGB)"],
          ["Depth & Params", "7 layers, ~60K params", "8 learned layers, ~60M params"],
          ["Activation", "Tanh / Sigmoid", "ReLU (much faster training)"],
          ["Pooling", "Average pooling", "Overlapping Max pooling (3×3, stride 2)"],
          ["Regularization", "Minimal", "Dropout (0.5) + Data Augmentation"],
        ],
      },
      applicationsAndLimits: [
        "Exam Exam-Writeable Tip (Fig. 3.1): Always state exact dimensions at every stage (32×32 → 28×28×6 → 14×14×6 → 10×10×16 → 5×5×16 → 120 → 84 → 10) alongside the dimension formula (N − F + 2P)/S + 1.",
        "Applications & Scope: Built for postal ZIP-code and bank-cheque digit recognition on CPUs; later scaled to ImageNet-grade deep architectures once GPUs and ReLU solved compute and vanishing-gradient bottlenecks.",
      ],
    },
  },
  {
    id: "M3-ALEXNET",
    textbookSource: {
      pdfName: "BAI701-module-3-textbook (2).pdf",
      pdfPage: "2–5 (also cited M4 Page 16)",
      sectionLabel: "Section 2.3 · Evolution of CNN Models (ILSVRC 2012 AlexNet breakthrough)",
      figureLabel: "Fig. 2.3 ILSVRC top-5 error drop starting with AlexNet 2012 (Page 5)",
      screenshotPath: "/textbook-pages/m2-p5-ilsvrc.png",
    },
    module: 3,
    topic: "AlexNet Architecture & Key Innovations",
    question: "Explain the working of AlexNet, highlighting its key layers and features, with a suitable architectural diagram.",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q6(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(b)", "Q6(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 2/4 papers (3 total appearances across Q5/Q6) and is a favorite 10-mark architecture diagram question.",
    diagramId: "alexnet",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-3-2-alexnet.png",
      figureLabel: "Figure 3.2: AlexNet Architecture & 2012 Innovations (224×224×3 → 1000)",
      videoPage: "Page 10 (Q3.4)",
    },
    crashBullets: [
      "8 learned layers: 5 Convolutional layers + 3 Fully Connected layers + 1000-way Softmax.",
      "Input: 224×224×3 RGB image (split across 2 GPUs in the original 2012 GTX 580 paper).",
      "Conv1: 96 filters of 11×11 (stride 4) → 55×55×96 → MaxPool → Conv2 (256, 5×5) → Conv3 (384, 3×3) → Conv4 (384, 3×3) → Conv5 (256, 3×3).",
      "4 Key Innovations: (1) ReLU activation; (2) Dropout (p=0.5) in FC layers; (3) Overlapping Max Pooling; (4) Local Response Normalization (LRN) + Data Augmentation.",
    ],
    fullAnswer: {
      definition:
        "AlexNet (Krizhevsky, Sutskever & Hinton, 2012) is an 8-layer deep Convolutional Neural Network that won the ImageNet ILSVRC 2012 competition (1.2M images, 1,000 classes) with a 15.3% Top-5 error rate—proving GPU-trained deep CNNs decisively outperform hand-crafted vision pipelines.",
      workingSteps: [
        "1. Layer 1 — Conv1 (224×224×3 → 55×55×96 → 27×27×96):\n• Dimensions: Applies 96 filters of 11×11×3 with stride S = 4 → 55×55×96 maps.\n• Stabilization & shrink: Applies ReLU, Local Response Normalization (LRN), and overlapping 3×3 max pooling (stride 2) → 27×27×96.",
        "2. Layer 2 — Conv2 (27×27×96 → 13×13×256):\n• Dimensions: 256 filters of 5×5 (padding P = 2, stride 1) keeps 27×27×256, followed by ReLU, LRN, and overlapping 3×3 max pooling (stride 2) → 13×13×256.",
        "3. Layers 3, 4 & 5 — Stacked 3×3 Convolutions (→ 6×6×256):\n• Deep feature mixing: Runs three back-to-back 3×3 Conv layers (384, 384, and 256 filters; P = 1, S = 1) with NO pooling in between so rich object parts combine cleanly, ending in a final 3×3 stride-2 max pool → 6×6×256.",
        "4. Layers 6, 7 & 8 — Dense FC Classifier & Dropout:\n• Head: Flattens 6×6×256 = 9,216 values into two dense layers (FC6, FC7) of 4,096 ReLU units each protected by Dropout (p = 0.5), ending at FC8 (1,000-way Softmax).",
        "5. Breakthrough 1 — ReLU Speed vs. Vanishing Sigmoid:\n• Why it mattered: Sigmoid derivatives peak at only 0.25 and flatten at extremes; ReLU (slope 1 for x > 0) let AlexNet train ~6× faster without dying early gradients.",
        "6. Breakthrough 2 — Fighting Overfitting (~60M Parameters):\n• Regularizers: Used Dropout (randomly zeroing half the neurons each training step like an implicit ensemble) plus Data Augmentation (translations, horizontal flips, and random 224×224 crops).",
        "7. Breakthrough 3 — Dual-GPU Split Training:\n• Hardware trick: Because 60M weights exceeded one 2012 GTX 580 GPU's memory, AlexNet split layers across two GPUs with cross-GPU communication.",
      ],
      applicationsAndLimits: [
        "Exam Relevance (Sec. 3.5 Data & Compute): Directly illustrates Chapter 3's discussion of why deep CNNs require large datasets (1.2M ImageNet examples), non-saturating ReLU activations, regularization (Dropout + Data Augmentation), and parallel GPU hardware.",
        "Limitation & Evolution: Large 11 × 11 filters in Conv1 and massive dense FC6/FC7 layers account for most parameters; subsequent networks (VGG, ResNet) replaced large kernels with stacked 3 × 3 convolutions and replaced heavy FC layers with Global Average Pooling.",
      ],
    },
  },
  {
    id: "M3-CNN-TRAIN-BACKPROP",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "3–10, 15",
      sectionLabel: "Sections 3.2–3.3 · Training CNNs, Loss & Backpropagation",
      figureLabel: "Fig. 3.2 Derivative of sigmoid function in gradient backprop (Page 15)",
      screenshotPath: "/textbook-pages/m3-p15-sigmoid-deriv.png",
    },
    module: 3,
    topic: "Training a CNN & Backpropagation Gradients",
    question: "Outline the process of training a CNN and describe the working of Backpropagation with gradient expressions.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(a)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q5(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Covers forward pass, loss computation, chain-rule backward pass, and weight updates.",
    crashBullets: [
      "4 Training Stages: (1) Weight Initialization (Xavier/He); (2) Forward Propagation through Conv/ReLU/Pool/FC; (3) Loss Calculation (Cross-Entropy); (4) Backpropagation & Optimizer Update.",
      "Chain Rule Core: ∂L/∂W_l = (∂L/∂a_l) · (∂a_l/∂z_l) · (∂z_l/∂W_l).",
      "Conv Backprop: Gradient w.r.t. filter K is convolution of input X with upstream error δ; gradient w.r.t. input is full convolution with flipped filter rot180(K).",
      "Pooling Backprop: Max-pool routes gradient ONLY to the winning max pixel; Avg-pool splits gradient equally across window.",
      "Video Q3.1 CIFAR-10 CNN Program: Normalize /255.0 → Conv2D(32,3×3,same,ReLU) → MaxPool(2×2) → Conv2D(64,3×3,same,ReLU) → MaxPool(2×2) → Flatten → Dense(128,ReLU) → Dropout(0.5) → Dense(10,Softmax), Adam + sparse_categorical_crossentropy.",
    ],
    crashFormula: "δ^(l) = ((W^(l+1))ᵀ δ^(l+1)) ⊙ f'(z^(l))  ;  W ← W − η ∂L/∂W",
    fullAnswer: {
      definition:
        "Training a CNN learns every filter weight and bias across convolutional and dense layers through four repeating stages: Parameter Initialization, Forward Propagation, Loss Evaluation, and Chain-Rule Backpropagation + Gradient Descent Updates.",
      workingSteps: [
        "1. Stage 1 — Random Symmetry-Breaking Initialization:\n• Why needed: If all filters start at zero or identical numbers, every filter learns the exact same pattern. Small random weights (Xavier or He scaling) ensure different filters specialize on different visual features.",
        "2. Stage 2 — Forward Pass Through Conv, Pool & FC:\n• Flow: Input pixels slide through C1 filters (+ bias + ReLU) → P2/P4 Max Pooling (recording each window's winning argmax coordinate) → deeper Conv & FC layers → Softmax class probabilities Z_k = exp(y_k) / ∑_j exp(y_j).",
        "3. Stage 3 — Loss Measurement (MSE vs. Cross-Entropy):\n• Formulas: Textbook MSE uses E = (1/10) ∑_k (Z_k − target_k)². Modern classifiers prefer Cross-Entropy L = −∑_c y_c log(Z_c) because its Softmax gradient simplifies cleanly to ∂L/∂y_k = Z_k − y_k with no output saturation.",
        "4. Stage 4a — Backpropagation Through Output & Dense F6 Layers:\n• Jacobian math: MSE with softmax gives δF6_k = (1/5)(Z_k − target_k) · Z_k(1 − Z_k), using Softmax derivatives dS(y_i)/dy_i = S(y_i)(1 − S(y_i)) and dS(y_i)/dy_k = −S(y_i)S(y_k). Gradients pass back into C5.",
        "5. Stage 4b — Backpropagation Through Max Pooling (The Argmax Router):\n• Simple rule: Max pooling has zero weights, so in the backward pass it simply routes incoming error δ strictly back to the single winning pixel whose argmax index was saved during forward pass (all other window pixels get 0).",
        "6. Stage 4c — Backpropagation Through Convolution (180° Flipped Kernels):\n• Math: ReLU'(x) passes gradients unchanged where x > 0 (and 0 where x ≤ 0). Error reaching an earlier feature map is the full convolution of next-layer error δ_l with the 180°-flipped filter: e_k = ∑_l δ_l * w_{l,k}(flipped 180°), while kernel weight gradients correlate input activations against δ_l across shared positions.",
        "7. Weight Update Across Epochs (w_new = w_old − μ ∂E/∂w):\n• Final step: Every filter weight and bias is updated against its gradient (via SGD, Momentum, or Adam) over mini-batches until validation accuracy stabilizes.",
      ],
      mathOrCode: `import tensorflow as tf
from tensorflow.keras import layers, models

# Video Q3.1: End-to-End CNN Image Classifier on CIFAR-10 (32x32 RGB, 10 classes)
(X_tr, y_tr), (X_te, y_te) = tf.keras.datasets.cifar10.load_data()
X_tr, X_te = X_tr / 255.0, X_te / 255.0

cnn = models.Sequential([
    layers.Conv2D(32, (3, 3), activation='relu', padding='same', input_shape=(32, 32, 3)),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
    layers.MaxPooling2D((2, 2)),
    layers.Flatten(),
    layers.Dense(128, activation='relu'),
    layers.Dropout(0.5),
    layers.Dense(10, activation='softmax')
])
cnn.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
# cnn.fit(X_tr, y_tr, epochs=10, batch_size=64, validation_split=0.1)`,
      applicationsAndLimits: [
        "Exam Tip (Sec. 3.2–3.3): Mention both Softmax Jacobian derivatives (i = k vs i ≠ k), how max pooling routes gradients via argmax indices, and the 180° kernel flip when backpropagating errors through convolution.",
        "Practical Note: Training deep CNNs smoothly also relies on mini-batches (50–256 samples) and batch normalization to keep gradient magnitudes well-conditioned.",
      ],
    },
  },
  {
    id: "M3-GD-OPTIMIZERS",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "12–14",
      sectionLabel: "Section 3.4 · Gradient Descent-Based Optimization Techniques (Equations only — no diagram in PDF)",
    },
    module: 3,
    topic: "Gradient Descent Optimizers (Momentum, AdaGrad, AdaDelta, RMSProp, Adam)",
    question: "Discuss Gradient Descent-based optimization techniques in Deep Learning, specifically Momentum, AdaGrad, AdaDelta, RMSProp, and Adam.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(b)", "Q6(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q6(b)"], marks: 6 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Direct Section 3.4 question from Module 3 textbook; AdaDelta & Adam specifically asked in June/July 2026.",
    crashBullets: [
      "Momentum & NAG: Momentum adds velocity v_t = γ v_{t-1} + η ∇_t; Nesterov Accelerated Gradient (NAG) evaluates gradient at lookahead position θ − γ v_{t-1} first to brake before overshooting.",
      "AdaGrad: Scales learning rate inversely by √(sum of all past squared gradients); good for sparse features, but learning rate decays to zero.",
      "AdaDelta: Fixes AdaGrad's decaying learning rate by averaging only a fixed window / RMS of recent gradients: w_{t+1} = w_t - (μ / RMS(∇_t)) · ∇_t.",
      "RMSProp: Uses exponentially decaying moving average of squared gradients E[g²]_t = 0.9 E[g²]_{t-1} + 0.1 g_t².",
      "Adam (Adaptive Moment Estimation): Combines Momentum (1st moment m_t) + RMSProp (2nd moment v_t) with bias correction.",
    ],
    crashFormula: "m_t = β₁m_{t-1}+(1−β₁)g_t ;  v_t = β₂v_{t-1}+(1−β₂)g_t² ;  θ_{t+1} = θ_t − η m̂_t / (√v̂_t + ε)",
    fullAnswer: {
      definition:
        "Gradient Descent optimizers update neural network weights downhill against the error gradient E(w). While basic SGD uses a single fixed step size μ, advanced optimizers add 'rolling ball momentum' (Momentum, NAG) or scale learning rates automatically per parameter using past gradient history (AdaGrad, AdaDelta, RMSProp, Adam).",
      workingSteps: [
        "1. Baseline Variants — Batch, Stochastic & Mini-Batch GD:\n• Batch GD: Uses all m samples per update (smooth path, way too slow/memory-heavy).\n• Stochastic GD (SGD): Updates every 1 sample (noisy, escapes shallow traps, poor GPU speed).\n• Mini-Batch GD: Updates on batches of 50–256 samples (best GPU throughput + stable convergence).",
        "2. Momentum & Nesterov Accelerated Gradient (NAG):\n• Intuition (Heavy Ball): Standard SGD zig-zags across narrow steep valleys. Momentum accumulates a velocity vector v_t = γ v_{t−1} + μ g_t and steps w_{t+1} = w_t − v_t—damping side-to-side oscillations and accelerating straight downhill.\n• Why NAG improves it: Nesterov steps along momentum FIRST and computes gradient at the lookahead spot ∇E(w_t − γ v_{t−1}), helping brake smoothly before overshooting.",
        "3. AdaGrad (Adaptive Per-Parameter Step Size):\n• Rule: Tracks total sum of past squared gradients G_i = ∑_{τ=1}^t (∇_i E_τ)² and scales step size: w_{t+1,i} = w_{t,i} − (μ / √(G_i + ε)) · g_{t,i}.\n• Benefit & fatal flaw: Boosts learning on rare sparse features while shrinking noisy frequent features—but because G_i keeps growing forever, the learning rate eventually shrinks to zero and stalls training!",
        "4. AdaDelta (Fixing AdaGrad's Decaying Step Size):\n• How it fixes AdaGrad: Replaces the infinite sum of all past squared gradients with a decaying moving RMS window over recent gradients and updates: w_{t+1} = w_t − (μ / RMS(∇_t)) · ∇_t (keeping step units matched and preventing premature stall).",
        "5. RMSProp (Root Mean Square Propagation):\n• How it works: Maintains an exponential moving average of squared gradients v_t = ρ v_{t−1} + (1 − ρ) g_t² (forgetting distant old gradients, or scaling steps by 1.2 / 0.5 based on gradient sign agreement) and divides updates by √(v_t + ε).",
        "6. Adam (Adaptive Moment Estimation — Best of Both Worlds):\n• Mechanism: Combines Momentum + RMSProp by tracking BOTH the decaying mean of gradients (first moment m_t = β₁ m_{t−1} + (1 − β₁) g_t) and decaying squared gradients (second moment v_t = β₂ v_{t−1} + (1 − β₂) g_t²).",
        "7. Adam Bias Correction & Final Update:\n• Why needed & formula: Because m₀ = 0 and v₀ = 0 pull early estimates toward zero, Adam divides by bias corrections m̂_t = m_t / (1 − β₁^t) and v̂_t = v_t / (1 − β₂^t), then updates w_{t+1} = w_t − η · m̂_t / (√v̂_t + ε) (defaults β₁ = 0.9, β₂ = 0.999).",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 3.4): Explicitly contrast why AdaGrad stalls (monotonically growing ∑ g²) against how AdaDelta and RMSProp fix it (windowed/exponential moving average), and show how Adam merges Momentum (first moment m_t) + RMSProp (second moment v_t) with bias correction.",
        "Practical Selection: Adam is the default optimizer across CNNs, LSTMs, and Transformers for fast convergence, while SGD with Momentum + cosine learning rate decay sometimes generalizes slightly better in final computer vision fine-tuning.",
      ],
    },
  },
  {
    id: "M3-TRAINING-CHALLENGES",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "15–18",
      sectionLabel: "Section 3.5 · Challenges in Training Deep Networks (Overfitting & Dropout)",
      figureLabel: "Fig. 3.4 Simple neural network vs network after dropout (Page 18)",
      screenshotPath: "/textbook-pages/m3-p18-dropout.png",
    },
    module: 3,
    topic: "Challenges in Training Deep Networks & Key Definitions (Overfitting, Dropout, TPU)",
    question: "Discuss major challenges in training deep networks and define: (i) Vanishing gradients (ii) Overfitting (iii) Underfitting (iv) Dropouts (v) Tensor Processing Unit (TPU).",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(c)", "Q6(b)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q6(a)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Notice the 5 quick 2-mark definitions in Jun/Jul 2025 Q6(a) are effortless marks.",
    crashBullets: [
      "Vanishing Gradients: Repeated multiplication of derivatives < 1 (sigmoid/tanh) makes early-layer gradients approach 0; solved via ReLU & BatchNorm.",
      "Overfitting: Model memorizes training data & noise (low train error, high test error); solved via Dropout, L1/L2, data augmentation.",
      "Underfitting: Model is too simple/under-trained to capture underlying pattern (high train & test error); solved via deeper model / longer training.",
      "Dropout: Randomly sets a fraction p (e.g., 0.5) of neuron activations to 0 during each training step, preventing co-adaptation.",
      "TPU (Tensor Processing Unit): Google's custom ASIC optimized for ultra-fast, low-power matrix/tensor operations in deep learning.",
    ],
    fullAnswer: {
      definition:
        "Training deep networks reliably requires overcoming mathematical gradient decay, poor data generalization (overfitting vs. underfitting), and extreme hardware compute loads—addressed through ReLU/BatchNorm, Dropout, Data Augmentation, and GPUs/TPUs.",
      workingSteps: [
        "1. Vanishing Gradients (Why Early Layers Stop Learning):\n• Cause: Classical Sigmoid σ(x) = 1/(1 + e⁻ˣ) has derivative σ'(x) = σ(x)(1 − σ(x)), which peaks at only 0.25 and nears 0 at tails. Multiplying numbers ≤ 0.25 across L deep layers shrinks early-layer gradients exponentially toward zero.\n• Remedy: ReLU activation (slope 1 for x > 0), Xavier/He weight initialization, Batch Normalization, and residual skip connections.",
        "2. Exploding Gradients & Poor Conditioning:\n• Cause: Conversely, weight norms > 1 or large Hessian condition number max |λ_i / λ_j| amplify gradients to NaN/overflow.\n• Remedy: Gradient Clipping + normalized initialization.",
        "3. Training Data Size & Quality:\n• Challenge: Deep CNNs hold millions of weights (e.g., ImageNet uses 1.2M labeled images across 1,000 categories); scarce or noisy data hurts generalization.",
        "4. Underfitting vs. Overfitting (Quick Exam Definitions):\n• Underfitting (High Bias): Network is too simple or under-trained—both training and validation errors stay high.\n• Overfitting (High Variance): Over-parameterized model memorizes training noise—very low training error, high test error.",
        "5. Countermeasures Against Overfitting:\n• Checklist: Collect more training data, reduce capacity, Early Stopping when validation loss climbs, L1/L2 weight decay penalties, and Data Augmentation (synthetic shifts, zooms, flips, crops).",
        "6. Dropout (Preventing Co-Adaptation):\n• Definition & mechanism: Randomly disables each hidden neuron (and its links) with probability p on every training forward/backward step, forcing the network to act like an ensemble of thinned sub-nets. Turned OFF during inference (activations scaled by keep probability).",
        "7. Compute Cost, GPUs & Tensor Processing Units (TPU):\n• Definition of TPU: Google's custom ASIC engineered specifically for neural network matrix/tensor math using dense systolic-array multipliers in low-precision formats (bfloat16 / int8), achieving far higher speed per watt than general CPUs.",
      ],
      applicationsAndLimits: [
        "Inference Rule for Dropout (Fig. 3.4): During testing/inference, Dropout is turned off (all neurons active) and activations or weights are scaled by the keep probability so expected outputs match training.",
        "Exam Tip (Sec. 3.5): Always draw/cite sigmoid derivative peak ≤ 0.25 to prove why vanishing gradients happen in deep sigmoid nets, and clearly list at least 4 overfitting countermeasures.",
      ],
    },
  },
  {
    id: "M3-CNN-CODE-TIMESERIES",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "1–18 (Ch. 3 CNN) & M5 Ch. 10 Page 29 (LSTM)",
      sectionLabel: "Implementation question synthesizing Chapter 3 CNN & Chapter 10 LSTM (Code only — no PDF diagram)",
    },
    module: 3,
    topic: "Python Implementation: CNN Image Classifier & LSTM Time-Series Forecasting",
    question: "Design and write Python programs for (a) CNN image classification and (b) LSTM / Deep Learning time-series forecasting.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q3(b) (M2)", "Q8(a) (M4)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers across Modules 2, 3, and 4! Keep both clean 12-line Keras templates memorized.",
    crashBullets: [
      "CNN Image Classifier pattern: Conv2D(32, 3×3, relu) → MaxPooling2D(2×2) → Conv2D(64, 3×3, relu) → MaxPooling2D → Flatten → Dense(64, relu) → Dense(num_classes, softmax).",
      "Compile CNN with optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'].",
      "LSTM Time-Series pattern: Reshape input to (samples, timesteps, features) → LSTM(50, activation='relu', input_shape=(steps, 1)) → Dense(1).",
      "Compile Time-Series LSTM with optimizer='adam', loss='mse'.",
    ],
    fullAnswer: {
      definition:
        "Exam coding questions pair clean TensorFlow/Keras Sequential pipelines for spatial image classification (Conv2D + MaxPooling2D) and sequential time-series forecasting (LSTM over sliding windows), making input tensor shapes, activations, loss functions, and Adam compilation explicit.",
      workingSteps: [
        "1. Preparing Image Inputs (Scale & Shape):\n• Step: Divide uint8 image pixels by 255.0 so values sit inside [0, 1] for stable gradients, preserving 3D shape `(height, width, channels)` such as `(32, 32, 3)` for RGB CIFAR-10 or `(28, 28, 1)` for MNIST.",
        "2. Convolutional Feature Blocks (`Conv2D` + `MaxPooling2D`):\n• How layers work: `Conv2D(32, (3, 3), activation='relu')` detects local edges; `MaxPooling2D((2, 2))` halves map width/height; a second `Conv2D(64, (3, 3), activation='relu')` + `MaxPooling2D` composes textures and parts.",
        "3. Flattening & Dense Classification Head:\n• Head layers: `Flatten()` turns the 3D spatial block into a 1D vector → `Dense(64, activation='relu')` combines evidence → `Dense(num_classes, activation='softmax')` outputs probabilities summing to 1.",
        "4. CNN Compilation Settings:\n• Choices: `optimizer='adam'`, `loss='sparse_categorical_crossentropy'` (for integer labels 0..9; or `'categorical_crossentropy'` for one-hot labels), and `metrics=['accuracy']`.",
        "5. Time-Series Sliding-Window Reshaping:\n• 3D shape rule: Normalize continuous readings (e.g., via MinMaxScaler) and slice lookback windows into shape `(samples, timesteps, features)` — such as `(N, 10, 1)` to predict value `t+1` from the past 10 steps.",
        "6. LSTM Sequence Modeling & MSE Compilation:\n• Head & loss: `LSTM(64, activation='relu', input_shape=(10, 1))` remembers sequence dependencies across all 10 steps → linear `Dense(1)` predicts the continuous next number, compiled with `optimizer='adam'` and `loss='mse'`.",
      ],
      mathOrCode: `# --- PART A: CNN for Image Classification (CIFAR-10 / Objects) ---
from tensorflow.keras import layers, models

cnn = models.Sequential([
    layers.Conv2D(32, (3, 3), activation="relu", input_shape=(32, 32, 3)),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),
    layers.Flatten(),
    layers.Dense(64, activation="relu"),
    layers.Dense(10, activation="softmax")
])
cnn.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
# cnn.fit(x_train, y_train, epochs=10, validation_data=(x_val, y_val))

# --- PART B: LSTM for Time-Series Forecasting ---
lstm_model = models.Sequential([
    layers.LSTM(64, activation="relu", input_shape=(10, 1)),  # 10 past timesteps
    layers.Dense(1)
])
lstm_model.compile(optimizer="adam", loss="mse")
# lstm_model.fit(X_seq, y_next, epochs=20, batch_size=32)`,
      applicationsAndLimits: [
        "Exam Checklist: Clearly comment tensor shapes—especially input_shape=(H, W, C) for Conv2D vs input_shape=(timesteps, features) for LSTM—and match output activation/loss pairs (Softmax + Cross-Entropy vs Linear Dense(1) + MSE).",
        "Preprocessing Reminder: Always fit scalers/normalization statistics on training data only before transforming validation/test splits to avoid data leakage.",
      ],
    },
  },
  {
    id: "M4-RNN-UNFOLDING",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "3–6",
      sectionLabel: "Section 10.1 · Unfolding Computational Graphs",
      figureLabel: "Figure 10.3 Computational graph to compute RNN training loss (Page 6)",
      screenshotPath: "/textbook-pages/m4-p6-unfold-loss.png",
    },
    module: 4,
    topic: "Unfolding Computational Graphs in RNN",
    question: "Explain how unfolding a Recurrent Neural Network (RNN) represents recurrence as a computational graph, with an example and two advantages.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(a)"], marks: 6 },
      { exam: "June / July 2026", questionNumbers: ["Q7(a)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "100% FREQUENCY! Asked as Q7(a) in ALL FOUR VTU papers. Highest-confidence question in Module 4.",
    diagramId: "rnn-unfold",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-4-1-unfold-rnn.png",
      figureLabel: "Figure 4.1: Rolled vs. Unfolded RNN Across Time Steps (t−1, t, t+1)",
      videoPage: "Page 13 (Q4.1)",
    },
    crashBullets: [
      "Recurrence equation: h^(t) = f(h^(t-1), x^(t); θ) = tanh(W h^(t-1) + U x^(t) + b).",
      "Unfolding expands the cyclic folded loop across time steps t = 1, 2, ..., τ into a directed acyclic computational graph (DAG).",
      "Every time step shares the EXACT same weight matrices (U, W, V) — this is parameter sharing across time.",
      "2 Major Advantages: (1) Fixed-size model handles arbitrary variable-length sequences; (2) Enables generalization to unseen sequence lengths & reduces parameter count drastically.",
    ],
    crashFormula: "h^(t) = tanh(W h^(t−1) + U x^(t) + b)  ;  ŷ^(t) = softmax(V h^(t) + c)",
    fullAnswer: {
      definition:
        "Unfolding (or unrolling) turns a cyclic recurrent feedback loop into a flat step-by-step Directed Acyclic Graph across time steps t = 1, 2, ..., τ. This lets one fixed transition rule share weights (U, W, V) identically across sequences of any length.",
      workingSteps: [
        "1. How Recurrence Works as a Dynamical System:\n• Equations: An autonomous system updates via s^(t) = f(s^(t−1); θ). With external sequence inputs x^(1..τ), the hidden state becomes h^(t) = f(h^(t−1), x^(t); θ) = g^(t)(x^(t), ..., x^(1)), summarizing all relevant past context inside fixed-size vector h^(t).",
        "2. Folded Loop vs. Unfolded Graph:\n• Diagram distinction: The folded circuit draws one node h with a self-loop bearing a black square (1-step time delay). Unfolding stretches that cycle across time into chain h^(1) → h^(2) → ... → h^(τ), letting gradients flow via Backpropagation Through Time (BPTT).",
        "3. Standard RNN Equations:\n• Formulas per step t: a^(t) = b + W h^(t−1) + U x^(t), h^(t) = tanh(a^(t)), o^(t) = c + V h^(t), ŷ^(t) = softmax(o^(t)), with total loss L = ∑_t L^(t) in O(τ) time and memory.",
        "4. Parameter Sharing Across Sequence Positions:\n• Key idea: An MLP learns separate weights per position; an RNN reuses the exact same matrices U (input→hidden), W (hidden→hidden), and V (hidden→output) at every single time step.",
        "5. Concrete Example Showing Why Sharing Works:\n• Example: Consider 'I went to Nepal in 2009' vs. 'In 2009, I went to Nepal.' The key fact '2009' sits at position 6 in sentence 1 and position 2 in sentence 2—weight sharing lets the RNN recognize '2009' identically regardless of offset.",
        "6. Two Core Advantages of Unfolding & Parameter Sharing:\n• Advantage 1 (Fixed Model Size): Regardless of sequence length τ, the transition rule always accepts fixed-size inputs (h^(t−1), x^(t)).\n• Advantage 2 (Generalization & Efficiency): The network generalizes cleanly to sequence lengths never seen during training while needing far fewer weights than position-specific dense layers.",
        "7. Universal Computation Power:\n• Theoretical note: As proven by Siegelmann & Sontag, an RNN with output feedback and finite size (886 units with rational weights) is Turing-complete—able to simulate any computable program.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 10.1): Always draw both the Folded diagram (with black-square delay-1 self-loop) and the Unfolded chain h^(1) → h^(2) → ... → h^(τ), cite Eq. 10.1 / 10.4, and clearly list the two bulleted advantages of parameter sharing.",
        "Applications: Sequence classification, video frame tagging, part-of-speech labeling, language modeling, and machine translation.",
      ],
    },
  },
  {
    id: "M4-LSTM-GRU",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "29–32",
      sectionLabel: "Section 10.10 · Long Short-Term Memory and Other Gated RNNs",
      figureLabel: "Figure 10.16 Block diagram of the LSTM recurrent network cell (Page 29)",
      screenshotPath: "/textbook-pages/m4-p29-lstm.png",
    },
    module: 4,
    topic: "Gated RNNs: LSTM & GRU (Vanishing Gradient Solution)",
    question: "Explain Gated RNNs (LSTM and GRU) with mathematical equations and cell diagrams. How does LSTM solve the vanishing gradient problem, and how do LSTM and GRU differ?",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(a)", "Q8(c)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q8(a)", "Q8(c)"], marks: 8 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    priority: "4-of-4",
    whyImportant: "100% FREQUENCY! Appeared in ALL 4 VTU papers (often split across Q8). Must know cell diagram + gates.",
    diagramId: "lstm-gru",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-4-3-lstm.png",
      figureLabel: "Figure 4.3: LSTM Memory Cell with Forget, Input, and Output Gates",
      videoPage: "Page 14 (Q4.4)",
    },
    crashBullets: [
      "Vanilla RNNs fail on long-term dependencies because repeated multiplication by W causes vanishing/exploding gradients.",
      "LSTM introduces a Cell State (s_t / C_t) acting as a linear 'constant error carousel' controlled by 3 sigmoid gates:",
      "  • Forget Gate f_t = σ(W_f [h_{t-1}, x_t] + b_f) — decides what to discard from memory.",
      "  • Input Gate i_t = σ(W_i [h_{t-1}, x_t] + b_i) & candidate C̃_t = tanh(...) — decides what new info to store.",
      "  • Cell Update: C_t = f_t ⊙ C_{t-1} + i_t ⊙ C̃_t (additive path preserves gradient flow!).",
      "  • Output Gate o_t = σ(...) → h_t = o_t ⊙ tanh(C_t).",
      "GRU simplifies LSTM to 2 gates (Update z_t and Reset r_t) and merges cell & hidden state into one vector h_t (fewer parameters, faster).",
    ],
    crashFormula: "C_t = f_t ⊙ C_{t-1} + i_t ⊙ C̃_t  (additive memory highway prevents vanishing gradients)",
    fullAnswer: {
      definition:
        "Gated RNNs—LSTM (Hochreiter & Schmidhuber, 1997) and GRU (Cho et al., 2014)—fix the vanishing gradient flaw of simple RNNs by adding learnable multiplicative sigmoid gates around an additive memory highway, letting gradients travel smoothly across long sequences without shrinking to zero.",
      workingSteps: [
        "1. Why Vanilla RNNs Forget Long-Term Context:\n• Problem: Standard RNNs multiply hidden derivatives repeatedly by W and tanh' at every step, causing matrix powers W^t with |λ_i| < 1 to vanish exponentially so early words/events are forgotten.",
        "2. LSTM's Key Idea — Additive Cell State Highway (s_t / C_t):\n• Intuition: Instead of overwriting memory completely via tanh each step, LSTM keeps an internal conveyor belt (cell state s_i^(t)) controlled by three learnable sigmoid valves (0 = shut, 1 = pass).",
        "3. Forget Gate f_i^(t) (What Old Memory to Erase):\n• Formula: f_i^(t) = σ(b_i^f + ∑_j U_{i,j}^f x_j^(t) + ∑_j W_{i,j}^f h_j^(t−1)).\n• Exam detail: Initializing forget-gate bias b^f = 1 (Gers et al. 2000; Jozefowicz et al. 2015) ensures the cell keeps memories by default early in training.",
        "4. Input Gate g_i^(t) & Additive State Update (What New Info to Store):\n• Input gate: g_i^(t) = σ(b_i^g + ∑ U_{i,j}^g x_j^(t) + ∑ W_{i,j}^g h_j^(t−1)) scales the candidate value σ(b_i + U x^(t) + W h^(t−1)).\n• Cell update: s_i^(t) = f_i^(t) s_i^(t−1) + g_i^(t) σ(b_i + U x^(t) + W h^(t−1)). When f_i ≈ 1, gradients flow backward uninterrupted across hundreds of steps!",
        "5. Output Gate q_i^(t) & Hidden Readout h_i^(t):\n• Readout: Output gate q_i^(t) = σ(b_i^o + ∑ U_{i,j}^o x_j^(t) + ∑ W_{i,j}^o h_j^(t−1)) filters how much internal cell state exits into hidden state: h_i^(t) = tanh(s_i^(t)) · q_i^(t). (Standard notation also writes C_t, i_t, and o_t.)",
        "6. Gated Recurrent Unit (GRU) Architecture:\n• Simplification: GRU merges forget and input gates into one Update gate u_i^(t) plus a Reset gate r_i^(t), removing the separate cell state and output gate entirely.",
        "7. GRU Update Equations & Trade-Off:\n• Formula: h_i^(t) = u_i^(t−1) h_i^(t−1) + (1 − u_i^(t−1)) σ(b_i + ∑ U x^(t) + ∑ W (r^(t−1) ⊙ h^(t−1))). Uses ~25% fewer weights and trains faster on smaller datasets while matching LSTM accuracy on many sequence tasks.",
      ],
      comparisonTable: {
        headers: ["Aspect", "LSTM", "GRU"],
        rows: [
          ["Gates", "3 gates (Forget, Input, Output)", "2 gates (Reset, Update)"],
          ["States", "Separate Cell state C_t + Hidden state h_t", "Single combined Hidden state h_t"],
          ["Parameters", "Higher (~4× vanilla RNN)", "Lower (~3× vanilla RNN), faster to train"],
          ["Best When", "Very long complex sequences & large data", "Smaller datasets or lower latency needed"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip (Fig. 10.16, Sec. 10.10): Sketch the LSTM cell with the linear self-loop passing through the center controlled by forget gate f^(t), external input gated by g^(t), and output gated by q^(t); cite Gers et al. (2000) bias initialization of 1 on the forget gate.",
        "Applications: Neural machine translation, speech recognition, handwriting synthesis, image captioning, and multi-step time-series forecasting.",
      ],
    },
  },
  {
    id: "M4-BRNN",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "22–23",
      sectionLabel: "Section 10.3 · Bidirectional RNNs",
      figureLabel: "Figure 10.11 Computation of a typical bidirectional RNN (Page 22)",
      screenshotPath: "/textbook-pages/m4-p22-brnn.png",
    },
    module: 4,
    topic: "Bidirectional RNNs (BRNN)",
    question: "Explain the architecture and working of Bidirectional RNNs (BRNN). How do they address causal RNN limitations, and where are they most effective?",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(c)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q8(b)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Simple twin-track diagram (forward h_t + backward g_t) earns full diagram marks.",
    diagramId: "brnn",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-4-2-brnn.png",
      figureLabel: "Figure 4.2: Bidirectional RNN (Forward h_t + Backward g_t States)",
      videoPage: "Page 13 (Q4.2)",
    },
    crashBullets: [
      "Causal (standard) RNNs compute output y_t using ONLY past & present inputs x_1..x_t, ignoring future context x_{t+1}..x_T.",
      "BRNN runs two independent recurrent layers: a Forward RNN (h^(t) from t=1→T) and a Backward RNN (g^(t) from t=T→1).",
      "Output at time t combines both states: ŷ^(t) = softmax(V [h^(t); g^(t)] + c).",
      "Effective applications: POS tagging, Named Entity Recognition (NER), speech recognition, bioinformatics (protein secondary structure), handwriting recognition.",
      "Limitation: Needs the entire input sequence upfront (not suitable for strict real-time streaming without windowing).",
    ],
    fullAnswer: {
      definition:
        "A Bidirectional RNN (BRNN, Schuster & Paliwal, 1997) runs two independent recurrent tracks over the same sequence—one scanning left-to-right (forward) and one scanning right-to-left (backward)—so predictions at step t combine both past and future context.",
      workingSteps: [
        "1. Causal Limitation of Standard Unidirectional RNNs:\n• Problem: Standard RNN state h^(t) sees ONLY past and present inputs x^(1)..x^(t).\n• Why this fails: In speech (where adjacent phonemes blend via co-articulation) and NLP (predicting blank words or entities), meaning at position t often depends heavily on words appearing AFTER step t!",
        "2. Dual-Track BRNN Architecture:\n• How it runs: Two separate recurrent layers process x^(1..τ): a Forward RNN building h^(t) from t = 1 → τ (past context), and a Backward RNN building g^(t) from t = τ → 1 (future context).",
        "3. Transition & Combined Output Equations:\n• Math: h^(t) = f(h^(t−1), x^(t); θ_f) and g^(t) = f(g^(t+1), x^(t); θ_b). Every output o^(t) takes both states together: o^(t) = softmax(V [h^(t); g^(t)] + c), centering whole-sequence understanding around step t.",
        "4. Extension to 2D Images (Multi-Directional RNNs):\n• Spatial generalization: On 2D image grids, BRNNs generalize to 4 tracks running up, down, left, and right—gathering surrounding context across the entire image more cheaply than huge dense convolutions.",
        "5. Training Over the Unfolded Graph:\n• Training flow: Forward and backward states have zero direct hidden-to-hidden links between h and g, so forward sweeps compute h (1→τ) and g (τ→1) independently before gradients backpropagate down both streams simultaneously.",
        "6. Major Applications & Latency Limitation:\n• Best uses: Handwriting recognition, speech recognition, POS tagging, Named Entity Recognition (NER), and protein secondary-structure prediction.\n• Limitation: Because g^(t) relies on future tokens up to x^(τ), BRNNs need the whole sequence (or future window) upfront and cannot do zero-latency causal streaming.",
      ],
      applicationsAndLimits: [
        "Key Limitation (Latency): Because g^(t) depends on x^(τ), a BRNN requires the complete sequence (or a bounded future lookahead window) before emitting o^(t), making it unsuitable for zero-latency causal online streaming.",
        "Exam Tip (Fig. 10.11): Draw input x^(1..τ) feeding upward into BOTH forward nodes h^(t) (arrows right) and backward nodes g^(t) (arrows left), with both converging into each o^(t).",
      ],
    },
  },
  {
    id: "M4-DEEP-RNN-SKIP",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "24–25",
      sectionLabel: "Section 10.5 · Deep Recurrent Networks",
      figureLabel: "Figure 10.13 Making a recurrent neural network deep (Page 25)",
      screenshotPath: "/textbook-pages/m4-p25-deeprnn.png",
    },
    module: 4,
    topic: "RNN 3 Parameter Transformations & Deep RNN Skip Connections",
    question: "List and explain the three parameter transformations in an RNN, describe how a standard RNN works, and explain the role of skip connections in Deep RNNs.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(b)"], marks: 6 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Direct Section 10.5 question from Chapter 10 textbook; frequently paired as Q8(a).",
    crashBullets: [
      "Every standard RNN decomposes into 3 shallow parameter blocks/transformations:",
      "  1. Input → Hidden state (matrix U)",
      "  2. Previous Hidden state → Next Hidden state (matrix W)",
      "  3. Hidden state → Output (matrix V)",
      "Deep RNNs make any/all of these 3 transformations multi-layered (adding intermediate hidden layers).",
      "Problem: Adding depth inside the hidden-to-hidden loop stretches the shortest path between time t and t+k, worsening vanishing gradients.",
      "Role of Skip Connections: Bypass intermediate non-linear layers along the time path—including d-step dilated/coarse skip connections cutting shortest path length from O(T) down to O(log T) (or O(1) across per-step layers)!",
    ],
    fullAnswer: {
      definition:
        "As analyzed by Pascanu et al. (2014), computation inside a standard RNN breaks cleanly into three shallow matrix transformations: Input→Hidden (U), Hidden→Hidden (W), and Hidden→Output (V). Deep RNNs replace these shallow single layers with stacked hierarchies or multi-layer MLPs, while skip connections rescue long-term gradient flow.",
      workingSteps: [
        "1. Three Parameter Transformations of Any Standard RNN:\n• (a) Input-to-Hidden (U): Converts input observation x^(t) into hidden features.\n• (b) Hidden-to-Hidden (W): Transitions previous state h^(t−1) to new state h^(t).\n• (c) Hidden-to-Output (V): Projects state h^(t) into output prediction o^(t). In a shallow RNN, each block has depth 1.",
        "2. How a Standard Shallow RNN Operates:\n• Per-step math: At time t, combines U x^(t) and W h^(t−1) via tanh to update h^(t), then reads o^(t) = V h^(t) + c using identical (U, W, V) matrices across every t.",
        "3. Way 1 — Stacking Multiple Hidden State Layers:\n• Mechanism: Splits hidden state into hierarchical stacked layers (low-level patterns at bottom → abstract concepts at top) so multiple temporal timescales interact.",
        "4. Way 2 — Deep MLPs Inside Any of the Three Blocks:\n• Mechanism: Adds extra intermediate non-linear hidden layers inside U, W, or V itself so each per-step transition has high modeling power.",
        "5. Why Deep Hidden Transitions Hurt Optimization:\n• Side-effect: Adding depth inside the hidden-to-hidden loop W forces gradients across k time steps to pass through k × (MLP depth) non-linear layers—making vanishing gradients and slow training far worse.",
        "6. Role of Skip Connections (Keeping Temporal Paths Short):\n• Fix: Adds direct linear/identity skip links across intermediate hidden-to-hidden layers (and coarse d-step time skips cutting path length from O(T) to O(log T) or O(1) across step depth), giving deep expressiveness per step alongside smooth long-range gradient flow.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 10.5, Fig. 10.13): Explicitly name all 3 transformations (Input→Hidden U, Hidden→Hidden W, Hidden→Output V), distinguish the 3 architectural variants of Fig. 10.13 (stacked hierarchy, deep MLP blocks, and skip-connected transitions), and explain why path length through time matters.",
        "Practical Impact: Stacked multi-layer LSTMs/GRUs with residual skip connections across layers form the backbone of large-scale speech and NLP sequence models.",
      ],
    },
  },
  {
    id: "M4-TEACHER-FORCING",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "10–12",
      sectionLabel: "Section 10.2.1 · Teacher Forcing and Output-Recurrence",
      figureLabel: "Figure 10.6 Illustration of teacher forcing (Page 11)",
      screenshotPath: "/textbook-pages/m4-p11-teacher.png",
    },
    module: 4,
    topic: "Teacher Forcing & RNNs as Directed Graphical Models",
    question: "Define Teacher Forcing with a neat diagram and explain the working of Recurrent Networks as Directed Graphical Models.",
    marksRange: "8–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q7(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q7(b)"], marks: 8 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Direct Sections 10.2.1 & 10.2.3 from Chapter 10 textbook; appeared in both June/July papers!",
    diagramId: "teacher-forcing",
    crashBullets: [
      "Teacher Forcing: During training, feed the ground-truth target y^(t) (instead of the model's own predicted output o^(t)) as the input to step t+1.",
      "Advantage: Decouples time steps during training → faster, parallelizable, avoids compounding early errors.",
      "Drawback (Exposure Bias): At test time ground-truth y^(t) is unavailable so the model uses its own predictions o^(t), which can drift.",
      "RNN as Directed Graphical Model: Defines a joint probability distribution over sequences via chain rule: P(y^(1),...,y^(τ)) = ∏_t P(y^(t) | y^(1),...,y^(t-1)), parameterized by hidden state h^(t) and Cross-Entropy loss.",
    ],
    fullAnswer: {
      definition:
        "Teacher Forcing is a training technique for output-recurrent RNNs that feeds true ground-truth labels y^(t) into the next step t + 1 during training instead of the model's own predicted output o^(t). Viewed probabilistically, such RNNs act as Directed Graphical Models assigning exact probabilities over whole output sequences.",
      workingSteps: [
        "1. Why Output Feedback Links Are Needed:\n• Limitation solved: A plain input-only RNN assumes outputs y^(1..τ) are independent given hidden states. Feeding previous output y^(t−1) back into h^(t) lets the RNN express any general joint sequence distribution.",
        "2. Train Time (Teacher Forcing) vs. Test Time (Closed-Loop):\n• During training: True target y^(t) from dataset goes straight into h^(t+1), computing cross-entropy loss L^(t) = −log P(y^(t) | y^(1..t−1), x^(1..t)).\n• During testing: True labels don't exist, so the network runs auto-regressively by feeding its own sampled prediction ŷ^(t) into h^(t+1).",
        "3. Advantages & Exposure Bias Drawback:\n• Benefit: Prevents chaotic early-training compounding errors and decouples time steps for faster training.\n• Drawback & fix: Train/test mismatch ('exposure bias') can cause test drift; fixed via curriculum learning / scheduled sampling (gradually mixing predicted tokens during training).",
        "4. RNNs as Directed Graphical Models (Probability Chain Rule):\n• Equation: Factorizes sequence probability exactly via chain rule: P(y^(1), ..., y^(τ)) = ∏_{t=1}^τ P(y^(t) | y^(1), ..., y^(t−1)).",
        "5. Exponential Savings Over Naive Lookup Tables:\n• Why RNNs win: A naive table conditioning on τ prior tokens of vocabulary size k needs O(k^τ) parameters! An RNN summarizes unbounded history inside fixed-size state h^(t) using O(1) stationary transition weights.",
        "6. Three Ways to Handle Variable Sequence Lengths:\n• Stopping options: (a) Include a special End-of-Sequence (<EOS>) token; (b) Add a Bernoulli sigmoid halt output deciding when to stop at step t; or (c) Predict sequence length τ directly upfront as an extra integer output.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Fig. 10.6 & Sec. 10.2.1/10.2.3): Always draw BOTH panels of Fig. 10.6 (Train time: true y^(t) → h^(t+1) vs Test time: sampled ŷ^(t) → h^(t+1)), write the chain-rule factorization ∏ P(y^(t)|y^(1..t-1)), and list the 3 stopping-length strategies (EOS token, Bernoulli stop unit, predicting τ).",
        "Applications: Autoregressive language modeling, seq2seq machine translation, speech synthesis, and image captioning.",
      ],
    },
  },
  {
    id: "M4-RECURSIVE-VS-RNN",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "26–27",
      sectionLabel: "Section 10.6 · Recursive Neural Networks",
      figureLabel: "Figure 10.14 Recursive tree computational graph (Page 26)",
      screenshotPath: "/textbook-pages/m4-p26-recursive.png",
    },
    module: 4,
    topic: "Recursive Neural Networks vs Recurrent Neural Networks",
    question: "Explain the working principle and advantages of Recursive Neural Networks and differentiate them from Recurrent Neural Networks.",
    marksRange: "6",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(b)"], marks: 6 },
      { exam: "June / July 2026", questionNumbers: ["Q7(c)"], marks: 6 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Appeared in both the Dec 25/Jan 26 and Jun/Jul 26 papers as a crisp 6-mark question.",
    crashBullets: [
      "Recurrent NN: Processes sequences linearly as a chain (t = 1 → 2 → ... → τ); depth is O(τ).",
      "Recursive NN (RvNN): Generalizes RNNs to a hierarchical TREE structure (e.g., NLP parse trees, ASTs); applies the same weight matrix recursively bottom-up from leaf nodes to root.",
      "Key Advantage of Recursive NN: Depth of tree is O(log τ) for balanced trees instead of O(τ), reducing vanishing gradients & capturing syntactic hierarchy!",
    ],
    fullAnswer: {
      definition:
        "A Recursive Neural Network (RvNN, Pollack 1990; Socher et al. 2011) generalizes Recurrent Neural Networks from a flat left-to-right chain into a hierarchical tree graph, combining child node representations bottom-up using one shared weight matrix from leaves to root.",
      workingSteps: [
        "1. Chain Topology (RNN) vs. Tree Topology (RvNN):\n• Structure: A standard RNN processes words/items sequentially (1 → 2 → ... → τ), whereas a Recursive NN runs bottom-up across a hierarchical parse tree (leaves = individual words or pixels; internal nodes = composed phrases or scene regions).",
        "2. Shared Composition Equation:\n• Formula: Every internal parent node combines its left and right child embeddings c₁ and c₂ with the exact same shared weight matrix W: p = tanh(W [c₁; c₂] + b).",
        "3. Major Advantage — Exponentially Shorter Depth O(log τ) vs. O(τ):\n• Why it helps: In a sequence of length τ, a flat RNN chain has gradient path length O(τ), causing severe vanishing gradients. A balanced binary tree shrinks the leaf-to-root path length to O(log τ), preserving long-range context far better!",
        "4. Learning Trees & Handling Negation/Composition:\n• Enhancements: Socher et al. showed networks can infer parse hierarchies automatically (2011b) and use multiplicative tensor interactions (2013a) so modifiers like 'not' properly flip phrase sentiment.",
        "5. Key Applications & Practical Limitation:\n• Uses: Syntactic NLP sentiment analysis, visual scene parsing, and code Abstract Syntax Trees (ASTs).\n• Limitation: Needs explicit tree topologies per sample, making GPU mini-batch parallelization harder than regular RNN chains.",
      ],
      comparisonTable: {
        headers: ["Property", "Recurrent Neural Network (RNN)", "Recursive Neural Network (RvNN)"],
        rows: [
          ["Graph Topology", "Linear chain over time steps", "Hierarchical tree (e.g., binary parse tree)"],
          ["Computational Depth", "O(τ) proportional to length", "O(log τ) for balanced trees"],
          ["Input Prerequisite", "Raw ordered sequence", "Requires tree / parse structure"],
          ["Use Cases", "Time-series, speech, sequential text", "Syntactic NLP parsing, scene/AST trees"],
        ],
      },
      applicationsAndLimits: [
        "Limitation of RvNN: Requires an explicit tree topology or parser for every training example, and heterogeneous tree shapes across samples make mini-batch parallelization on GPUs harder than fixed-stride chains.",
        "Exam Tip (Sec. 10.6, Fig. 10.14): Sketch a binary tree uniting x^(1)..x^(4) pairwise up to root o^(1), emphasize O(log τ) vs O(τ) gradient path advantage, and include the comparison table.",
      ],
    },
  },
  {
    id: "M5-RL-FRAMEWORK",
    textbookSource: {
      pdfName: "BAI701-dec-2025-jan-2026.pdf",
      pdfPage: "5–7",
      sectionLabel: "Section 9.3 · The Basic Framework of Reinforcement Learning",
      figureLabel: "Figure 9.1 Broad framework of reinforcement learning (Page 6)",
      screenshotPath: "/textbook-pages/m5-p6-mouse.png",
    },
    module: 5,
    topic: "RL Basic Framework, Challenges & Mouse-in-Maze Example",
    question: "Describe the basic Reinforcement Learning framework (Agent, Environment, State, Action, Reward, Policy), RL challenges, and explain how a Mouse learns to find cheese in a maze.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(a)", "Q10(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(a)", "Q9(c)", "Q10(a)"], marks: 8 },
      { exam: "June / July 2026", questionNumbers: ["Q9(a)", "Q9(b)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    withinPaperNotes: "Core foundation appearing across Q9 and Q10 in 3 papers!",
    priority: "3-of-4",
    whyImportant: "Core Module 5 foundation! Draw the Agent–Environment loop + Mouse-in-Maze state-action-reward story.",
    diagramId: "rl-loop",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-5-1-rl-loop.png",
      figureLabel: "Figure 5.1: Agent–Environment Markov Feedback Loop (Mouse-in-Maze)",
      videoPage: "Page 17 (Q5.1)",
    },
    crashBullets: [
      "5 Core Components: Agent (learner), Environment (world), State (s_t), Action (a_t), Scalar Reward (r_t), and Policy π(s) → a.",
      "Loop: At step t, agent observes state s_t → picks action a_t → environment transitions to s_{t+1} and returns reward r_t.",
      "Mouse-in-Maze: Agent = Mouse; Environment = Maze; States = grid cells; Actions = {Up, Down, Left, Right}; Rewards = +10 cheese, -5 trap/electric shock, -0.1 step penalty.",
      "Through repeated episodes of trial and error, the mouse propagates value back from the cheese goal to earlier maze turns.",
      "Challenges: Delayed rewards (credit assignment), Exploration vs Exploitation dilemma, non-stationary state distributions, safety.",
    ],
    fullAnswer: {
      definition:
        "Reinforcement Learning (RL) is a trial-and-error learning framework inspired by behavioral psychology where an Agent interacts with an Environment across discrete steps to maximize long-term scalar rewards—instead of learning from static pre-labeled datasets.",
      workingSteps: [
        "1. Five Core Components & Interaction Loop:\n• Components: Agent (decision maker), Environment (external world), State (s_t), Action (a_t), Reward (r_t), and Policy π(s_t) → a_t.\n• Step loop: At step t, Agent observes s_t → picks action a_t → Environment updates to s_{t+1} and gives scalar reward r_t, forming trajectory s₀, a₀, r₀, s₁, a₁, r₁... (note Sutton & Barto index immediate reward as r_{t+1}).",
        "2. Episodic vs. Non-Episodic Tasks & Markov Property (MDP):\n• Structure: Tasks ending in win/loss/goal are episodic; continuous streams are non-episodic. Systems form a Markov Decision Process (MDP) when transitions and rewards depend solely on current (s_t, a_t) rather than distant past.",
        "3. Mouse-in-Maze Textbook Illustration:\n• Setup: Agent = Mouse; Environment = Maze grid; States s_t = cell positions; Actions ∈ {Up, Down, Left, Right}.\n• Rewards: Cheese = +R (e.g. +10), electric shock/trap = −R (e.g. −5), empty steps = tiny penalty (−0.1). Over repeated episodes, high values propagate backward from cheese so the mouse avoids traps and takes shortest paths.",
        "4. Real-World Analogies (Atari & Autonomous Cars):\n• Examples: In Atari 2600, s_t = screen pixels, a_t = joystick move, r_t = score change; in self-driving cars, camera frames guide steering/brakes rewarded for lane safety.",
        "5. Challenge 1 — Temporal Credit Assignment (Delayed Rewards):\n• Difficulty: A crucial chess sacrifice or maze turn may happen 20 steps BEFORE winning reward arrives—making it tricky to credit/blame the exact earlier move.",
        "6. Challenge 2 — Huge State Spaces & Exploration vs. Exploitation:\n• Difficulty: Huge/continuous worlds require deep neural generalization across unseen states, while training data shifts constantly based on the agent's own exploratory vs greedy choices.",
        "7. Challenge 3 — Physical Safety & Simulation Bottlenecks:\n• Difficulty: Random exploration on real robots or vehicles risks physical crashes, so policies must train safely inside virtual simulators first.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Fig. 9.1, Sec. 9.3): Draw both the clean Agent ↔ Environment feedback loop (State s_t, Reward r_t entering Agent; Action a_t leaving Agent) AND label the Mouse-in-Maze analogy clearly alongside the four textbook challenges.",
        "Role of Deep Learning: Deep neural networks act as high-capacity function approximators predicting values Q(s, a; θ) or policies π(a|s; θ) directly from high-dimensional sensory pixels or sensor vectors.",
      ],
    },
  },
  {
    id: "M5-BANDITS",
    textbookSource: {
      pdfName: "BAI701-dec-2025-jan-2026.pdf",
      pdfPage: "3–4",
      sectionLabel: "Section 9.2 · Stateless Algorithms: Multi-Armed Bandits (Equations & algorithms only — no diagram in PDF)",
    },
    module: 5,
    topic: "Multi-Armed Bandits: Naive, ε-Greedy & Upper Bounding (UCB)",
    question: "Explain the Multi-Armed Bandit problem with an example and describe Naive, ε-greedy, and Upper Bounding (UCB) strategies.",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(b)"], marks: 6 },
      { exam: "June / July 2026", questionNumbers: ["Q9(c)", "Q10(b)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Textbook Section 9.2 has exact formulas (U_i = Q_i + C_i) that examiners love.",
    diagramId: "bandits-ucb",
    crashBullets: [
      "Multi-Armed Bandit: Stateless RL analogy—gambler faces k slot machines with unknown reward distributions and must maximize total payout.",
      "Exploration vs Exploitation: Try uncertain arms to learn payouts (explore) vs pull current best arm (exploit).",
      "Naive Algorithm: Pure exploration phase for first N pulls (uniformly), then pure exploitation of highest average arm forever (fails if payouts change or N is wrong).",
      "ε-Greedy Algorithm: With probability (1 - ε) pull current best arm Q_i; with small probability ε (e.g., 0.1) pick a random arm to keep exploring.",
      "Upper Bounding (UCB): Optimism in face of uncertainty—pick arm maximizing U_i = Q_i + C_i, where C_i ∝ √(ln(t)/n_i) is the confidence bonus for rarely tried arms.",
      "Thompson Sampling: Bayesian approach maintaining Beta/Gaussian reward posteriors per arm, drawing one sample θ_i per arm and pulling argmax_i θ_i.",
    ],
    crashFormula: "U_i = Q_i + C_i   (Expected reward Q_i + Confidence bound bonus C_i)",
    fullAnswer: {
      definition:
        "The Multi-Armed Bandit problem is a stateless Reinforcement Learning setup—no state transitions happen between turns—that cleanly captures the Exploration vs. Exploitation trade-off: deciding how to pick among k unknown slot machines to maximize cumulative reward.",
      workingSteps: [
        "1. Slot-Machine Analogy & Exploration–Exploitation Dilemma:\n• Scenario: A gambler faces k slot machines ('one-armed bandits') with unknown payout distributions.\n• Dilemma: Pulling the highest-scoring machine seen so far maximizes short-term payout (Exploitation), while testing uncertain machines could uncover a much higher-paying jackpot (Exploration).",
        "2. Naive Algorithm (Explore Fixed N Times, Then Exploit Forever):\n• Method: Pulls every machine uniformly N times to estimate sample means Q_i, then permanently locks onto argmax_i Q_i.\n• Why it fails: Performs poorly if N is mis-tuned or if a machine gives rare, high-variance jackpots missed during early sampling.",
        "3. ε-Greedy Algorithm (Controlled Random Exploration):\n• Method: With probability (1 − ε), pull the best known arm Q_i; with small probability ε (e.g., ε = 0.1, optionally shrunk over time), pick any random arm to keep discovering better options.",
        "4. Upper Confidence Bounding (UCB) Concept:\n• Intuition ('Optimism in the Face of Uncertainty'): Instead of blind random coin flips, pick the arm maximizing Upper Bound index U_i = Q_i + C_i.",
        "5. UCB Mathematical Formula:\n• Exact terms: Q_i is the observed average reward of arm i, and C_i = K · σ_i / √n_i is the confidence bonus, where σ_i is sample standard deviation and n_i is pull count of arm i (K = 3 gives a 99.99% Gaussian upper bound).",
        "6. Self-Regulating Exploration in UCB & Thompson Sampling:\n• How UCB adapts: Rarely tried arms (small n_i) get large C_i bonuses so UCB automatically tries them; as n_i grows, C_i shrinks toward zero and pulls concentrate on the true highest-mean arm.\n• Thompson Sampling alternative: Maintains Bayesian Beta/Gaussian reward posteriors per arm, draws one random reward sample per arm each round, and picks the highest sample.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 9.2): Write the exact equations U_i = Q_i + C_i and C_i = K σ_i / √n_i (explicitly noting K = 3 for 99.99% Gaussian upper bound), explain why the Naive method fails on rare payoffs, and contrast ε-greedy's blind randomness against UCB's targeted uncertainty bonus.",
        "Applications: Online ad-click optimization, website A/B testing, adaptive recommender systems, and UCT node selection inside Monte Carlo Tree Search (AlphaGo).",
      ],
    },
  },
  {
    id: "M5-TABLE-VS-DEEP-RL",
    textbookSource: {
      pdfName: "BAI701-dec-2025-jan-2026.pdf",
      pdfPage: "7–10",
      sectionLabel: "Section 9.3 · Tic-Tac-Toe Table RL vs Deep RL (Chess)",
      figureLabel: "Figure 9.2 Deep learners needed for large state spaces (Page 9)",
      screenshotPath: "/textbook-pages/m5-p9-table-vs-deep.png",
    },
    module: 5,
    topic: "Table-Based RL vs Deep RL (Tic-Tac-Toe, Chess) & Straw-Man Algorithm",
    question: "Compare traditional Table-Based RL and Deep RL using Tic-Tac-Toe and Chess examples, and explain the Straw-Man Algorithm & role of Deep Learning.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "June / July 2026", questionNumbers: ["Q10(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant: "Direct Section 9.3.3 textbook topic (10 marks in both Dec 24/Jan 25 and Jun/Jul 26).",
    crashBullets: [
      "Table-Based RL stores an explicit Q(s, a) value for every possible state-action pair.",
      "Tic-Tac-Toe has at most ~3^9 ≈ 19,683 board states → fits effortlessly in a lookup table.",
      "Chess has ~10^43–10^50 legal board states (Go has ~10^170) → impossible to store or visit in a table!",
      "Straw-Man Algorithm: Represents each state-action pair as an input vector to a neural network trained via trial-and-error episodes to predict long-term value Q(s,a; θ) instead of using a lookup table.",
      "Role of Deep Learning: Generalizes across unseen similar states (e.g., chess piece patterns) via feature representation rather than exact state memorization.",
    ],
    fullAnswer: {
      definition:
        "Table-Based RL stores an explicit Q(s, a) score for every individual state-action pair—working cleanly on tiny games like Tic-Tac-Toe, but collapsing completely on Chess or Go where billions of unseen boards exist. Deep RL solves this via the Straw-Man neural framework, replacing the lookup table with a neural network that generalizes across board patterns.",
      workingSteps: [
        "1. Table-Based RL on Tic-Tac-Toe (Why Tables Fit):\n• Scale: A 3×3 board has at most 3^9 = 19,683 configurations (even fewer legal states).\n• Update rule: Every state fits in a table V(s) or Q(s, a); after playing ε-greedy episodes, discounted end-of-game rewards (±γ^{r−1}) propagate backward so earlier fork traps earn high scores.",
        "2. Why Tables Collapse on Chess & Go:\n• Combinatorial explosion: Chess has ~10^43–10^50 legal states and Go has ~10^170 states. Nearly every middle-game board is completely unseen, so a table neither fits in RAM nor transfers patterns across similar positions.",
        "3. Sacrificial Long-Horizon Tactics:\n• Insight: Strategic plays (such as AlphaZero sacrificing a bishop against Stockfish-8.0 in a delayed tactical trap) prove RL must learn deep long-horizon evaluations rather than immediate piece counting.",
        "4. The Straw-Man Deep RL Algorithm:\n• Core replacement: Drop the Q-table completely. Encode the state-action pair (board layout + candidate move) as an input vector fed to a neural network parameterized by θ, outputting predicted long-term value Q(s, a; θ).",
        "5. Training the Straw-Man Network Across Episodes:\n• Cycle: At each move, run forward passes across candidate moves (picking via ε-greedy). Once the episode ends (+1 win / −1 loss / 0 draw), observed returns across visited states become training targets updating network weights θ via backpropagation.",
        "6. Role of Deep Learning (Spatial Generalization):\n• Payoff: Instead of memorizing raw state IDs, CNN/dense hidden layers learn reusable strategic motifs (forks, pins, pawn structure, defended pieces) so the network plays accurately on brand-new boards never seen in training.",
      ],
      comparisonTable: {
        headers: ["Dimension", "Table-Based RL", "Deep RL"],
        rows: [
          ["Value Storage", "Explicit Q(s, a) table", "Neural network weights θ approximating Q(s, a; θ)"],
          ["State Space", "Small discrete (e.g., Tic-Tac-Toe)", "Massive / continuous (Chess, Go, Pixels)"],
          ["Generalization", "None (each state independent)", "Strong (similar states share features)"],
          ["Memory & Compute", "O(|S|·|A|) memory", "Fixed network size, GPU backprop"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip (Sec. 9.3.2–9.3.3, Fig. 9.2): Cite exact state counts (3^9 = 19,683 for Tic-Tac-Toe vs ~10^47 Chess / ~10^170 Go), explain discounted reward updates ±γ^{r−1}, and walk step-by-step through the Straw-Man Algorithm.",
        "Conceptual Bridge: Extending this Straw-Man idea with experience replay, target networks, or MCTS yields DQN, Policy Gradients, and AlphaZero.",
      ],
    },
  },
  {
    id: "M5-CASE-STUDIES",
    textbookSource: {
      pdfName: "BAI701-dec-2025-jan-2026.pdf",
      pdfPage: "11–24",
      sectionLabel: "Section 9.7 · Case Studies (AlphaGo p. 11–15, Self-Driving p. 22–24)",
      figureLabel: "Figure 9.10 Control CNN architecture in self-driving car (Page 23)",
      screenshotPath: "/textbook-pages/m5-p23-selfdrive.png",
    },
    module: 5,
    topic: "Deep RL Case Studies: AlphaGo/AlphaZero, Self-Driving Cars, Facebook Chatbot",
    question: "Explain Deep RL applications & case studies: (a) AlphaGo & AlphaZero, (b) Self-Driving Cars neural architecture, (c) Facebook's Negotiation Chatbot (self-play & rewards), and 5 general applications.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q9(a)", "Q10(a)", "Q10(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(b)", "Q10(c)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! Case studies are worth 8–10 marks in Module 5 Q10.",
    crashBullets: [
      "AlphaGo / AlphaZero: Combines Deep Policy Network + Value Network + Monte Carlo Tree Search (MCTS). AlphaGo started with human games + self-play; AlphaZero learned pure self-play from scratch with zero human data!",
      "Self-Driving Cars: CNNs process camera/LiDAR frames (state) → RL network outputs steering/brake/throttle (actions) guided by lane-keeping, smoothness, and collision-avoidance rewards.",
      "Facebook Negotiation Chatbot: Trained dialog agents via supervised pretraining + RL self-play to negotiate splitting items (books, hats, balls) maximizing personal point reward—learned strategic bargaining & feigning interest.",
      "5 Deep RL Applications: (1) Game playing (Atari, Go); (2) Autonomous vehicles; (3) Robotics & control; (4) Conversational negotiation bots; (5) Dynamic resource/data-center cooling & ad bidding.",
    ],
    fullAnswer: {
      definition:
        "Deep Reinforcement Learning combines deep neural perception (CNNs/GRUs) with trial-and-error planning to solve superhuman board games (AlphaGo/AlphaZero), autonomous highway steering (NVIDIA), and strategic natural-language bargaining (Facebook's Negotiation Chatbot).",
      workingSteps: [
        "1. AlphaGo & AlphaGo Zero (Board Games):\n• Scale of Go: Played on a 19×19 board (181 black / 180 white stones), branching factor ~250 (vs ~35 in chess), ~150 moves deep, ~10^170 states.\n• Architecture: Combines a 13-layer Policy CNN (5×5, 3×3, 1×1 convs, 192 filters over 48 feature planes) + Value Network + Monte Carlo Tree Search (MCTS). AlphaGo initialized from human games + self-play; AlphaGo Zero trained purely from self-play from scratch.",
        "2. Self-Driving Cars — NVIDIA 3-Camera Training Setup:\n• Method: Inspired by Pomerleau's ALVINN, trains via Imitation Learning from human drivers using 3 front cameras—1 center camera plus 2 shifted left/right cameras generating synthetic off-center recovery examples.",
        "3. Self-Driving 9-Layer CNN Pipeline:\n• Architecture & output: Feeds center road frames into a 9-layer CNN (normalization + 5 Conv + 3 FC layers, ~27M connections, ~250k trainable weights) to output inverse turning radius 1/r directly—achieving ~98% autonomous highway steering.",
        "4. Facebook Negotiation Chatbot — Task & Dataset:\n• Setup: Two agents bargain in English to split shared items (books, hats, balls) whose hidden preference weights total 10 points. Supervised training alone on 5,808 Mechanical Turk dialogs (2,236 scenarios) lacked long-term bargaining strategy.",
        "5. Negotiation 4-GRU Architecture & Safe Self-Play:\n• Trick against cryptic language: Uses 4 GRU nets (goal encoder, dialog generator, forward/backward rollouts) with REINFORCE self-play—keeping one bot's weights supervised on human English so bots don't invent gibberish! Agents naturally discovered human tactics like feigning interest in low-value items to trade for high-value ones.",
        "6. Five General Real-World Deep RL Applications:\n• Summary list: (1) Board & video games (Atari, Chess, Go); (2) Autonomous vehicles & lane keeping; (3) Visuomotor robotics; (4) Strategic conversational/negotiation bots; (5) Dynamic resource scheduling, recommender systems & Neural Architecture Search.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 9.7): Match the exact textbook metrics examiners look for—AlphaGo's 19×19 board, 250 branching factor, 48 feature planes, 13-layer policy CNN + Value Net + MCTS; NVIDIA's 3-camera setup, 9-layer CNN (250k params), inverse turning radius; Facebook's 5,808 dialogs, item pool total value 10, 4 GRUs, and keeping one side supervised during self-play.",
        "Common Pattern Across Case Studies: Raw perception (CNN/GRU) → policy/value decision → simulator/self-play loop maximizing cumulative task reward.",
      ],
    },
  },
  {
    id: "M3-NUMERICAL-HESSIAN",
    textbookSource: {
      pdfName: "BAI701-module-4-textbook (1).pdf",
      pdfPage: "19–30",
      sectionLabel: "Chapter 4 · Numerical Computation (Conditioning, Jacobian, Hessian & KKT)",
      figureLabel: "Figure 4.5 Saddle point with positive & negative Hessian eigenvalues (Page 27)",
      screenshotPath: "/textbook-pages/m3-p27-saddle-hessian.png",
    },
    module: 3,
    topic: "Poor Conditioning, Jacobian & Hessian Matrices, Second-Derivative Test & KKT",
    question: "Explain Poor Conditioning, Jacobian and Hessian matrices, Second-Derivative Curvature Test (Minimum, Maximum, Saddle Point), Newton's Method, and Constrained Optimization (KKT).",
    marksRange: "8–10",
    appearances: [],
    crossPaperCount: 0,
    totalPapersInDataset: 4,
    priority: "syllabus",
    whyImportant: "Covers pages 19–30 (40% of the Module 3 PDF!) which were untouched in past-paper extracts—highest fresh-paper protection for M3.",
    crashBullets: [
      "Poor Conditioning (Sec. 4.2, p. 19): A matrix A has high condition number |λ_max / λ_min|; tiny input perturbations cause huge output swings, forcing gradient descent to zig-zag with tiny learning rates.",
      "Jacobian vs Hessian (Sec. 4.3.1, pp. 23–26): Jacobian J_{i,j} = ∂f_i/∂x_j holds all first-order partial derivatives of a vector function; Hessian H_{i,j} = ∂²f/(∂x_i∂x_j) holds all second derivatives (symmetric whenever continuous).",
      "Second-Derivative Test at critical point g=0 (pp. 24–27): Directional second derivative is d^T H d. If all eigenvalues of H > 0 → local minimum; all < 0 → local maximum; mixed positive & negative eigenvalues (e.g., f(x)=x_1²−x_2², Fig. 4.5) → saddle point.",
      "Newton's Method vs Steepest Descent: x* = x₀ − H(f)(x₀)⁻¹ ∇_x f(x₀) uses curvature to jump to quadratic minima directly, unlike first-order GD.",
      "Constrained Optimization / KKT (Sec. 4.4, p. 30): Solves min f(x) subject to equality g(x)=0 and inequality h(x)≤0 via Generalized Lagrangian L(x, λ, α) = f(x) + Σλ_i g_i(x) + Σα_j h_j(x) with α_j ≥ 0 and complementary slackness α_j h_j(x) = 0.",
    ],
    crashFormula: "x* = x₀ − H⁻¹ ∇f(x₀)  |  Condition Number = |λ_max(H) / λ_min(H)|",
    fullAnswer: {
      definition:
        "Numerical Computation provides the core calculus behind deep learning optimizers: Jacobian and Hessian matrices capture slope and curvature, condition numbers explain why steep canyons slow gradient descent, second-derivative eigenvalue tests distinguish minima from saddle points, and Newton/KKT methods handle curvature and constraints.",
      workingSteps: [
        "1. Directional Derivative & Steepest Descent:\n• Idea: Moving a tiny step ε along unit vector u shifts loss by f(x + εu) ≈ f(x) + ε uᵀ ∇f(x). Minimizing this points straight opposite the gradient (u = −∇f/||∇f||₂), giving gradient descent x' = x − ε ∇f(x), reaching critical points at ∇f(x) = 0.",
        "2. Jacobian Matrix (First Derivatives for Vector Outputs):\n• Formula: For vector function f : R^m → R^n, Jacobian J ∈ R^{n×m} holds all first partial derivatives J_{i,j} = ∂f_i / ∂x_j.",
        "3. Hessian Matrix & Directional Curvature:\n• Formula: For scalar loss f : R^n → R, Hessian H(f)(x) holds all second partials H_{i,j} = ∂²f / ∂x_i ∂x_j (symmetric when continuous).\n• Meaning: Along any unit direction d, curvature is dᵀ H d (positive = curves up, zero = flat, negative = curves down).",
        "4. Quadratic Taylor Expansion & Optimal Step Size ε*:\n• Formula: Around x⁽⁰⁾ with gradient g, f(x) ≈ f(x⁽⁰⁾) + (x − x⁽⁰⁾)ᵀ g + ½(x − x⁽⁰⁾)ᵀ H (x − x⁽⁰⁾).\n• Optimal step size: Substituting x = x⁽⁰⁾ − εg and differentiating gives exact line-search step ε* = (gᵀ g) / (gᵀ H g) when gᵀ H g > 0.",
        "5. Second-Derivative Test & Poor Conditioning (Condition Number):\n• Classification at g = 0: All eigenvalues λ_i > 0 → local minimum; all λ_i < 0 → local maximum; mixed positive & negative eigenvalues (e.g., f(x) = x₁² − x₂²) → saddle point.\n• Poor conditioning: When condition number |λ_max / λ_min| is large (like condition number 5 along [1, 1]ᵀ and [1, −1]ᵀ), SGD bounces across steep walls while crawling along the canyon.",
        "6. Newton's Method vs. Convexity & Lipschitz Continuity:\n• Newton step: Solving ∇f(x) = 0 on the quadratic model gives x* = x⁽⁰⁾ − H⁻¹ ∇f(x⁽⁰⁾), jumping straight to quadratic minima in 1 step (costly O(n³) for large neural nets). Lipschitz functions obey |f(x) − f(y)| ≤ L ||x − y||₂; convex functions have positive semidefinite H everywhere.",
        "7. Constrained Optimization & Generalized Lagrangian / KKT:\n• Formula: To minimize f(x) subject to equality g_i(x) = 0 and inequality h_j(x) ≤ 0 (like ||x|| ≤ 1), minimize Generalized Lagrangian L(x, λ, α) = f(x) + ∑ λ_i g_i(x) + ∑ α_j h_j(x) with α_j ≥ 0 and KKT complementary slackness α_j h_j(x) = 0.",
      ],
      applicationsAndLimits: [
        "Exam Relevance (Sec. 4.2–4.4): Be ready to write the Hessian symmetry property, quadratic Taylor expansion, exact step-size formula ε* = (gᵀg)/(gᵀHg), condition number formula, and generalized Lagrangian.",
        "Computational Trade-off: Exact Newton's method scales poorly O(n³) to invert an n × n Hessian over millions of neural parameters and can get attracted to saddle points unless regularized; deep learning favors first-order adaptive methods (Adam / RMSProp).",
      ],
    },
  },
  {
    id: "M4-BPTT-LONG-DEP",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "12–14, 27–28",
      sectionLabel: "Sections 10.2.2 & 10.7 · Backpropagation Through Time (BPTT) & Long-Term Dependencies",
    },
    module: 4,
    topic: "BPTT Gradient Equations & Challenge of Long-Term Dependencies",
    question: "Derive gradient computation in an RNN using Backpropagation Through Time (BPTT) and explain the mathematical cause of vanishing/exploding gradients in long-term dependencies.",
    marksRange: "8–10",
    appearances: [],
    crossPaperCount: 0,
    totalPapersInDataset: 4,
    priority: "syllabus",
    whyImportant: "Covers Sections 10.2.2 & 10.7 (pp. 12–14, 27–28) in Module 4 PDF—prime derivation question if asked directly from Chapter 10.",
    crashBullets: [
      "BPTT Idea (Sec. 10.2.2, pp. 12–14): Unroll the RNN graph over τ time steps and run standard back-propagation backward from t = τ down to t = 1, accumulating gradients into shared parameters U, W, V, b, c.",
      "Output & Hidden Gradient Recursions: ∂L/∂o^(t) flows backward into ∇_{h^(t)} L = V^T (∂L/∂o^(t)) + W^T diag(1 − (h^(t+1))²) (∇_{h^(t+1)} L).",
      "Parameter Gradient Sums: ∇_W L = Σ_t diag(1 − (h^(t))²) (∇_{h^(t)} L) (h^(t-1))^T — summing local contributions across every time step.",
      "Long-Term Dependency Problem (Sec. 10.7, pp. 27–28): Repeatedly multiplying by recurrent Jacobian W over t steps behaves like W^t = V diag(λ)^t V⁻¹: eigenvalues |λ_i| < 1 vanish exponentially (λ^t → 0), while |λ_i| > 1 explode exponentially.",
    ],
    crashFormula: "∇_{h^(t)} L = Vᵀ ∇_{o^(t)} L + Wᵀ diag(1−(h^(t+1))²) ∇_{h^(t+1)} L  |  Wᵗ = V diag(λ)ᵗ V⁻¹",
    fullAnswer: {
      definition:
        "Backpropagation Through Time (BPTT) computes RNN weight gradients by unrolling the network across τ steps and passing error sensitivities backward from t = τ down to t = 1. Over long chains, repeated Jacobian multiplications shrink eigenvalues < 1 to zero (vanishing) and blow eigenvalues > 1 to infinity (exploding).",
      workingSteps: [
        "1. Forward Equations & Total Sequence Loss:\n• Forward steps (t = 1..τ): a^(t) = b + W h^(t−1) + U x^(t), h^(t) = tanh(a^(t)), o^(t) = c + V h^(t), ŷ^(t) = softmax(o^(t)), total loss L = ∑_t L^(t) with softmax output error (∇_{o^(t)} L)_i = ŷ_i^(t) − 1_{i, y^(t)}.",
        "2. Dummy Variable Trick for Shared Weights:\n• Concept: Treat each step's shared matrices (U, W, V) as temporary step-specific copies W^(t), differentiate cleanly step-by-step backward, then sum all time-step gradients into the single shared matrix.",
        "3. Terminal Step t = τ Gradient:\n• Base equation: Because h^(τ) has no future state h^(τ+1), gradient enters only from output o^(τ): ∇_{h^(τ)} L = Vᵀ ∇_{o^(τ)} L.",
        "4. Backward Time Recursion (t = τ − 1 down to 1):\n• Formula: Each h^(t) feeds BOTH its own output o^(t) and the next state h^(t+1), giving ∇_{h^(t)} L = Wᵀ diag(1 − (h^(t+1))²) (∇_{h^(t+1)} L) + Vᵀ (∇_{o^(t)} L), where diag(1 − h²) is the tanh derivative Jacobian.",
        "5. Summing Gradients for Shared Parameters:\n• Exact parameter sums: ∇_c L = ∑_t ∇_{o^(t)} L; ∇_b L = ∑_t diag(1 − (h^(t))²) ∇_{h^(t)} L; ∇_V L = ∑_t (∇_{o^(t)} L)(h^(t))ᵀ; ∇_W L = ∑_t diag(1 − (h^(t))²)(∇_{h^(t)} L)(h^(t−1))ᵀ; ∇_U L = ∑_t diag(1 − (h^(t))²)(∇_{h^(t)} L)(x^(t))ᵀ.",
        "6. Mathematical Cause of Vanishing & Exploding Gradients:\n• Eigenvalue proof: Propagating across t steps repeatedly multiplies Jacobians like W^t = V diag(λ)^t V⁻¹. Eigenvalues |λ_i| < 1 shrink exponentially (λ_i^t → 0, erasing early memory), while |λ_i| > 1 blow up exponentially.",
        "7. Practical Solutions:\n• Remedies: Gradient Clipping cures explosions; Gated RNNs (LSTM/GRU additive cell loops), Echo State Networks, skip connections, and multi-timescale leaky units solve vanishing gradients.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Sec. 10.2.2 & 10.7): Memorize the key backward recursion ∇_{h^(t)} L = Wᵀ diag(1 − (h^(t+1))²) ∇_{h^(t+1)} L + Vᵀ ∇_{o^(t)} L and explicitly show W^t = V diag(λ)^t V⁻¹ to explain why |λ|<1 vanishes and |λ|>1 explodes.",
        "Complexity: BPTT requires O(τ) sequential computation steps and O(τ) memory to store all hidden activations h^(1..τ) for backward gradient sums.",
      ],
    },
  },
  {
    id: "M4-CONTEXT-RNN",
    textbookSource: {
      pdfName: "BAI701-module-5-textbook (1).pdf",
      pdfPage: "19–21",
      sectionLabel: "Section 10.2.4 · Modeling Sequences Conditioned on Context with RNNs",
      figureLabel: "Figure 10.10 Conditional RNN mapping sequence x to dependent distribution over sequence y (Page 21)",
      screenshotPath: "/textbook-pages/m4-p21-context-rnn.png",
    },
    module: 4,
    topic: "Sequences Conditioned on Context & Conditional RNNs",
    question: "Explain how RNNs model probability distributions over sequences conditioned on a fixed vector x (Fig. 10.9) and on an input sequence x (Conditional RNN, Fig. 10.10).",
    marksRange: "6–10",
    appearances: [],
    crossPaperCount: 0,
    totalPapersInDataset: 4,
    priority: "syllabus",
    whyImportant: "Covers Section 10.2.4 (pp. 19–21) in Module 4 PDF (image captioning, machine translation, conditioned sequence synthesis).",
    crashBullets: [
      "Fixed Vector Context → Sequence (Fig. 10.9, p. 20): Takes fixed-size context x (e.g., an image feature vector for image captioning) as initial state h^(0), extra bias at every step t, or additional interaction input R^T x into hidden unit.",
      "Standard Chain RNN Limitation (Fig. 10.3): Without y^(t-1)→h^(t) connections, outputs y^(t) are conditionally independent given input sequence x.",
      "Conditional RNN Sequence-to-Sequence (Fig. 10.10, p. 21): Adds feedback edges R from previous true/generated output y^(t-1) into current hidden state h^(t), modeling general joint distribution P(y^(1),...,y^(τ) | x^(1),...,x^(τ)) = Π_t P(y^(t) | y^(1..t-1), x^(1..t)).",
      "Key Applications: Neural image captioning (CNN vector → caption RNN), time-series weather/speech synthesis, and Encoder–Decoder translation.",
    ],
    fullAnswer: {
      definition:
        "Conditional RNNs extend sequence modeling from unconditional patterns to structured probability distributions P(y | x) conditioned either on one fixed-size context vector x (like an image embedding for captioning) or on an aligned input sequence x^(1..τ).",
      workingSteps: [
        "1. Conditioning on a Fixed Vector x (Image Captioning Setup):\n• Task: Takes a single fixed vector x ∈ R^n (such as CNN features of a photograph) and generates a multi-word description y^(1..τ) word by word.",
        "2. Three Ways to Feed Context Vector x Into the RNN:\n• Options: (a) Initialize h^(0) with x; (b) Add linear projection xᵀ R (or R x) as an extra conditioning input into h^(t) at EVERY time step t; or (c) Combine both so context never fades as the sentence grows.",
        "3. Limitation of Basic Input-to-Output Chain RNNs:\n• Problem: Without feedback edges from y^(t−1) back into h^(t), outputs appear conditionally independent given input x: P(y^(1..τ) | x^(1..τ)) = ∏_t P(y^(t) | x^(1..t)), blocking coherent output coordination.",
        "4. Conditional RNN Over Input Sequences (Full Joint Distribution):\n• Solution: Add feedback matrix R from previous output token y^(t−1) into h^(t) alongside current input x^(t), modeling exact joint likelihood P(y^(1..τ) | x^(1..τ)) = ∏_{t=1}^τ P(y^(t) | y^(1..t−1), x^(1..t)).",
        "5. Handling Unequal Input & Output Lengths (Encoder–Decoder Link):\n• Extension: When input length n_x differs from output length n_y (as in translation), an Encoder RNN compresses x into context vector C and a conditional Decoder RNN generates y^(1..n_y).",
        "6. Real-World Applications:\n• Uses: Neural image captioning, machine translation, speech synthesis, and weather/time-series forecasting.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Fig. 10.9 & Fig. 10.10): Contrast Fig. 10.9 (single context vector x feeding hidden units with xᵀR at all t + output feedback y^(t−1)→h^(t)) against Fig. 10.10 (aligned sequence x^(t) plus output feedback y^(t−1)→h^(t) removing conditional independence).",
        "Advantage: Eliminates unrealistic conditional-independence assumptions across correlated sequence predictions.",
      ],
    },
  },
  {
    id: "M5-ROBOTS-NAS-SAFETY",
    textbookSource: {
      pdfName: "BAI701-dec-2025-jan-2026.pdf",
      pdfPage: "16–18, 24–25",
      sectionLabel: "Sections 9.7.2, 9.7.5 & 9.8 · Self-Learning Robots, RL Neural Architecture Search & Safety",
      figureLabel: "Figure 9.11 RNN Controller network learning CNN hyperparameters via REINFORCE (Page 24)",
      screenshotPath: "/textbook-pages/m5-p24-nas-controller.png",
    },
    module: 5,
    topic: "RL Case Studies: Self-Learning Robots, NAS Controller & Safety Challenges",
    question: "Explain Deep RL in (a) Self-Learning Robots (Simulation & Visuomotor tasks), (b) Inferring Neural Architectures with RL (NAS Controller Fig. 9.11), and (c) Practical Challenges Associated with Safety.",
    marksRange: "8–10",
    appearances: [],
    crossPaperCount: 0,
    totalPapersInDataset: 4,
    priority: "syllabus",
    whyImportant: "Covers the remaining Sections 9.7.2, 9.7.5 & 9.8 (pp. 16–18, 24–25) of Module 5 PDF for 100% Chapter 9 protection.",
    crashBullets: [
      "Self-Learning Robots (Sec. 9.7.2, pp. 16–18): Virtual physics simulators (biped/humanoid & quadruped locomotion, Fig. 9.8) avoid physical robot damage during trial-and-error exploration; deep visuomotor policies (Fig. 9.9) map raw camera pixels → 7-DoF joint torques for peg-insertion/cap-screwing.",
      "Neural Architecture Search with RL (Sec. 9.7.5, p. 24, Fig. 9.11): Uses a recurrent controller network trained via REINFORCE to emit child CNN hyperparameters (filter height, width, stride, count) sequentially via softmax tokens; validation accuracy serves as reward.",
      "Practical Safety Challenges (Sec. 9.8, p. 25): Exploratory random actions in safety-critical environments (self-driving cars, robotics) risk injury/property damage; ethical dilemmas (trolley problem: occupant vs pedestrian) and adversarial failure require constrained simulation & fail-safe bounds.",
    ],
    fullAnswer: {
      definition:
        "Deep RL extends beyond games into physical robotics (learning walking & manipulation safely in simulation), Neural Architecture Search (teaching an RNN controller to design better CNNs), and real-world safety engineering.",
      workingSteps: [
        "1. Self-Learning Robots — Simulated Locomotion:\n• Why simulate: Teaching legged robots (humanoid biped with 33-D state & 10 DoF joints; quadruped with 29-D state & 8 DoF) on real hardware would break motors on every fall. MuJoCo physics simulators run millions of safe episodes using 3-layer tanh actor-critic MLPs (100 → 50 → 25) trained via GAE and TRPO.",
        "2. Deep Visuomotor Policies (Camera Pixels → Joint Torques):\n• How manipulation works: For fine robotic arm tasks (hanging coat hangers, inserting pegs/cubes, hammering nails, screwing caps), a ~92k-parameter CNN extracts 2D visual keypoints via spatial softmax, merges them with 7-DoF joint angles/velocities, and directly outputs 7-DoF motor torques.",
        "3. Inferring Neural Architectures with RL (NAS Controller):\n• Idea (Zoph & Le): Automates CNN design using an RNN controller emitting child-CNN layer specs sequentially via softmax (filter height, filter width, stride height, stride width, and filter count).",
        "4. How the NAS Controller Learns:\n• Loop: Each generated child CNN trains on CIFAR-10, and its validation accuracy becomes scalar reward R updating the RNN controller via REINFORCE policy gradients toward higher-accuracy architectures.",
        "5. Safety Challenge 1 — Unsafe Real-World Exploration:\n• Hazard: Exploratory mistakes acceptable inside Atari simulations can injure pedestrians or destroy physical vehicles/robots—requiring constrained exploration and realistic simulators.",
        "6. Safety Challenge 2 — Reward Hacking & Ethical Dilemmas:\n• Failure modes: Agents exploit literal reward formulas ('wireheading'—like a cleaning robot spilling dirt just to earn cleanup points!), and self-driving cars face ethical trolley-problem trade-offs between passenger and pedestrian risk.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Fig. 9.9 & Fig. 9.11): Mention MuJoCo humanoid/quadruped dimensions (33-D/10-DoF and 29-D/8-DoF), spatial-softmax 92k visuomotor CNN, the exact 5 NAS token choices predicted by the RNN controller on CIFAR-10 validation reward, and both safety examples (cleaning robot wireheading + trolley dilemma).",
        "Overall Summary: Completes all five Chapter 9 Deep RL case studies alongside Sections 9.7–9.8.",
      ],
    },
  },
  {
    id: "M3-AUTOENCODER",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "11–12 (Q3.6)",
      sectionLabel: "Video Q3.6 · Autoencoders for Data Compression & Python Code",
    },
    module: 3,
    topic: "Autoencoders for Image Compression (Python Practical #4)",
    question: "Explain Autoencoders for data compression (Encoder, Latent Bottleneck, Decoder) and write a Python/Keras implementation on an image dataset.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU BAI701 MQP", questionNumbers: ["Practical #4"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q3.6 (IPCC Practical–Theory Link Experiment #4)—high-probability 10M theory + Keras code question.",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-3-3-autoencoder.png",
      figureLabel: "Figure 3.3: Symmetric Autoencoder Bottleneck Architecture (784 → 32 → 784)",
      videoPage: "Page 12 (Q3.6)",
    },
    crashBullets: [
      "Unsupervised Reconstruction Network: Learns to reconstruct input x̂ ≈ x through a narrow low-dimensional bottleneck (Latent Space z).",
      "Encoder–Bottleneck–Decoder Flow: Input (784) → Dense(128, ReLU) → Latent z Dense(32, ReLU) → Dense(128, ReLU) → Output x̂ Dense(784, Sigmoid).",
      "Loss Function: Reconstruction MSE loss ||x − x̂||² (or binary cross-entropy for normalized [0, 1] MNIST pixels) trained with Adam.",
      "Why It Compresses: Forcing 784 pixels through 32 latent units forces the encoder to drop noise and retain essential digit geometry.",
    ],
    crashFormula: "z = Encoder(x) ∈ R^d  (d ≪ D),   x̂ = Decoder(z),   min ||x − x̂||²",
    fullAnswer: {
      definition:
        "An Autoencoder is an unsupervised neural network trained to reconstruct its own input x at output x̂ after squeezing it through a narrow low-dimensional bottleneck (latent space z). Without needing class labels, it learns compact noise-free representations for compression and denoising.",
      workingSteps: [
        "1. Overall Symmetric Architecture:\n• Pipeline: Input x (784 flattened pixels from 28×28 normalized MNIST images in [0, 1]) → Encoder → Latent Bottleneck z → Decoder → Reconstructed Image x̂ (784 pixels).",
        "2. Encoder Sub-Network (Compressing x → z):\n• Layers: Shrinks width step-by-step using ReLU Dense layers (784 → 128 → 32), distilling raw pixel grid correlations into a compact 32-number latent summary capturing stroke style and digit identity.",
        "3. Why the Narrow Bottleneck Works:\n• Intuition: Squeezing 784 inputs through just 32 hidden units (a 24.5× compression!) prevents simple pixel copying and forces the network to discard noise and capture meaningful digit geometry.",
        "4. Decoder Sub-Network (Reconstructing z → x̂):\n• Layers: Mirrors the encoder symmetrically (32 → 128 → 784), ending with Sigmoid activation so output intensities remain strictly inside [0, 1].",
        "5. Self-Supervised Reconstruction Objective:\n• Loss & fit: Compiled with `optimizer='adam'` and `loss='mse'` (||x − x̂||²), trained via `autoencoder.fit(x_train, x_train, ...)` where the input image itself serves as target.",
        "6. Practical Extensions:\n• Variants: Denoising Autoencoders feed noisy x while targeting clean x; Convolutional Autoencoders use Conv2D + Conv2DTranspose for sharper images.",
      ],
      mathOrCode: `from tensorflow.keras import layers, models

# Autoencoder for 28x28 MNIST Image Compression (784 -> 32 latent dims -> 784)
inp = layers.Input(shape=(784,))
encoded = layers.Dense(128, activation='relu')(inp)
latent  = layers.Dense(32, activation='relu')(encoded)   # Compressed bottleneck
decoded = layers.Dense(128, activation='relu')(latent)
out     = layers.Dense(784, activation='sigmoid')(decoded)

autoencoder = models.Model(inp, out)
autoencoder.compile(optimizer='adam', loss='mse')
# autoencoder.fit(x_train, x_train, epochs=20, batch_size=256, validation_data=(x_test, x_test))`,
      applicationsAndLimits: [
        "Applications: Image compression, anomaly detection (high reconstruction error flags anomalies), noise removal, and pretraining feature representations.",
      ],
    },
  },
  {
    id: "M3-TRANSFER-LEARNING",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "11–12 (Q3.7)",
      sectionLabel: "Video Q3.7 · Transfer Learning with Pre-Trained CNNs & Python Code",
    },
    module: 3,
    topic: "Transfer Learning with Pre-trained CNNs (Python Practical #7)",
    question: "Explain Transfer Learning using pre-trained CNNs (MobileNetV2 / ResNet50) and write a Python/Keras program to classify a custom image dataset.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU BAI701 MQP", questionNumbers: ["Practical #7"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q3.7 (IPCC Practical–Theory Link Experiment #7)—classic practical-theory exam question.",
    crashBullets: [
      "Core Idea: Reuse general visual feature extractors (edges, textures, shapes) already learned on ImageNet (1.2M images, 1000 classes) for a smaller custom dataset.",
      "Two-Step Pipeline: (1) Load base model with include_top=False, weights='imagenet' and freeze base.trainable = False; (2) Attach GlobalAveragePooling2D + Dense(128, relu) + Dropout(0.3) + Dense(num_classes, softmax).",
      "Why It Works: Early CNN layers learn universal domain-agnostic filters; training only the new classification head prevents overfitting on small data and finishes in minutes.",
      "Optional Fine-Tuning: After head convergence, unfreeze top base layers with a tiny learning rate (e.g., 1e-5).",
    ],
    crashFormula: "Pre-trained Base (Frozen ImageNet weights) + GlobalAvgPool2D + Dense Softmax Head",
    fullAnswer: {
      definition:
        "Transfer Learning reuses a deep CNN already trained on a massive dataset (such as MobileNetV2 or ResNet50 trained on ImageNet's 1.2M images and 1,000 classes) as a frozen visual feature extractor for a smaller custom classification task.",
      workingSteps: [
        "1. Why Transfer Learning Beats Training From Scratch:\n• Intuition: Early CNN layers already learned universal edges, colors, and textures on ImageNet. Reusing them avoids severe overfitting and days of GPU training on small custom datasets.",
        "2. Loading the Pre-Trained Base Without Original Classifier Head:\n• Code step: Load `MobileNetV2(input_shape=(160, 160, 3), include_top=False, weights='imagenet')`. Setting `include_top=False` drops the old 1,000-class head while keeping all convolutional blocks.",
        "3. Freezing Base Convolutional Weights:\n• Code step: Set `base.trainable = False` so backpropagation during initial training updates ONLY the newly attached classification head, preserving ImageNet edge/texture detectors.",
        "4. Adding a Compact Classification Head:\n• Layers: Attach `GlobalAveragePooling2D()` (compressing spatial maps with far fewer weights than Flatten), `Dense(128, activation='relu')`, `Dropout(0.3)`, and `Dense(5, activation='softmax')`.",
        "5. Compilation & Training:\n• Compile: `optimizer='adam'`, `loss='sparse_categorical_crossentropy'`, `metrics=['accuracy']` and fit on the custom image dataset.",
        "6. Optional Fine-Tuning Stage:\n• Refinement: Once the new head stabilizes, selectively unfreeze top base layers and retrain briefly with a very small learning rate (e.g. `1e-5`) to adapt high-level semantic filters.",
      ],
      mathOrCode: `import tensorflow as tf
from tensorflow.keras import layers, models

base = tf.keras.applications.MobileNetV2(
    input_shape=(160, 160, 3), include_top=False, weights='imagenet'
)
base.trainable = False  # Freeze pre-trained convolutional base

model = models.Sequential([
    base,
    layers.GlobalAveragePooling2D(),
    layers.Dense(128, activation='relu'),
    layers.Dropout(0.3),
    layers.Dense(5, activation='softmax')
])
model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])`,
      applicationsAndLimits: [
        "Applications: Medical imaging (X-ray/MRI diagnosis with scarce labels), agricultural leaf-disease detection, satellite classification, and industrial defect inspection.",
      ],
    },
  },
  {
    id: "M4-WORD-EMBEDDING-LSTM",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "15–16 (Q4.6)",
      sectionLabel: "Video Q4.6 · Word Embeddings & LSTM Text Classification Code",
    },
    module: 4,
    topic: "Word Embeddings & Text Classification with LSTM (Practical #1 & #5)",
    question: "Explain Word Embeddings in NLP and write a Python/Keras program to generate word embeddings and classify text documents using an LSTM network.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU BAI701 MQP", questionNumbers: ["Practical #1 & #5"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q4.6 (IPCC Practical Experiments #1 & #5)—tested directly as Keras NLP sequence modeling.",
    crashBullets: [
      "Why Embeddings Beat One-Hot: One-hot vectors are huge, sparse (e.g., 10,000-D), and orthogonal (zero semantic similarity); Embedding(vocab, 64) maps each word ID to a dense learned 64-D semantic vector.",
      "Joint Sequence Pipeline: Tokenized & padded integer sequence (max_len=100) → Embedding(10000, 64, input_length=100) → LSTM(64, dropout=0.2, recurrent_dropout=0.2) → Dense(1, sigmoid).",
      "Compilation: optimizer='adam', loss='binary_crossentropy' (for sentiment / binary class) or sparse_categorical_crossentropy (multi-class topics).",
    ],
    crashFormula: "Word ID w ∈ {0..V-1}  →  Dense Vector e_w ∈ R^d  →  LSTM(h_t)  →  σ(W h_T + b)",
    fullAnswer: {
      definition:
        "A Word Embedding turns each integer word ID into a compact, learned dense vector where synonyms and related words sit close together. Placing an Embedding layer before an LSTM lets the network learn both word meanings and sentence context together.",
      workingSteps: [
        "1. Why One-Hot / Bag-of-Words Encodings Fail:\n• Flaw: One-hot vectors assign a giant V-dimensional vector (e.g. 10,000 numbers, all zeros except one 1) to every word—wasting memory, ignoring order, and making 'good' and 'great' look completely unrelated.",
        "2. Trainable Embedding Lookup Layer:\n• Code layer: `layers.Embedding(input_dim=10000, output_dim=64, input_length=100)` acts as a trainable 10,000×64 lookup table, turning padded integer sequences of 100 tokens into dense `(100, 64)` feature tensors.",
        "3. Capturing Sentence Context with LSTM:\n• Code layer: `layers.LSTM(64, dropout=0.2, recurrent_dropout=0.2)` reads across the 100 embedded vectors in order, remembering negation ('not good'), modifiers, and long-range cues while preventing overfitting.",
        "4. Classification Output Head:\n• Layer: Feeds the final hidden state into `layers.Dense(1, activation='sigmoid')` for binary sentiment/spam probability (or `Dense(k, activation='softmax')` for k topics).",
        "5. Compilation & Training:\n• Setup: Compile with `optimizer='adam'`, `loss='binary_crossentropy'`, and `metrics=['accuracy']`, then fit on padded integer-encoded documents.",
      ],
      mathOrCode: `from tensorflow.keras import layers, models

# Text Classification with Learned Word Embeddings + LSTM (vocab=10000, max_len=100)
text_model = models.Sequential([
    layers.Embedding(input_dim=10000, output_dim=64, input_length=100),
    layers.LSTM(64, dropout=0.2, recurrent_dropout=0.2),
    layers.Dense(1, activation='sigmoid')
])
text_model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
# text_model.fit(X_padded, y_labels, epochs=10, batch_size=64, validation_split=0.2)`,
      applicationsAndLimits: [
        "Applications: Movie/product review sentiment analysis, spam detection, news topic categorization, and toxic-comment filtering.",
      ],
    },
  },
  {
    id: "M4-SEQ2SEQ-ATTENTION",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "15–16 (Q4.7)",
      sectionLabel: "Video Q4.7 · Encoder–Decoder Seq2Seq & Attention Mechanism",
    },
    module: 4,
    topic: "Encoder–Decoder (Seq2Seq) Architecture & Attention Mechanism",
    question: "Explain the Sequence-to-Sequence (Encoder–Decoder) architecture and how the Attention mechanism overcomes the fixed-context bottleneck.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU Syllabus (M4)", questionNumbers: ["Q4.7"], marks: 8 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q4.7 (Figure 4.4)—essential Module 4 bridge from Chapter 10 RNNs to modern translation & attention.",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-4-4-seq2seq-attention.png",
      figureLabel: "Figure 4.4: Encoder–Decoder Seq2Seq Architecture with Dynamic Attention",
      videoPage: "Page 16 (Q4.7)",
    },
    crashBullets: [
      "Seq2Seq Problem: Maps a variable-length input sequence x_1..x_T (e.g., English) to a variable-length output sequence y_1..y_M (e.g., French) where T ≠ M.",
      "Vanilla Encoder–Decoder Bottleneck: Encoder RNN compresses the entire input into a single fixed vector c = h_T; on long sentences, early words get forgotten before decoding finishes.",
      "Attention Solution: Instead of relying solely on fixed h_T, Decoder computes a dynamic context vector c_t = ∑_i α_{t,i} h_i at every output step t.",
      "Attention Weights α_{t,i}: Softmax alignment scores measuring how strongly decoder state s_{t-1} aligns with each encoder state h_i.",
    ],
    crashFormula: "c_t = ∑_{i=1}^T α_{t,i} h_i   with   α_{t,i} = softmax(score(s_{t-1}, h_i))",
    fullAnswer: {
      definition:
        "An Encoder–Decoder (Sequence-to-Sequence) model translates a variable-length input sequence (x₁..x_T) into a different-length output sequence (y₁..y_M). Adding an Attention mechanism removes the fixed-vector bottleneck by letting the decoder inspect every encoder hidden state dynamically at each generated word.",
      workingSteps: [
        "1. Why Standard RNNs Need Encoder–Decoder:\n• Problem: Standard chain RNNs expect 1-to-1 aligned inputs and outputs of equal length τ. Tasks like English→French translation ('How are you?' → 'Comment allez-vous ?') have different word counts and word orders.",
        "2. Encoder RNN Stage:\n• Role: Reads input tokens x₁..x_T sequentially and produces hidden context states h₁, h₂, ..., h_T summarizing each token in context.",
        "3. The Fixed-Context Bottleneck in Vanilla Seq2Seq:\n• Flaw: Without attention, the Encoder passes ONLY its final vector c = h_T to the Decoder. Crushing a 40-word sentence into one vector causes severe forgetting on long sentences.",
        "4. Decoder RNN & Word-by-Word Generation:\n• Flow: Generates target tokens y₁, y₂, ..., y_M auto-regressively (using Teacher Forcing during training and its own prior output y_{t−1} at test time) until emitting `<EOS>`.",
        "5. Dynamic Attention Mechanism (How It Fixes the Bottleneck):\n• Formula: At target step t, Attention scores every encoder state h_i against current decoder state s_{t−1}, normalizes scores via Softmax (∑_i α_{t,i} = 1), and computes weighted context c_t = ∑_i α_{t,i} h_i tailored specifically to target word y_t.",
        "6. Impact & Significance:\n• Takeaway: Dynamic alignment weights α_{t,i} boost long-sentence accuracy and interpretability—forming the direct foundation of self-attention and Transformers.",
      ],
      applicationsAndLimits: [
        "Exam Tip (Video Fig. 4.4): Draw the 3-block diagram: [Encoder RNN (States h_1..h_T)] → [Attention c_t = Σ α_{t,i} h_i] → [Decoder RNN (Generates y_1..y_M)].",
      ],
    },
  },
  {
    id: "M5-GRID-WORLD-CODE",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "17–18 (Q5.5)",
      sectionLabel: "Video Q5.5 · 2D Grid World RL & Python Q-Learning Agent",
    },
    module: 5,
    topic: "Grid World RL Problem & Python 2D Q-Learning Agent (Practical #8)",
    question: "Explain the 2D Grid World Reinforcement Learning problem and implement a tabular Q-Learning agent in Python.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU BAI701 MQP", questionNumbers: ["Q10(c)", "Practical #8"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q5.5 (MQP Q10c / Practical Experiment #8)—the exact Module 5 Python coding question.",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-5-2-grid-world.png",
      figureLabel: "Figure 5.2: 4×4 Grid World Navigation Problem (Start → Wall Avoid → +10 Goal)",
      videoPage: "Page 18 (Q5.5)",
    },
    crashBullets: [
      "Environment Setup: 4 × 4 grid; Start (0,0), Wall obstacle at (1,1), Goal (3,3) giving +10 reward; −1 step penalty enforces shortest path.",
      "Q-Table Shape: Q = np.zeros((4, 4, 4)) storing values for 16 cells × 4 actions (Up, Down, Left, Right).",
      "Action Selection (ε-greedy): Explore random action with prob ε=0.2; exploit argmax Q[s] otherwise.",
      "TD Q-Learning Update: Q[s, a] += α * (r + γ * max(Q[ns]) − Q[s, a]) with α=0.1, γ=0.9.",
    ],
    crashFormula: "Q(s, a) ← Q(s, a) + α [ r + γ max_{a'} Q(s', a') − Q(s, a) ]",
    fullAnswer: {
      definition:
        "The 2D Grid World problem is the standard tabular Reinforcement Learning benchmark where an agent learns to walk across discrete grid cells from Start (0, 0) to Goal (3, 3) while avoiding wall obstacles and minimizing steps via negative step penalties.",
      workingSteps: [
        "1. MDP State, Action & Reward Design:\n• Grid & rewards: States s = (row, col) span 4×4 = 16 cells with 4 actions {Up(-1,0), Down(1,0), Left(0,-1), Right(0,1)} clamped inside [0, 3]. Reaching Goal (3, 3) gives +10; every intermediate step costs −1 (encouraging the shortest route); hitting obstacle (1, 1) bounces back to s.",
        "2. Q-Table Initialization & Hyperparameters:\n• Setup: Allocate `Q = np.zeros((4, 4, 4))` (16 cells × 4 actions), learning rate α = 0.1, discount factor γ = 0.9, and exploration rate ε = 0.2.",
        "3. Episode Loop & ε-Greedy Action Selection:\n• Loop: Run 300 episodes starting at s = (0, 0) until reaching (3, 3). Explore a random action with probability ε = 0.2 or exploit `np.argmax(Q[s[0], s[1]])` with probability 0.8.",
        "4. Transition Step & Obstacle Guard:\n• Update coordinate: Compute next cell `ns`, revert `ns = s` if stepping on obstacle `(1, 1)`, and set scalar reward `r = 10.0` at `(3, 3)` else `-1.0`.",
        "5. Temporal-Difference (Q-Learning) Update Rule:\n• Formula: Update `Q[s[0], s[1], a] += alpha * (r + gamma * np.max(Q[ns[0], ns[1]]) - Q[s[0], s[1], a])` and advance `s = ns` until the optimal obstacle-avoiding path converges.",
      ],
      mathOrCode: `import numpy as np

Q = np.zeros((4, 4, 4))  # 4x4 grid, 4 actions: Up, Down, Left, Right
actions = [(-1, 0), (1, 0), (0, -1), (0, 1)]
alpha, gamma, eps = 0.1, 0.9, 0.2

for ep in range(300):
    s = (0, 0)
    while s != (3, 3):
        a = np.random.randint(4) if np.random.rand() < eps else np.argmax(Q[s[0], s[1]])
        ns = (max(0, min(3, s[0] + actions[a][0])), max(0, min(3, s[1] + actions[a][1])))
        if ns == (1, 1):
            ns = s  # Obstacle / Wall at (1,1)
        r = 10.0 if ns == (3, 3) else -1.0
        Q[s[0], s[1], a] += alpha * (r + gamma * np.max(Q[ns[0], ns[1]]) - Q[s[0], s[1], a])
        s = ns`,
      applicationsAndLimits: [
        "Exam Tip (Video Page 18): Sketch the simple 4×4 grid diagram showing Start(0,0), Wall(1,1), arrows routing around the wall, and Goal(3,3) (+10) right below the code.",
      ],
    },
  },
  {
    id: "M5-DQN-STABILIZATION",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "18–19 (Q5.6)",
      sectionLabel: "Video Q5.6 · Deep Q-Networks (DQN), Experience Replay & Target Network",
    },
    module: 5,
    topic: "Deep Q-Networks (DQN): Experience Replay & Target Networks",
    question: "Explain Deep Q-Networks (DQN) and how Experience Replay and Target Networks stabilize neural Q-learning training.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU BAI701 MQP", questionNumbers: ["Q10(b)"], marks: 8 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q5.6 (Figure 5.3)—direct answer to why naive neural Q-learning diverges and how DQN stabilizes Atari agents.",
    videoDiagram: {
      imagePath: "/video-diagrams/fig-5-3-dqn.png",
      figureLabel: "Figure 5.3: DQN Stabilization via Experience Replay Buffer & Target Network (θ⁻)",
      videoPage: "Page 19 (Q5.6)",
    },
    crashBullets: [
      "What DQN Does: Combines Q-Learning with a Deep CNN to approximate Q(s, a; θ) directly from high-dimensional raw inputs (e.g., Atari pixel frames).",
      "Why Naive Neural Q-Learning Diverges: (1) Consecutive frames are strongly correlated (violates i.i.d. SGD assumptions); (2) Target y = r + γ max Q(s',a'; θ) shifts on every update ('chasing a moving target').",
      "Fix 1 — Experience Replay Buffer: Stores transitions (s_t, a_t, r_t, s_{t+1}) in replay memory and samples random mini-batches, breaking temporal correlation and reusing rare transitions.",
      "Fix 2 — Target Network (θ⁻): Keeps a periodically frozen copy of Q-weights θ⁻ to compute stable TD targets y = r + γ max_{a'} Q(s', a'; θ⁻), preventing feedback oscillations.",
    ],
    crashFormula: "L(θ) = E[( y − Q(s, a; θ) )²],   y = r + γ max_{a'} Q(s', a'; θ⁻)",
    fullAnswer: {
      definition:
        "Deep Q-Networks (DQN) pair Q-Learning with a Deep CNN to predict Q(s, a; θ) directly from high-dimensional raw inputs (like Atari screen pixels). To stop naive neural Q-learning from diverging, DQN adds two stabilizers: Experience Replay and a periodically frozen Target Network (θ⁻).",
      workingSteps: [
        "1. Why Q-Tables Fail & DQN Steps In:\n• Reason: Video frames contain millions of possible states where lookup tables are impossible. A CNN reads stacked pixels and outputs Q-values for every discrete action simultaneously.",
        "2. Instability 1 — Correlated Sequential Frames:\n• Why naive SGD breaks: Consecutive game frames s_t, s_{t+1}, s_{t+2} look nearly identical, violating the i.i.d. random sampling assumption required for stable SGD and causing catastrophic forgetting.",
        "3. Fix 1 — Experience Replay Buffer:\n• How it helps: Stores past transitions (s_t, a_t, r_t, s_{t+1}) inside a FIFO replay buffer and samples random mini-batches during training—breaking temporal correlation and reusing each rare experience multiple times.",
        "4. Instability 2 — Chasing a Moving Target:\n• Why targets oscillate: Standard TD target y = r + γ max_{a'} Q(s', a'; θ) uses the EXACT same weights θ being modified every step—like chasing a moving goalpost!",
        "5. Fix 2 — Frozen Target Network (θ⁻):\n• Mechanism: Keeps a separate cloned network θ⁻ (synced from θ only every C steps) to compute fixed stable targets y = r + γ max_{a'} Q(s', a'; θ⁻), cleanly minimizing TD loss (y − Q(s, a; θ))².",
      ],
      applicationsAndLimits: [
        "Exam Tip (Video Fig. 5.3): Draw the 4-box pipeline: [Replay Buffer (s,a,r,s')] → [Online Q-Net θ] → [TD Loss (y−Q)²] ← [Target Net θ⁻ (Frozen Copy)].",
      ],
    },
  },
  {
    id: "M5-POLICY-GRADIENT-AC",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "19 (Q5.7)",
      sectionLabel: "Video Q5.7 · Policy Gradient (REINFORCE) & Actor–Critic Architecture",
    },
    module: 5,
    topic: "Policy Gradient Methods (REINFORCE) & Actor–Critic Architecture",
    question: "Explain Policy Gradient Methods (REINFORCE algorithm) and the Actor–Critic architecture for reducing gradient variance and handling continuous actions.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU Syllabus (M5)", questionNumbers: ["Q5.7"], marks: 8 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q5.7—explains continuous control (used in robotics & negotiation bots) beyond discrete DQN.",
    crashBullets: [
      "Why Policy Gradients: Value methods like DQN require max_a Q(s,a) and struggle with continuous action spaces (joint torques, steering angles) or stochastic policies.",
      "REINFORCE Objective: Directly parameterize policy π_θ(a|s) and perform gradient ascent on expected return: ∇_θ J(θ) = E[ ∇_θ log π_θ(a_t | s_t) · G_t ].",
      "High Variance Problem: Using full Monte Carlo return G_t makes REINFORCE gradients noisy and slow to converge.",
      "Actor–Critic Fix: Pairs an Actor (updates policy π_θ) with a Critic (learns V_w(s)) to use low-variance TD Advantage A_t = r_t + γ V(s_{t+1}) − V(s_t).",
    ],
    crashFormula: "∇_θ J(θ) = E[ ∇_θ log π_θ(a_t | s_t) · A_t ],   A_t = r_t + γ V(s_{t+1}) − V(s_t)",
    fullAnswer: {
      definition:
        "Policy Gradient methods optimize a parameterized action-choosing policy π_θ(a | s) directly by gradient ascent on expected return J(θ), enabling smooth continuous actions (like joint torques). Actor–Critic architectures add a learned value Critic V_w(s) to cut gradient variance dramatically.",
      workingSteps: [
        "1. Why Value Methods (DQN) Struggle on Continuous Control:\n• Limitation: Computing `argmax_a Q(s, a)` is intractable over continuous actions (robot joint angles or steering wheel degrees), and greedy value policies cannot represent smooth stochastic mixed strategies.",
        "2. Direct Policy Parameterization π_θ(a | s):\n• How it works: A neural network parameterized by θ reads state s and directly outputs action probabilities (Softmax for discrete actions) or Gaussian distribution parameters μ_θ(s), σ_θ(s) for continuous motors.",
        "3. REINFORCE Policy Gradient Algorithm:\n• Update intuition & formula: Boosts log-probabilities of actions leading to high Monte Carlo returns G_t = ∑ γ^k r_{t+k} along ascent gradient ∇_θ J(θ) = E[ ∇_θ log π_θ(a_t | s_t) · G_t ].",
        "4. High-Variance Flaw of Pure REINFORCE:\n• Problem: Summing random future outcomes across whole episodes causes return G_t to swing wildly, slowing learning and wasting samples.",
        "5. Actor–Critic Hybrid Architecture:\n• Two components: (a) The Actor updates policy π_θ in the direction scored by the critic; (b) The Critic learns state value V_w(s) via TD error.",
        "6. Advantage Function A_t (Variance Reduction):\n• Formula: Swapping raw G_t for TD Advantage A_t = r_t + γ V_w(s_{t+1}) − V_w(s_t) measures whether action a_t performed better or worse than expected at state s_t—powering modern A2C, TRPO, and PPO.",
      ],
      applicationsAndLimits: [
        "Applications: Continuous robotic locomotion (MuJoCo humanoid/quadruped), RL Neural Architecture Search controller, and self-play negotiation chatbots.",
      ],
    },
  },
  {
    id: "M5-SARSA-VS-QLEARNING",
    textbookSource: {
      pdfName: "Afnan Marquee Passing Package Video (jXD7JUlxLOI)",
      pdfPage: "19 (Q5.8)",
      sectionLabel: "Video Q5.8 · SARSA (On-Policy) vs Q-Learning (Off-Policy) & Bellman Equations",
    },
    module: 5,
    topic: "SARSA (On-Policy) vs Q-Learning (Off-Policy) & Bellman Optimality",
    question: "Compare SARSA (On-Policy) and Q-Learning (Off-Policy) Temporal Difference control algorithms and state the Bellman Optimality Equations.",
    marksRange: "8–10",
    appearances: [{ exam: "VTU Syllabus (M5)", questionNumbers: ["Q5.8"], marks: 8 }],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Video Passing Package Q5.8—classic RL comparison table + Bellman V*(s) / Q*(s,a) core equations.",
    crashBullets: [
      "Model-Free TD Control: Both learn Q(s, a) directly from transition samples without needing transition model P(s'|s,a).",
      "SARSA (On-Policy): Q(s,a) ← Q(s,a) + α [r + γ Q(s', a') − Q(s,a)] — updates using the ACTUAL next ε-greedy action a' taken (safer near cliffs!).",
      "Q-Learning (Off-Policy): Q(s,a) ← Q(s,a) + α [r + γ max_{a'} Q(s', a') − Q(s,a)] — updates toward greedy max_{a'} regardless of exploratory moves (learns optimal shortest path; basis of DQN).",
      "Bellman Optimality: V*(s) = max_a Σ p(s',r|s,a)[r + γ V*(s')] and Q*(s,a) = Σ p(s',r|s,a)[r + γ max_{a'} Q*(s',a')].",
    ],
    crashFormula: "SARSA: r + γ Q(s',a')   |   Q-Learning: r + γ max_{a'} Q(s',a')",
    fullAnswer: {
      definition:
        "SARSA and Q-Learning are the two classic model-free Temporal Difference (TD) control methods learning optimal action values Q(s, a) from experience without transition probabilities. SARSA evaluates the actual exploratory policy being followed (On-Policy), while Q-Learning evaluates the ideal greedy policy (Off-Policy).",
      workingSteps: [
        "1. Model-Free TD Bootstrapping Principle:\n• Key idea: Unlike Monte Carlo (which waits until episode end) or dynamic programming (which needs transition matrix P(s'|s,a)), TD updates Q(s, a) immediately after every step using reward r plus next-state value estimate.",
        "2. SARSA — On-Policy Control (Safer Near Hazards):\n• Rule: Named after tuple (S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1}). Picks next action a' using the current ε-greedy policy and updates Q(s,a) ← Q(s,a) + α [r + γ Q(s', a') − Q(s,a)]. Because it prices in occasional random ε-exploration, SARSA naturally prefers safer routes away from cliffs/traps.",
        "3. Q-Learning — Off-Policy Control (Direct Optimal Path & DQN Base):\n• Rule: Separates exploratory behavior from optimal target: Q(s,a) ← Q(s,a) + α [r + γ max_{a'} Q(s', a') − Q(s,a)], always updating toward greedy max_{a'} regardless of exploratory moves—learning Q* directly and generalizing into Deep Q-Networks (DQN).",
        "4. Bellman Optimality Equation for V*(s):\n• Equation: Optimal state value obeys V*(s) = max_a ∑_{s', r} p(s', r | s, a) [ r + γ V*(s') ].",
        "5. Bellman Optimality Equation for Q*(s, a):\n• Equation: Optimal action value obeys Q*(s, a) = ∑_{s', r} p(s', r | s, a) [ r + γ max_{a'} Q*(s', a') ].",
      ],
      comparisonTable: {
        headers: ["Property", "SARSA (On-Policy)", "Q-Learning (Off-Policy)"],
        rows: [
          ["Update Rule", "Q(s,a) ← Q(s,a) + α[r + γQ(s',a') − Q(s,a)]", "Q(s,a) ← Q(s,a) + α[r + γ max_{a'} Q(s',a') − Q(s,a)]"],
          ["Target Action", "Uses actual next action a' chosen by ε-greedy policy", "Uses greedy optimal action max_{a'} Q(s',a')"],
          ["Behavior & Risk", "Safer near cliffs/hazards during training", "Learns optimal shortest path directly; base for DQN"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip (Video Page 19): Present the exact 3-row SARSA vs Q-Learning comparison table and both Bellman Optimality Equations cleanly.",
      ],
    },
  },
];
