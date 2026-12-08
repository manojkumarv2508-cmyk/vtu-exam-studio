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
        "LeNet-5 (Yann LeCun, 1998) is the foundational CNN architecture designed for handwritten digit recognition (MNIST), demonstrating alternating convolution and subsampling layers followed by fully connected classification.",
      workingSteps: [
        "1. Input Layer: 32 × 32 × 1 image (padded 28×28 MNIST digit).",
        "2. Layer C1 (Conv): Convolves 32×32×1 with six 5×5 filters (stride 1, padding 0) → 6 feature maps of size (32-5+1) = 28 × 28.",
        "3. Layer S2 (Subsampling/Pooling): 2×2 pooling with stride 2 halves dimensions → 6 feature maps of size 14 × 14.",
        "4. Layer C3 (Conv): Applies sixteen 5×5 filters (stride 1) → 16 feature maps of size (14-5+1) = 10 × 10.",
        "5. Layer S4 (Subsampling/Pooling): 2×2 pooling with stride 2 → 16 feature maps of size 5 × 5.",
        "6. Layer C5 & F6 & Output: 120 filters of 5×5 map 5×5×16 to 120×1×1, feeding FC layer F6 (84 units) and 10-class output.",
        "7. Training Steps: Forward pass → Cross-Entropy / MSE loss → Backpropagation of gradients → Weight update via SGD.",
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
        "Applications: Postal ZIP-code / bank cheque digit reading (LeNet-5) vs large-scale ImageNet recognition (AlexNet).",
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
    crashBullets: [
      "8 learned layers: 5 Convolutional layers + 3 Fully Connected layers + 1000-way Softmax.",
      "Input: 224×224×3 RGB image (split across 2 GPUs in the original 2012 GTX 580 paper).",
      "Conv1: 96 filters of 11×11 (stride 4) → 55×55×96 → MaxPool → Conv2 (256, 5×5) → Conv3 (384, 3×3) → Conv4 (384, 3×3) → Conv5 (256, 3×3).",
      "4 Key Innovations: (1) ReLU activation; (2) Dropout (p=0.5) in FC layers; (3) Overlapping Max Pooling; (4) Local Response Normalization (LRN) + Data Augmentation.",
    ],
    fullAnswer: {
      definition:
        "AlexNet (Krizhevsky, Sutskever, Hinton, 2012) sparked the modern deep learning revolution by winning ILSVRC 2012 with a 15.3% top-5 error rate using an 8-layer GPU-trained CNN.",
      workingSteps: [
        "1. Conv1: Input 224×224×3 → 96 kernels of 11×11, stride 4 → 55×55×96, followed by ReLU, LRN, and 3×3 stride-2 overlapping max pool (27×27×96).",
        "2. Conv2: 256 kernels of 5×5 (pad 2) → 27×27×256 → ReLU + LRN + max pool (13×13×256).",
        "3. Conv3 & Conv4 & Conv5: 384, 384, and 256 kernels of 3×3 (pad 1) extracting rich semantic object parts → final max pool yields 6×6×256.",
        "4. FC6, FC7, Output: Flattened 9216 → FC 4096 (Dropout 0.5) → FC 4096 (Dropout 0.5) → 1000-way Softmax.",
        "5. Key Features: ReLU accelerated training ~6× over tanh; Dropout and image flips/crops combated overfitting on 60M parameters.",
      ],
      applicationsAndLimits: [
        "Historical impact: Proved deep CNNs trained on GPUs vastly outperform hand-engineered vision descriptors.",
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
    ],
    crashFormula: "δ^(l) = ((W^(l+1))ᵀ δ^(l+1)) ⊙ f'(z^(l))  ;  W ← W − η ∂L/∂W",
    fullAnswer: {
      definition:
        "Training a CNN iteratively adjusts filter kernels and fully connected weights using forward inference, a differentiable loss function, and backpropagation via the multivariable chain rule.",
      workingSteps: [
        "1. Initialization: Initialize filters randomly (He initialization for ReLU) to break symmetry.",
        "2. Forward Pass: Compute Z^(l) = X^(l-1) * K^(l) + b^(l), apply activation A^(l) = f(Z^(l)), pool, flatten, and compute Softmax probabilities ŷ.",
        "3. Loss Computation: For Cross-Entropy, L = −∑_c y_c log(ŷ_c). Output error gradient is simply δ^(L) = ŷ − y.",
        "4. Backward Pass (FC & Conv): Propagate δ backwards using chain rule. For convolution layers, ∂L/∂K^(l) = X^(l-1) * δ^(l) and ∂L/∂X^(l-1) = δ^(l) *_{full} rot180(K^(l)).",
        "5. Pooling Backward Pass: Max pooling stores argmax indices during forward pass and routes δ only to those winning positions (0 elsewhere).",
        "6. Parameter Update: Update K ← K − η ∂L/∂K using SGD, Momentum, or Adam.",
      ],
      applicationsAndLimits: [
        "Requires mini-batches and normalization (BatchNorm) for stable deep gradient flow.",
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
      "Momentum: Accumulates exponentially decaying velocity v_t = γ v_{t-1} + η ∇_t to damp oscillations and speed through flat ravines.",
      "AdaGrad: Scales learning rate inversely by √(sum of all past squared gradients); good for sparse features, but learning rate decays to zero.",
      "AdaDelta: Fixes AdaGrad's decaying learning rate by averaging only a fixed window / RMS of recent gradients: w_{t+1} = w_t - (μ / RMS(∇_t)) · ∇_t.",
      "RMSProp: Uses exponentially decaying moving average of squared gradients E[g²]_t = 0.9 E[g²]_{t-1} + 0.1 g_t².",
      "Adam (Adaptive Moment Estimation): Combines Momentum (1st moment m_t) + RMSProp (2nd moment v_t) with bias correction.",
    ],
    crashFormula: "m_t = β₁m_{t-1}+(1−β₁)g_t ;  v_t = β₂v_{t-1}+(1−β₂)g_t² ;  θ_{t+1} = θ_t − η m̂_t / (√v̂_t + ε)",
    fullAnswer: {
      definition:
        "Advanced gradient-descent optimizers improve upon vanilla SGD by adding velocity (momentum) or per-parameter adaptive learning rates computed from historical gradient statistics.",
      workingSteps: [
        "1. SGD with Momentum: v_t = γ v_{t-1} + η g_t; w_{t+1} = w_t - v_t. Accelerates consistent directions and dampens zig-zag oscillations.",
        "2. AdaGrad: Accumulates G_t = ∑_{τ=1}^t g_τ² and divides η by √(G_t + ε). Sparse parameters get larger updates, but monotonic accumulation eventually freezes learning.",
        "3. AdaDelta: Overcomes AdaGrad's decaying learning rate by tracking a running RMS average of past gradients (and parameter updates) over a fixed window: w_{t+1} = w_t - (μ / RMS(∇_t)) · ∇_t.",
        "4. RMSProp: Maintains an exponential moving average of squared gradients so distant history fades: v_t = ρ v_{t-1} + (1 - ρ) g_t².",
        "5. Adam: Tracks both first moment m_t = β₁ m_{t-1} + (1 - β₁) g_t (mean) and second moment v_t = β₂ v_{t-1} + (1 - β₂) g_t² (uncentered variance), bias-corrects m̂_t = m_t/(1-β₁^t), v̂_t = v_t/(1-β₂^t), and updates w_{t+1} = w_t - η m̂_t / (√v̂_t + ε).",
      ],
      applicationsAndLimits: [
        "Adam (default β₁=0.9, β₂=0.999) is the go-to optimizer for CNNs, RNNs, and Transformers.",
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
        "Training deep networks involves balancing model capacity, gradient stability, regularization, and specialized hardware acceleration.",
      workingSteps: [
        "1. Vanishing & Exploding Gradients: Early layers receive exponentially tiny (or huge) gradients during backprop. Mitigation: ReLU, He initialization, BatchNorm, gradient clipping, skip connections.",
        "2. Overfitting: High variance; network memorizes training noise. Remedies: Data Augmentation, L1/L2 Weight Decay, Early Stopping, and Dropout.",
        "3. Underfitting: High bias; insufficient model depth or training epochs fails to fit training patterns.",
        "4. Dropout: Regularization technique that randomly drops units with probability p per forward/backward pass, acting like an ensemble of sub-networks.",
        "5. Tensor Processing Unit (TPU): Custom ASIC built by Google specifically for high-throughput, low-precision (bfloat16/int8) systolic-array matrix multiplication in neural networks.",
        "6. Additional Challenges: Huge labeled data requirements, hyperparameter tuning cost, and hardware memory limits.",
      ],
      applicationsAndLimits: [
        "At test time, Dropout is disabled and weights are scaled by keep probability (or inverted dropout scales during training).",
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
        "Practical VTU coding questions expect a clean, syntactically valid Keras/TensorFlow pipeline showing data shape, model layers, compile loss/optimizer, and fit call.",
      workingSteps: [
        "1. CNN Image Classification: Stack Conv2D + MaxPooling2D blocks to extract spatial features, Flatten, and classify with Dense + Softmax.",
        "2. LSTM Time-Series Forecasting: Prepare sliding window sequences of shape (batch, lookback_steps, features), feed through an LSTM layer, and output a linear Dense(1) prediction trained with MSE.",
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
        "Remember to normalize image pixels (/ 255.0) and scale time-series values (MinMaxScaler) before fitting.",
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
    crashBullets: [
      "Recurrence equation: h^(t) = f(h^(t-1), x^(t); θ) = tanh(W h^(t-1) + U x^(t) + b).",
      "Unfolding expands the cyclic folded loop across time steps t = 1, 2, ..., τ into a directed acyclic computational graph (DAG).",
      "Every time step shares the EXACT same weight matrices (U, W, V) — this is parameter sharing across time.",
      "2 Major Advantages: (1) Fixed-size model handles arbitrary variable-length sequences; (2) Enables generalization to unseen sequence lengths & reduces parameter count drastically.",
    ],
    crashFormula: "h^(t) = tanh(W h^(t−1) + U x^(t) + b)  ;  ŷ^(t) = softmax(V h^(t) + c)",
    fullAnswer: {
      definition:
        "Unfolding (or unrolling) a computational graph converts a cyclic recurrent relation h^(t) = f(h^(t-1), x^(t); θ) into a repetitive, acyclic chain of computational nodes across discrete time steps t = 1 ... τ sharing identical parameters θ.",
      workingSteps: [
        "1. Dynamical System Formulation: A recurrent hidden state evolves as s^(t) = f(s^(t-1); θ), or with external input x^(t) as h^(t) = f(h^(t-1), x^(t); θ).",
        "2. Folded vs Unfolded Graph: Folded form shows a single node h with a self-loop of delay 1. Unfolded form draws separate nodes h^(1), h^(2), ..., h^(τ) connected forward in time, making Backpropagation Through Time (BPTT) straightforward.",
        "3. Parameter Sharing: Unlike a traditional MLP that needs distinct weights per input position, the unfolded RNN reuses the exact same matrices U (input→hidden), W (hidden→hidden), and V (hidden→output) at every step t.",
        "4. Advantage 1 (Constant Model Size): Input size to the learned transition function f stays fixed regardless of sequence length.",
        "5. Advantage 2 (Statistical Generalization Across Time): The same transition rules can generalize to sequence lengths never seen during training while requiring far fewer parameters.",
      ],
      applicationsAndLimits: [
        "Example: Predicting the next word in a sentence of 5 words vs 50 words using the exact same shared transition weights.",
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
        "Gated RNNs—Long Short-Term Memory (LSTM) and Gated Recurrent Units (GRU)—augment recurrent networks with learnable multiplicative gates that regulate when information is stored, retained, or forgotten over long time spans.",
      workingSteps: [
        "1. Why Vanilla RNNs Fail: Backpropagating through τ steps multiplies gradients by W^τ; eigenvalues < 1 vanish exponentially, erasing long-range context.",
        "2. LSTM Forget Gate: f_t = σ(b_f + U_f x_t + W_f h_{t-1}) outputs [0,1] to keep or erase prior cell state C_{t-1}.",
        "3. LSTM Input Gate & Candidate: i_t = σ(b_i + U_i x_t + W_i h_{t-1}), C̃_t = tanh(b_c + U_c x_t + W_c h_{t-1}).",
        "4. LSTM Cell State Update (Additive Highway): C_t = f_t ⊙ C_{t-1} + i_t ⊙ C̃_t. Because C_{t-1} → C_t uses additive gating rather than repeated tanh/matrix squashing, gradients flow unimpeded across hundreds of steps when f_t ≈ 1.",
        "5. LSTM Output Gate: o_t = σ(b_o + U_o x_t + W_o h_{t-1}); h_t = o_t ⊙ tanh(C_t).",
        "6. GRU (Cho et al., 2014): Uses only two gates—Reset gate r_t (controls how much past state to ignore when computing candidate) and Update gate z_t (simultaneously acts as forget + input gate): h_t = (1 - z_t) ⊙ h_{t-1} + z_t ⊙ h̃_t.",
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
        "Applications: Machine translation, speech recognition, time-series forecasting, captioning.",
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
    crashBullets: [
      "Causal (standard) RNNs compute output y_t using ONLY past & present inputs x_1..x_t, ignoring future context x_{t+1}..x_T.",
      "BRNN runs two independent recurrent layers: a Forward RNN (h^(t) from t=1→T) and a Backward RNN (g^(t) from t=T→1).",
      "Output at time t combines both states: ŷ^(t) = softmax(V [h^(t); g^(t)] + c).",
      "Effective applications: POS tagging, Named Entity Recognition (NER), speech recognition, bioinformatics (protein secondary structure), handwriting recognition.",
      "Limitation: Needs the entire input sequence upfront (not suitable for strict real-time streaming without windowing).",
    ],
    fullAnswer: {
      definition:
        "A Bidirectional Recurrent Neural Network (BRNN) combines an RNN that moves forward through time from the start of a sequence with a second RNN that moves backward from the end of the sequence, enabling predictions at time t to depend on both past and future context.",
      workingSteps: [
        "1. Limitation of Causal RNNs: Standard RNNs are causal—state h^(t) captures only x^(1)...x^(t). In language or speech, disambiguating a word at t often depends on words appearing after t.",
        "2. Dual-State Architecture: Forward hidden state h^(t) = f(h^(t-1), x^(t)) processes t = 1...τ; Backward hidden state g^(t) = f(g^(t+1), x^(t)) processes t = τ...1.",
        "3. Output Computation: The output unit o^(t) receives concatenated/summed information from both h^(t) and g^(t), giving a full-sequence contextual representation centered at t.",
        "4. Effective Applications: Speech recognition, handwriting recognition, NLP sequence labeling (POS tagging, NER), and bioinformatics sequence annotation.",
      ],
      applicationsAndLimits: [
        "Limitation: Cannot emit predictions until the whole sequence (or future lookahead window) is available.",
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
      "Role of Skip Connections: Bypass intermediate non-linear layers along the time path, keeping shortest gradient path length O(1) across time steps!",
    ],
    fullAnswer: {
      definition:
        "According to Goodfellow et al. (Section 10.5), computation in most RNNs decomposes into three parameter transformation blocks—each traditionally a single shallow affine + activation layer—which can be deepened to increase representational power.",
      workingSteps: [
        "1. Three Parameter Transformations: (a) Input-to-Hidden (U): maps x^(t) to hidden state; (b) Hidden-to-Hidden (W): carries recurrent state h^(t-1) → h^(t); (c) Hidden-to-Output (V): maps h^(t) to output o^(t).",
        "2. Making RNNs Deep: Multiple MLP layers can be stacked inside the input-to-hidden block, between stacked recurrent hidden layers, or in the hidden-to-output readout.",
        "3. Optimization Bottleneck: Deepening the hidden-to-hidden transition increases the number of non-linear layers separating h^(t) from h^(t+1), slowing optimization and hurting long-term dependencies.",
        "4. Role of Skip Connections: Adding direct skip links in the hidden-to-hidden (or input/output) path restores short paths through time so gradients propagate without excessive compounding.",
      ],
      applicationsAndLimits: [
        "Balances high representational capacity per step with stable temporal gradient flow.",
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
        "Teacher Forcing is a training procedure for recurrent models with output-to-hidden or output-to-next-input connections, where true training targets y^(t) are fed into step t+1 during training rather than the model's generated outputs o^(t).",
      workingSteps: [
        "1. Train-Time vs Test-Time Graph: During training, connections go from ground-truth y^(t) → h^(t+1) (teacher forcing). At test time, since y^(t) is unknown, predicted sample ŷ^(t) ~ P(y^(t) | h^(t)) is fed back into h^(t+1).",
        "2. Why Teacher Forcing Helps: Prevents unstable feedback loops early in training when model predictions are poor, and avoids Backpropagation Through Time across output feedback.",
        "3. Exposure Bias & Scheduled Sampling: Mismatch between training (clean y^(t)) and inference (noisy ŷ^(t)) can be mitigated by occasionally feeding model predictions during training.",
        "4. RNNs as Directed Graphical Models: An RNN models P(y^(1), ..., y^(τ) | x^(1), ..., x^(τ)) by factorizing it as ∏_t P(y^(t) | y^(1..t-1), x^(1..t)) using fixed-dimensional state h^(t) and maximizing log-likelihood (cross-entropy).",
      ],
      applicationsAndLimits: [
        "Widely used in seq2seq machine translation, text generation, and speech synthesis.",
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
        "A Recursive Neural Network (RvNN) generalizes a Recurrent Neural Network from a linear chain structure to an arbitrary hierarchical tree computational graph, applying shared composition weights at each internal tree node.",
      workingSteps: [
        "1. Recursive Computation: Given child representations c_1 and c_2, parent node representation is p = tanh(W [c_1; c_2] + b), recursively climbing from leaves to root.",
        "2. Tree Depth Advantage: For sequence length τ, an RNN has depth O(τ), whereas a balanced tree has depth O(log τ), alleviating long-term dependency loss.",
        "3. Applications: Natural language parse-tree sentiment analysis, program AST analysis, scene parsing.",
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
        "Limitation of RvNN: Needs a tree structure/parser upfront and harder to batch efficiently on GPUs.",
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
    crashBullets: [
      "5 Core Components: Agent (learner), Environment (world), State (s_t), Action (a_t), Scalar Reward (r_t), and Policy π(s) → a.",
      "Loop: At step t, agent observes state s_t → picks action a_t → environment transitions to s_{t+1} and returns reward r_t.",
      "Mouse-in-Maze: Agent = Mouse; Environment = Maze; States = grid cells; Actions = {Up, Down, Left, Right}; Rewards = +10 cheese, -5 trap/electric shock, -0.1 step penalty.",
      "Through repeated episodes of trial and error, the mouse propagates value back from the cheese goal to earlier maze turns.",
      "Challenges: Delayed rewards (credit assignment), Exploration vs Exploitation dilemma, non-stationary state distributions, safety.",
    ],
    fullAnswer: {
      definition:
        "Reinforcement Learning (RL) is an experience-driven learning paradigm where an agent learns a sequential decision-making policy by interacting with an environment via trial and error to maximize cumulative long-term reward.",
      workingSteps: [
        "1. Agent–Environment Loop: At discrete step t, agent observes state s_t, executes action a_t according to policy π, and environment emits reward r_t and next state s_{t+1}.",
        "2. Rewards & Policies: A policy π(a|s) maps states to actions; the objective is maximizing expected discounted return G_t = ∑ γ^k r_{t+k}.",
        "3. Mouse-in-Maze Illustration: Mouse starts at entrance s_0. Turning left at a junction (a_t) moves to s_{t+1}. Hitting a dead end or trap gives negative reward; reaching cheese ends the episode with positive reward (+R). Over episodes, value estimates Q(s, a) propagate backward from the cheese cell so the mouse learns the optimal shortest safe path.",
        "4. Video Games & Self-Driving Cars: In games, pixels are states, joystick moves are actions, score delta is reward; in self-driving cars, camera/LiDAR frames are states, steering/throttle are actions, staying in lane without collision earns reward.",
        "5. Major Challenges: Credit assignment over delayed rewards, exploration-exploitation trade-off, huge continuous state spaces, and real-world safety constraints.",
      ],
      applicationsAndLimits: [
        "Significance in DL: Deep neural networks act as function approximators for value functions or policies in high-dimensional sensory spaces.",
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
    ],
    crashFormula: "U_i = Q_i + C_i   (Expected reward Q_i + Confidence bound bonus C_i)",
    fullAnswer: {
      definition:
        "The Multi-Armed Bandit problem is a stateless reinforcement learning formulation modeling the exploration–exploitation trade-off: an agent repeatedly selects among k actions (slot machine levers) with unknown payoff distributions to maximize cumulative reward.",
      workingSteps: [
        "1. Example: A user choosing between k ad creatives or k slot machines where each lever i gives stochastic reward with unknown true mean μ_i.",
        "2. Naive Strategy: Splits horizon into an initial pure-exploration phase (trying each lever equally) followed by pure exploitation of the empirically best lever Q_i. Weak in dynamic environments or high variance.",
        "3. ε-Greedy Strategy: Balances exploration continuously—with probability 1 − ε selects argmax_i Q_i (exploit), and with probability ε selects a random lever uniformly (explore). Decaying ε over time improves asymptotic return.",
        "4. Upper Bounding Methods (UCB): Instead of ranking by sample mean Q_i alone, computes an optimistic statistical upper bound U_i = Q_i + C_i, where C_i is proportional to the standard deviation / uncertainty (decreases as pull count n_i grows). Rarely tested levers get high C_i, forcing smart targeted exploration.",
      ],
      applicationsAndLimits: [
        "Used in online A/B testing, ad placement, recommender systems, and Monte Carlo Tree Search (AlphaGo).",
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
        "Traditional table-based RL stores explicit scalar values for every visited (state, action) pair, whereas Deep RL replaces the lookup table with a deep neural network function approximator capable of generalizing to massive state spaces.",
      workingSteps: [
        "1. Tic-Tac-Toe (Table-Based Works): Small 3×3 board (~19,683 raw states, even fewer reachable). An ε-greedy tabular agent plays episodes and credits clever trap moves by updating the exact table entry.",
        "2. Chess / Go (Table-Based Fails): Combinatorial explosion (~10^47 chess states). Almost every mid-game board is seen once in history, so a lookup table can neither store nor generalize values.",
        "3. Straw-Man Deep RL Algorithm (Textbook 9.3.3): Feeds state representation (and action) into a neural network to predict expected long-term value Q(s, a; θ). As episodes finish, rewards update θ via backpropagation so visually/structurally similar boards share learned strategic value.",
        "4. Role of Deep Learning: Extracts hierarchical spatial/strategic board features automatically, enabling generalizable value discovery.",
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
        "Forms the conceptual bridge to DQN, Policy Gradients, and AlphaGo.",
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
        "Section 9.7 of the textbook highlights landmark real-world Deep RL deployments where deep neural networks perceive complex environments and optimize long-horizon strategic rewards via self-play or simulation.",
      workingSteps: [
        "1. AlphaGo & AlphaZero: Go has ~10^170 states. AlphaGo combined a supervised+RL Policy Network (suggests promising moves), a Value Network (predicts win probability), and Monte Carlo Tree Search (MCTS) lookahead. AlphaZero removed all human game data, learning Chess, Shogi, and Go purely from self-play.",
        "2. Self-Driving Cars: Sensory CNNs encode road lanes, pedestrians, and vehicles into a state embedding; RL policy/value heads choose continuous steering/acceleration actions, trained in high-fidelity simulators with safety/comfort rewards.",
        "3. Facebook Negotiation Chatbot: Closed-domain dialog system trained first on human-human negotiations, then fine-tuned with RL self-play where two bots negotiated dividing pools of items with hidden preference weights—rewarded for points won + deal agreement.",
        "4. Five Major Deep RL Applications: Game AI (Atari/Go), Autonomous Vehicles, Robotic Manipulation, Dialog/Negotiation Systems, and Healthcare/Cloud Resource Scheduling.",
      ],
      applicationsAndLimits: [
        "Exam tip: Pick the specific case study asked (AlphaGo, Self-Driving, or Negotiation Chatbot) and structure as State → Action → Reward → Network + Self-Play/MCTS.",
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
        "Chapter 4 (pp. 19–30 of Module 3 PDF) presents numerical computation foundations for deep optimization: sensitivity to step sizes (poor conditioning), second-order curvature geometry (Jacobian/Hessian), and constrained Lagrange/KKT optimization.",
      workingSteps: [
        "1. Gradient-Based Optimization & Line Search (pp. 19–23): Directional derivative along unit direction u is u^T ∇f(x). Moving along −∇f(x) minimizes first-order Taylor change f(x − ε∇f). Step size ε is set small, via exact line search, or adaptive rules.",
        "2. Poor Conditioning (pp. 19, 25–28): Along an eigenvector d of Hessian H, directional curvature is λ = d^T H d. When λ_max ≫ λ_min (ill-conditioned valley), GD oscillates across steep directions before crawling toward the minimum.",
        "3. Jacobian & Hessian Matrices (pp. 23–26): For f: R^m → R^n, Jacobian J ∈ R^{n×m}. For scalar loss f: R^n → R, Hessian H is the Jacobian of ∇f, enabling 2nd-order Taylor approximation f(x) ≈ f(x₀) + (x−x₀)^T g + ½(x−x₀)^T H (x−x₀).",
        "4. Critical Points & Saddle Geometry (Fig. 4.2, Fig. 4.5, pp. 21, 27): Positive-definite H gives local minimum; negative-definite gives local maximum; indefinite H gives saddle points (common in high dimensions).",
        "5. Constrained Optimization & Lipschitz Continuity (p. 30): Norm-ball regularization restricts θ to a convex set S via projection or Lagrange multipliers + Karush–Kuhn–Tucker (KKT) conditions.",
      ],
      applicationsAndLimits: [
        "Directly explains why second-order Newton methods scale O(n³) while deep nets approximate curvature cheaply using Adam/RMSProp.",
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
        "Backpropagation Through Time (BPTT, Sec. 10.2.2) computes exact gradients for RNNs by applying generalized back-propagation to the unrolled computational graph across time, while Section 10.7 explains why simple RNNs fail across long horizons.",
      workingSteps: [
        "1. Forward Equations: At each step t, a^(t) = b + W h^(t-1) + U x^(t), h^(t) = tanh(a^(t)), o^(t) = c + V h^(t), ŷ^(t) = softmax(o^(t)), total loss L = Σ_t L^(t).",
        "2. Backward Hidden Recursion (t = τ → 1): Starting at final step τ where ∇_{h^(τ)} L = V^T ∇_{o^(τ)} L, propagate backward via chain rule adding current output gradient and next step's hidden gradient through diag(1 − (h^(t+1))²) W^T.",
        "3. Parameter Accumulators: Sum gradients over all t=1..τ for shared weights U, W, V and biases b, c.",
        "4. Eigenvalue Decay / Explosion (pp. 27–28): Because ∂h^(t)/∂h^(1) multiplies Jacobian factors at every step, ignoring nonlinearity yields W^(t−1). If |λ_i| < 1, long-range gradient signals shrink exponentially to 0 (vanishing gradient, preventing distant memory); if |λ_i| > 1, training destabilizes (exploding gradient, fixed via gradient clipping).",
      ],
      applicationsAndLimits: [
        "Directly motivates gated architectures (LSTM/GRU constant error carousel) and Echo State Networks / skip connections.",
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
        "Section 10.2.4 generalizes RNNs from mapping fixed inputs to modeling rich conditional probability distributions over output sequences conditioned either on a single context vector x or an aligned input sequence x^(1..τ).",
      workingSteps: [
        "1. Conditioning on a Single Vector x (p. 20): A fixed-length vector x ∈ R^n can condition an RNN by (a) setting initial hidden state h^(0), (b) feeding a weight-matrix projection R^T x as an extra bias into every time step t, or (c) combining both.",
        "2. Removing Conditional Independence (p. 21, Fig. 10.10): Adding recurrent connections R from previous output target y^(t−1) back into hidden state h^(t) enables modeling dependencies among consecutive y^(t) values—rather than assuming P(y|x) factors independently.",
        "3. Encoder–Decoder Preview: For variable-length input/output pairs of unequal length (translation), an encoder RNN summarizes x into context vector C, and a conditional decoder RNN generates y token by token.",
      ],
      applicationsAndLimits: [
        "Core mathematical bridge between plain RNNs and sequence-to-sequence / image captioning models.",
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
        "Sections 9.7.2, 9.7.5, and 9.8 of Chapter 9 cover robotics locomotion/visuomotor policies, RL-based automated Neural Architecture Search (NAS), and safety bottlenecks when deploying trial-and-error agents in real-world systems.",
      workingSteps: [
        "1. Self-Learning Robots (pp. 16–18): High-dimensional continuous action spaces (torques on humanoid/quadruped joints) make physical exploration costly and dangerous, so physics simulators train initial policies safely. Visuomotor control feeds camera images through CNN spatial-feature-point extractors + motor state into policy networks for fine manipulation.",
        "2. Inferring Neural Architectures with RL (p. 24, Fig. 9.11): An RNN controller predicts discrete hyperparameter tokens (number of filters, filter width/height, stride width/height) layer by layer. Each generated 'child' CNN is trained to convergence on CIFAR-10, and its validation accuracy becomes the scalar reward R used by REINFORCE to update controller weights.",
        "3. Practical Challenges Associated with Safety (p. 25): Unlike Atari or Go where trial-and-error errors cost zero real harm, physical autonomous vehicles and robots face irreversible crash risks during exploration, sparse safety boundaries, and ethical decision dilemmas during unavoidable accidents.",
      ],
      applicationsAndLimits: [
        "Complements AlphaGo & Self-Driving Cars to complete all 5 Module 5 textbook case studies + safety section.",
      ],
    },
  },
];
