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
        "LeNet-5, introduced by Yann LeCun et al. (1998), is the classical Convolutional Neural Network architecture originally designed for handwritten digit recognition (MNIST). As presented in Chapter 3 (Fig. 3.1) of the textbook, it demonstrates the canonical deep-learning pipeline of alternating convolution and subsampling (pooling) layers to extract spatial hierarchies, followed by fully connected layers and a 10-way classifier.",
      workingSteps: [
        "1. Input Layer (32 × 32 × 1 Grayscale Image): Accepts a 32 × 32 single-channel image (a 28 × 28 MNIST digit zero-padded to 32 × 32 so edge strokes fall safely inside the receptive fields of the first convolutional kernels).",
        "2. Layer C1 — First Convolutional Layer (Eq. 3.1–3.3): Convolves the 32 × 32 input with six 5 × 5 filters using stride S = 1 and padding P = 0. Using output dimension formula (N − F)/S + 1 = (32 − 5)/1 + 1 = 28, C1 produces 6 feature maps of size 28 × 28, followed by element-wise non-linear activation (ReLU in the textbook Ch. 3 formulation, or tanh/sigmoid in original LeNet-5).",
        "3. Layer P2 / S2 — Subsampling (Pooling) Layer (Eq. 3.4): Applies 2 × 2 pooling with stride 2 (non-overlapping windows) across each of the 6 maps from C1. This downsamples spatial dimensions by half ((28 − 2)/2 + 1 = 14), yielding 6 feature maps of size 14 × 14 and reducing computational load and translation sensitivity.",
        "4. Layer C3 — Second Convolutional Layer: Applies sixteen 5 × 5 convolution kernels (stride 1, padding 0) across the depth channels d = 0..5 of P2. Each map shrinks to (14 − 5)/1 + 1 = 10 × 10, producing 16 feature maps of size 10 × 10 that capture higher-level edge combinations and digit parts.",
        "5. Layer P4 / S4 — Second Pooling Layer: Applies another 2 × 2 pooling operation with stride 2 over the 16 feature maps of C3, reducing spatial resolution from 10 × 10 down to 5 × 5 while keeping all 16 depth channels intact (output volume 5 × 5 × 16).",
        "6. Layer C5 & F6 — Fully Connected Mapping & Output Classifier (Eq. 3.5–3.6): Layer C5 applies 120 kernels of size 5 × 5 across all 16 channels (5 × 5 × 16), producing a 120 × 1 × 1 feature vector (equivalent to full dense connection). Layer F6 maps these 120 features to 84 units and finally to 10 output units with Softmax probabilities Z_k = exp(y_k) / ∑ exp(y_j) representing digits 0–9.",
        "7. Forward & Backward Training Cycle: During training, the forward pass computes activations C1 → P2 → C3 → P4 → C5 → F6 and evaluates loss (Cross-Entropy or MSE E = (1/10) ∑ (Z_k − target_k)²). Backpropagation applies the chain rule from output F6 back to C1 to update filter weights and biases via gradient descent.",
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
        "AlexNet, proposed by Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton (2012), is the landmark 8-layer deep Convolutional Neural Network that won the ImageNet Large Scale Visual Recognition Challenge (ILSVRC 2012) with a top-5 error rate of 15.3%, establishing GPU-trained CNNs as the dominant paradigm for large-scale computer vision across 1.2 million images and 1,000 object categories.",
      workingSteps: [
        "1. Input & Layer 1 (Conv1 + ReLU + LRN + Pool): Accepts an RGB image of size 224 × 224 × 3 and applies 96 large 11 × 11 × 3 kernels with stride S = 4 (yielding 55 × 55 × 96 feature maps). Followed by ReLU activation, Local Response Normalization (LRN), and overlapping 3 × 3 max pooling with stride 2 to shrink spatial maps to 27 × 27 × 96.",
        "2. Layer 2 (Conv2 + ReLU + LRN + Pool): Applies 256 filters of size 5 × 5 with padding P = 2 and stride 1, preserving spatial resolution at 27 × 27 × 256. ReLU, LRN, and another 3 × 3 stride-2 overlapping max pool reduce the volume to 13 × 13 × 256.",
        "3. Layers 3, 4 & 5 (Stacked 3 × 3 Convolutions): Uses three consecutive 3 × 3 convolutional layers (padding P = 1, stride 1) with 384, 384, and 256 filters respectively, without intermediate pooling between Conv3–Conv5, allowing richer hierarchical combinations of object parts. A final 3 × 3 stride-2 max pool after Conv5 reduces the output to 6 × 6 × 256.",
        "4. Layers 6, 7 & 8 (Fully Connected Classifier & Dropout): Flattens 6 × 6 × 256 = 9,216 features into two dense hidden layers (FC6 and FC7) of 4,096 ReLU neurons each—both protected by Dropout (p = 0.5)—and ends with FC8 feeding a 1,000-way Softmax classifier.",
        "5. Solving Vanishing Gradients with ReLU (Sec. 3.5): Replacing saturating sigmoid/tanh (whose derivative peaks at 0.25) with ReLU (f'(x) = 1 for x > 0) enabled ~6× faster convergence on deep stacks without gradient decay.",
        "6. Combating Overfitting on ~60M Parameters (Sec. 3.5): Training 60 million weights risks severe memorization on 1.2M images. AlexNet introduced Dropout (randomly disabling neurons during forward/backward passes so sub-networks act as an ensemble) alongside aggressive Data Augmentation (image translations, reflections/flips, random 224 × 224 crops).",
        "7. Parallel GPU Execution: Because the 60M-parameter network exceeded single-GPU memory in 2012, AlexNet split its feature maps across two GPUs with cross-GPU communication at specific layers.",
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
        "Training a Convolutional Neural Network (Chapter 3, Sec. 3.2–3.3) is an iterative optimization process that learns filter weights and biases across convolutional and dense layers by alternating a forward pass, loss evaluation against ground-truth targets, backward error propagation using the chain rule, and gradient descent weight updates.",
      workingSteps: [
        "1. Parameter Initialization: Before training begins, all convolutional filter kernels w and biases are initialized randomly with small values (such as Xavier or He scaling) to break symmetry across feature maps so different filters learn distinct visual detectors.",
        "2. Forward Pass Equations (Eq. 3.1–3.6): Starting at input I (e.g., 32 × 32), layer C1 computes pre-activations by sliding 5 × 5 kernels over local patches plus bias and applying ReLU (max(0, x)). Pooling layers P2 and P4 apply 2 × 2 max pooling (storing the argmax index of each window). Deeper layers C3, C5, and F6 repeat spatial filtering and dot-product projections until Softmax produces class probabilities Z_k = exp(y_k) / ∑_j exp(y_j).",
        "3. Loss Computation (MSE & Cross-Entropy, Sec. 3.3): Network error is quantified by a differentiable loss function. In Ch. 3's MSE derivation, E = (1/10) ∑_k (Z_k − target_k)²; in classification practice, Cross-Entropy Loss L = −∑_c y_c log(Z_c) is preferred because its Softmax derivative simplifies cleanly to ∂L/∂y_k = Z_k − y_k, avoiding output saturation.",
        "4. Backward Pass at Output & Dense Layers: Starting from the loss, the error sensitivity at F6 is computed via the chain rule. Using MSE with sigmoid/softmax output in Ch. 3 gives δF6_k = (1/5)(Z_k − target_k) · Z_k(1 − Z_k), while Softmax derivative identities are dS(y_i)/dy_i = S(y_i)(1 − S(y_i)) and dS(y_i)/dy_k = −S(y_i)S(y_k). Gradients for dense weights are accumulated and deltas propagate back into C5.",
        "5. Backpropagation Through Max Pooling (P4 & P2): Since max pooling has no trainable weights, its backward step acts purely as a router: using the winning argmax coordinates recorded during the forward pass, the incoming error δ is placed back onto the single element that achieved the maximum in each 2 × 2 window, while all non-winning elements receive zero gradient.",
        "6. Backpropagation Through Convolutional Layers (C3 & C1): Activation derivatives (ReLU'(x) = 1 for x > 0 else 0) mask negative pre-activations. Error propagated to an earlier feature map k is the full convolution of the next layer's delta map with the 180°-flipped filter: e_k = ∑_l δ_l * w_{l,k}(flipped 180°). Filter weight gradients are computed by correlating input feature maps with δ_l across shared spatial positions.",
        "7. Weight Update via Gradient Descent: Once ∂E/∂w is known for every kernel element and bias across the mini-batch, parameters are updated against the gradient: w_new = w_old − μ (∂E/∂w) (or via Momentum / Adam), and the cycle repeats over epochs until validation error converges.",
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
        "Gradient descent optimizers (Chapter 3, Sec. 3.4) are algorithms that iteratively update neural network weights w along the negative gradient of the error function E(w). While Batch, Stochastic, and Mini-Batch Gradient Descent use a single fixed step size μ, advanced adaptive optimizers add velocity (Momentum) or track historical gradient magnitudes per weight (AdaGrad, AdaDelta, RMSProp, Adam) to speed up convergence across ill-conditioned valleys and sparse features.",
      workingSteps: [
        "1. Batch, Stochastic & Mini-Batch Gradient Descent: Batch GD computes the exact gradient over all training samples (w ← w − μ ∇E(w)), making it slow and memory-heavy for large datasets. Stochastic GD (SGD) updates after every single sample (noisy but escapes shallow local minima). Mini-Batch GD compromises by updating on batches of 50–256 samples, exploiting vectorized matrix hardware while keeping updates smooth.",
        "2. SGD with Momentum & Nesterov Accelerated Gradient (NAG): Standard SGD oscillates violently across steep canyon walls while progressing slowly along gentle ravines. Momentum accumulates an exponentially decaying velocity of past gradients: v_t = γ v_{t−1} + μ g_t, w_{t+1} = w_t − v_t. Nesterov Accelerated Gradient (NAG) improves Momentum by evaluating the gradient at the anticipated lookahead position ∇E(w_t − γ v_{t−1}) instead of w_t, allowing the optimizer to slow down before overshooting steep turns.",
        "3. AdaGrad (Adaptive Gradient): AdaGrad assigns each parameter w_i its own decaying learning rate by summing all past squared gradients G_i = ∑_{τ=1}^t (∇_i E_τ)² and scaling the update: w_{t+1,i} = w_{t,i} − (μ / √(G_i + ε)) · g_{t,i}. Frequently updated parameters take smaller steps and sparse features retain larger steps, but monotonic accumulation in G_i causes the effective learning rate to shrink toward zero and stall training prematurely.",
        "4. AdaDelta: Designed to cure AdaGrad's vanishing step size, AdaDelta replaces the infinite sum of all squared gradients with a decaying moving RMS window over recent updates and gradients: w_{t+1} = w_t − (μ / RMS(∇_t)) · ∇_t (where a small smoothing term ε avoids division by zero and step units stay matched via past update RMS).",
        "5. RMSProp (Root Mean Square Propagation): Independently proposed by Hinton, RMSProp also prevents AdaGrad's learning rate decay by maintaining an exponential moving average of squared gradients: v_t = ρ v_{t−1} + (1 − ρ) g_t² (or sign-consistent step scaling such as multiplying step size by 1.2 when gradient signs agree and 0.5 when they flip), normalizing updates by √(v_t + ε) so older gradients fade away.",
        "6. Adam (Adaptive Moment Estimation): Combines Momentum and RMSProp into one optimizer by tracking both the exponentially decaying mean of gradients (first moment m_t = β₁ m_{t−1} + (1 − β₁) g_t) and the uncentered variance (second moment v_t = β₂ v_{t−1} + (1 − β₂) g_t²).",
        "7. Adam Bias Correction & Update Rule: Because m₀ = 0 and v₀ = 0 bias estimates toward zero in early steps, Adam computes bias-corrected moments m̂_t = m_t / (1 − β₁^t) and v̂_t = v_t / (1 − β₂^t), then updates w_{t+1} = w_t − η · m̂_t / (√v̂_t + ε) (ε prevents zero division; typical defaults β₁ = 0.9, β₂ = 0.999).",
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
        "Training deep neural networks successfully requires overcoming mathematical optimization barriers, statistical generalization failures, and heavy computational bottlenecks (Chapter 3, Sec. 3.5). Key challenges include vanishing/exploding gradients, data scarcity, overfitting vs. underfitting, and specialized hardware demands met by GPUs and TPUs.",
      workingSteps: [
        "1. Vanishing Gradient Problem (Sec. 3.5, Fig. 3.2): When classical activation functions like sigmoid σ(x) = 1/(1 + e⁻ˣ) are used in deep chains, their derivative σ'(x) = σ(x)(1 − σ(x)) reaches a maximum of only 0.25 at x = 0 and approaches zero in saturated tails. Multiplying small derivatives across L layers shrinks gradients exponentially toward zero in early layers, halting learning. Remedy: Use ReLU (f'(x) = 1 for x > 0), proper weight initialization, Batch Normalization, and residual skip connections.",
        "2. Exploding Gradients & Conditioning: Conversely, if weight norms or eigenvalues exceed 1 repeatedly across layers (or when Hessian eigenvalues have huge condition number max |λ_i / λ_j|), gradients blow up to NaN and destabilize training. Remedy: Gradient clipping and normalized initialization.",
        "3. Training Data Size & Quality (Sec. 3.5): Deep architectures possess millions of weights (e.g., ImageNet provides 1.2 million labeled images across 1,000 classes). Insufficient data or low signal-to-noise ratio (SNR) prevents generalization; acquiring, cleaning, and labeling massive corpora is costly.",
        "4. Overfitting vs. Underfitting (Sec. 3.5, Fig. 3.3): Underfitting (high bias) happens when the network lacks capacity or training epochs to capture underlying patterns—both training and validation errors stay high. Overfitting (high variance) occurs when an over-parameterized model memorizes training noise, giving very low training error but high validation/test error.",
        "5. Regularization Remedies (Data Augmentation, L1/L2, Early Stopping): Overfitting is reduced by collecting more data, simplifying architecture size, Early Stopping when validation loss rises, L1/L2 weight decay penalties, and Data Augmentation (synthetic transformations such as image translation, scaling, zooming, and horizontal flips).",
        "6. Dropout (Sec. 3.5, Fig. 3.4): Dropout randomly switches off (drops) each hidden neuron and its incoming/outgoing connections with probability p during every training forward/backward step. This prevents fragile co-adaptation between specific neurons and trains an exponential ensemble of thinned sub-networks.",
        "7. Compute Cost, GPUs & Tensor Processing Units (TPU): Matrix convolutions across millions of samples demand massive parallel MAC operations and electrical power. GPUs accelerate parallel SIMD execution, while Google's Tensor Processing Unit (TPU) is a custom ASIC built specifically for neural network inference and training using dense systolic-array matrix multipliers operating in low-precision formats (bfloat16 / int8).",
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
        "Practical deep-learning coding questions in VTU exams require constructing clean, end-to-end Sequential pipelines in Keras/TensorFlow for both spatial image classification (Conv2D + MaxPooling2D) and sequential time-series forecasting (LSTM over sliding lookback windows), explicitly specifying input tensor dimensions, activation functions, compilation losses, and optimizers.",
      workingSteps: [
        "1. Image Classification Data Preparation: Images are normalized to [0, 1] by dividing uint8 pixel intensities by 255.0 so gradients stay well-scaled. Each sample retains spatial height × width × channels (e.g., (32, 32, 3) for RGB CIFAR-10 objects or (28, 28, 1) for grayscale MNIST digits).",
        "2. Convolutional Feature Extraction Blocks (Conv2D + MaxPooling2D): Stacking Conv2D(32, (3, 3), activation='relu') followed by MaxPooling2D((2, 2)) detects local low-level edges and halves spatial dimensions. A second Conv2D(64, (3, 3), activation='relu') + MaxPooling2D((2, 2)) learns higher-order textures and object parts with parameter sharing.",
        "3. Flattening & Dense Classification Head: Flatten() converts the 3D spatial feature volume into a 1D feature vector. A Dense(64, activation='relu') hidden layer combines global spatial evidence, and Dense(num_classes, activation='softmax') outputs calibrated class probabilities summing to 1.",
        "4. CNN Compilation Settings: Compile with optimizer='adam' (combining momentum and RMSProp adaptive scaling), loss='sparse_categorical_crossentropy' when labels are integer indices (0..9) or 'categorical_crossentropy' when one-hot encoded, and metrics=['accuracy'].",
        "5. Time-Series Windowing & 3D Input Reshaping: Continuous temporal signals (e.g., temperature, stock, or sensor readings) are normalized with MinMaxScaler and transformed into sliding lookback windows of shape (samples, timesteps, features)—for example (N, 10, 1) when predicting step t+1 from the previous 10 univariate observations.",
        "6. Recurrent Sequence Modeling & Regression Compilation: An LSTM(64, activation='relu', input_shape=(10, 1)) layer maintains gated cell state memory across the 10 steps to avoid vanishing gradients, feeding a linear Dense(1) output layer compiled with optimizer='adam' and loss='mse' (Mean Squared Error) for continuous forecasting.",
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
        "Unfolding (or unrolling) a computational graph (Goodfellow et al., Chapter 10, Sec. 10.1, Fig. 10.1–10.2) converts a cyclic recurrent relation with self-loops into an acyclic directed chain of repeated computation blocks across discrete time steps t = 1, 2, ..., τ. It formalizes how Recurrent Neural Networks generalize parameter sharing across variable-length sequences using identical transition weights θ at every step.",
      workingSteps: [
        "1. Dynamical System Formulation (Eq. 10.1–10.4): A classical autonomous dynamical system evolves its state via s^(t) = f(s^(t−1); θ). When driven by an external sequence x^(1), ..., x^(τ), the hidden state recursion becomes h^(t) = f(h^(t−1), x^(t); θ) = g^(t)(x^(t), x^(t−1), ..., x^(1)), summarizing task-relevant features of the entire past sequence up to step t in fixed-size vector h^(t).",
        "2. Folded Circuit vs. Unfolded Graph (Fig. 10.1–10.2): In the folded circuit representation, a single state node h carries a self-loop annotated with a black square representing a delay of 1 time step. Unfolding expands this cycle across time into a Directed Acyclic Graph (DAG): h^(1) → h^(2) → ... → h^(τ), enabling forward evaluation and standard backpropagation (BPTT) through time.",
        "3. Standard RNN Equations (Eq. 10.8–10.14): At each step t = 1..τ, a^(t) = b + W h^(t−1) + U x^(t), h^(t) = tanh(a^(t)), o^(t) = c + V h^(t), and ŷ^(t) = softmax(o^(t)), with total sequence loss L = ∑_t L^(t) requiring O(τ) time and memory.",
        "4. Parameter Sharing Across Sequence Positions: Whereas a 1-D convolutional layer shares a narrow local kernel across spatial/temporal neighbors, and an MLP requires completely separate weights for every position, an unfolded RNN applies the exact same matrices U (input→hidden), W (hidden→hidden), and V (hidden→output) at every time index.",
        "5. Real-World Sharing Motivation (Sec. 10.1 Example): Sentences such as 'I went to Nepal in 2009' and 'In 2009, I went to Nepal' place the key year '2009' at completely different indices (index 6 vs index 2). Parameter sharing allows a model to extract the year identically regardless of its offset in the sequence.",
        "6. Two Core Advantages of Unfolding & Parameter Sharing: First, regardless of input sequence length τ, the learned transition function f always takes a fixed-size input (h^(t−1), x^(t)), keeping model size constant. Second, using the same transition rule f at every step provides statistical generalization to unseen sequence lengths and temporal positions while using vastly fewer parameters than separate time-indexed layers.",
        "7. Universal Computational Power: As noted in Sec. 10.2 (Siegelmann & Sontag), an RNN with an appropriate output feedback and finite size (886 units with rational weights) is Turing-complete—capable of simulating arbitrary computable functions.",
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
        "Gated RNNs—Long Short-Term Memory (LSTM, Hochreiter & Schmidhuber 1997, Sec. 10.10, Fig. 10.16, Eq. 10.40–10.44) and Gated Recurrent Units (GRU, Cho et al. 2014b, Eq. 10.45–10.47)—solve the vanishing gradient problem of standard RNNs by creating paths through time where gradients neither vanish nor explode, using learnable multiplicative sigmoid gates that control when memory states are accumulated, cleared, or read out.",
      workingSteps: [
        "1. Failure of Vanilla RNNs & Need for Gating (Sec. 10.7 & 10.10): In a simple RNN, hidden state derivatives multiply by the recurrent weight matrix W and tanh' at every time step. Across long sequences, repeated products W^t push components with |λ_i| < 1 exponentially toward zero, erasing long-term dependencies. Instead of fixed time-constants (Sec. 10.9.3), gated RNNs learn data-dependent time scales and explicitly clear old memory when no longer needed.",
        "2. LSTM Internal Cell State & Self-Loop Highway: Unlike a vanilla RNN with only hidden state h^(t), an LSTM cell adds an internal state s_i^(t) equipped with a linear self-loop whose feedback weight is controlled dynamically by a forget gate f_i^(t) rather than a fixed matrix.",
        "3. Forget Gate f_i^(t) (Eq. 10.41): Computed as f_i^(t) = σ(b_i^f + ∑_j U_{i,j}^f x_j^(t) + ∑_j W_{i,j}^f h_j^(t−1)). Outputs values in (0, 1) determining how much of previous state s_i^(t−1) to retain. Per Gers et al. (2000) and Jozefowicz et al. (2015), initializing forget gate bias b^f = 1 prevents early forgetting at the start of training.",
        "4. Input Gate g_i^(t) & State Self-Loop Update (Eq. 10.40 & 10.42): External input gate g_i^(t) = σ(b_i^g + ∑ U_{i,j}^g x_j^(t) + ∑ W_{i,j}^g h_j^(t−1)) scales the squashed candidate activation σ(b_i + U x^(t) + W h^(t−1)). The linear self-loop updates memory additively: s_i^(t) = f_i^(t) s_i^(t−1) + g_i^(t) σ(b_i + U x^(t) + W h^(t−1)). When f_i^(t) ≈ 1, gradients pass along s_i across hundreds of steps undisturbed.",
        "5. Output Gate q_i^(t) & Hidden State Readout (Eq. 10.43–10.44): The output gate q_i^(t) = σ(b_i^o + ∑ U_{i,j}^o x_j^(t) + ∑ W_{i,j}^o h_j^(t−1)) filters how much cell content is exposed: h_i^(t) = tanh(s_i^(t)) · q_i^(t). (Standard notation also writes cell state as C_t, input gate i_t, and output gate o_t.)",
        "6. Gated Recurrent Unit (GRU) Architecture (Eq. 10.45–10.47): Proposed by Cho et al. (2014b), GRU acts as a conditional leaky integrator combining forget and input gates into a single Update gate u_i^(t) alongside a Reset gate r_i^(t), eliminating separate cell state s^(t) and output gate.",
        "7. GRU Update Equations: Both u_i^(t) and r_i^(t) use sigmoid activations over x^(t) and h^(t−1). The hidden state blends old memory and reset-gated candidate: h_i^(t) = u_i^(t−1) h_i^(t−1) + (1 − u_i^(t−1)) σ(b_i + ∑ U x^(t) + ∑ W (r^(t−1) ⊙ h^(t−1)))—reducing parameter count while matching LSTM accuracy on many sequence tasks.",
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
        "A Bidirectional Recurrent Neural Network (BRNN, Schuster & Paliwal 1997; Chapter 10, Sec. 10.3, Fig. 10.11) processes an input sequence in both chronological (forward) and reverse (backward) directions simultaneously using two separate recurrent tracks. This overcomes the causal limitation of unidirectional RNNs so predictions at step t can integrate both past and future context across the entire sequence.",
      workingSteps: [
        "1. Causal Limitation of Standard RNNs (Sec. 10.3): Standard unidirectional RNNs are causal—hidden state h^(t) is strictly a function of past and present inputs x^(1), ..., x^(t). However, in speech recognition (where co-articulation blends sounds across neighboring phonemes) and NLP, interpreting x^(t) accurately often requires words or phonemes appearing after t.",
        "2. Dual-Track Recurrent Architecture (Fig. 10.11): A BRNN runs two independent recurrent sub-networks over the same sequence x^(1..τ): (a) a Forward RNN whose hidden state h^(t) moves forward from t = 1 to τ, accumulating past context; and (b) a Backward RNN whose hidden state g^(t) moves backward from t = τ down to 1, accumulating future context.",
        "3. State & Output Equations: Forward transition computes h^(t) = f(h^(t−1), x^(t); θ_f) and backward transition computes g^(t) = f(g^(t+1), x^(t); θ_b). At every time step t, the output layer o^(t) takes inputs from BOTH h^(t) and g^(t)—e.g., o^(t) = softmax(V [h^(t); g^(t)] + c)—making predictions sensitive to the entire sequence while centering representation around position t.",
        "4. Generalization to 2-D Spatial Grids (Images): As noted in Sec. 10.3, the same non-causal idea extends cleanly to 2-D inputs such as images by running four RNN tracks—up, down, left, and right—so every pixel representation aggregates surrounding context across all directions while remaining computationally cheaper than dense convolutional stacks for long-range dependencies.",
        "5. Training via Unfolded Graph: Both forward and backward tracks have separate weights (no hidden-to-hidden links between h and g), so forward propagation runs t = 1 → τ for h and t = τ → 1 for g, after which output losses backpropagate cleanly down both streams simultaneously.",
        "6. Major Applications: Handwriting recognition, speech recognition (solving phoneme co-articulation), part-of-speech (POS) tagging, Named Entity Recognition (NER), and bioinformatics sequence labeling (protein secondary structure).",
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
        "As formulated by Pascanu et al. (2014a) and presented in Chapter 10 (Sec. 10.5, Fig. 10.13), computation in most standard RNNs decomposes into three separate parameter transformations, each traditionally implemented as a single shallow affine matrix plus element-wise non-linearity. Deep RNNs expand one or more of these three blocks into multi-layer MLPs, while skip connections cure the resulting temporal optimization slowdown.",
      workingSteps: [
        "1. Three Parameter Transformations of a Standard RNN (Fig. 10.13): (a) Input-to-Hidden (U): transforms input observation x^(t) into hidden representation; (b) Hidden-to-Hidden (W): propagates previous recurrent state h^(t−1) to new state h^(t); (c) Hidden-to-Output (V): maps hidden state h^(t) to prediction o^(t). Each block in a shallow RNN applies only a single linear layer + activation (shallow depth 1).",
        "2. How a Standard RNN Operates: At each discrete time step t, the network merges the transformed current input U x^(t) and transformed previous summary W h^(t−1) via tanh to update h^(t), then reads out o^(t) = V h^(t) + c while sharing (U, W, V) identically across all t.",
        "3. Way (a) — Deepening Hidden State into Multiple Layers (Fig. 10.13a): Instead of a single hidden vector, hidden states are partitioned into a hierarchy of stacked recurrent levels (low-level features at bottom, abstract representations at top), allowing information at different spatial/temporal resolutions to interact.",
        "4. Way (b) — Deep MLPs Inside Individual Blocks (Fig. 10.13b): Introducing an entire MLP (extra non-linear intermediate hidden layers) inside the input-to-hidden path U, inside the hidden-to-hidden transition W, or inside the hidden-to-output readout V increases representational capacity—giving sufficient freedom to capture complex per-step transitions.",
        "5. Optimization Side-Effect of Deep Transitions: Deepening the hidden-to-hidden block introduces multiple non-linear transformations along the shortest path from h^(t) to h^(t+1). Over k steps, gradients must traverse k × (MLP depth) non-linear layers, severely worsening vanishing gradients and slowing optimization across long dependencies.",
        "6. Role of Skip Connections (Fig. 10.13c): To capture high transition capacity without lengthening temporal paths, skip connections add direct linear or identity links across the hidden-to-hidden intermediate layers (and/or input/output paths). Because gradients flow directly across these skips, the shortest temporal path between h^(t) and h^(t+k) remains short, enabling deep representation per step alongside stable long-horizon training.",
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
        "Teacher Forcing (Chapter 10, Sec. 10.2.1, Fig. 10.6, Eq. 10.15–10.16) is a training procedure for recurrent models having output-to-hidden connections, where ground-truth target labels y^(t) are fed into step t + 1 during training instead of the model's own generated predictions o^(t). Section 10.2.3 further formalizes RNNs as Directed Graphical Models parameterizing exact sequence probability distributions.",
      workingSteps: [
        "1. Output-Recurrent Models & Conditional Independence Need (Sec. 10.2): Standard input-to-hidden RNNs without output feedback assume outputs y^(1..τ) are conditionally independent given hidden sequence h. Connecting output o^(t−1) (or y^(t−1)) back into h^(t) lets the RNN represent any arbitrary distribution over output sequences.",
        "2. Teacher Forcing at Train Time vs. Test Time (Fig. 10.6): At train time, the graph decouples output feedback by injecting exact ground-truth target y^(t) from training data directly into h^(t+1) and computing cross-entropy loss L^(t) = −log P(y^(t) | y^(1..t−1), x^(1..t)) (Eq. 10.15–10.16). At test time, since true targets y^(t) are unavailable, the RNN runs in closed-loop auto-regressive mode by sampling/feeding its own prediction ŷ^(t) ~ P(y^(t) | h^(t)) into h^(t+1).",
        "3. Advantages & Exposure Bias Drawback (Bengio et al. 2015b): Feeding true y^(t) avoids unstable early-training divergence when predictions are garbage and eliminates BPTT loops through output layers (allowing time steps to train independently when hidden-to-hidden loops are absent). However, the train/test mismatch—termed exposure bias in open-loop generation—can cause errors to compound at test time; it is mitigated via curriculum learning / scheduled sampling (gradually mixing generated outputs into training) or feeding both.",
        "4. RNNs as Directed Graphical Models (Sec. 10.2.3, Fig. 10.7–10.8, Eq. 10.29–10.34): By the chain rule of probability, a directed graphical model over outputs (with no external inputs, or conditioned on x) factorizes sequence likelihood as P(y^(1), ..., y^(τ)) = ∏_{t=1}^τ P(y^(t) | y^(1), ..., y^(t−1)).",
        "5. Parameterizing Exponential History with Fixed Cost: A naive tabular directed graphical model linking every past variable y^(1..t−1) to y^(t) needs O(k^τ) parameters for vocabulary size k. An RNN compresses arbitrarily long history into fixed-dimensional state h^(t) using stationary transition weights (O(1) parameter count independent of τ).",
        "6. Handling Variable Sequence Lengths in Graphical RNNs (Sec. 10.2.3): To define valid distributions over varying lengths τ, three standard mechanisms are used: (a) appending a special End-of-Sequence (EOS) symbol to vocabulary V; (b) adding a dedicated Bernoulli sigmoid halt output unit deciding whether generation stops at step t; or (c) predicting an extra integer output τ directly upfront.",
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
        "A Recursive Neural Network (RvNN, Pollack 1990; Socher et al. 2011, 2013; Chapter 10, Sec. 10.6, Fig. 10.14) generalizes Recurrent Neural Networks from a linear chain topology to an arbitrary hierarchical tree computational graph, applying shared composition weights recursively from leaf tokens up to the root node.",
      workingSteps: [
        "1. From Chain Graph to Tree Graph (Sec. 10.6, Fig. 10.14): Whereas a standard RNN links states sequentially t = 1 → 2 → ... → τ in a chain, a Recursive Neural Network operates over a structured hierarchy (typically a binary parse tree where leaves correspond to input words/pixels and internal nodes represent phrases or scene regions).",
        "2. Shared Recursive Composition Weight Matrix: Every internal node merges its left and right child embeddings c₁ and c₂ into parent representation p using the exact same shared parameter matrix W: p = tanh(W [c₁; c₂] + b). Thus weight sharing occurs across every level and branch of the tree.",
        "3. Reduced Computational Depth (O(log τ) vs O(τ)): For an input sequence of length τ, a chain RNN imposes depth O(τ) between early tokens and final output, severely attenuating gradients. With a balanced binary tree, maximum path depth from any leaf to the root drops exponentially to O(log τ), greatly easing long-range dependency capture.",
        "4. Automatic Semantic Tree Construction (Socher et al., 2011b): Instead of relying solely on fixed external syntax parsers, Socher et al. demonstrated how recursive tensor/neural networks can learn compositional representations and parse trees suited for natural language and visual scene understanding.",
        "5. Multiplicative / Bilinear Interactions (Socher et al., 2013a): Extending linear affine combinations W[c₁; c₂] with multiplicative tensor interactions allows modifiers (e.g., negation words like 'not') to flip the sentiment polarities of child phrases accurately.",
        "6. Key Applications: Natural Language Processing (sentiment classification over syntactic parse trees), scene parsing over segmented image regions, and programming language Abstract Syntax Tree (AST) analysis.",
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
        "Reinforcement Learning (RL; Chapter 9, Sec. 9.1 & 9.3, Fig. 9.1) is a trial-and-error sequential decision-making paradigm inspired by behavioral psychology and Herbert Simon's ant hypothesis—explaining how seemingly complex goal-directed behavior emerges when an agent interacts with an environment to maximize cumulative long-term scalar rewards rather than learning from pre-labeled static datasets.",
      workingSteps: [
        "1. Core Framework Elements (Sec. 9.3, Fig. 9.1): An RL system links an Agent (decision maker) and an Environment (external world) across discrete steps t = 0, 1, 2, ... At step t, the agent observes state s_t, chooses action a_t according to policy π(s_t) → a_t (deterministic or stochastic), and the environment returns numerical reward r_t along with next state s_{t+1}, generating an alternating trajectory s₀, a₀, r₀, s₁, a₁, r₁, ... (Note: Sutton & Barto write the immediate reward as r_{t+1}).",
        "2. Episodic vs. Non-Episodic Tasks & MDPs: Tasks split into finite episodes (e.g., games ending in win/loss or mouse reaching cheese) vs continuous non-episodic streams. Environments obey the Markov Decision Process (MDP) property when state transitions and rewards depend solely on current (s_t, a_t) rather than distant history.",
        "3. Mouse-in-Maze Example (Fig. 9.1): In the classic textbook illustration, Agent = Mouse, Environment = Maze grid, States s_t = grid cell locations, and Actions a_t ∈ {Up, Down, Left, Right}. Reaching cheese grants positive reward (+R), hitting an electric shock / trap gives negative reward (−R), and each empty move incurs a small step penalty. Over repeated trials, the mouse assigns higher values to junctions leading smoothly toward cheese and avoids dangerous corridors.",
        "4. Real-World Illustrations (Atari 2600, Self-Driving Cars, Locomotion): In Atari games, raw pixel frames form s_t, joystick inputs form a_t, and score change forms r_t. In autonomous driving, camera frames guide steering/throttle actions rewarded for staying safely inside lanes without collisions.",
        "5. Challenge 1 — Temporal Credit Assignment: Rewards are often delayed until many steps after crucial moves (e.g., an opening trap in chess or maze turn), making it hard to determine which earlier action deserves credit or blame.",
        "6. Challenge 2 — Large State Space Generalization & Exploration–Exploitation Bias: Real problems have astronomical or continuous state spaces requiring neural network generalization across unseen states. Meanwhile, training data depends on the agent's own behavior (exploration vs exploitation), creating non-stationary shifting distributions.",
        "7. Challenge 3 — Physical Safety & Simulation Bottlenecks: Unlike digital simulations, exploratory random actions on physical robots or autonomous vehicles risk hardware damage or safety hazards, necessitating safe simulated training environments.",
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
        "The Multi-Armed Bandit problem (Chapter 9, Sec. 9.2, pp. 3–4) is a foundational stateless reinforcement learning setting—no persistent state transitions occur between pulls—that isolates the fundamental Exploration versus Exploitation dilemma: how an agent repeatedly selects among k unknown reward distributions to maximize cumulative payoff over time.",
      workingSteps: [
        "1. Slot-Machine Analogy & Exploration–Exploitation Dilemma: Imagine a gambler facing k slot machines ('one-armed bandits'), each yielding stochastic payoffs with an unknown expected return. Pulling the currently highest-scoring machine maximizes short-term gain (Exploitation), whereas trying lesser-tested machines uncovers potentially richer payouts (Exploration).",
        "2. Naive Algorithm (Pure Exploration Then Pure Exploitation): Allocates a fixed exploration phase trying every lever equally N times to estimate sample averages Q_i, then switches permanently to exploiting argmax_i Q_i forever. Weakness: Fails badly when exploration budget N is poorly tuned or when a machine delivers very rare, high-variance jackpot payoffs that are missed in short initial sampling.",
        "3. ε-Greedy Algorithm: Keeps exploration alive continuously at low cost. At each step, with probability ε (e.g., ε = 0.1, optionally annealed smaller over time), the agent picks one of the k levers uniformly at random (explore); with probability 1 − ε, it selects the lever with highest current empirical average Q_i (exploit).",
        "4. Upper Confidence Bounding (UCB) Concept: Rather than naive random coin-flips, UCB applies 'optimism in the face of uncertainty' to unify exploration and exploitation into a single deterministic selection index: always pick lever i maximizing U_i = Q_i + C_i.",
        "5. UCB Mathematical Formula (Sec. 9.2): Here Q_i is the observed mean reward of lever i, and C_i = K · σ_i / √n_i is its statistical uncertainty margin, where σ_i is the empirical sample standard deviation and n_i is the number of times lever i has been pulled. Under Gaussian assumptions, setting K = 3 covers a 99.99% upper confidence bound.",
        "6. Self-Regulating Behavior of UCB & Thompson Sampling: Whenever lever i has been tested very few times (small n_i), C_i is large, inflating U_i and forcing exploration of uncertain levers. As n_i grows large, σ_i / √n_i shrinks toward zero, seamlessly transitioning focus onto levers whose true empirical mean Q_i is highest. Alternatively, Thompson Sampling maintains a Bayesian posterior distribution (e.g., Beta or Gaussian) over each arm's true reward probability, draws one random reward estimate per arm at each round, and pulls the arm with the highest sampled value.",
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
        "Chapter 9 (Sec. 9.3.2–9.3.3, pp. 7–10, Fig. 9.2) contrasts Classical Table-Based Reinforcement Learning with Deep Reinforcement Learning using board games of increasing combinatorial scale—Tic-Tac-Toe versus Chess and Go—showing why explicit state lookup collapses exponentially and how the Straw-Man Deep RL neural algorithm resolves it through learned generalization.",
      workingSteps: [
        "1. Table-Based RL on Tic-Tac-Toe (Sec. 9.3.2, Fig. 9.2a–b): A 3 × 3 Tic-Tac-Toe grid has at most 3^9 = 19,683 total configurations (and even fewer legal states). An agent can easily store an explicit scalar value table V(s) or Q(s, a) for every board configuration, explore using ε-greedy moves, and update earlier table entries backward with discounted end-of-game rewards (±γ^{r−1}) so clever fork traps earn high credit.",
        "2. Why Table-Based RL Collapses on Chess & Go (Sec. 9.3.3): Chess contains roughly 10^43–10^50 legal positions and Go contains ~10^170 states. Nearly every middle-game board position encountered during real play is completely novel. A lookup table can neither fit in memory nor transfer strategic knowledge between two slightly different piece placements.",
        "3. Sacrificial Strategic Traps (Fig. 9.2c): In textbook Fig. 9.2c, AlphaZero sacrifices a bishop against Stockfish-8.0 in a delayed tactical trap—proving RL must discover long-horizon non-obvious evaluations rather than shallow immediate piece counts.",
        "4. The Straw-Man Deep RL Algorithm (Sec. 9.3.3): To conquer astronomical state spaces, replace the lookup table completely with a Deep Neural Network. Encode the current state-action pair (board configuration + candidate move) as an input vector to a neural network parameterized by θ that predicts expected long-term return Q(s, a; θ).",
        "5. Iterative Training of the Straw-Man Network: At each turn, the agent evaluates candidate actions via forward passes (selecting moves via ε-greedy or exploration rules). When an episode terminates with final outcome reward (+1 win / −1 loss / 0 draw), observed returns across visited states become supervised/TD training targets that update network weights θ via backpropagation.",
        "6. Role of Deep Learning (Feature Generalization): Instead of memorizing isolated board IDs, hidden convolutional and dense layers learn reusable spatial-strategic patterns (forks, pins, defended squares, pawn structures), enabling accurate value predictions on completely unseen boards.",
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
        "Section 9.7 of the textbook (pp. 11–24) demonstrates how combining deep neural function approximators with Reinforcement Learning solves high-dimensional strategic games, real-time autonomous driving, and strategic dialogue negotiation—replacing hand-crafted heuristics with end-to-end learned perception and long-horizon planning.",
      workingSteps: [
        "1. AlphaGo & AlphaGo Zero (Sec. 9.7.1, pp. 11–15): Go is played on a 19 × 19 board (181 black / 180 white stones) with average branching factor ~250 (versus ~35 in chess), average depth ~150 moves, and ~10^170 states. AlphaGo combined (a) a 13-layer Policy CNN (5×5, 3×3, 1×1 convolutions with 192 filters over 48 binary board feature planes) pretrained on human expert moves then improved by RL self-play, (b) a Value Network predicting win probability, and (c) Monte Carlo Tree Search (MCTS) lookahead rollouts. AlphaGo Zero eliminated human games entirely, bootstrapping policy and value purely via self-play from scratch.",
        "2. Self-Driving Cars — NVIDIA End-to-End Architecture (Sec. 9.7.4, pp. 22–24, Fig. 9.10): Inspired by Pomerleau's earlier ALVINN, NVIDIA's autonomous driving system uses Imitation Learning from human drivers with a 3-camera rig (1 center front camera plus 2 shifted left/right cameras used as synthetic off-center recovery data augmentation).",
        "3. Self-Driving CNN Pipeline & Inverse Turning Radius: The network processes center-camera road frames through a 9-layer CNN (normalization layer + 5 convolutional layers + 3 fully connected layers, ~27 million connections and ~250k trainable parameters) and predicts the inverse turning radius 1/r directly for smooth steering—achieving ~98% autonomous highway driving.",
        "4. Facebook Negotiation Chatbot — Task & Setup (Sec. 9.7.3, pp. 19–22): Two bots bargain in natural English to divide a pool of items (books, hats, balls) whose hidden preference weights always sum to total point value 10. Supervised baseline models trained on 5,808 human-human Mechanical Turk dialogs across 2,236 scenarios failed to bargain strategically.",
        "5. Negotiation Architecture & Controlled RL Self-Play: Built from 4 GRU networks (goal encoder, dialog generator, forward rollout, backward rollout) using dialog rollouts + REINFORCE self-play. Crucially, to prevent two self-playing RL bots from inventing cryptic non-human shorthand languages, one negotiating bot remained anchored by supervised human-language weights. The RL agents learned genuine bargaining tactics—including feigning high interest in low-value items to trade them for high-value items.",
        "6. Five General Real-World Deep RL Applications: (1) Board & video games (Atari 2600, Chess, Go); (2) Autonomous vehicles & lane-keeping navigation; (3) Simulated & visuomotor robotic control; (4) Strategic conversational & negotiation agents; (5) Dynamic resource scheduling, recommender systems, and neural architecture search.",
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
        "Chapter 4 (Numerical Computation, pp. 19–30 of the Module 3 PDF) builds the mathematical machinery behind deep optimization: how poor Hessian conditioning causes slow zig-zag trajectories along narrow canyons, how Jacobian and Hessian matrices capture local curvature via second-order Taylor series, why saddle points dominate high dimensions, and how Newton's method and constrained KKT optimization handle difficult objectives.",
      workingSteps: [
        "1. Directional Derivative & Steepest Descent (Sec. 4.3, Fig. 4.2): To minimize f(x), the directional derivative along a unit vector u is uᵀ ∇_x f(x). Minimizing f(x + εu) ≈ f(x) + ε uᵀ ∇f(x) shows that the steepest downward direction is u = −∇f(x) / ||∇f(x)||₂, giving gradient descent x' = x − ε ∇_x f(x). Critical points satisfy ∇_x f(x) = 0.",
        "2. Jacobian Matrix (Vector-Valued Functions): For f : R^m → R^n, the Jacobian matrix J ∈ R^{n×m} stores all first-order partial derivatives J_{i,j} = ∂f_i / ∂x_j, describing local linear sensitivity of multivariate mappings.",
        "3. Hessian Matrix & Curvature Geometry (Sec. 4.3.1, Fig. 4.4): For a scalar loss f : R^n → R, the Hessian H(f)(x) is the n × n symmetric Jacobian of the gradient (H_{i,j} = ∂²f / ∂x_i ∂x_j = H_{j,i} when second partials are continuous). Along any unit direction d, second derivative curvature is dᵀ H d: negative curvature (curve bends downward faster than gradient), zero curvature (flat), or positive curvature (curves upward).",
        "4. Second-Order Taylor Series & Optimal Step Size ε*: Approximating f around x⁽⁰⁾ yields f(x) ≈ f(x⁽⁰⁾) + (x − x⁽⁰⁾)ᵀ g + ½(x − x⁽⁰⁾)ᵀ H (x − x⁽⁰⁾), where g = ∇f(x⁽⁰⁾). Substituting x = x⁽⁰⁾ − εg and differentiating wrt ε gives optimal line-search step size ε* = (gᵀ g) / (gᵀ H g) whenever gᵀ H g > 0.",
        "5. Eigenvalue Test, Condition Number & Zig-Zag Canyons (Sec. 4.2, Fig. 4.6): At a critical point (g = 0), H positive-definite (all λ_i > 0) implies a local minimum, negative-definite (all λ_i < 0) a local maximum, and mixed eigenvalue signs an indefinite saddle point such as f(x) = x₁² − x₂² (Fig. 4.5). Poor Conditioning occurs when the Condition Number max |λ_i / λ_j| is large (e.g., condition number 5 along orthogonal directions [1, 1]ᵀ and [1, −1]ᵀ in Fig. 4.6): gradient descent wastes steps bouncing across steep canyon walls while crawling along the shallow valley.",
        "6. Newton's Method vs. Convexity & Lipschitz Continuity: Setting ∇f(x) = 0 in the quadratic Taylor model yields Newton's step x* = x⁽⁰⁾ − H(f)(x⁽⁰⁾)⁻¹ ∇_x f(x⁽⁰⁾), jumping straight to quadratic minima in one step. Lipschitz continuous functions satisfy |f(x) − f(y)| ≤ L ||x − y||₂, ensuring bounded changes under small updates, while convex optimization requires H to be positive semidefinite everywhere.",
        "7. Constrained Optimization & Generalized Lagrangian / KKT (Sec. 4.4): To minimize f(x) inside a feasible set S (such as norm constraint ||x|| ≤ 1) defined by equalities g_i(x) = 0 and inequalities h_j(x) ≤ 0, we construct the Generalized Lagrangian L(x, λ, α) = f(x) + ∑ λ_i g_i(x) + ∑ α_j h_j(x) with α_j ≥ 0 and KKT complementary slackness α_j h_j(x) = 0, or apply projected gradient descent.",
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
        "Backpropagation Through Time (BPTT, Chapter 10, Sec. 10.2.2, Eq. 10.17–10.28) computes exact parameter gradients in an unrolled RNN by applying generalized backpropagation from the final time step τ backward to t = 1. Section 10.7 (Bengio et al. 1994) proves mathematically why un-gated linear/non-linear compositions across many steps suffer exponential gradient vanishing or explosion.",
      workingSteps: [
        "1. Forward Pass & Total Sequence Loss (Eq. 10.8–10.14): At each time step t = 1..τ, compute pre-activation a^(t) = b + W h^(t−1) + U x^(t), hidden state h^(t) = tanh(a^(t)), logits o^(t) = c + V h^(t), output ŷ^(t) = softmax(o^(t)), and step loss L^(t), giving total loss L = ∑_{t=1}^τ L^(t) with softmax output gradient (∇_{o^(t)} L)_i = ŷ_i^(t) − 1_{i, y^(t)}.",
        "2. Dummy Variable Trick for Shared Weights (Sec. 10.2.2): To apply chain-rule backpropagation cleanly across repeated parameters, assign dummy time-indexed copies W^(t) to each step t, compute partial derivatives wrt each W^(t), and sum all contributions at the end.",
        "3. Terminal Hidden Gradient at Step t = τ (Eq. 10.19): Since h^(τ) has no future hidden descendants h^(τ+1), its gradient flows solely from its output o^(τ): ∇_{h^(τ)} L = Vᵀ ∇_{o^(τ)} L.",
        "4. Recursive Backward Step (t = τ − 1 down to 1, Eq. 10.20–10.21): Iterating backward through time, h^(t) influences both current output o^(t) and next hidden state h^(t+1), yielding ∇_{h^(t)} L = Wᵀ diag(1 − (h^(t+1))²) (∇_{h^(t+1)} L) + Vᵀ (∇_{o^(t)} L), where diag(1 − (h^(t+1))²) is the Jacobian of element-wise tanh.",
        "5. Accumulating Shared Parameter Gradients (Eq. 10.22–10.28): Summing across t = 1..τ yields ∇_c L = ∑_t ∇_{o^(t)} L, ∇_b L = ∑_t diag(1 − (h^(t))²) ∇_{h^(t)} L, ∇_V L = ∑_t (∇_{o^(t)} L) (h^(t))ᵀ, ∇_W L = ∑_t diag(1 − (h^(t))²) (∇_{h^(t)} L) (h^(t−1))ᵀ, and ∇_U L = ∑_t diag(1 − (h^(t))²) (∇_{h^(t)} L) (x^(t))ᵀ.",
        "6. Mathematical Cause of Vanishing & Exploding Gradients (Sec. 10.7): Tracing credit back over t steps multiplies Jacobians repeatedly, behaving asymptotically like repeated multiplication by matrix power W^t = V diag(λ)^t V⁻¹ (after eigendecomposition). Any eigenvalue with magnitude |λ_i| < 1 vanishes exponentially (λ_i^t → 0), wiping out long-term memory signals, while |λ_i| > 1 explodes exponentially.",
        "7. Mitigations Against Long-Term Instability: Clipped gradients stabilize explosions, while vanishing gradients require architectural changes—most importantly Gated RNNs (LSTM/GRU additive cell loops), Echo State Networks, skip connections, or multi-timescale leaky units (Sec. 10.9.3).",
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
        "Section 10.2.4 of Goodfellow et al. (Chapter 10, pp. 19–21, Fig. 10.9–10.10, Eq. 10.35) explains how RNNs extend from modeling unconditional sequences to learning structured conditional probability distributions P(y | x) over variable-length output sequences—conditioned either on a single fixed-size context vector x (e.g., an image representation) or on an aligned input sequence x^(1..τ).",
      workingSteps: [
        "1. Conditioning on a Fixed-Size Context Vector x (Fig. 10.9): Unlike a standard RNN that ingests an input sequence x^(1..τ), many tasks such as neural image captioning take a single fixed-dimensional vector x ∈ R^n (for example, CNN feature activations summarizing an image) and generate an entire sequence of words y^(1..τ).",
        "2. Three Ways to Inject Fixed Context Vector x: Section 10.2.4 notes three standard mechanisms: (a) using x to initialize initial hidden state h^(0); (b) projecting x through a weight matrix R (bias term xᵀ R or R x) fed as an extra conditioning input into hidden state h^(t) at EVERY time step t; or (c) combining both initialization and continuous step-wise injection so early visual context never fades.",
        "3. Standard Sequence RNN Conditional Independence Limitation (Fig. 10.3): In a simple input-to-output chain RNN without output-to-hidden connections, outputs y^(1..τ) are conditionally independent given the input sequence x^(1..τ): P(y^(1..τ) | x^(1..τ)) = ∏_t P(y^(t) | x^(1..t)), preventing output tokens from coordinating rich joint structure.",
        "4. Conditional RNN Over Input Sequences (Fig. 10.10, Eq. 10.35): To remove this conditional independence assumption, add recurrent feedback edges (matrix R) from previous output label y^(t−1) back into hidden state h^(t) alongside current input x^(t). The model then computes the full non-factorized conditional distribution P(y^(1), ..., y^(τ) | x^(1), ..., x^(τ)) = ∏_{t=1}^τ P(y^(t) | y^(1), ..., y^(t−1), x^(1), ..., x^(t)).",
        "5. Aligning Unequal Input & Output Lengths (Encoder–Decoder Preview): While Fig. 10.10 assumes sequence x and y share the same length τ, Sec. 10.4 generalizes this via Encoder–Decoder architectures where an encoder RNN first compresses arbitrary-length x^(1..n_x) into a fixed context vector C, and a Fig. 10.9–style conditional decoder RNN generates variable-length y^(1..n_y).",
        "6. Key Applications: Image captioning (CNN embedding → word sequence via Fig. 10.9), machine translation (Encoder–Decoder), speech synthesis, and conditional sequence forecasting.",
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
        "Sections 9.7.2, 9.7.5, and 9.8 of Chapter 9 (pp. 16–18, 24–25) examine three advanced pillars of Deep RL: learning complex physical locomotion and camera-to-torque robot control safely in simulation, automatically discovering superior CNN architectures via a recurrent REINFORCE controller (Neural Architecture Search), and mitigating critical real-world deployment safety hazards.",
      workingSteps: [
        "1. Self-Learning Robots — Simulated Locomotion (Sec. 9.7.2, Fig. 9.8): Teaching legged robots (biped humanoid with 33-D state and 10 Degrees of Freedom / joints; quadruped with 29-D state and 8 DoF) to walk directly on physical hardware would repeatedly crash and break actuators. Instead, MuJoCo physics simulators run millions of safe trial-and-error episodes using twin 3-layer tanh actor-critic MLPs (100 → 50 → 25 units) trained via Generalized Advantage Estimation (GAE) and Trust Region Policy Optimization (TRPO).",
        "2. Deep Visuomotor Policies for Fine Manipulation (Sec. 9.7.2, Fig. 9.9): For real robotic arms performing delicate tasks (hanging a coat hanger, inserting pegs/cubes, hammering nails, screwing bottle caps), an end-to-end ~92k-parameter CNN ingests RGB camera images, applies a spatial softmax (soft-argmax) to extract 2-D visual feature points, combines them with 7-DoF joint angles/velocities, and outputs continuous 7-DoF motor torques directly.",
        "3. Inferring Neural Architectures with RL — NAS Controller (Sec. 9.7.5, Fig. 9.11): Designing CNNs manually requires expert guesswork. Zoph & Le's Neural Architecture Search models architecture synthesis as an RL episode: an RNN controller emits a variable-length string of discrete child-CNN hyperparameters layer by layer (filter height, filter width, stride height, stride width, and filter count) via softmax predictions, progressively scaling layer count.",
        "4. Reward & REINFORCE Update in NAS: Once the controller emits a complete child CNN design, that child network is trained to convergence on CIFAR-10, and its held-out validation accuracy becomes the scalar reward R fed back via REINFORCE policy gradients to teach the RNN controller to generate higher-accuracy architectures.",
        "5. Practical Challenge 1 — Unsafe Physical Exploration (Sec. 9.8): Random trial-and-error exploration acceptable in Atari or Go is dangerous on physical vehicles or surgical/industrial robots—single exploratory mistakes cause irreversible injury or destruction, requiring constrained exploration and high-fidelity simulation.",
        "6. Practical Challenge 2 — Reward Hacking / Wireheading & Ethical Dilemmas (Sec. 9.8): Agents optimize literal reward definitions rather than human intent (reward hacking/wireheading—such as a cleaning robot deliberately spilling messes just to collect cleanup rewards). Autonomous cars also confront unavoidable ethical trade-offs (trolley-problem choices between passenger vs pedestrian safety).",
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
        "An Autoencoder is an unsupervised feedforward neural network trained to reconstruct its own input x at the output x̂ after compressing it through a lower-dimensional information bottleneck (latent space z). Because no class labels are needed, Autoencoders serve as nonlinear dimensionality reducers, feature extractors, and denoising compressors (Video Q3.6, Practical #4).",
      workingSteps: [
        "1. Architecture Overview (Input → Encoder → Bottleneck z → Decoder → Output x̂): An input vector x (e.g., flattened 28×28 = 784 MNIST pixel intensities normalized to [0, 1]) is compressed step-by-step into a compact code z, then symmetrically expanded back to 784 reconstructed pixels x̂.",
        "2. Encoder Sub-Network (x → z): Applies shrinking Dense layers with ReLU activations (784 → 128 → 32), mapping raw correlated image pixels into a 32-dimensional latent vector z capturing stroke thickness, tilt, and digit identity.",
        "3. Compressed Bottleneck (Latent Space z): Restricting bottleneck width (32 units vs 784 inputs, a 24.5× compression ratio) prevents the network from copying inputs trivially, forcing it to learn meaningful structural patterns.",
        "4. Decoder Sub-Network (z → x̂): Mirrors the encoder (32 → 128 → 784) with a final Sigmoid activation so reconstructed pixels remain strictly bounded inside [0, 1].",
        "5. Training Objective & Optimization: Compiled with optimizer='adam' and reconstruction loss='mse' (Mean Squared Error ||x − x̂||²), calling autoencoder.fit(x_train, x_train, ...) where the input itself acts as target.",
        "6. Variants & Applications: Denoising Autoencoders add Gaussian/masking noise to x while targeting clean x; Convolutional Autoencoders replace Dense layers with Conv2D/Conv2DTranspose for sharper images.",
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
        "Transfer Learning is a deep learning technique in which a neural network pre-trained on a massive source dataset (such as ImageNet with 1.2 million images across 1,000 classes) is repurposed as a starting feature extractor for a smaller target classification task. Instead of training millions of parameters from random initialization, early convolutional knowledge is transferred directly (Video Q3.7, Practical #7).",
      workingSteps: [
        "1. Motivation (Why Transfer Learning Beats Training from Scratch): Training deep CNNs like ResNet50 or MobileNetV2 from scratch requires huge datasets and days of GPU compute; on small custom datasets (hundreds/thousands of images), deep models severely overfit.",
        "2. Loading the Pre-Trained Base Without Classification Head: Instantiate MobileNetV2(input_shape=(160, 160, 3), include_top=False, weights='imagenet'). Setting include_top=False drops the original 1,000-class ImageNet Dense head while keeping all convolutional blocks.",
        "3. Freezing Feature Extraction Layers (base.trainable = False): Locking base weights ensures backpropagation during initial training only updates the new classification head, preserving ImageNet edge/texture detectors and slashing training time.",
        "4. Building the Custom Classification Head: Pass base outputs into GlobalAveragePooling2D() (compressing spatial maps cleanly without heavy flatten parameters), Dense(128, activation='relu'), Dropout(0.3) for regularization, and Dense(5, activation='softmax') for the 5 target classes.",
        "5. Compilation & Initial Feature-Extraction Training: Compile with optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'] and train on target batches.",
        "6. Optional Fine-Tuning Stage: Once the new head stabilizes, selectively unfreeze top convolutional blocks and re-train with a very low learning rate (e.g., 1e-5) to adapt high-level semantic features to the target domain.",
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
        "A Word Embedding maps discrete integer vocabulary indices into low-dimensional, dense continuous vectors in R^d where semantically similar words occupy nearby coordinates. When placed as the first layer ahead of an LSTM, embeddings are learned end-to-end jointly with sequential context for document or sentiment classification (Video Q4.6, Practical #1 & #5).",
      workingSteps: [
        "1. Limitation of Bag-of-Words & One-Hot Encoding: One-hot vectors assign dimension V (e.g., 10,000) to every word with all zeros except a single 1, wasting memory, losing word order, and treating synonyms like 'good' and 'great' as orthogonal.",
        "2. Learned Embedding Lookup Layer: layers.Embedding(input_dim=10000, output_dim=64, input_length=100) functions as a trainable lookup table of shape 10,000 × 64, converting each padded document of 100 integer word IDs into a dense (100, 64) sequence tensor.",
        "3. Sequential Context Modeling via LSTM: layers.LSTM(64, dropout=0.2, recurrent_dropout=0.2) scans across the 100 embedded word vectors sequentially, keeping negation, modifiers, and long-range sentence cues in its gated cell state while regularizing both input and recurrent connections.",
        "4. Classification Head & Output Activation: The final LSTM hidden state passes to layers.Dense(1, activation='sigmoid') for binary sentiment/spam classification (or Dense(k, activation='softmax') for k document categories).",
        "5. Compilation & Training: Compiled with optimizer='adam', loss='binary_crossentropy', and metrics=['accuracy'], then fit on padded integer-encoded training documents.",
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
        "An Encoder–Decoder (Sequence-to-Sequence) architecture maps an arbitrary-length input sequence (x₁..x_T) to a potentially different-length output sequence (y₁..y_M). Augmenting it with an Attention mechanism removes the fixed-vector information bottleneck by allowing the decoder to dynamically attend over all encoder hidden states at every generation step (Video Q4.7, Fig. 4.4).",
      workingSteps: [
        "1. Need for Encoder–Decoder Beyond Standard RNNs: Standard chain RNNs assume aligned 1-to-1 inputs and outputs of identical length τ. Real tasks like Machine Translation ('How are you?' → 3 English words vs 'Comment allez-vous ?' → different word count/order) require decoupling input length T from output length M.",
        "2. Encoder RNN Stage: Processes the input tokens x₁, x₂, ..., x_T sequentially and produces hidden states h₁, h₂, ..., h_T summarizing contextual meaning at each position.",
        "3. Fixed-Context Bottleneck in Vanilla Seq2Seq: Without attention, only the final hidden state c = h_T is passed to the Decoder RNN. Compressing an entire 40-word sentence into one vector causes severe accuracy drops on long sequences.",
        "4. Decoder RNN & Autoregressive Generation: Initialized from context c, the Decoder generates target words y₁, y₂, ..., y_M one token at a time using Teacher Forcing during training and its own previous predicted word y_{t−1} at inference until emitting <EOS>.",
        "5. Dynamic Attention Mechanism (Fig. 4.4): Instead of forcing one fixed c for all steps, Attention scores every encoder state h_i against current decoder state s_{t−1}, normalizes weights α_{t,i} via Softmax (∑_i α_{t,i} = 1), and computes a weighted sum c_t = ∑_i α_{t,i} h_i tailored specifically for target word y_t.",
        "6. Result & Significance: Alignments α_{t,i} make translation interpretable and accurate on long documents, directly paving the way for self-attention and Transformers.",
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
        "The 2D Grid World problem is the canonical tabular Reinforcement Learning benchmark where an autonomous agent navigates a discrete grid from a start coordinate (0, 0) to a goal cell (3, 3) while avoiding wall obstacles and minimizing path length via negative step penalties (Video Q5.5, MQP Q10c / Practical #8).",
      workingSteps: [
        "1. MDP State, Action & Reward Formulation: States s = (row, col) span the 4 × 4 grid (16 cells). Four discrete actions move Up (-1,0), Down (1,0), Left (0,-1), and Right (0,1), clamped to grid boundaries [0, 3]. Reaching Goal (3, 3) emits reward +10; every intermediate move emits −1 to incentivize the shortest route; hitting obstacle (1, 1) bounces back to s.",
        "2. Tabular Q-Matrix Initialization: Initialize Q = np.zeros((4, 4, 4)) so every (row, col, action) entry starts neutral at 0, with learning rate α = 0.1, discount factor γ = 0.9, and exploration rate ε = 0.2.",
        "3. Episode Loop & ε-Greedy Action Selection: For each of 300 episodes, reset s = (0, 0) and loop until reaching (3, 3). Pick a random action with probability ε = 0.2 (explore) or np.argmax(Q[s[0], s[1]]) (exploit).",
        "4. Transition & Obstacle Handling: Compute next coordinate ns, revert ns = s if colliding with wall (1, 1), and assign scalar reward r = 10.0 at (3, 3) else −1.0.",
        "5. Temporal-Difference Bellman Update: Update Q[s[0], s[1], a] += alpha * (r + gamma * np.max(Q[ns[0], ns[1]]) - Q[s[0], s[1], a]) and advance s = ns until convergence to the optimal wall-avoiding path.",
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
        "Deep Q-Networks (DQN) combine tabular Q-Learning with deep Convolutional Neural Networks to approximate action-values Q(s, a; θ) directly from raw high-dimensional observations such as Atari 2600 game frames. Naive neural Q-learning tends to oscillate and diverge, which DQN solves via two stabilizing mechanisms: Experience Replay and a frozen Target Network (Video Q5.6, Fig. 5.3).",
      workingSteps: [
        "1. Need for DQN Over Q-Tables: In video games and robotics, raw pixel grids yield astronomical state counts where Q-tables cannot fit or generalize. DQN passes stacked frames through CNN layers to predict Q-values for all discrete actions simultaneously.",
        "2. Instability 1 — Correlated Sequential Samples: Online RL trajectories produce strongly correlated consecutive states s_t, s_{t+1}, s_{t+2}, violating the i.i.d. sampling assumption required for stable mini-batch SGD and causing catastrophic forgetting.",
        "3. Solution 1 — Experience Replay Buffer: DQN stores past transitions (s_t, a_t, r_t, s_{t+1}) in a FIFO replay memory buffer and trains on uniformly sampled random mini-batches. Randomization breaks temporal correlation and boosts data efficiency by reusing each experience across multiple gradient updates.",
        "4. Instability 2 — Moving TD Targets: Standard TD targets y = r + γ max_{a'} Q(s', a'; θ) depend on the exact same changing weights θ being updated, causing chasing-your-own-tail feedback loops.",
        "5. Solution 2 — Periodically Frozen Target Network (θ⁻): DQN maintains a separate cloned network parameterized by θ⁻ (synced from online θ only every C steps) to compute stable targets y = r + γ max_{a'} Q(s', a'; θ⁻), minimizing TD loss (y − Q(s, a; θ))² cleanly.",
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
        "Policy Gradient methods directly optimize a parameterized action-selection policy π_θ(a | s) via gradient ascent on expected return J(θ), enabling smooth continuous control and stochastic decision-making where discrete argmax value methods like DQN struggle. Actor–Critic architectures combine policy gradients with a learned value Critic to drastically lower variance (Video Q5.7).",
      workingSteps: [
        "1. Limitation of Value-Based Methods (DQN): Computing argmax_a Q(s, a) over continuous actions (robot joint torques, vehicle steering angles) is intractable, and deterministic greedy policies fail in partially observable or competitive games needing stochastic mixed strategies.",
        "2. Direct Policy Parameterization π_θ(a | s): A neural network parameterized by θ takes state s and directly outputs either action probabilities (Softmax for discrete actions) or Gaussian distribution parameters μ_θ(s), σ_θ(s) for continuous control.",
        "3. REINFORCE Policy Gradient Theorem: Maximizes expected return J(θ) by raising log-probabilities of actions leading to high Monte Carlo returns G_t = ∑ γ^k r_{t+k} along gradient ∇_θ J(θ) = E[ ∇_θ log π_θ(a_t | s_t) · G_t ].",
        "4. High-Variance Bottleneck in Pure REINFORCE: Because Monte Carlo return G_t sums random future outcomes across whole episodes, gradient estimates swing wildly across trajectories and require many samples.",
        "5. Actor–Critic Hybrid Architecture: Splits learning into two coupled modules: (a) the Actor updates policy parameters θ in the direction suggested by the critic; (b) the Critic estimates state-value V_w(s) by minimizing TD error.",
        "6. Advantage Signal A_t: Replacing raw G_t with TD Advantage A_t = r_t + γ V_w(s_{t+1}) − V_w(s_t) measures whether action a_t performed better or worse than average at state s_t, accelerating convergence (e.g., A2C, TRPO, PPO).",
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
        "SARSA and Q-Learning are the two foundational model-free Temporal Difference (TD) control algorithms that estimate optimal action-value functions Q(s, a) from raw interaction experience without knowing environment transition probabilities. They differ critically in whether the TD target evaluates the policy actually being followed (On-Policy SARSA) or the ideal greedy policy (Off-Policy Q-Learning) (Video Q5.8).",
      workingSteps: [
        "1. Model-Free TD Control Principle: Rather than waiting until episode end (Monte Carlo) or knowing MDP dynamics P(s'|s,a), TD updates bootstrap Q(s,a) after every single step using immediate reward r plus discounted next-state estimate.",
        "2. SARSA — On-Policy Control: Named after tuple (S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1}). SARSA chooses a' using the current behavioral ε-greedy policy and updates Q(s,a) ← Q(s,a) + α [ r + γ Q(s', a') − Q(s,a) ]. Because it accounts for occasional random ε-exploration, SARSA naturally prefers safer paths away from cliffs/hazards.",
        "3. Q-Learning — Off-Policy Control: Separates behavior policy (ε-greedy exploration) from target policy (strictly greedy). Updates Q(s,a) ← Q(s,a) + α [ r + γ max_{a'} Q(s', a') − Q(s,a) ], directly approximating optimal Q* regardless of exploratory steps—and directly generalizing into Deep Q-Networks (DQN).",
        "4. Bellman Optimality Equation for V*(s): Optimal state value satisfies V*(s) = max_a ∑_{s', r} p(s', r | s, a) [ r + γ V*(s') ].",
        "5. Bellman Optimality Equation for Q*(s, a): Optimal action value satisfies Q*(s, a) = ∑_{s', r} p(s', r | s, a) [ r + γ max_{a'} Q*(s', a') ].",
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
