import { QuestionItem } from "@/types/study";

export const M3_M5_QUESTIONS: QuestionItem[] = [
  {
    id: "M3-LENET5",
    module: 3,
    level: "5h",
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
    whyImportant: "Appeared in 3/4 papers! Exact 32→28→14→10→5→120→84→10 dimensions earn full 10 marks.",
    textbookCitation: "Textbook: Ch. 3 §3.2, Fig. 3.1 (p.2–3)",
    keywords: ["LeNet-5", "32×32", "28×28×6", "14×14×6", "10×10×16", "5×5×16", "subsampling", "Fully Connected"],
    diagramId: "lenet5",
    diagramImages: [{ src: "/diagrams/m3-fig3-1-cnn.png", caption: "Textbook Fig. 3.1: LeNet-style 32×32 → 28×28×6 → 14×14×6 → 10×10×16 → 5×5×16 architecture" }],
    crashBullets: [
      "Input: 32 × 32 × 1 image.",
      "C1 (Conv): Six 5×5 filters (stride 1) → six 28 × 28 feature maps.",
      "S2 (Pool): 2×2 subsampling (stride 2) → six 14 × 14 feature maps.",
      "C3 (Conv): Sixteen 5×5 filters (stride 1) → sixteen 10 × 10 feature maps.",
      "S4 (Pool): 2×2 subsampling → sixteen 5 × 5 feature maps.",
      "C5 (120 filters of 5×5) → 120 → F6 (84) → Output (10 classes).",
    ],
    crashFormula: "32×32×1 → C1(28×28×6) → S2(14×14×6) → C3(10×10×16) → S4(5×5×16) → C5(120) → F6(84) → 10",
    fullAnswer: {
      definition:
        "LeNet-5 is a 7-layer CNN architecture (3 convolution layers, 2 subsampling layers, 1 FC layer, and 10-way output) designed for handwritten digit classification.",
      workingSteps: [
        "1. Input (32×32×1): Padded digit image enters C1.",
        "2. C1 Convolution: Convolves 32×32 with six 5×5 filters (stride 1) → six 28×28 feature maps.",
        "3. S2 Pooling: Downsamples six 28×28 maps to 14×14.",
        "4. C3 Convolution: Convolves 14×14 maps with 5×5 filters → sixteen 10×10 feature maps.",
        "5. S4 Pooling: Downsamples to sixteen 5×5 feature maps.",
        "6. C5 (5×5 filters, no stride) → 120 units → FC layer F6 (84 units) → 10 output classes.",
      ],
      comparisonTable: {
        headers: ["Feature", "LeNet-5", "AlexNet"],
        rows: [
          ["Input", "32 × 32 × 1", "224 × 224 × 3"],
          ["Depth & Params", "7 layers (~60K params)", "8 learned layers (~60M params)"],
          ["Activation", "Tanh / Sigmoid", "ReLU"],
          ["Regularization", "None", "Dropout (0.5) + Data Augmentation"],
        ],
      },
      applicationsAndLimits: [
        "Applications: Digit/cheque recognition (LeNet-5) vs large-scale ImageNet recognition (AlexNet).",
      ],
    },
  },
  {
    id: "M3-TRAINING-CHALLENGES",
    module: 3,
    level: "5h",
    topic: "Challenges in Training Deep Networks & Key Definitions (Vanishing, Overfitting, Dropout, TPU)",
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
    whyImportant: "Appeared in 3/4 papers! Five crisp 2-mark definitions in Jun/Jul 2025 Q6(a).",
    textbookCitation: "Textbook: Ch. 3 §3.5, Fig. 3.2–3.4 (p.14–18) | TPU: PYQ Supplement",
    isPyqSupplement: true,
    keywords: ["Vanishing gradients", "Overfitting", "Underfitting", "Dropout", "TPU", "regularization", "ReLU"],
    diagramImages: [
      { src: "/diagrams/m3-fig3-3-overfit.png", caption: "Textbook Fig. 3.3: Overfitting (train vs validation error)" },
      { src: "/diagrams/m3-fig3-4-dropout.png", caption: "Textbook Fig. 3.4: Neural network before and after Dropout" },
    ],
    crashBullets: [
      "Vanishing Gradients (§3.5.1): Derivative of sigmoid/tanh ≤ 0.25 shrinks backpropagated gradients exponentially in deep layers; fixed with ReLU.",
      "Overfitting (§3.5.3): Low training error, high validation/test error due to memorizing noise; fixed via Dropout & augmentation.",
      "Underfitting: High training and test error because model lacks capacity or training epochs.",
      "Dropout (Fig. 3.4): Randomly drops neurons with probability p during training to prevent co-adaptation.",
      "TPU (PYQ Supplement): Google's custom Tensor Processing Unit ASIC optimized for high-throughput matrix multiplications.",
    ],
    fullAnswer: {
      definition:
        "Section 3.5 highlights optimization and generalization hurdles in deep supervised networks alongside standard remedies (plus TPU hardware from Jun/Jul 2025 PYQ).",
      workingSteps: [
        "1. Vanishing Gradients (§3.5.1): Sigmoid derivative peaks at 0.25 (Fig. 3.2), causing early-layer weight updates to vanish; ReLU resolves positive saturation.",
        "2. Overfitting (§3.5.3, Fig. 3.3): Excessive capacity fits training noise; solved via L1/L2 decay, data augmentation, early stopping, and Dropout.",
        "3. Underfitting: Model fails to capture underlying patterns; increase depth/width or train longer.",
        "4. Dropout (Fig. 3.4): Randomly zeroes hidden units each batch so sub-networks do not co-adapt.",
        "5. Tensor Processing Unit (TPU — PYQ Supplement): Specialized Google ASIC accelerating tensor matrix ops in TensorFlow/JAX.",
      ],
      applicationsAndLimits: [
        "Note: TPU definition supplements Jun/Jul 2025 Q6(a)(v); all other four items are directly from Ch. 3 §3.5.",
      ],
    },
  },
  {
    id: "M3-ALEXNET",
    module: 3,
    level: "12h",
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
    whyImportant: "High-frequency 10-mark architecture question (3 appearances across 2 papers).",
    textbookCitation: "Textbook: Ch. 2 §2.3 (p.2–3) & Ch. 3 §3.1",
    keywords: ["AlexNet", "224×224×3", "ReLU", "Dropout", "Overlapping Max Pooling", "1000-way Softmax", "ImageNet"],
    diagramId: "alexnet",
    crashBullets: [
      "8 learned layers: 5 Convolutional layers + 3 Fully Connected layers + 1000-way Softmax.",
      "Input: 224×224×3 RGB ImageNet image.",
      "Conv1: 11×11 filters (stride 4) → Conv2 (5×5) → Conv3,4,5 (3×3) → FC6 (4096) → FC7 (4096) → 1000 Softmax.",
      "Innovations: ReLU activation (~6× faster), Dropout (0.5), Overlapping Max Pooling, Dual GTX 580 GPUs.",
    ],
    fullAnswer: {
      definition:
        "AlexNet (2012) is an 8-layer deep CNN trained on ImageNet (1.2M images, 1000 classes) that achieved 15.3% top-5 error and catalyzed modern deep learning.",
      workingSteps: [
        "1. Conv1 & Conv2: 96 kernels of 11×11 (stride 4) followed by ReLU and overlapping max pooling; then 256 kernels of 5×5.",
        "2. Conv3–Conv5: 384, 384, and 256 kernels of 3×3 extracting object parts.",
        "3. FC6 & FC7 + Output: Two 4096-unit FC layers regularized with Dropout (0.5) feeding 1000-way Softmax.",
        "4. Key Features (§2.3): ReLU non-linearity, Local Response Normalization, data augmentation, and dual-GPU parallelism.",
      ],
      applicationsAndLimits: [
        "Proved deep CNNs outperform handcrafted descriptors on large-scale vision benchmarks.",
      ],
    },
  },
  {
    id: "M3-GD-OPTIMIZERS",
    module: 3,
    level: "12h",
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
    whyImportant: "Direct Ch. 3 §3.4 textbook equations (AdaDelta & Adam specifically asked in Jun/Jul 2026).",
    textbookCitation: "Textbook: Ch. 3 §3.4.2 (p.12–14)",
    keywords: ["Momentum", "AdaGrad", "AdaDelta", "RMSProp", "Adam", "first moment", "second moment", "RMS"],
    crashBullets: [
      "Momentum: Adds fraction γ of past velocity vector to damp oscillations.",
      "AdaGrad: Adapts learning rate per parameter using sum of all squared gradients (decays too fast).",
      "AdaDelta (§3.4.2.2): Stores fixed-window average of past squared gradients: w_{t+1} = w_t − (μ / RMS(∇_t)) · ∇_t.",
      "RMSProp (§3.4.2.3): Uses exponentially weighted moving average of squared gradients.",
      "Adam (§3.4.2.4): Combines 1st moment m_t (mean) + 2nd moment v_t (uncentered variance) with β₁, β₂.",
    ],
    crashFormula: "m_t = β₁m_{t-1}+(1−β₁)g_t ;  v_t = β₂v_{t-1}+(1−β₂)g_t² ;  w_{t+1} = w_t − (μ/RMS(∇_t))·∇_t",
    fullAnswer: {
      definition:
        "Adaptive gradient-descent optimizers improve convergence speed and stability by incorporating momentum and per-parameter gradient scaling.",
      workingSteps: [
        "1. Momentum: Accumulates exponential velocity v_t to accelerate consistent directions.",
        "2. AdaGrad: Scales learning rate inversely by accumulated squared gradients; learning rate vanishes over long runs.",
        "3. AdaDelta (§3.4.2.2): Restricts gradient history to fixed window Avg(∇²_t) and updates w_{t+1} = w_t − (μ / RMS(∇_t)) · ∇_t.",
        "4. RMSProp (§3.4.2.3): Discards distant history via exponentially weighted moving average of squared gradients.",
        "5. Adam (§3.4.2.4): Tracks m_t = β₁ m_{t-1} + (1−β₁) g_t and v_t = β₂ v_{t-1} + (1−β₂) g_t² with bias correction.",
      ],
      applicationsAndLimits: [
        "Adam is the default adaptive optimizer across CNNs and RNNs.",
      ],
    },
  },
  {
    id: "M3-CNN-TRAIN-BACKPROP",
    module: 3,
    level: "24h",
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
    whyImportant: "Appeared in 3/4 papers! Covers forward pass, loss, and backward chain-rule gradients.",
    textbookCitation: "Textbook: Ch. 3 §3.2–3.3 (p.1–10)",
    keywords: ["Forward pass", "Backpropagation", "Chain rule", "Cross-Entropy", "filter gradient", "Max-pool routing"],
    crashBullets: [
      "4 Stages: Initialization → Forward Propagation → Loss Computation → Backpropagation & Weight Update.",
      "Chain Rule: δ^(l) = ((W^(l+1))ᵀ δ^(l+1)) ⊙ f'(z^(l)).",
      "Conv Backprop: Filter gradient ∂L/∂K = input X * upstream δ; input gradient uses flipped filter rot180(K).",
      "Max-Pool Backprop: Routes gradient solely to winning max-index coordinates.",
    ],
    crashFormula: "δ^(l) = ((W^(l+1))ᵀ δ^(l+1)) ⊙ f'(z^(l))  ;  W ← W − η ∂L/∂W",
    fullAnswer: {
      definition:
        "Training a CNN uses forward inference, a differentiable loss function, and gradient backpropagation to iteratively update convolutional kernels and dense weights.",
      workingSteps: [
        "1. Forward Pass: Compute Z = X * K + b, activation A = f(Z), pooling, flattening, and Softmax output ŷ.",
        "2. Loss (§3.3): Cross-Entropy L = −∑ y_c log(ŷ_c) gives initial output error δ^(L) = ŷ − y.",
        "3. Backward Pass: Propagate δ backward using chain rule; update kernels via ∂L/∂K = X * δ and pooling indices.",
      ],
      applicationsAndLimits: [
        "Requires mini-batches and proper weight initialization to avoid exploding/vanishing gradients.",
      ],
    },
  },
  {
    id: "M3-CNN-CODE-TIMESERIES",
    module: 3,
    level: "24h",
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
    whyImportant: "Coding questions appeared in 3/4 papers across M2, M3, and M4!",
    textbookCitation: "PYQ Supplement (Keras templates for Jun/Jul 2025 Q3b & Q8a; not in theory PDFs)",
    isPyqSupplement: true,
    keywords: ["Conv2D", "MaxPooling2D", "Flatten", "Softmax", "LSTM", "input_shape", "MSE", "Adam"],
    crashBullets: [
      "CNN Classifier: Conv2D(32, 3×3, relu) → MaxPooling2D(2×2) → Conv2D(64) → MaxPooling2D → Flatten → Dense(64, relu) → Dense(10, softmax).",
      "LSTM Time-Series: Reshape to (samples, timesteps, 1) → LSTM(64, activation='relu', input_shape=(10, 1)) → Dense(1).",
      "Compile CNN with sparse_categorical_crossentropy; compile LSTM regression with mse.",
    ],
    fullAnswer: {
      definition:
        "Standard Keras/TensorFlow templates required by VTU coding sub-questions (supplementing the theory textbooks).",
      workingSteps: [
        "1. CNN Image Classifier: Stack Conv2D + MaxPooling2D blocks, Flatten, and classify with Softmax.",
        "2. LSTM Forecaster: Feed windowed sequence (timesteps, features) into LSTM + linear Dense(1) trained with MSE.",
      ],
      mathOrCode: `from tensorflow.keras import layers, models

# (A) CNN Image Classifier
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

# (B) LSTM Time-Series Forecaster
lstm = models.Sequential([
    layers.LSTM(64, activation="relu", input_shape=(10, 1)),
    layers.Dense(1)
])
lstm.compile(optimizer="adam", loss="mse")`,
      applicationsAndLimits: [
        "Normalize pixels (/ 255.0) and scale time-series windows before calling model.fit().",
      ],
    },
  },
  {
    id: "M4-RNN-UNFOLDING",
    module: 4,
    level: "5h",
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
    whyImportant: "100% FREQUENCY! Asked as Q7(a) in ALL FOUR VTU papers (Easy Module 4 anchor).",
    textbookCitation: "Textbook: Ch. 10 §10.1–10.2, Fig. 10.3 (p.3–6)",
    keywords: ["Unfolding", "computational graph", "parameter sharing", "variable-length", "generalization", "U, W, V"],
    diagramId: "rnn-unfold",
    diagramImages: [{ src: "/diagrams/m4-fig10-3-rnn-unfold.png", caption: "Textbook Fig. 10.3: Folded vs Unfolded RNN computational graph" }],
    crashBullets: [
      "Recurrent state equation: h^(t) = f(h^(t−1), x^(t); θ) = tanh(W h^(t−1) + U x^(t) + b).",
      "Unfolding expands the cyclic self-loop across steps t = 1..τ into a directed acyclic graph (Fig. 10.3).",
      "Parameter Sharing: Every step reuses the exact same matrices U, W, V.",
      "Advantage 1: Input transition size stays fixed regardless of sequence length.",
      "Advantage 2: Allows sharing statistical strength across time and generalizing to unseen sequence lengths.",
    ],
    crashFormula: "h^(t) = tanh(W h^(t−1) + U x^(t) + b)  ;  o^(t) = V h^(t) + c",
    fullAnswer: {
      definition:
        "Unfolding a computational graph transforms a recursive dynamical system s^(t) = f(s^(t-1), x^(t); θ) into an explicit chain of operations across time steps sharing identical parameters θ.",
      workingSteps: [
        "1. Dynamical Recurrence (§10.1): Hidden state h^(t) depends on previous state h^(t-1) and current input x^(t).",
        "2. Folded vs Unfolded Graph (Fig. 10.3): Folded graph uses a delay loop; unfolded graph lays out nodes h^(t-1) → h^(t) → h^(t+1) for Backpropagation Through Time.",
        "3. Two Advantages (§10.1): (a) Single fixed model handles arbitrary sequence lengths; (b) Shared parameters generalize across sequence positions and lengths.",
      ],
      applicationsAndLimits: [
        "Example: Sequence processing / next-word prediction on sentences of varying lengths.",
      ],
    },
  },
  {
    id: "M4-LSTM-GRU",
    module: 4,
    level: "5h",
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
    whyImportant: "100% FREQUENCY! Appeared in ALL 4 VTU papers.",
    textbookCitation: "Textbook: Ch. 10 §10.10, Fig. 10.16 (p.28–32)",
    keywords: ["Gated RNNs", "LSTM", "GRU", "Forget gate", "Input gate", "Output gate", "Cell state", "self-loop", "vanishing gradient"],
    diagramId: "lstm-gru",
    diagramImages: [{ src: "/diagrams/m4-fig10-16-lstm.png", caption: "Textbook Fig. 10.16: LSTM cell block diagram with self-loop and gates" }],
    crashBullets: [
      "Vanilla RNNs suffer vanishing gradients across long time spans; Gated RNNs learn when to accumulate and when to forget.",
      "LSTM Cell (Fig. 10.16) adds an internal state self-loop controlled by Forget Gate f_t, Input Gate i_t, and Output Gate o_t.",
      "Additive State Update: s_t = f_t ⊙ s_{t−1} + i_t ⊙ σ(b + U x_t + W h_{t−1}) keeps gradient flow alive!",
      "GRU (§10.10.2): Uses 2 gates (Update z_t + Reset r_t) and merges cell & hidden state into one vector.",
    ],
    crashFormula: "s_t = f_t ⊙ s_{t−1} + i_t ⊙ g_t  (additive self-loop prevents vanishing gradients)",
    fullAnswer: {
      definition:
        "Gated RNNs (LSTM and GRU) introduce learnable sigmoid gates controlling an internal memory state self-loop so networks can preserve long-term dependencies without vanishing gradients.",
      workingSteps: [
        "1. LSTM Forget Gate (§10.10.1): f_i^(t) = σ(b_i^f + ∑ U x + ∑ W h) weights how much prior state s_i^(t-1) is kept.",
        "2. External Input & Input Gate: g_i^(t) updates state gated by i_i^(t) = σ(...).",
        "3. Additive Self-Loop: s_t = f_t ⊙ s_{t-1} + i_t ⊙ g_t preserves gradient magnitude across long horizons.",
        "4. Output Gate: h_t = tanh(s_t) ⊙ o_t.",
        "5. GRU (§10.10.2): Combines forget and input gating into a single update gate u_t and adds reset gate r_t, cutting parameter count.",
      ],
      comparisonTable: {
        headers: ["Aspect", "LSTM", "GRU"],
        rows: [
          ["Gates", "3 gates (Forget, Input, Output)", "2 gates (Update, Reset)"],
          ["States", "Cell state s_t + Hidden h_t", "Single Hidden state h_t"],
          ["Parameters", "More parameters", "Fewer parameters, faster"],
        ],
      },
      applicationsAndLimits: [
        "Applications: Machine translation, speech recognition, time-series forecasting.",
      ],
    },
  },
  {
    id: "M4-BRNN",
    module: 4,
    level: "12h",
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
    whyImportant: "Appeared in 3/4 papers! Clean twin-track Fig 10.11 earns full diagram marks.",
    textbookCitation: "Textbook: Ch. 10 §10.3, Fig. 10.11 (p.22–23)",
    keywords: ["Bidirectional RNN", "causal RNN", "forward recurrence", "backward recurrence", "past and future context"],
    diagramId: "brnn",
    diagramImages: [{ src: "/diagrams/m4-fig10-11-brnn.png", caption: "Textbook Fig. 10.11: Bidirectional RNN (h forward, g backward)" }],
    crashBullets: [
      "Causal RNNs only inspect past inputs x^(1)..x^(t), missing future context x^(t+1)..x^(τ).",
      "BRNN (Fig. 10.11) stacks two RNNs: Forward state h^(t) moves t = 1→τ; Backward state g^(t) moves t = τ→1.",
      "Output o^(t) depends on BOTH h^(t) and g^(t), capturing full-sequence context around step t.",
      "Best applications: Speech recognition, handwriting recognition, bioinformatics, NLP tagging (POS/NER).",
    ],
    fullAnswer: {
      definition:
        "A Bidirectional RNN combines a forward-in-time recurrent layer h^(t) with a backward-in-time recurrent layer g^(t) so predictions at step t incorporate both past and future sequence context.",
      workingSteps: [
        "1. Causal RNN Limitation (§10.3): Standard RNNs are causal—state h^(t) summarizes only x^(1)...x^(t), failing when output at t depends on upcoming words/sounds.",
        "2. Twin Recurrence (Fig. 10.11): h^(t) propagates left-to-right; g^(t) propagates right-to-left.",
        "3. Joint Output: o^(t) combines both h^(t) and g^(t) to compute loss L^(t).",
      ],
      applicationsAndLimits: [
        "Effective in offline speech, handwriting, bioinformatics, and NLP sequence labeling; cannot run strictly zero-latency streaming.",
      ],
    },
  },
  {
    id: "M4-DEEP-RNN-SKIP",
    module: 4,
    level: "12h",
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
    whyImportant: "Direct Ch. 10 §10.5 question (Fig. 10.13).",
    textbookCitation: "Textbook: Ch. 10 §10.5, Fig. 10.13 (p.24–26)",
    keywords: ["Input-to-hidden", "Hidden-to-hidden", "Hidden-to-output", "shallow transformation", "Skip connections"],
    diagramImages: [{ src: "/diagrams/m4-fig10-13-deeprnn.png", caption: "Textbook Fig. 10.13: Deep RNNs & skip connections (c)" }],
    crashBullets: [
      "3 RNN Parameter Blocks (§10.5): (1) Input → Hidden (U), (2) Previous Hidden → Next Hidden (W), (3) Hidden → Output (V).",
      "Deep RNNs insert multiple MLP layers inside any of these 3 transformations.",
      "Problem: Deep hidden-to-hidden layers lengthen temporal paths, hurting optimization.",
      "Skip Connections (Fig. 10.13c): Bypass intermediate non-linear layers along the time axis, keeping shortest gradient path short.",
    ],
    fullAnswer: {
      definition:
        "Most RNNs decompose into three shallow parameter transformations (input-to-hidden, hidden-to-hidden, hidden-to-output) which can be deepened with MLP layers and stabilized using skip connections.",
      workingSteps: [
        "1. Three Parameter Transformations (§10.5): Input→Hidden, Hidden→Hidden, and Hidden→Output.",
        "2. Deepening RNNs (Fig. 10.13a–b): Stacks multiple layers within state transitions or readouts.",
        "3. Skip Connections (Fig. 10.13c): Shorten paths across time steps so gradients do not decay through extra non-linearities.",
      ],
      applicationsAndLimits: [
        "Enables deeper per-step representations without losing long-term temporal learning.",
      ],
    },
  },
  {
    id: "M4-TEACHER-FORCING",
    module: 4,
    level: "24h",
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
    whyImportant: "Direct Ch. 10 §10.2.1 & §10.2.3 (appeared in both June/July papers).",
    textbookCitation: "Textbook: Ch. 10 §10.2.1 & §10.2.3, Fig. 10.6 (p.8–17)",
    keywords: ["Teacher forcing", "output recurrence", "ground truth", "Directed Graphical Model", "Exposure bias"],
    diagramId: "teacher-forcing",
    diagramImages: [{ src: "/diagrams/m4-fig10-6-teacher.png", caption: "Textbook Fig. 10.6: Train time (Teacher Forcing) vs Test time" }],
    crashBullets: [
      "Teacher Forcing (Fig. 10.6): Feeds ground-truth target y^(t) into step t+1 during training instead of model output o^(t).",
      "Decouples time steps during training → faster, avoids unstable feedback loops.",
      "Disadvantage: Exposure bias when test-time uses own predictions o^(t).",
      "Directed Graphical Model (§10.2.3): Factorizes sequence probability P(y^(1)..y^(τ)) = ∏ P(y^(t) | y^(1..t-1)) via hidden state h^(t).",
    ],
    fullAnswer: {
      definition:
        "Teacher Forcing trains output-recurrent networks using ground-truth targets y^(t) as inputs to step t+1, while Directed Graphical Model RNNs parameterize full conditional sequence distributions.",
      workingSteps: [
        "1. Teacher Forcing (§10.2.1, Fig. 10.6): At train time, y^(t) → h^(t+1); at test time, predicted o^(t) feeds back.",
        "2. Directed Graphical Model (§10.2.3): Models joint sequence probability by chain rule over previous outputs conditioned via hidden state h^(t).",
      ],
      applicationsAndLimits: [
        "Mitigate train-test mismatch via scheduled sampling.",
      ],
    },
  },
  {
    id: "M4-RECURSIVE-VS-RNN",
    module: 4,
    level: "24h",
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
    whyImportant: "Direct Ch. 10 §10.6 question (appeared in Dec 25/Jan 26 and Jun/Jul 26).",
    textbookCitation: "Textbook: Ch. 10 §10.6, Fig. 10.14 (p.26–27)",
    keywords: ["Recursive Neural Network", "tree structure", "O(log τ)", "parse tree", "chain topology"],
    diagramImages: [{ src: "/diagrams/m4-fig10-14-recursive.png", caption: "Textbook Fig. 10.14: Recursive Neural Network tree computational graph" }],
    crashBullets: [
      "Recurrent NN uses a linear chain over time (depth O(τ)).",
      "Recursive NN (Fig. 10.14) uses a hierarchical TREE structure, applying shared weights bottom-up from children to root.",
      "Advantage: Balanced tree cuts computational depth from O(τ) down to O(log τ), aiding long-term dependencies!",
    ],
    fullAnswer: {
      definition:
        "A Recursive Neural Network generalizes a Recurrent Neural Network from a sequential chain to a hierarchical tree computational graph.",
      workingSteps: [
        "1. Tree Composition (Fig. 10.14): Child nodes merge via shared weights up to the root node.",
        "2. Depth Advantage (§10.6): Reduces path length from O(τ) to O(log τ) for balanced parse trees.",
      ],
      comparisonTable: {
        headers: ["Property", "Recurrent NN", "Recursive NN"],
        rows: [
          ["Structure", "Linear chain", "Hierarchical tree"],
          ["Depth", "O(τ)", "O(log τ)"],
          ["Use Case", "Time-series, speech", "NLP parse trees, ASTs"],
        ],
      },
      applicationsAndLimits: [
        "Requires parse tree structure upfront.",
      ],
    },
  },
  {
    id: "M5-RL-FRAMEWORK",
    module: 5,
    level: "5h",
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
    priority: "3-of-4",
    whyImportant: "Core Easy Module 5 anchor (appeared across Q9 & Q10 in 3 papers).",
    textbookCitation: "Textbook: Ch. 9 §9.1 & §9.3, Fig. 9.1 (p.1–8)",
    keywords: ["Agent", "Environment", "State s_t", "Action a_t", "Reward r_t", "Mouse-in-Maze", "delayed reward", "episode"],
    diagramId: "rl-loop",
    diagramImages: [{ src: "/diagrams/m5-fig9-1-rl-mouse.png", caption: "Textbook Fig. 9.1: Broad RL framework with Mouse-in-Maze example" }],
    crashBullets: [
      "5 Core Elements (Fig. 9.1): Agent, Environment, State s_t, Action a_t, Reward r_t (plus Policy π).",
      "Mouse-in-Maze Loop: Mouse takes action a_t (turn left) at position s_t → Environment gives reward r_t (cheese/no cheese) and transitions to s_{t+1}.",
      "Through trial-and-error episodes, value propagates backward from cheese so earlier turns earn credit.",
      "Challenges: Delayed rewards (credit assignment), Exploration vs Exploitation, safety in real environments.",
    ],
    fullAnswer: {
      definition:
        "Reinforcement Learning is experience-driven learning where an agent interacts with an environment across states and actions to maximize cumulative rewards.",
      workingSteps: [
        "1. Agent–Environment Loop (Fig. 9.1): Agent selects action a_t from state s_t; environment returns reward r_t and next state s_{t+1}.",
        "2. Mouse-in-Maze (§9.3): Each maze episode updates synaptic/value estimates so state-sensitive turns leading to cheese receive higher value.",
        "3. Video Games & Self-Driving Cars: Pixels/sensors form states, controls form actions, score/safety form rewards.",
        "4. Challenges: Delayed reward credit assignment, exploration–exploitation trade-off, and safety (§9.8).",
      ],
      applicationsAndLimits: [
        "Deep learning enables handling raw high-dimensional states like images.",
      ],
    },
  },
  {
    id: "M5-BANDITS",
    module: 5,
    level: "5h",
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
    whyImportant: "Appeared in 3/4 papers! Exact formula Ui = Qi + Ci from §9.2.3.",
    textbookCitation: "Textbook: Ch. 9 §9.2.1–9.2.3, Eq. (9.1) (p.3–5)",
    keywords: ["Multi-Armed Bandit", "Exploration vs Exploitation", "Naive strategy", "ε-greedy", "Upper Bounding", "Ui = Qi + Ci"],
    diagramId: "bandits-ucb",
    crashBullets: [
      "Stateless RL analogy: Gambler pulls k slot machines with unknown payouts to maximize total reward.",
      "Naive (§9.2.1): Pure exploration for N trials, then pure exploitation forever (fails in dynamic settings).",
      "ε-Greedy (§9.2.2): With probability (1−ε) pull best mean arm Q_i; with probability ε pull random arm.",
      "Upper Bounding (§9.2.3, Eq 9.1): Pick arm maximizing optimistic upper bound U_i = Q_i + C_i (bonus C_i rewards uncertain/under-tested arms).",
    ],
    crashFormula: "U_i = Q_i + C_i   (Expected reward Q_i + Confidence interval bonus C_i)",
    fullAnswer: {
      definition:
        "The Multi-Armed Bandit problem models stateless exploration–exploitation decisions across k actions (slot machines) with unknown reward distributions.",
      workingSteps: [
        "1. Naive Strategy (§9.2.1): Fixed exploration window followed by greedy exploitation.",
        "2. ε-Greedy (§9.2.2): Exploits highest mean Q_i with probability 1−ε and explores randomly with probability ε.",
        "3. Upper Bounding (§9.2.3): Computes U_i = Q_i + C_i where C_i scales with uncertainty/standard deviation, systematically prioritizing under-explored machines.",
      ],
      applicationsAndLimits: [
        "Used in online recommendations, A/B testing, and Monte Carlo Tree Search.",
      ],
    },
  },
  {
    id: "M5-TABLE-VS-DEEP-RL",
    module: 5,
    level: "12h",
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
    whyImportant: "Direct Ch. 9 §9.3.3 textbook section (10 marks in Dec 24 & Jun 26).",
    textbookCitation: "Textbook: Ch. 9 §9.3.3, Fig. 9.2 (p.8–10)",
    keywords: ["Table-based RL", "Deep RL", "Tic-Tac-Toe", "Chess", "Straw-Man algorithm", "value discovery", "generalization"],
    diagramImages: [
      { src: "/diagrams/m5-fig9-2-tictactoe.png", caption: "Textbook Fig. 9.2(a–b): Tic-Tac-Toe trap credit assignment" },
      { src: "/diagrams/m5-fig9-2-tic-chess.png", caption: "Textbook Fig. 9.2(c): AlphaZero vs Stockfish large state space" },
    ],
    crashBullets: [
      "Table-Based RL stores explicit Q(s, a) per state-action pair; works for Tic-Tac-Toe (~19,683 states).",
      "Fails for Chess (~10^47 states) / Go (~10^170 states) because boards are never revisited identically.",
      "Straw-Man Algorithm (§9.3.3): Replaces lookup table with a neural network predicting long-term value Q(s,a; θ) from board inputs.",
      "Deep Learning generalizes strategic patterns across unseen board positions.",
    ],
    fullAnswer: {
      definition:
        "Table-based RL memorizes exact state-action values in a lookup table, whereas Deep RL uses a neural network (introduced via the Straw-Man algorithm) to generalize across massive state spaces.",
      workingSteps: [
        "1. Tic-Tac-Toe (Fig. 9.2a–b): Small discrete state space fits in a table; ε-greedy credits clever trap moves.",
        "2. Chess (Fig. 9.2c): Combinatorial state explosion prevents tabular storage.",
        "3. Straw-Man Algorithm (§9.3.3): Feeds state representation into a neural network predicting long-term value, updated from episode outcomes.",
      ],
      comparisonTable: {
        headers: ["Dimension", "Table-Based RL", "Deep RL"],
        rows: [
          ["Storage", "Explicit Q(s, a) table", "Neural network weights θ"],
          ["State Space", "Small discrete (Tic-Tac-Toe)", "Massive / continuous (Chess, Go)"],
          ["Generalization", "None across unseen states", "High across similar patterns"],
        ],
      },
      applicationsAndLimits: [
        "Forms the foundation of DQN and AlphaZero.",
      ],
    },
  },
  {
    id: "M5-CASE-STUDIES",
    module: 5,
    level: "12h",
    topic: "Deep RL Case Studies: AlphaGo/AlphaZero, Self-Driving Cars, Facebook Chatbot",
    question: "Explain Deep RL applications & case studies: (a) AlphaGo & AlphaZero, (b) Self-Driving Cars neural architecture, (c) Facebook's Negotiation Chatbot (self-play & rewards).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(b)"], marks: 10 },
      { exam: "June / July 2025", questionNumbers: ["Q9(a)", "Q10(a)", "Q10(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(b)", "Q10(c)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant: "Appeared in 3/4 papers! All 3 case studies are in Ch. 9 §9.7 + Fig. 9.2(c).",
    textbookCitation: "Textbook: Ch. 9 §9.7, Fig. 9.2(c), 9.7, 9.10 (p.11–24)",
    keywords: ["AlphaGo", "Alpha Zero", "MCTS", "Self-driving cars", "Facebook negotiation chatbot", "self-play", "reward"],
    diagramImages: [{ src: "/diagrams/m5-fig9-10-selfdrive.png", caption: "Textbook Fig. 9.10: Self-driving car neural network architecture" }],
    crashBullets: [
      "AlphaGo & Alpha Zero (§9.7.1 & Fig 9.2c): Policy + Value networks + Monte Carlo Tree Search; Alpha Zero plays Stockfish via pure self-play.",
      "Self-Driving Cars (§9.7.4, Fig 9.10): Camera frames → CNN layers → steering/control outputs trained with safety & lane-keeping rewards.",
      "Facebook Negotiation Chatbot (§9.7.3): Closed-domain dialog trained with supervised pretraining + RL self-play maximizing negotiation item points.",
      "5 Applications (§9.7): Game playing (Go/Atari), Autonomous cars, Robotics, Negotiation chatbots, Neural Architecture Search.",
    ],
    fullAnswer: {
      definition:
        "Section 9.7 documents landmark Deep RL case studies combining deep perceptual networks with self-play and reward-driven optimization.",
      workingSteps: [
        "1. AlphaGo / Alpha Zero (§9.7.1, p.9 & p.11): Combines deep neural value/policy evaluation with tree search and self-play.",
        "2. Self-Driving Cars (§9.7.4, Fig. 9.10): Deep CNN maps front-camera images directly to steering angles trained via reward feedback.",
        "3. Facebook Negotiation Chatbot (§9.7.3, p.19–21): Two agents negotiate splitting items in self-play, learning strategic bargaining to maximize reward points.",
      ],
      applicationsAndLimits: [
        "Structure case-study answers clearly as: State → Action → Reward → Network + Self-Play.",
      ],
    },
  },
];
