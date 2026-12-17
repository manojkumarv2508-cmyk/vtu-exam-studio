import { QuestionItem } from "@/types/study";

// All 50 verbatim questions & detailed model answers from BAI701_Deep_Learning_Model_Answers.pdf,
// cross-verified against the 5 existing textbook PDFs, 4 VTU past papers, and diagrams.
export const MODEL_ANSWERS_50: QuestionItem[] = [
  {
    "id": "PDF-Q1",
    "module": 1,
    "topic": "Q1. Explain the different types of machine learning - Supervised, Unsupervised, Semi-supervised, and Reinforcement Learning - with examples for each.",
    "question": "Q1. Explain the different types of machine learning - Supervised, Unsupervised, Semi-supervised, and Reinforcement Learning - with examples for each.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.2(a)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q1 (pp.5–6) · Asked in 4/4 VTU papers",
    "diagramId": "ml-vs-dl",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.5–6 (Ch.1 p.1 · Sec 1.1)",
      "sectionLabel": "Ch.1 p.1 · Sec 1.1"
    },
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.1 (p.1). All 4 ML paradigms (Supervised, Unsupervised, Semi-supervised, RL) match textbook & 4/4 VTU papers.",
    "crashBullets": [
      "Machine Learning (ML) is a branch of Artificial Intelligence in which a computer learns patterns from data and improves its performance on a task without being explicitly programmed with rules. Depending on the...",
      "1. Supervised Learning: The algorithm learns from a labelled dataset of input-output pairs (x, y). The goal is to learn a mapping function f: X -> Y so that the model predicts the correct output for unseen inpu...",
      "Classification: output is a discrete class - e.g., spam / not spam, digit recognition (MNIST), disease diagnosis.",
      "Regression: output is a continuous value - e.g., house price prediction, temperature forecasting.",
      "Algorithms: Linear/Logistic Regression, Decision Trees, SVM, k-NN, Neural Networks."
    ],
    "fullAnswer": {
      "definition": "Machine Learning (ML) is a branch of Artificial Intelligence in which a computer learns patterns from data and improves its performance on a task without being explicitly programmed with rules. Depending on the kind of data and feedback available during learning, ML is classified into four main types.",
      "workingSteps": [
        "Machine Learning (ML) is a branch of Artificial Intelligence in which a computer learns patterns from data and improves its performance on a task without being explicitly programmed with rules. Depending on the kind of data and feedback available during learning, ML is classified into four main types.",
        "1. Supervised Learning: The algorithm learns from a labelled dataset of input-output pairs (x, y). The goal is to learn a mapping function f: X -> Y so that the model predicts the correct output for unseen inputs. A 'teacher' (the labels) supervises the learning.\n• Classification: output is a discrete class - e.g., spam / not spam, digit recognition (MNIST), disease diagnosis.\n• Regression: output is a continuous value - e.g., house price prediction, temperature forecasting.\n• Algorithms: Linear/Logistic Regression, Decision Trees, SVM, k-NN, Neural Networks.\n• Loss: prediction error is measured against the known label and minimised.",
        "2. Unsupervised Learning: The data is unlabelled. The algorithm must discover hidden structure, similarity or distribution in the data by itself.\n• Clustering: grouping similar items - customer segmentation using K-Means, document grouping.\n• Dimensionality reduction: PCA, t-SNE, autoencoders for compressing features.\n• Association rule mining: market-basket analysis (customers who buy bread also buy butter).\n• Density estimation / anomaly detection: credit-card fraud detection, GANs for generation.",
        "3. Semi-supervised Learning: A small amount of labelled data is combined with a large amount of unlabelled data. It is useful when labelling is costly or needs experts. The model uses labelled samples to learn an initial decision boundary and unlabelled samples to refine it (self-training, pseudo-labelling, label propagation, consistency regularisation).\n• Example: Classifying medical X-rays when only 5% are labelled by radiologists.\n• Example: Web-page classification, speech recognition, Google Photos grouping faces then asking the user to label one.",
        "4. Reinforcement Learning (RL): An agent interacts with an environment in discrete time steps. At each state s, it takes an action a, receives a reward r and moves to a new state s'. The goal is to learn a policy that maximises the cumulative (discounted) reward. There are no labelled answers - only evaluative feedback, often delayed (trial and error).\n• Example: AlphaGo / chess programs, robot walking, self-driving cars, game-playing agents (Atari), recommendation and ad bidding systems.",
        "Comparison Table:"
      ],
      "comparisonTable": {
        "headers": [
          "Aspect",
          "Supervised",
          "Unsupervised",
          "Semi-supervised",
          "Reinforcement"
        ],
        "rows": [
          [
            "Data",
            "Fully labelled",
            "Unlabelled",
            "Few labels + many unlabelled",
            "No dataset; interaction"
          ],
          [
            "Feedback",
            "Correct answer",
            "None",
            "Partial",
            "Reward / penalty"
          ],
          [
            "Goal",
            "Predict output",
            "Find structure",
            "Better prediction with less labels",
            "Maximise reward"
          ],
          [
            "Example",
            "Spam filter",
            "K-Means",
            "Medical imaging",
            "AlphaGo"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.1 (p.1). All 4 ML paradigms (Supervised, Unsupervised, Semi-supervised, RL) match textbook & 4/4 VTU papers."
      ]
    }
  },
  {
    "id": "PDF-Q2",
    "module": 1,
    "topic": "Q2. Define Deep Learning and explain why the term \"deep\" is used to describe these networks.",
    "question": "Q2. Define Deep Learning and explain why the term \"deep\" is used to describe these networks.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q2 (pp.6) · Asked in 4/4 VTU papers",
    "diagramId": "ml-vs-dl",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.6 (Ch.1 p.2-5 · Sec 1.3)",
      "sectionLabel": "Ch.1 p.2-5 · Sec 1.3",
      "screenshotPath": "/textbook-pages/m1-p4-fig1-2.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-1-4-ai-ml-dl.png",
      "figureLabel": "Fig 1.4 AI vs ML vs DL",
      "videoPage": "Video p.5"
    },
    "asciiDiagram": "Input -> [Layer 1] -> [Layer 2] -> [Layer 3] -> ... -> [Layer L] -> Output\n pixels     edges       shapes      parts                  object label\n        (low-level)            (mid-level)           (high-level)",
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.3 (p.2-5, Fig 1.2) and Passing Package Q1.3 & Q1.7.",
    "crashBullets": [
      "Definition: Deep Learning (DL) is a subfield of machine learning based on artificial neural networks with many layers (multiple hidden layers) that learn hierarchical representations of data. Each layer transfo...",
      "Depth of layers: 'Deep' refers to the number of successive layers of representation in the model. A traditional (shallow) network has 1-2 hidden layers; deep networks have tens or even hundreds (e.g., VGG-16 ha...",
      "Depth of the computational graph: The longest path from input to output passes through many non-linear transformations, giving a deep computation graph.",
      "Hierarchy of features: Early layers learn simple features (edges, corners); middle layers learn parts (eyes, wheels); later layers learn complete objects (faces, cars). Increasing depth gives increasing abstrac...",
      "Compositional efficiency: A deep network can represent certain functions with exponentially fewer units than a shallow one, so depth gives expressive power with fewer parameters."
    ],
    "fullAnswer": {
      "definition": "Definition: Deep Learning (DL) is a subfield of machine learning based on artificial neural networks with many layers (multiple hidden layers) that learn hierarchical representations of data. Each layer transforms its input into a slightly more abstract representation, so the network automatically learns features from raw data (pixels, audio samples, text) and maps them to the desired output. Formally, a deep network is a composition of functions: y = fL(...f2(f1(x))...), where each fi is a layer with learnable parameters (weights and biases).",
      "workingSteps": [
        "Definition: Deep Learning (DL) is a subfield of machine learning based on artificial neural networks with many layers (multiple hidden layers) that learn hierarchical representations of data. Each layer transforms its input into a slightly more abstract representation, so the network automatically learns features from raw data (pixels, audio samples, text) and maps them to the desired output. Formally, a deep network is a composition of functions: y = fL(...f2(f1(x))...), where each fi is a layer with learnable parameters (weights and biases).",
        "Why is it called 'Deep'?:\n• Depth of layers: 'Deep' refers to the number of successive layers of representation in the model. A traditional (shallow) network has 1-2 hidden layers; deep networks have tens or even hundreds (e.g., VGG-16 has 16, ResNet-152 has 152 layers).\n• Depth of the computational graph: The longest path from input to output passes through many non-linear transformations, giving a deep computation graph.\n• Hierarchy of features: Early layers learn simple features (edges, corners); middle layers learn parts (eyes, wheels); later layers learn complete objects (faces, cars). Increasing depth gives increasing abstraction.\n• Compositional efficiency: A deep network can represent certain functions with exponentially fewer units than a shallow one, so depth gives expressive power with fewer parameters.",
        "Diagram:",
        "Example: In face recognition: raw pixels -> edges -> nose, eye and mouth parts -> whole face -> identity. The 'depth' is the number of stages in this pipeline. Note: the word 'deep' does not mean a deeper conceptual understanding; it only describes the layered structure."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.3 (p.2-5, Fig 1.2) and Passing Package Q1.3 & Q1.7."
      ]
    }
  },
  {
    "id": "PDF-Q3",
    "module": 1,
    "topic": "Q3. Compare and contrast Shallow Learning and Deep Learning architectures.",
    "question": "Q3. Compare and contrast Shallow Learning and Deep Learning architectures.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q3 (pp.6–7) · Asked in 4/4 VTU papers",
    "diagramId": "ml-vs-dl",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.6–7 (Ch.1 p.2-5 · Fig 1.1-1.2)",
      "sectionLabel": "Ch.1 p.2-5 · Fig 1.1-1.2",
      "screenshotPath": "/textbook-pages/m1-p3-fig1-1.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-1-1-ml-vs-dl.png",
      "figureLabel": "Fig 1.1 ML vs DL",
      "videoPage": "Video p.1"
    },
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.2-1.3 (p.2-5) & Passing Package Q1.1. Asked in all 4/4 VTU papers.",
    "crashBullets": [
      "Shallow learning refers to traditional ML methods (SVM, Random Forest, logistic regression, single-hidden-layer MLP) which work on hand-crafted features and have limited layers of non-linear transformation. Dee...",
      "Both learn a function from data by minimising a loss function.",
      "Both can be supervised or unsupervised, and both suffer from overfitting without regularisation.",
      "Key Contrast: In shallow learning the pipeline is Raw data -> hand-crafted features -> classifier; the human effort is in the features. In deep learning the pipeline is Raw data -> layers that learn features an..."
    ],
    "fullAnswer": {
      "definition": "Shallow learning refers to traditional ML methods (SVM, Random Forest, logistic regression, single-hidden-layer MLP) which work on hand-crafted features and have limited layers of non-linear transformation. Deep learning uses many stacked layers that learn features automatically.",
      "workingSteps": [
        "Shallow learning refers to traditional ML methods (SVM, Random Forest, logistic regression, single-hidden-layer MLP) which work on hand-crafted features and have limited layers of non-linear transformation. Deep learning uses many stacked layers that learn features automatically.",
        "Similarities:\n• Both learn a function from data by minimising a loss function.\n• Both can be supervised or unsupervised, and both suffer from overfitting without regularisation.",
        "Key Contrast: In shallow learning the pipeline is Raw data -> hand-crafted features -> classifier; the human effort is in the features. In deep learning the pipeline is Raw data -> layers that learn features and classifier together (end-to-end). Deep learning therefore shifts effort from feature design to architecture design, data collection and compute."
      ],
      "comparisonTable": {
        "headers": [
          "Parameter",
          "Shallow Learning",
          "Deep Learning"
        ],
        "rows": [
          [
            "Architecture",
            "One or two layers of transformation",
            "Many (tens-hundreds) hidden layers"
          ],
          [
            "Feature extraction",
            "Manual (feature engineering by domain experts: SIFT, HOG, TF-IDF)",
            "Automatic - learned from raw data"
          ],
          [
            "Data requirement",
            "Works well with small/medium datasets",
            "Needs very large datasets"
          ],
          [
            "Computation",
            "Low; trains on CPU in minutes",
            "High; needs GPUs/TPUs, hours-days"
          ],
          [
            "Performance on unstructured data",
            "Plateaus as data grows",
            "Keeps improving with more data"
          ],
          [
            "Interpretability",
            "Relatively high (trees, linear weights)",
            "Low - 'black box'"
          ],
          [
            "Training time",
            "Short",
            "Long"
          ],
          [
            "Hardware",
            "CPU",
            "GPU / TPU"
          ],
          [
            "Examples",
            "SVM, k-NN, Naive Bayes, Decision tree",
            "CNN, RNN, LSTM, Transformer, GAN"
          ],
          [
            "Typical use",
            "Tabular data, small problems",
            "Images, speech, text, video"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.2-1.3 (p.2-5) & Passing Package Q1.1. Asked in all 4/4 VTU papers."
      ]
    }
  },
  {
    "id": "PDF-Q4",
    "module": 1,
    "topic": "Q4. Discuss the key factors that have led to the rapid success and adoption of deep learning in recent years.",
    "question": "Q4. Discuss the key factors that have led to the rapid success and adoption of deep learning in recent years.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.2(a)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 8
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q4 (pp.7) · Asked in 4/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.7 (Ch.1 p.6-7 · Sec 1.4)",
      "sectionLabel": "Ch.1 p.6-7 · Sec 1.4"
    },
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.4 'Why to Use Deep Learning' (p.6-7): data, GPUs/TPUs, ReLU/Adam, open-source frameworks.",
    "crashBullets": [
      "1. Availability of big data: Internet, smartphones, social media and IoT generate huge labelled datasets (ImageNet with 14 million images, Common Crawl text, YouTube video). Deep models with millions of paramet...",
      "2. Powerful hardware: GPUs (NVIDIA CUDA), TPUs and distributed clusters make large matrix multiplications fast - training that took months now takes hours.",
      "3. Better algorithms and techniques: ReLU activation (reduces vanishing gradient), dropout and batch normalisation (regularisation, stable training), better weight initialisation (Xavier/He), advanced optimiser...",
      "4. Open-source frameworks: TensorFlow, PyTorch, Keras, Caffe provide automatic differentiation and GPU support, lowering the entry barrier.",
      "5. Transfer learning and pre-trained models: Models like VGG, ResNet, BERT can be fine-tuned with little data."
    ],
    "fullAnswer": {
      "definition": "Neural networks existed since the 1950s-80s but became practical only after about 2012 (AlexNet winning ImageNet). Several factors came together:",
      "workingSteps": [
        "Neural networks existed since the 1950s-80s but became practical only after about 2012 (AlexNet winning ImageNet). Several factors came together:\n• 1. Availability of big data: Internet, smartphones, social media and IoT generate huge labelled datasets (ImageNet with 14 million images, Common Crawl text, YouTube video). Deep models with millions of parameters need such data to generalise.\n• 2. Powerful hardware: GPUs (NVIDIA CUDA), TPUs and distributed clusters make large matrix multiplications fast - training that took months now takes hours.\n• 3. Better algorithms and techniques: ReLU activation (reduces vanishing gradient), dropout and batch normalisation (regularisation, stable training), better weight initialisation (Xavier/He), advanced optimisers (Adam, RMSProp), residual connections, LSTM/GRU, attention.\n• 4. Open-source frameworks: TensorFlow, PyTorch, Keras, Caffe provide automatic differentiation and GPU support, lowering the entry barrier.\n• 5. Transfer learning and pre-trained models: Models like VGG, ResNet, BERT can be fine-tuned with little data.\n• 6. Cloud computing and investment: Cloud GPUs (AWS, Google Cloud, Azure) and heavy investment by industry (Google, Facebook, Microsoft) accelerated research.\n• 7. Automatic feature learning: removes the need for costly expert feature engineering and produces state-of-the-art accuracy in vision, speech, NLP.\n• 8. Community and benchmarks: competitions (ImageNet, Kaggle) and shared datasets created rapid, measurable progress.",
        "Applications showing success: Image classification, face recognition, speech assistants (Siri, Alexa), machine translation (Google Translate), medical diagnosis, self-driving cars, game playing (AlphaGo), generative AI (GANs, ChatGPT)."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.4 'Why to Use Deep Learning' (p.6-7): data, GPUs/TPUs, ReLU/Adam, open-source frameworks."
      ]
    }
  },
  {
    "id": "PDF-Q5",
    "module": 1,
    "topic": "Q5. Explain how deep learning works in terms of automatic feature extraction versus manual feature engineering.",
    "question": "Q5. Explain how deep learning works in terms of automatic feature extraction versus manual feature engineering.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.2(c)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q5 (pp.7–8) · Asked in 4/4 VTU papers",
    "diagramId": "ml-vs-dl",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.7–8 (Ch.1 p.3-8 · Sec 1.5)",
      "sectionLabel": "Ch.1 p.3-8 · Sec 1.5",
      "screenshotPath": "/textbook-pages/m1-p5-digit-nn.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-1-2-dl-loop.png",
      "figureLabel": "Fig 1.2 How DL Works",
      "videoPage": "Video p.2"
    },
    "asciiDiagram": "Raw image -> [Hand-crafted features: SIFT, HOG, edges] -> [Classifier: SVM] -> Label\n              (designed by human, fixed)                    (learned)\n\nRaw pixels -> [Layer 1: edges] -> [Layer 2: textures/shapes] -> [Layer 3: parts]\n          -> [Layer 4: objects] -> [Output layer: class]\n          (all layers learned from data by gradient descent)",
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.5 (p.8) & Fig 1.1-1.2. Contrast between hand-crafted features (SIFT/HOG) and end-to-end learned representations.",
    "crashBullets": [
      "Manual Feature Engineering (traditional ML)",
      "A domain expert decides which characteristics of the raw data are useful and writes code to compute them. A classifier is then trained on these features.",
      "Examples: HOG/SIFT for images, MFCC for speech, TF-IDF and n-grams for text.",
      "Drawbacks: time-consuming, needs domain knowledge, features may miss important information, not transferable across problems, performance limited by the quality of features.",
      "Automatic Feature Extraction (deep learning)"
    ],
    "fullAnswer": {
      "definition": "A domain expert decides which characteristics of the raw data are useful and writes code to compute them. A classifier is then trained on these features.",
      "workingSteps": [
        "Manual Feature Engineering (traditional ML)",
        "A domain expert decides which characteristics of the raw data are useful and writes code to compute them. A classifier is then trained on these features.\n• Examples: HOG/SIFT for images, MFCC for speech, TF-IDF and n-grams for text.\n• Drawbacks: time-consuming, needs domain knowledge, features may miss important information, not transferable across problems, performance limited by the quality of features.",
        "Automatic Feature Extraction (deep learning)",
        "In deep learning the feature extractor and the classifier are trained together, end-to-end. Raw data enters the first layer; each layer computes a new representation by hl = g(Wl hl-1 + bl). The weights W are learned by backpropagation so that the representation becomes useful for the final task.",
        "How it works step by step:\n• Forward pass: input passes through layers to give a prediction.\n• Loss computation: prediction compared with the true label.\n• Backward pass: gradients of the loss w.r.t. every weight are computed (backpropagation).\n• Update: weights are adjusted (gradient descent) so that layers learn features which reduce the loss.\n• Repeat for many epochs until convergence.",
        "Comparison: Conclusion: Deep learning's main advantage is representation learning - it discovers the features itself, which is why it excels on unstructured data such as images, audio and text."
      ],
      "comparisonTable": {
        "headers": [
          "Aspect",
          "Manual Feature Engineering",
          "Deep Learning"
        ],
        "rows": [
          [
            "Who designs features",
            "Human expert",
            "The network itself"
          ],
          [
            "Effort",
            "High before training",
            "Mostly in architecture + data"
          ],
          [
            "Adaptability",
            "Problem specific",
            "General across tasks"
          ],
          [
            "Representation",
            "Fixed, shallow",
            "Hierarchical, learned"
          ],
          [
            "Accuracy on complex data",
            "Limited",
            "State-of-the-art"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.5 (p.8) & Fig 1.1-1.2. Contrast between hand-crafted features (SIFT/HOG) and end-to-end learned representations."
      ]
    }
  },
  {
    "id": "PDF-Q6",
    "module": 1,
    "topic": "Q6. Identify and discuss the major challenges faced when developing and deploying deep learning models.",
    "question": "Q6. Identify and discuss the major challenges faced when developing and deploying deep learning models.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.1(b)",
          "Q.2(c)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.2(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.1(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.1(b)",
          "Q.2(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q6 (pp.8–9) · Asked in 4/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.8–9 (Ch.1 p.9-10 · Sec 1.6 & Ch.8 p.19)",
      "sectionLabel": "Ch.1 p.9-10 · Sec 1.6 & Ch.8 p.19",
      "screenshotPath": "/textbook-pages/m1-p24-opt-surface.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-1-3-opt-obstacles.png",
      "figureLabel": "Fig 1.3 DL & Opt Challenges",
      "videoPage": "Video p.4"
    },
    "crossVerificationNote": "Cross-verified with Ch.1 Sec 1.6 (p.9-10) & Ch.8 Sec 8.2 (p.19-30) + Passing Package Q1.2 & Q1.5.",
    "crashBullets": [
      "1. Large data requirement: Deep models have millions of parameters and need huge labelled datasets. Labelling is expensive and slow; data may be scarce in domains like medicine.",
      "2. Computational cost: Training needs GPUs/TPUs, large memory and long hours/days, with high energy consumption and cost.",
      "3. Overfitting: The model memorises training data and fails on new data. Remedies: regularisation (L1/L2), dropout, data augmentation, early stopping, more data.",
      "4. Vanishing and exploding gradients: In deep networks gradients shrink or blow up during backpropagation, making training slow or unstable. Remedies: ReLU, careful initialisation, batch normalisation, gradient...",
      "5. Hyperparameter tuning: Learning rate, batch size, number of layers, filter size etc. strongly influence results and need extensive experiments."
    ],
    "fullAnswer": {
      "definition": "A good deployment therefore needs data pipelines, MLOps, monitoring for drift, and ethical safeguards in addition to a well-trained model.",
      "workingSteps": [
        "Key Points:\n• 1. Large data requirement: Deep models have millions of parameters and need huge labelled datasets. Labelling is expensive and slow; data may be scarce in domains like medicine.\n• 2. Computational cost: Training needs GPUs/TPUs, large memory and long hours/days, with high energy consumption and cost.\n• 3. Overfitting: The model memorises training data and fails on new data. Remedies: regularisation (L1/L2), dropout, data augmentation, early stopping, more data.\n• 4. Vanishing and exploding gradients: In deep networks gradients shrink or blow up during backpropagation, making training slow or unstable. Remedies: ReLU, careful initialisation, batch normalisation, gradient clipping, residual connections, LSTM.\n• 5. Hyperparameter tuning: Learning rate, batch size, number of layers, filter size etc. strongly influence results and need extensive experiments.\n• 6. Non-convex optimisation: The loss surface has many local minima, saddle points and plateaus; training may get stuck.\n• 7. Interpretability ('black box'): Hard to explain why a model made a decision - a problem in healthcare, finance and law.\n• 8. Bias and fairness: The model learns biases present in training data and can discriminate.\n• 9. Adversarial vulnerability: Small imperceptible perturbations can fool the network.\n• 10. Generalisation / domain shift: Performance drops if deployment data differs from training data.\n• 11. Deployment issues: Large model size and latency on mobile/edge devices (solved partly by quantisation, pruning, knowledge distillation); monitoring, versioning and updating models; data privacy and security.",
        "A good deployment therefore needs data pipelines, MLOps, monitoring for drift, and ethical safeguards in addition to a well-trained model."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.1 Sec 1.6 (p.9-10) & Ch.8 Sec 8.2 (p.19-30) + Passing Package Q1.2 & Q1.5."
      ]
    }
  },
  {
    "id": "PDF-Q7",
    "module": 1,
    "topic": "Q7. Explain how the learning process in deep neural networks differs from pure mathematical optimization.",
    "question": "Q7. Explain how the learning process in deep neural networks differs from pure mathematical optimization.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q7 (pp.9) · Asked in 2/4 VTU papers",
    "diagramId": "surrogate-early-stop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.9 (Ch.8 p.12 · Sec 8.1)",
      "sectionLabel": "Ch.8 p.12 · Sec 8.1"
    },
    "crossVerificationNote": "Cross-verified with Ch.8 Sec 8.1 (p.12) & Passing Package Q1.4: generalizes J(theta) vs empirical risk J_hat(theta).",
    "crashBullets": [
      "Both involve minimising a function, but their objectives are different.",
      "The goal is to find the exact minimum of a given, fully known objective function J(w).",
      "The function is the true goal itself; success = reaching the global minimum.",
      "Often assumes convexity, uses all data, and measures progress by objective value only.",
      "The real goal is generalisation - good performance on unseen data, not minimal training error."
    ],
    "fullAnswer": {
      "definition": "Both involve minimising a function, but their objectives are different.",
      "workingSteps": [
        "Both involve minimising a function, but their objectives are different.",
        "Pure mathematical optimisation:\n• The goal is to find the exact minimum of a given, fully known objective function J(w).\n• The function is the true goal itself; success = reaching the global minimum.\n• Often assumes convexity, uses all data, and measures progress by objective value only.",
        "Learning in deep neural networks:\n• The real goal is generalisation - good performance on unseen data, not minimal training error.\n• We minimise a surrogate: the empirical loss on the training set, because the true data distribution is unknown.\n• The loss (e.g., cross-entropy) is only a proxy for the actual metric (accuracy, F1), which is often non-differentiable.\n• The loss surface is non-convex with saddle points; we accept a good local minimum, not necessarily the global one.\n• Stochastic mini-batch gradients are used (noisy estimates), which also act as a regulariser.\n• Early stopping: training is stopped before the training loss is minimum, to avoid overfitting - impossible in pure optimisation.\n• Regularisation terms, dropout and data augmentation deliberately change the objective to improve test performance.\n• Hyperparameters and architecture are chosen using a validation set.",
        "Thus, deep learning is optimisation plus statistics: we optimise on the training data while caring about unseen data."
      ],
      "comparisonTable": {
        "headers": [
          "Pure Optimisation",
          "Deep Learning"
        ],
        "rows": [
          [
            "Minimise the true objective",
            "Minimise empirical loss as proxy for generalisation"
          ],
          [
            "Global minimum desired",
            "Good local minimum / flat minimum is enough"
          ],
          [
            "Uses full known function",
            "Uses sampled data, mini-batches"
          ],
          [
            "Stop at convergence",
            "Stop early using validation error"
          ],
          [
            "Objective = goal",
            "Objective != goal (test accuracy is goal)"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.8 Sec 8.1 (p.12) & Passing Package Q1.4: generalizes J(theta) vs empirical risk J_hat(theta)."
      ]
    }
  },
  {
    "id": "PDF-Q8",
    "module": 1,
    "topic": "Q8. Describe the problem of \"Empirical Risk Minimization\" and why it is a central concept in deep learning.",
    "question": "Q8. Describe the problem of \"Empirical Risk Minimization\" and why it is a central concept in deep learning.",
    "marksRange": "8-10",
    "appearances": [],
    "crossPaperCount": 0,
    "totalPapersInDataset": 4,
    "priority": "syllabus",
    "whyImportant": "Model Answers PDF Q8 (pp.10) · Syllabus coverage question",
    "diagramId": "surrogate-early-stop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.10 (Ch.8 p.12-13 · Sec 8.1.1)",
      "sectionLabel": "Ch.8 p.12-13 · Sec 8.1.1",
      "screenshotPath": "/textbook-pages/m1-p29-local-global.png"
    },
    "crossVerificationNote": "Cross-verified with Ch.8 Sec 8.1.1 (p.12-13) Empirical Risk Minimization & surrogate loss.",
    "crashBullets": [
      "Risk: In supervised learning, data (x, y) is drawn from an unknown joint distribution pdata(x, y). The ideal is to minimise the expected risk (generalisation error): where L is the loss function. Because pdata ...",
      "Empirical Risk Minimisation (ERM)",
      "Instead we use the training set of m samples and minimise the average loss over the training data: ERM is the principle that minimising Remp approximates minimising R(f). Training a neural network (gradient des...",
      "Overfitting: A high-capacity deep network can drive training error to zero by memorising samples while the true risk stays high (large gap between training and test error).",
      "Finite sample: The training set is only a sample; Remp is a noisy estimate of R."
    ],
    "crashFormula": "R(f) = E_(x,y)~p_data [ L( f(x",
    "fullAnswer": {
      "definition": "Risk: In supervised learning, data (x, y) is drawn from an unknown joint distribution pdata(x, y). The ideal is to minimise the expected risk (generalisation error): where L is the loss function. Because pdata is unknown, R(f) cannot be computed.",
      "workingSteps": [
        "Risk: In supervised learning, data (x, y) is drawn from an unknown joint distribution pdata(x, y). The ideal is to minimise the expected risk (generalisation error): where L is the loss function. Because pdata is unknown, R(f) cannot be computed.",
        "Empirical Risk Minimisation (ERM)",
        "Instead we use the training set of m samples and minimise the average loss over the training data: ERM is the principle that minimising Remp approximates minimising R(f). Training a neural network (gradient descent on the average training loss) is exactly ERM.",
        "The problem with ERM:\n• Overfitting: A high-capacity deep network can drive training error to zero by memorising samples while the true risk stays high (large gap between training and test error).\n• Finite sample: The training set is only a sample; Remp is a noisy estimate of R.\n• Non-differentiable true metric: 0-1 loss cannot be optimised by gradient methods, so surrogate losses (cross-entropy, MSE) are used.\n• Computation: Needs summing over all samples; hence mini-batch SGD is used.",
        "Solutions:\n• Regularisation (weight decay, dropout), early stopping, data augmentation, more data.\n• Structural Risk Minimisation: minimise Remp + lambda * Omega(w).\n• Use train/validation/test splits to estimate generalisation.",
        "Why central?: It is the bridge between learning theory and practice: every loss-based training procedure in deep learning is an instance of ERM, and understanding the gap between empirical and true risk explains overfitting, bias-variance trade-off and the need for regularisation."
      ],
      "mathOrCode": "R(f) = E_(x,y)~p_data [ L( f(x; w), y ) ]\n\nR_emp(w) = (1/m) * SUM_{i=1..m} L( f(x_i; w), y_i )",
      "applicationsAndLimits": [
        "Cross-verified with Ch.8 Sec 8.1.1 (p.12-13) Empirical Risk Minimization & surrogate loss."
      ]
    }
  },
  {
    "id": "PDF-Q9",
    "module": 1,
    "topic": "Q9. Explain the role of loss functions and how they guide the optimization process during training.",
    "question": "Q9. Explain the role of loss functions and how they guide the optimization process during training.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q9 (pp.10–11) · Asked in 1/4 VTU papers",
    "diagramId": "surrogate-early-stop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.10–11 (Ch.8 p.13 · Sec 8.1.2)",
      "sectionLabel": "Ch.8 p.13 · Sec 8.1.2"
    },
    "asciiDiagram": "Prediction --> Loss --> Gradient --> Weight update --> Better prediction\n   ^                                                      |\n   +------------------ repeat for many epochs ------------+",
    "crossVerificationNote": "Cross-verified with Ch.8 Sec 8.1.2 (p.13) & Ch.3 Sec 3.3 (p.9-10). MSE, MAE, BCE, CCE, Hinge formulas verified.",
    "crashBullets": [
      "Role: A loss (cost) function L(y, y-hat) quantifies how far the network's prediction y-hat is from the true target y. It converts the learning task into a single number to minimise, and its gradient tells the o...",
      "Forward pass computes predictions and then the loss J(w).",
      "Backpropagation computes the gradient dJ/dw for every weight using the chain rule.",
      "Gradient descent update: w = w - eta * dJ/dw, where eta is the learning rate. The negative gradient points in the direction of steepest decrease of the loss.",
      "The loss value is monitored each epoch: a decreasing training loss means learning; a rising validation loss while training loss falls indicates overfitting."
    ],
    "fullAnswer": {
      "definition": "Role: A loss (cost) function L(y, y-hat) quantifies how far the network's prediction y-hat is from the true target y. It converts the learning task into a single number to minimise, and its gradient tells the optimiser in which direction to adjust the weights.",
      "workingSteps": [
        "Role: A loss (cost) function L(y, y-hat) quantifies how far the network's prediction y-hat is from the true target y. It converts the learning task into a single number to minimise, and its gradient tells the optimiser in which direction to adjust the weights.",
        "Common loss functions:",
        "How the loss guides optimisation:\n• Forward pass computes predictions and then the loss J(w).\n• Backpropagation computes the gradient dJ/dw for every weight using the chain rule.\n• Gradient descent update: w = w - eta * dJ/dw, where eta is the learning rate. The negative gradient points in the direction of steepest decrease of the loss.\n• The loss value is monitored each epoch: a decreasing training loss means learning; a rising validation loss while training loss falls indicates overfitting.\n• The shape of the loss decides the quality of gradients: cross-entropy with softmax/sigmoid avoids the saturation problem seen with MSE, giving larger gradients when predictions are wrong.",
        "Properties of a good loss:\n• Differentiable (or sub-differentiable), reflects the real task objective, penalises large errors appropriately, and gives stable gradients.\n• Total objective often = Loss + regularisation term (lambda * ||w||^2)."
      ],
      "comparisonTable": {
        "headers": [
          "Task",
          "Loss",
          "Formula"
        ],
        "rows": [
          [
            "Regression",
            "Mean Squared Error (MSE)",
            "(1/m) SUM (y - y-hat)^2"
          ],
          [
            "Regression (robust)",
            "Mean Absolute Error / Huber",
            "(1/m) SUM |y - y-hat|"
          ],
          [
            "Binary classification",
            "Binary cross-entropy",
            "-[y log(p) + (1-y) log(1-p)]"
          ],
          [
            "Multi-class",
            "Categorical cross-entropy",
            "- SUM y k log(p k) _ _"
          ],
          [
            "SVM-style",
            "Hinge loss",
            "max(0, 1 - y.f(x))"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.8 Sec 8.1.2 (p.13) & Ch.3 Sec 3.3 (p.9-10). MSE, MAE, BCE, CCE, Hinge formulas verified."
      ]
    }
  },
  {
    "id": "PDF-Q10",
    "module": 1,
    "topic": "Q10. Describe the concept of a computational graph and how it is used to represent deep learning models.",
    "question": "Q10. Describe the concept of a computational graph and how it is used to represent deep learning models.",
    "marksRange": "8-10",
    "appearances": [],
    "crossPaperCount": 0,
    "totalPapersInDataset": 4,
    "priority": "syllabus",
    "whyImportant": "Model Answers PDF Q10 (pp.11–13) · Syllabus coverage question",
    "diagramId": "comp-graph",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.11–13 (Ch.10 p.3 · DAG & Autodiff)",
      "sectionLabel": "Ch.10 p.3 · DAG & Autodiff"
    },
    "asciiDiagram": "x --\\\n     [*] --> a --\\\nw --/             [+] --> z --> [sigmoid] --> y_hat --> [loss] --> L\n          b ------/                                      ^\n                                                         y",
    "crossVerificationNote": "Cross-verified with Goodfellow computational graph notation (Ch.6/Ch.10): DAG topological forward pass & chain-rule autodiff.",
    "crashBullets": [
      "Definition: A computational graph is a directed acyclic graph (DAG) in which nodes represent variables (inputs, parameters, intermediate results) or operations (add, multiply, ReLU, convolution) and edges show ...",
      "Representation: A neural network of any size (MLP, CNN, RNN) is a composition of simple operations; the graph makes this explicit and modular.",
      "Forward propagation: Evaluate nodes in topological order from inputs to loss.",
      "Backpropagation: Apply the chain rule backwards through the graph. For each node, dL/dx = SUM over children (dL/dchild x dchild/dx). Gradients of all parameters are obtained efficiently, reusing intermediate va...",
      "Static vs dynamic graphs: TensorFlow 1.x builds a static graph before execution (optimised, deployable); PyTorch and TensorFlow 2 (eager) build dynamic graphs on the fly (easy debugging, variable-length sequenc..."
    ],
    "fullAnswer": {
      "definition": "Definition: A computational graph is a directed acyclic graph (DAG) in which nodes represent variables (inputs, parameters, intermediate results) or operations (add, multiply, ReLU, convolution) and edges show the flow of data (tensors) between them.",
      "workingSteps": [
        "Definition: A computational graph is a directed acyclic graph (DAG) in which nodes represent variables (inputs, parameters, intermediate results) or operations (add, multiply, ReLU, convolution) and edges show the flow of data (tensors) between them.",
        "Example: For z = (x * w + b) followed by y-hat = sigmoid(z), and loss L = (y - y-hat)^2:",
        "Use in Deep Learning:\n• Representation: A neural network of any size (MLP, CNN, RNN) is a composition of simple operations; the graph makes this explicit and modular.\n• Forward propagation: Evaluate nodes in topological order from inputs to loss.\n• Backpropagation: Apply the chain rule backwards through the graph. For each node, dL/dx = SUM over children (dL/dchild x dchild/dx). Gradients of all parameters are obtained efficiently, reusing intermediate values (automatic differentiation).\n• Static vs dynamic graphs: TensorFlow 1.x builds a static graph before execution (optimised, deployable); PyTorch and TensorFlow 2 (eager) build dynamic graphs on the fly (easy debugging, variable-length sequences).\n• Parallelism and optimisation: Independent nodes can run on different GPUs; graph optimisations fuse operations, remove redundancy.\n• RNNs: unrolling over time gives a graph with shared parameters at each time step, enabling Backpropagation Through Time.",
        "Advantages:\n• Automatic gradient calculation, easy modular design, hardware portability, visualisation (TensorBoard) and efficient memory re-use."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Goodfellow computational graph notation (Ch.6/Ch.10): DAG topological forward pass & chain-rule autodiff."
      ]
    }
  },
  {
    "id": "PDF-Q11",
    "module": 2,
    "topic": "Q11. Define Convolutional Neural Networks (CNNs) and explain their significance in computer vision tasks.",
    "question": "Q11. Define Convolutional Neural Networks (CNNs) and explain their significance in computer vision tasks.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q11 (pp.14) · Asked in 4/4 VTU papers",
    "diagramId": "cnn-stack",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.14 (Ch.2 p.1-2 · Sec 2.2)",
      "sectionLabel": "Ch.2 p.1-2 · Sec 2.2",
      "screenshotPath": "/textbook-pages/m2-p9-cnn-arch.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-2-1-cnn-arch.png",
      "figureLabel": "Fig 2.1 CNN Stack",
      "videoPage": "Video p.6"
    },
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.2 (p.1-2): 224x224x3 dense layer (~150M weights for 1000 neurons) vs 3x3 filter (27 weights) parameter sharing.",
    "crashBullets": [
      "Definition: A Convolutional Neural Network (CNN or ConvNet) is a specialised feed-forward deep neural network designed to process data with a grid-like topology such as images (2-D grid of pixels), audio spectr...",
      "Local connectivity: each neuron looks at a small patch (receptive field), exploiting the fact that nearby pixels are strongly correlated.",
      "Parameter sharing: the same filter is applied at every position, drastically reducing parameters. A 224x224x3 image connected to 1000 neurons would need ~150 million weights in a dense layer, but a 3x3 filter n...",
      "Translation invariance/equivariance: an object is detected wherever it appears in the image.",
      "Hierarchical feature learning: edges -> textures -> parts -> objects, learned automatically."
    ],
    "fullAnswer": {
      "definition": "Definition: A Convolutional Neural Network (CNN or ConvNet) is a specialised feed-forward deep neural network designed to process data with a grid-like topology such as images (2-D grid of pixels), audio spectrograms or time series (1-D grid). Instead of full matrix multiplication, at least one of its layers uses the convolution operation. A CNN is built from convolution layers, activation (ReLU), pooling layers and fully connected layers.",
      "workingSteps": [
        "Definition: A Convolutional Neural Network (CNN or ConvNet) is a specialised feed-forward deep neural network designed to process data with a grid-like topology such as images (2-D grid of pixels), audio spectrograms or time series (1-D grid). Instead of full matrix multiplication, at least one of its layers uses the convolution operation. A CNN is built from convolution layers, activation (ReLU), pooling layers and fully connected layers.",
        "Why CNNs are significant in computer vision:\n• Local connectivity: each neuron looks at a small patch (receptive field), exploiting the fact that nearby pixels are strongly correlated.\n• Parameter sharing: the same filter is applied at every position, drastically reducing parameters. A 224x224x3 image connected to 1000 neurons would need ~150 million weights in a dense layer, but a 3x3 filter needs only 27.\n• Translation invariance/equivariance: an object is detected wherever it appears in the image.\n• Hierarchical feature learning: edges -> textures -> parts -> objects, learned automatically.\n• Less pre-processing and no manual feature engineering; end-to-end training.\n• Sparse interactions and efficient computation -> faster training and less overfitting.",
        "Applications: Image classification (AlexNet, VGG, ResNet), object detection (YOLO, Faster R-CNN), semantic segmentation (U-Net), face recognition, medical image analysis, optical character recognition, video analysis, self-driving cars, and image captioning."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.2 (p.1-2): 224x224x3 dense layer (~150M weights for 1000 neurons) vs 3x3 filter (27 weights) parameter sharing."
      ]
    }
  },
  {
    "id": "PDF-Q12",
    "module": 2,
    "topic": "Q12. Explain the basic architecture of a CNN, including the specific roles of the input, hidden, and output layers.",
    "question": "Q12. Explain the basic architecture of a CNN, including the specific roles of the input, hidden, and output layers.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.3(a)",
          "Q.4(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q12 (pp.14–15) · Asked in 4/4 VTU papers",
    "diagramId": "cnn-stack",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.14–15 (Ch.2 p.7-15 · Sec 2.5)",
      "sectionLabel": "Ch.2 p.7-15 · Sec 2.5",
      "screenshotPath": "/textbook-pages/m2-p9-cnn-arch.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-2-1-cnn-arch.png",
      "figureLabel": "Fig 2.1 CNN Architecture",
      "videoPage": "Video p.6"
    },
    "asciiDiagram": "INPUT -> [CONV -> ReLU -> POOL] x N -> FLATTEN -> [FC -> ReLU] -> OUTPUT(Softmax)\n image     <----- feature extraction ----->          <---- classification ---->",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.5 (p.7-15) & Passing Package Q2.2. Asked in 4/4 VTU papers.",
    "crashBullets": [
      "1. Input Layer: Holds the raw image as a 3-D tensor: Height x Width x Channels (e.g., 32x32x3 for RGB CIFAR-10, 28x28x1 for grayscale MNIST). It performs no computation; pixels are usually normalised (0-1) or m...",
      "Convolution layer: applies learnable filters that slide over the input to produce feature maps; detects local patterns (edges, corners, textures).",
      "Activation layer (ReLU): introduces non-linearity, f(x) = max(0, x).",
      "Pooling layer: down-samples feature maps (max/average) reducing size and computation and giving small translation invariance.",
      "Fully Connected layer(s): flatten the features and combine them globally to learn the decision function."
    ],
    "crashFormula": "f(x) = max(0, x).",
    "fullAnswer": {
      "definition": "A CNN is a stack of layers where the output of one layer becomes the input of the next:",
      "workingSteps": [
        "A CNN is a stack of layers where the output of one layer becomes the input of the next:",
        "1. Input Layer: Holds the raw image as a 3-D tensor: Height x Width x Channels (e.g., 32x32x3 for RGB CIFAR-10, 28x28x1 for grayscale MNIST). It performs no computation; pixels are usually normalised (0-1) or mean-subtracted and resized to a fixed size.",
        "2. Hidden Layers:\n• Convolution layer: applies learnable filters that slide over the input to produce feature maps; detects local patterns (edges, corners, textures).\n• Activation layer (ReLU): introduces non-linearity, f(x) = max(0, x).\n• Pooling layer: down-samples feature maps (max/average) reducing size and computation and giving small translation invariance.\n• Fully Connected layer(s): flatten the features and combine them globally to learn the decision function.\n• Optional: batch normalisation, dropout for regularisation.",
        "Early hidden layers learn low-level features; deeper layers learn high-level, class-specific features.",
        "3. Output Layer: A fully connected layer with as many neurons as classes, followed by Softmax (multi-class) or sigmoid (binary) to give class probabilities that sum to 1. For regression it may be a linear unit. The loss (cross-entropy) is calculated here.",
        "Example: LeNet-style flow: 32x32x1 -> Conv(6 filters 5x5) -> 28x28x6 -> Pool -> 14x14x6 -> Conv(16, 5x5) -> 10x10x16 -> Pool -> 5x5x16 -> FC 120 -> FC 84 -> Softmax 10."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.5 (p.7-15) & Passing Package Q2.2. Asked in 4/4 VTU papers."
      ]
    }
  },
  {
    "id": "PDF-Q13",
    "module": 2,
    "topic": "Q13. Describe the convolution operation and how filters (kernels) are used to create feature maps.",
    "question": "Q13. Describe the convolution operation and how filters (kernels) are used to create feature maps.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.4(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q13 (pp.15) · Asked in 4/4 VTU papers",
    "diagramId": "conv-operation",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.15 (Ch.2 p.6-7 · Sec 2.4)",
      "sectionLabel": "Ch.2 p.6-7 · Sec 2.4",
      "screenshotPath": "/textbook-pages/m2-p7-conv.png"
    },
    "asciiDiagram": "Input (3x3)       Filter (2x2)      Output (2x2), stride 1\n1 2 0              1  0              o11 = 1*1+2*0+0*0+1*(-1) = 0\n0 1 3              0 -1              o12 = 2*1+0*0+1*0+3*(-1) = -1\n2 1 0                                o21 = 0*1+1*0+2*0+1*(-1) = -1\n                                     o22 = 1*1+3*0+1*0+0*(-1) = 1\nOutput = [ 0 -1 ; -1  1 ]  (filter slides right, then down, one pixel at a time)",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.4 (p.6-7) & Passing Package Q2.4. Worked 3x3 * 2x2 matrix math ([0,-1;-1,1]) & (W-F+2P)/S+1 verified.",
    "crashBullets": [
      "Convolution operation: Convolution slides a small matrix called a filter/kernel (e.g., 3x3) over the input. At each position, the filter is multiplied element-wise with the overlapping patch of the input and al...",
      "For 2-D input I and kernel K: S(i, j) = SUMm SUMn I(i+m, j+n) K(m, n) + b",
      "Worked example (3x3 input region, 2x2 filter)",
      "Each filter is a small set of learnable weights. Different filters detect different features: one may respond to vertical edges, another to horizontal edges, colour blobs or textures.",
      "Sliding one filter over the whole image produces one 2-D feature (activation) map showing where that feature occurs."
    ],
    "crashFormula": "Output = [ 0 -1 ; -1  1 ]  (filter slides right, then down, one pixel",
    "fullAnswer": {
      "definition": "Convolution operation: Convolution slides a small matrix called a filter/kernel (e.g., 3x3) over the input. At each position, the filter is multiplied element-wise with the overlapping patch of the input and all products are summed (a dot product) to give one number in the output. (In deep learning libraries this is actually cross-correlation; the kernel is not flipped.)",
      "workingSteps": [
        "Convolution operation: Convolution slides a small matrix called a filter/kernel (e.g., 3x3) over the input. At each position, the filter is multiplied element-wise with the overlapping patch of the input and all products are summed (a dot product) to give one number in the output. (In deep learning libraries this is actually cross-correlation; the kernel is not flipped.)",
        "For 2-D input I and kernel K: S(i, j) = SUMm SUMn I(i+m, j+n) K(m, n) + b",
        "Worked example (3x3 input region, 2x2 filter)",
        "Filters and feature maps:\n• Each filter is a small set of learnable weights. Different filters detect different features: one may respond to vertical edges, another to horizontal edges, colour blobs or textures.\n• Sliding one filter over the whole image produces one 2-D feature (activation) map showing where that feature occurs.\n• A layer with K filters produces K feature maps stacked into an output volume of depth K.\n• A filter's depth equals the depth of the input volume (3 for RGB), so the filter is F x F x C and the sum is taken over all channels.\n• Parameter sharing: the same filter weights are used at all positions; weights are learned by backpropagation, not hand-designed.\n• Output size = (W - F + 2P)/S + 1.",
        "Example edge-detecting kernels: Sobel vertical [-1 0 1; -2 0 2; -1 0 1]. In CNNs such kernels are discovered automatically during training."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.4 (p.6-7) & Passing Package Q2.4. Worked 3x3 * 2x2 matrix math ([0,-1;-1,1]) & (W-F+2P)/S+1 verified."
      ]
    }
  },
  {
    "id": "PDF-Q14",
    "module": 2,
    "topic": "Q14. List and explain the four main hyperparameters used in a convolution layer: filter size, stride, padding, and the number of filters.",
    "question": "Q14. List and explain the four main hyperparameters used in a convolution layer: filter size, stride, padding, and the number of filters.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.4(a)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q14 (pp.15–16) · Asked in 3/4 VTU papers",
    "diagramId": "stride-padding",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.15–16 (Ch.2 p.6-9 · Sec 2.4-2.5.1)",
      "sectionLabel": "Ch.2 p.6-9 · Sec 2.4-2.5.1"
    },
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.4-2.5.1 (p.6-9). Output size & parameter count (5*5*3+1)*10 = 760 mathematically verified.",
    "crashBullets": [
      "Hyperparameters are set before training (not learned) and control the size of the output volume.",
      "1. Filter (kernel) size, F: The spatial dimension of the filter: 3x3, 5x5, 7x7 (1x1 is used for channel mixing). Small filters (3x3) capture fine detail, need fewer parameters and, when stacked, give a large ef...",
      "2. Stride, S: The number of pixels by which the filter moves each step. S = 1 moves one pixel (detailed, large output); S = 2 skips pixels (output roughly halves), acting like down-sampling and reducing computa...",
      "3. Padding, P: Adding extra border pixels (usually zeros) around the input. Valid padding (P = 0) shrinks the output; Same padding keeps output size equal to input size (P = (F-1)/2 for S = 1). Padding preserve...",
      "4. Number of filters, K: Determines the depth of the output volume (number of feature maps). More filters = more features learned but more parameters and computation. Common values: 32, 64, 128, 256 (typically ..."
    ],
    "fullAnswer": {
      "definition": "Hyperparameters are set before training (not learned) and control the size of the output volume.",
      "workingSteps": [
        "Hyperparameters are set before training (not learned) and control the size of the output volume.",
        "1. Filter (kernel) size, F: The spatial dimension of the filter: 3x3, 5x5, 7x7 (1x1 is used for channel mixing). Small filters (3x3) capture fine detail, need fewer parameters and, when stacked, give a large effective receptive field. Large filters capture broader patterns but cost more parameters.",
        "2. Stride, S: The number of pixels by which the filter moves each step. S = 1 moves one pixel (detailed, large output); S = 2 skips pixels (output roughly halves), acting like down-sampling and reducing computation.",
        "3. Padding, P: Adding extra border pixels (usually zeros) around the input. Valid padding (P = 0) shrinks the output; Same padding keeps output size equal to input size (P = (F-1)/2 for S = 1). Padding preserves information at the borders and prevents rapid shrinking in deep networks.",
        "4. Number of filters, K: Determines the depth of the output volume (number of feature maps). More filters = more features learned but more parameters and computation. Common values: 32, 64, 128, 256 (typically increasing in deeper layers).",
        "Output size formula:",
        "Numerical example: Input 32x32x3, K = 10 filters of 5x5, S = 1, P = 2: output = (32 - 5 + 4)/1 + 1 = 32, so volume 32x32x10. Parameters = (5x5x3 + 1) x 10 = 760."
      ],
      "mathOrCode": "Output width  = (W - F + 2P) / S + 1\nOutput height = (H - F + 2P) / S + 1\nOutput depth  = K\nParameters    = (F x F x C_in + 1) x K",
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.4-2.5.1 (p.6-9). Output size & parameter count (5*5*3+1)*10 = 760 mathematically verified."
      ]
    }
  },
  {
    "id": "PDF-Q15",
    "module": 2,
    "topic": "Q15. Explain the purpose of activation functions like ReLU and why they are applied after convolution.",
    "question": "Q15. Explain the purpose of activation functions like ReLU and why they are applied after convolution.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q15 (pp.16) · Asked in 2/4 VTU papers",
    "diagramId": "activations",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.16 (Ch.2 p.10-12 · Sec 2.5.2)",
      "sectionLabel": "Ch.2 p.10-12 · Sec 2.5.2",
      "screenshotPath": "/textbook-pages/m2-p11-activations.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-2-2-activations.png",
      "figureLabel": "Fig 2.2 Activation Functions",
      "videoPage": "Video p.7"
    },
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.5.2 (p.10-12) & Passing Package Q2.3. ReLU 6x faster convergence over tanh matches textbook.",
    "crashBullets": [
      "Purpose of activation functions: Convolution is a linear operation. Stacking linear layers gives only another linear mapping, no matter how deep. An activation function applies a non-linear function element-wis...",
      "Negative values in the feature map become 0, positive values pass unchanged.",
      "Introduces non-linearity to the feature maps.",
      "Mitigates vanishing gradient: gradient is 1 for positive inputs, unlike sigmoid/tanh which saturate.",
      "Computationally cheap: just a threshold; no exponentials."
    ],
    "crashFormula": "f(x) = max(0, x)     f'(x) = 1 for x > 0, 0 for x < 0",
    "fullAnswer": {
      "definition": "Purpose of activation functions: Convolution is a linear operation. Stacking linear layers gives only another linear mapping, no matter how deep. An activation function applies a non-linear function element-wise so that the network can learn complex, non-linear decision boundaries and represent complicated patterns of real images.",
      "workingSteps": [
        "Purpose of activation functions: Convolution is a linear operation. Stacking linear layers gives only another linear mapping, no matter how deep. An activation function applies a non-linear function element-wise so that the network can learn complex, non-linear decision boundaries and represent complicated patterns of real images.",
        "ReLU (Rectified Linear Unit)",
        "Negative values in the feature map become 0, positive values pass unchanged.",
        "Why ReLU after convolution:\n• Introduces non-linearity to the feature maps.\n• Mitigates vanishing gradient: gradient is 1 for positive inputs, unlike sigmoid/tanh which saturate.\n• Computationally cheap: just a threshold; no exponentials.\n• Sparse activation: many neurons output zero, giving efficient and more robust representations.\n• Faster convergence: AlexNet trained about 6 times faster with ReLU than tanh.\n• It keeps only features that are present (positive responses) and suppresses absent ones.",
        "Drawbacks and variants:\n• Dying ReLU: neurons stuck at 0 never update. Variants: Leaky ReLU (0.01x for x < 0), Parametric ReLU, ELU.\n• Other activations: sigmoid, tanh (used in RNN/LSTM gates), softmax (output layer).",
        "Order in a CNN block: Convolution -> (Batch Norm) -> ReLU -> Pooling."
      ],
      "mathOrCode": "f(x) = max(0, x)     f'(x) = 1 for x > 0, 0 for x < 0",
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.5.2 (p.10-12) & Passing Package Q2.3. ReLU 6x faster convergence over tanh matches textbook."
      ]
    }
  },
  {
    "id": "PDF-Q16",
    "module": 2,
    "topic": "Q16. Describe the Pooling layer (Max and Average pooling) and explain how it helps in reducing spatial dimensions.",
    "question": "Q16. Describe the Pooling layer (Max and Average pooling) and explain how it helps in reducing spatial dimensions.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.4(a)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q16 (pp.17) · Asked in 3/4 VTU papers",
    "diagramId": "pooling-2x2",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.17 (Ch.2 p.13-14 · Sec 2.5.3)",
      "sectionLabel": "Ch.2 p.13-14 · Sec 2.5.3",
      "screenshotPath": "/textbook-pages/m2-p14-maxpool.png"
    },
    "asciiDiagram": "Input 4x4            Max pool       Avg pool\n1 3 2 1\n5 6 1 2        ->    6  2    |      3.75 1.5\n7 2 4 8              7  9    |      2.50  6.00  (exact: 10/4=2.50, 24/4=6.00)\n1 0 9 3",
    "crossVerificationNote": "CROSS-VERIFICATION CORRECTION: In the 4x4 example [1,3,2,1; 5,6,1,2; 7,2,4,8; 1,0,9,3], exact Avg Pool (2x2, S=2) is [3.75, 1.50; 2.50, 6.00] (PDF printed approx. 3.0 & 5.25). Max Pool [6, 2; 7, 9] is exact.",
    "crashBullets": [
      "Pooling layer: A pooling (sub-sampling) layer is inserted between successive convolution layers. It slides a window (typically 2x2) with a stride (typically 2) over each feature map independently and replaces e...",
      "Max pooling: Takes the maximum value in each window; keeps the strongest activation (most prominent feature).",
      "Average pooling: Takes the average of values in the window; keeps a smoothed summary of the region. Global average pooling averages whole feature maps and is used in modern networks instead of large FC layers.",
      "Check: top-left window [1 3; 5 6]: max = 6, average = 15/4 = 3.75.",
      "How it reduces spatial dimensions: Output size = (W - F)/S + 1. With F = 2, S = 2, a 28x28 map becomes 14x14 - height and width are halved and the number of activations falls to 25%."
    ],
    "fullAnswer": {
      "definition": "Pooling layer: A pooling (sub-sampling) layer is inserted between successive convolution layers. It slides a window (typically 2x2) with a stride (typically 2) over each feature map independently and replaces each window by a single summary value. It has no learnable parameters and does not change the depth.",
      "workingSteps": [
        "Pooling layer: A pooling (sub-sampling) layer is inserted between successive convolution layers. It slides a window (typically 2x2) with a stride (typically 2) over each feature map independently and replaces each window by a single summary value. It has no learnable parameters and does not change the depth.",
        "Max pooling: Takes the maximum value in each window; keeps the strongest activation (most prominent feature).",
        "Average pooling: Takes the average of values in the window; keeps a smoothed summary of the region. Global average pooling averages whole feature maps and is used in modern networks instead of large FC layers.",
        "Example (2x2, stride 2)",
        "Check: top-left window [1 3; 5 6]: max = 6, average = 15/4 = 3.75.",
        "How it reduces spatial dimensions: Output size = (W - F)/S + 1. With F = 2, S = 2, a 28x28 map becomes 14x14 - height and width are halved and the number of activations falls to 25%.",
        "Benefits:\n• Reduces computation and memory for subsequent layers; fewer parameters in FC layers.\n• Controls overfitting.\n• Gives small translation invariance - small shifts of the feature do not change the output.\n• Increases the receptive field of later layers, letting them see larger context.",
        "Max pooling usually works better for detecting presence of features, average pooling for smoother background information."
      ],
      "applicationsAndLimits": [
        "CROSS-VERIFICATION CORRECTION: In the 4x4 example [1,3,2,1; 5,6,1,2; 7,2,4,8; 1,0,9,3], exact Avg Pool (2x2, S=2) is [3.75, 1.50; 2.50, 6.00] (PDF printed approx. 3.0 & 5.25). Max Pool [6, 2; 7, 9] is exact."
      ]
    }
  },
  {
    "id": "PDF-Q17",
    "module": 2,
    "topic": "Q17. Explain the function of the Fully Connected (FC) layer in a CNN architecture.",
    "question": "Q17. Explain the function of the Fully Connected (FC) layer in a CNN architecture.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 6
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.3(a)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q17 (pp.17–18) · Asked in 4/4 VTU papers",
    "diagramId": "cnn-stack",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.17–18 (Ch.2 p.14 · Sec 2.5.4)",
      "sectionLabel": "Ch.2 p.14 · Sec 2.5.4",
      "screenshotPath": "/textbook-pages/m2-p9-cnn-arch.png"
    },
    "asciiDiagram": "Feature maps 5x5x16 -> Flatten (400) -> FC 120 -> FC 84 -> Softmax 10 classes",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.5.4 (p.14): Flatten 5x5x16 -> 400 -> FC 120 -> FC 84 -> Softmax 10.",
    "crashBullets": [
      "Definition: In a fully connected (dense) layer every neuron is connected to all neurons of the previous layer. It computes y = g(Wx + b). It is placed at the end of the CNN after the convolution/pooling stages.",
      "Flattening: the final 3-D feature volume (e.g., 5x5x16) is converted into a 1-D vector (400 values) and given to the FC layer.",
      "Global combination of features: convolution layers detect local features; the FC layers combine them non-locally to decide which combination of features corresponds to which class (e.g., eyes + nose + mouth = f...",
      "Classification: the last FC layer has one neuron per class and, with Softmax, outputs class probabilities.",
      "Learning non-linear decision boundary: hidden FC layers with ReLU add further non-linear transformation."
    ],
    "fullAnswer": {
      "definition": "Definition: In a fully connected (dense) layer every neuron is connected to all neurons of the previous layer. It computes y = g(Wx + b). It is placed at the end of the CNN after the convolution/pooling stages.",
      "workingSteps": [
        "Definition: In a fully connected (dense) layer every neuron is connected to all neurons of the previous layer. It computes y = g(Wx + b). It is placed at the end of the CNN after the convolution/pooling stages.",
        "Functions:\n• Flattening: the final 3-D feature volume (e.g., 5x5x16) is converted into a 1-D vector (400 values) and given to the FC layer.\n• Global combination of features: convolution layers detect local features; the FC layers combine them non-locally to decide which combination of features corresponds to which class (e.g., eyes + nose + mouth = face).\n• Classification: the last FC layer has one neuron per class and, with Softmax, outputs class probabilities.\n• Learning non-linear decision boundary: hidden FC layers with ReLU add further non-linear transformation.\n• Regression head: for bounding box or continuous output, FC layer gives numeric values.",
        "Characteristics:\n• Contains the majority of the parameters of a classic CNN (in AlexNet/VGG, FC layers hold ~90% of parameters), e.g., 4096 x 4096 weights.\n• Prone to overfitting, hence Dropout is used with FC layers.\n• Needs fixed-size input; modern networks replace them by global average pooling or 1x1 convolution (fully convolutional networks)."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.5.4 (p.14): Flatten 5x5x16 -> 400 -> FC 120 -> FC 84 -> Softmax 10."
      ]
    }
  },
  {
    "id": "PDF-Q18",
    "module": 2,
    "topic": "Q18. Discuss the concept of Local Receptive Fields and why they are important for image processing.",
    "question": "Q18. Discuss the concept of Local Receptive Fields and why they are important for image processing.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.4(a)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q18 (pp.18) · Asked in 3/4 VTU papers",
    "diagramId": "conv-operation",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.18 (Ch.2 p.1, 8 · Sec 2.2 & 2.5.1)",
      "sectionLabel": "Ch.2 p.1, 8 · Sec 2.2 & 2.5.1"
    },
    "asciiDiagram": "Input image (pixels)           Hidden layer neuron\n . . . . . . . .\n . [x x x] . . .   ---->  one neuron connected only to the 3x3 patch\n . [x x x] . . .          (local receptive field); next neuron looks\n . [x x x] . . .          at the patch shifted by the stride",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.2 & 2.5.1 (p.1, 8): local receptive field, weight sharing, Hubel & Wiesel visual cortex.",
    "crashBullets": [
      "Concept: In a fully connected network each hidden neuron sees every input pixel. In a CNN each neuron in a convolution layer is connected only to a small localised region of the previous layer - its local recep...",
      "Spatial correlation: pixels close together are strongly related (edges, textures), while distant pixels are less related; local fields exploit this.",
      "Feature detection: allows detection of local patterns such as edges, corners, blobs.",
      "Fewer parameters: a 5x5 field has 25 weights compared with thousands in a dense connection; this reduces memory and overfitting.",
      "Parameter sharing and translation invariance: same weights applied at every location detect the feature anywhere."
    ],
    "fullAnswer": {
      "definition": "Concept: In a fully connected network each hidden neuron sees every input pixel. In a CNN each neuron in a convolution layer is connected only to a small localised region of the previous layer - its local receptive field (e.g., a 3x3 or 5x5 patch). The filter slides across the image, so neighbouring neurons have overlapping receptive fields that together cover the whole image.",
      "workingSteps": [
        "Concept: In a fully connected network each hidden neuron sees every input pixel. In a CNN each neuron in a convolution layer is connected only to a small localised region of the previous layer - its local receptive field (e.g., a 3x3 or 5x5 patch). The filter slides across the image, so neighbouring neurons have overlapping receptive fields that together cover the whole image.",
        "Why important in image processing:\n• Spatial correlation: pixels close together are strongly related (edges, textures), while distant pixels are less related; local fields exploit this.\n• Feature detection: allows detection of local patterns such as edges, corners, blobs.\n• Fewer parameters: a 5x5 field has 25 weights compared with thousands in a dense connection; this reduces memory and overfitting.\n• Parameter sharing and translation invariance: same weights applied at every location detect the feature anywhere.\n• Hierarchical learning: deeper layers have a bigger effective receptive field (stacking two 3x3 layers gives 5x5, three give 7x7), building from edges to objects.\n• Inspired by the visual cortex (Hubel and Wiesel), where neurons respond to stimuli only in a restricted region of the visual field.",
        "Hence local receptive fields give CNNs efficiency, robustness and the ability to scale to large images."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.2 & 2.5.1 (p.1, 8): local receptive field, weight sharing, Hubel & Wiesel visual cortex."
      ]
    }
  },
  {
    "id": "PDF-Q19",
    "module": 2,
    "topic": "Q19. Explain the concept of \"Stride\" and \"Padding\" with diagrams showing their effect on the output volume.",
    "question": "Q19. Explain the concept of \"Stride\" and \"Padding\" with diagrams showing their effect on the output volume.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.4(a)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q19 (pp.18–19) · Asked in 3/4 VTU papers",
    "diagramId": "stride-padding",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.18–19 (Ch.2 p.8-9 · Sec 2.5.1)",
      "sectionLabel": "Ch.2 p.8-9 · Sec 2.5.1"
    },
    "asciiDiagram": "Input 7x7, filter 3x3\nStride 1: positions 1,2,3,4,5 horizontally -> output 5x5\nStride 2: positions 1,3,5            -> output 3x3\n\nS=1: [###]....      S=2: [###]....\n      [###]...           ..[###]..\n       [###]..           ....[###]\n(window moves 1 pixel)   (window moves 2 pixels)\n\nOriginal 5x5            Zero padded (P=1) 7x7\nx x x x x               0 0 0 0 0 0 0\nx x x x x               0 x x x x x 0\nx x x x x      ->       0 x x x x x 0\nx x x x x               0 x x x x x 0\nx x x x x               0 x x x x x 0\n                        0 0 0 0 0 0 0",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.5.1 (p.8-9): Valid (P=0), Same P=(F-1)/2, Full P=F-1 & floor((W-F+2P)/S)+1 verified.",
    "crashBullets": [
      "Stride: Stride (S) is the step size by which the filter shifts across the input. A larger stride reduces output size.",
      "Output size = (W - F)/S + 1 : (7-3)/1 + 1 = 5 ; (7-3)/2 + 1 = 3.",
      "Padding: Padding adds P rows/columns of zeros around the input border.",
      "Valid padding (P = 0): no padding; output smaller. 5x5 input with 3x3 filter, S=1 -> 3x3.",
      "Same padding: P = (F-1)/2; with P=1 the output is (5-3+2)/1+1 = 5, i.e., 5x5 (same size)."
    ],
    "crashFormula": "Output = floor((W - F + 2P)/S) + 1",
    "fullAnswer": {
      "definition": "Stride: Stride (S) is the step size by which the filter shifts across the input. A larger stride reduces output size.",
      "workingSteps": [
        "Stride: Stride (S) is the step size by which the filter shifts across the input. A larger stride reduces output size.",
        "Output size = (W - F)/S + 1 : (7-3)/1 + 1 = 5 ; (7-3)/2 + 1 = 3.",
        "Padding: Padding adds P rows/columns of zeros around the input border.\n• Valid padding (P = 0): no padding; output smaller. 5x5 input with 3x3 filter, S=1 -> 3x3.\n• Same padding: P = (F-1)/2; with P=1 the output is (5-3+2)/1+1 = 5, i.e., 5x5 (same size).\n• Full padding: P = F-1; output larger than input.",
        "General formula:",
        "Effects: Example: W=32, F=5, P=2, S=1 -> 32 (size preserved); W=32, F=5, P=0, S=2 -> floor(27/2)+1 = 14."
      ],
      "mathOrCode": "Output = floor((W - F + 2P)/S) + 1",
      "comparisonTable": {
        "headers": [
          "Setting",
          "Effect on output volume"
        ],
        "rows": [
          [
            "Increase stride",
            "Output shrinks, less computation, loss of fine detail"
          ],
          [
            "Stride 1",
            "Maximum overlap and detail"
          ],
          [
            "Increase padding",
            "Output grows; border information retained"
          ],
          [
            "No padding",
            "Output shrinks every layer; border pixels used less"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.5.1 (p.8-9): Valid (P=0), Same P=(F-1)/2, Full P=F-1 & floor((W-F+2P)/S)+1 verified."
      ]
    }
  },
  {
    "id": "PDF-Q20",
    "module": 2,
    "topic": "Q20. Describe the Dropout technique and explain how it helps in preventing overfitting in neural networks.",
    "question": "Q20. Describe the Dropout technique and explain how it helps in preventing overfitting in neural networks.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.5(b)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q20 (pp.19–21) · Asked in 3/4 VTU papers",
    "diagramId": "dropout-net",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.19–21 (Ch.2 p.15 · Sec 2.5.5 & Ch.3 p.18)",
      "sectionLabel": "Ch.2 p.15 · Sec 2.5.5 & Ch.3 p.18",
      "screenshotPath": "/textbook-pages/m3-p18-dropout.png"
    },
    "asciiDiagram": "Full network:        With dropout (training):\nO   O   O            O   X   O\nO   O   O      ->    X   O   O      (X = dropped neuron, output set to 0)\nO   O   O            O   O   X",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.5.5 (p.15) & Ch.3 Sec 3.5.3 (p.18). Srivastava et al. (2014) test-time (1-p) scaling verified.",
    "crashBullets": [
      "Overfitting: Large networks have many parameters and may memorise the training data (including noise) - training accuracy is high but test accuracy is low. Neurons develop co-adaptation, depending on specific o...",
      "Dropout (Srivastava, Hinton et al., 2014)",
      "During training, at each iteration every neuron (in a chosen layer) is randomly 'dropped out' - temporarily removed along with its connections - with probability p (e.g., p = 0.5 for hidden FC layers, 0.2 for i...",
      "At test time: All neurons are active, but outputs are scaled by (1 - p) (or equivalently, inverted dropout divides activations by (1-p) during training) so that the expected activation stays the same.",
      "Breaks co-adaptation: a neuron cannot rely on specific neighbours, so it must learn robust, independently useful features."
    ],
    "fullAnswer": {
      "definition": "Overfitting: Large networks have many parameters and may memorise the training data (including noise) - training accuracy is high but test accuracy is low. Neurons develop co-adaptation, depending on specific other neurons.",
      "workingSteps": [
        "Overfitting: Large networks have many parameters and may memorise the training data (including noise) - training accuracy is high but test accuracy is low. Neurons develop co-adaptation, depending on specific other neurons.",
        "Dropout (Srivastava, Hinton et al., 2014)",
        "During training, at each iteration every neuron (in a chosen layer) is randomly 'dropped out' - temporarily removed along with its connections - with probability p (e.g., p = 0.5 for hidden FC layers, 0.2 for input). A different thinned sub-network is trained on each mini-batch.",
        "At test time: All neurons are active, but outputs are scaled by (1 - p) (or equivalently, inverted dropout divides activations by (1-p) during training) so that the expected activation stays the same.",
        "How it prevents overfitting:\n• Breaks co-adaptation: a neuron cannot rely on specific neighbours, so it must learn robust, independently useful features.\n• Ensemble effect: training 2n different thinned networks with shared weights; test-time network approximates averaging of all, which reduces variance.\n• Acts as regularisation by adding noise to the hidden representations.\n• Sparse representations and reduced effective capacity.",
        "Practical points:\n• Usually applied after FC layers (and sometimes after conv layers with lower rate).\n• Increases training time (more epochs needed) but improves generalisation.\n• Used together with L2 weight decay, data augmentation, batch normalisation, early stopping.",
        "Classic Architectures:"
      ],
      "mathOrCode": "• Keras: Dropout(0.5).",
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.5.5 (p.15) & Ch.3 Sec 3.5.3 (p.18). Srivastava et al. (2014) test-time (1-p) scaling verified."
      ]
    }
  },
  {
    "id": "PDF-Q21",
    "module": 3,
    "topic": "Q21. Explain the step-by-step process of training a CNN using the Backpropagation algorithm.",
    "question": "Q21. Explain the step-by-step process of training a CNN using the Backpropagation algorithm.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.5(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.5(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.5(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q21 (pp.22) · Asked in 3/4 VTU papers",
    "diagramId": "cnn-stack",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.22 (Ch.3 p.1-9 · Sec 3.2)",
      "sectionLabel": "Ch.3 p.1-9 · Sec 3.2"
    },
    "asciiDiagram": "Forward :  X --> Conv --> ReLU --> Pool --> FC --> Softmax --> Loss\nBackward:  dX <-- dConv <-- dReLU <-- dPool <-- dFC <-- dSoftmax <-- dLoss",
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.2 (p.1-9) & Passing Package Q3.1: forward pass, softmax+CE gradient (y_hat-y), conv/pool/ReLU backprop.",
    "crashBullets": [
      "Backpropagation computes the gradient of the loss with respect to every weight using the chain rule, and gradient descent uses these gradients to update the weights.",
      "Step 1 - Initialise all filters, weights and biases with small random values (Xavier/He initialisation).",
      "Step 2 - Forward pass: input image -> Convolution -> ReLU -> Pooling -> ... -> Flatten -> FC -> Softmax, producing predicted probabilities y-hat.",
      "Step 3 - Compute loss: e.g., cross-entropy L = - SUM yk log(y-hatk) between prediction and true label.",
      "Step 4 - Backward pass (backpropagation): propagate the error from the output towards the input layer."
    ],
    "fullAnswer": {
      "definition": "Backpropagation computes the gradient of the loss with respect to every weight using the chain rule, and gradient descent uses these gradients to update the weights.",
      "workingSteps": [
        "Backpropagation computes the gradient of the loss with respect to every weight using the chain rule, and gradient descent uses these gradients to update the weights.",
        "Steps:\n• Step 1 - Initialise all filters, weights and biases with small random values (Xavier/He initialisation).\n• Step 2 - Forward pass: input image -> Convolution -> ReLU -> Pooling -> ... -> Flatten -> FC -> Softmax, producing predicted probabilities y-hat.\n• Step 3 - Compute loss: e.g., cross-entropy L = - SUM yk log(y-hatk) between prediction and true label.\n• Step 4 - Backward pass (backpropagation): propagate the error from the output towards the input layer.\n• Step 5 - Update weights: w = w - eta * dL/dw (SGD/Adam), also for biases and filters. Because filter weights are shared, gradients from all positions are summed.\n• Step 6 - Repeat for every mini-batch (one pass over dataset = one epoch) for many epochs.\n• Step 7 - Monitor training and validation loss/accuracy; apply early stopping, adjust learning rate.",
        "Key points:\n• Efficient because intermediate activations from the forward pass are cached and reused.\n• Gradient accumulation across shared filter positions; pooling has no weights to update.\n• Training stops when loss converges or validation error rises."
      ],
      "mathOrCode": "Output layer : dL/dz = y_hat - y            (softmax + cross-entropy)\nFC layer     : dL/dW = (dL/dz) . a^T ;  dL/da_prev = W^T . (dL/dz)\nReLU layer   : gradient passes only where input > 0 (else 0)\nPool layer   : max-pool routes gradient to the max position only;\n               avg-pool distributes it equally over the window\nConv layer   : dL/dFilter = convolution of input with dL/dOutput\n               dL/dInput  = full convolution of dL/dOutput with rotated filter\nChain rule   : dL/dw_l = dL/dout_L x ... x dout_l/dw_l",
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.2 (p.1-9) & Passing Package Q3.1: forward pass, softmax+CE gradient (y_hat-y), conv/pool/ReLU backprop."
      ]
    }
  },
  {
    "id": "PDF-Q22",
    "module": 3,
    "topic": "Q22. Discuss the challenges associated with training deep networks, specifically the Vanishing and Exploding Gradient problems.",
    "question": "Q22. Discuss the challenges associated with training deep networks, specifically the Vanishing and Exploding Gradient problems.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.5(b)",
          "Q.6(c)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q22 (pp.22–23) · Asked in 3/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.22–23 (Ch.3 p.14-18 · Sec 3.5.1)",
      "sectionLabel": "Ch.3 p.14-18 · Sec 3.5.1",
      "screenshotPath": "/textbook-pages/m3-p15-sigmoid-deriv.png"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.5.1 (p.14-18): sigmoid max derivative 0.25 causing exponential decay; ReLU, Xavier/He, BN, ResNet remedies.",
    "crashBullets": [
      "Vanishing gradient: If each factor has magnitude less than 1 (e.g., sigmoid derivative has a maximum of 0.25, small weights), the product shrinks exponentially with depth. Early layers receive almost zero gradi...",
      "Exploding gradient: If factors are greater than 1 (large weights), the product grows exponentially. Gradients become huge, weight updates are very large, the loss oscillates or becomes NaN/infinity. Common in d...",
      "Vanishing: early layers' weights barely change, training loss decreases extremely slowly.",
      "Exploding: loss suddenly becomes NaN, weights very large, unstable training.",
      "Overfitting, high computational cost, local minima/saddle points, need for hyperparameter tuning, internal covariate shift, and need for large data."
    ],
    "fullAnswer": {
      "definition": "Background: In backpropagation the gradient of the loss with respect to an early layer is a product of many terms (weights x derivatives of activations) from all later layers:",
      "workingSteps": [
        "Background: In backpropagation the gradient of the loss with respect to an early layer is a product of many terms (weights x derivatives of activations) from all later layers:",
        "Vanishing gradient: If each factor has magnitude less than 1 (e.g., sigmoid derivative has a maximum of 0.25, small weights), the product shrinks exponentially with depth. Early layers receive almost zero gradient, so they learn very slowly or not at all; training stalls and accuracy stays poor.",
        "Exploding gradient: If factors are greater than 1 (large weights), the product grows exponentially. Gradients become huge, weight updates are very large, the loss oscillates or becomes NaN/infinity. Common in deep and recurrent networks.",
        "Symptoms:\n• Vanishing: early layers' weights barely change, training loss decreases extremely slowly.\n• Exploding: loss suddenly becomes NaN, weights very large, unstable training.",
        "Remedies:",
        "Other challenges in training deep networks:\n• Overfitting, high computational cost, local minima/saddle points, need for hyperparameter tuning, internal covariate shift, and need for large data."
      ],
      "mathOrCode": "dL/dw_1 = dL/dout_L x PRODUCT_{l=2..L} ( W_l . g'(z_l) ) x ...",
      "comparisonTable": {
        "headers": [
          "Technique",
          "How it helps"
        ],
        "rows": [
          [
            "ReLU / Leaky ReLU",
            "Derivative = 1 for positive inputs, no saturation"
          ],
          [
            "Weight initialisation (Xavier, He)",
            "Keeps variance of activations and gradients stable across layers"
          ],
          [
            "Batch normalisation",
            "Normalises layer inputs, stabilises gradient scale"
          ],
          [
            "Residual (skip) connections - ResNet",
            "Gradient flows directly through identity path"
          ],
          [
            "Gradient clipping",
            "Rescales gradient if its norm exceeds a threshold (exploding)"
          ],
          [
            "LSTM / GRU gates",
            "Maintain gradient over long sequences in RNNs"
          ],
          [
            "Smaller learning rate, adaptive optimisers",
            "Avoid overshooting"
          ],
          [
            "Layer-wise pre-training",
            "Historic approach (autoencoders / RBMs)"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.5.1 (p.14-18): sigmoid max derivative 0.25 causing exponential decay; ReLU, Xavier/He, BN, ResNet remedies."
      ]
    }
  },
  {
    "id": "PDF-Q23",
    "module": 3,
    "topic": "Q23. Compare Batch Gradient Descent, Stochastic Gradient Descent (SGD), and Mini-batch Gradient Descent.",
    "question": "Q23. Compare Batch Gradient Descent, Stochastic Gradient Descent (SGD), and Mini-batch Gradient Descent.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.2(b)",
          "Q.6(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.2(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q23 (pp.23–24) · Asked in 4/4 VTU papers",
    "diagramId": "gd-variants",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.23–24 (Ch.3 p.10-12 · Sec 3.4.1 & Ch.8 p.14)",
      "sectionLabel": "Ch.3 p.10-12 · Sec 3.4.1 & Ch.8 p.14"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.4.1 (p.10-12) & Ch.8 Sec 8.1.3 (p.14-18) + Passing Package Q3.2. Asked in 4/4 papers.",
    "crashBullets": [
      "All three minimise the loss J(w) by w = w - eta * gradient; they differ in how many training samples are used to compute the gradient per update (m = total samples).",
      "Batch Gradient Descent: Uses the entire dataset for one update: w = w - eta * (1/m) SUMi=1..m grad Li. Gives accurate, smooth gradient and stable convergence (to the global minimum for convex loss) but each upd...",
      "Stochastic Gradient Descent (SGD)",
      "Uses one sample (random) per update. Updates are very fast and frequent, can learn online, and the noise helps escape local minima/saddle points. But the path is very noisy (high variance), loss fluctuates, nev...",
      "Mini-batch Gradient Descent: Uses a small batch (e.g., 32, 64, 128, 256 samples) per update. It balances the two: reduced variance compared to SGD, efficient matrix operations on GPUs, memory-friendly, faster c..."
    ],
    "fullAnswer": {
      "definition": "All three minimise the loss J(w) by w = w - eta * gradient; they differ in how many training samples are used to compute the gradient per update (m = total samples).",
      "workingSteps": [
        "All three minimise the loss J(w) by w = w - eta * gradient; they differ in how many training samples are used to compute the gradient per update (m = total samples).",
        "Batch Gradient Descent: Uses the entire dataset for one update: w = w - eta * (1/m) SUMi=1..m grad Li. Gives accurate, smooth gradient and stable convergence (to the global minimum for convex loss) but each update is very slow and memory-hungry; impossible for huge datasets, cannot update online, and may get stuck in local minima.",
        "Stochastic Gradient Descent (SGD)",
        "Uses one sample (random) per update. Updates are very fast and frequent, can learn online, and the noise helps escape local minima/saddle points. But the path is very noisy (high variance), loss fluctuates, never settles exactly and does not exploit vectorised hardware.",
        "Mini-batch Gradient Descent: Uses a small batch (e.g., 32, 64, 128, 256 samples) per update. It balances the two: reduced variance compared to SGD, efficient matrix operations on GPUs, memory-friendly, faster convergence. It is the default in deep learning (and 'SGD' in frameworks usually means mini-batch)."
      ],
      "mathOrCode": "Contours: Batch = straight path to minimum; SGD = erratic zig-zag;\nMini-batch = mostly direct path with small fluctuations.",
      "comparisonTable": {
        "headers": [
          "Feature",
          "Batch GD",
          "SGD",
          "Mini-batch GD"
        ],
        "rows": [
          [
            "Samples per update",
            "All (m)",
            "1",
            "B (e.g., 32-256)"
          ],
          [
            "Updates per epoch",
            "1",
            "m",
            "m/B"
          ],
          [
            "Gradient quality",
            "Exact",
            "Very noisy",
            "Moderately noisy"
          ],
          [
            "Speed per update",
            "Slow",
            "Very fast",
            "Fast"
          ],
          [
            "Memory",
            "High",
            "Low",
            "Moderate"
          ],
          [
            "Convergence path",
            "Smooth",
            "Zig-zag",
            "Slightly noisy, stable"
          ],
          [
            "Escape local minima",
            "Poor",
            "Good",
            "Good"
          ],
          [
            "GPU efficiency",
            "Good (but memory-limited)",
            "Poor",
            "Excellent"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.4.1 (p.10-12) & Ch.8 Sec 8.1.3 (p.14-18) + Passing Package Q3.2. Asked in 4/4 papers."
      ]
    }
  },
  {
    "id": "PDF-Q24",
    "module": 3,
    "topic": "Q24. Explain the working principles of advanced optimization algorithms like Adam and RMSProp.",
    "question": "Q24. Explain the working principles of advanced optimization algorithms like Adam and RMSProp.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.6(a)",
          "Q.6(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.6(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q24 (pp.24) · Asked in 2/4 VTU papers",
    "diagramId": "gd-variants",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.24 (Ch.3 p.12-14 · Sec 3.4.2)",
      "sectionLabel": "Ch.3 p.12-14 · Sec 3.4.2"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.4.2 (p.12-14) & Passing Package Q3.2. RMSProp & Adam first/second moments + bias correction equations verified.",
    "crashBullets": [
      "Plain SGD uses a single learning rate for all parameters, which is slow in ravines and sensitive to scaling. Adaptive methods adjust the step for each parameter using the history of gradients.",
      "Accumulates an exponentially decaying average of past gradients, damping oscillations and accelerating along consistent directions.",
      "RMSProp (Root Mean Square Propagation, Hinton)",
      "Divides the learning rate by a running average of the squared gradients, so parameters with large gradients get smaller steps and those with small gradients get larger steps. It fixes AdaGrad's problem of the l...",
      "Adam (Adaptive Moment Estimation, Kingma and Ba, 2014)"
    ],
    "fullAnswer": {
      "definition": "Plain SGD uses a single learning rate for all parameters, which is slow in ravines and sensitive to scaling. Adaptive methods adjust the step for each parameter using the history of gradients.",
      "workingSteps": [
        "Plain SGD uses a single learning rate for all parameters, which is slow in ravines and sensitive to scaling. Adaptive methods adjust the step for each parameter using the history of gradients.",
        "Momentum (basis)",
        "Accumulates an exponentially decaying average of past gradients, damping oscillations and accelerating along consistent directions.",
        "RMSProp (Root Mean Square Propagation, Hinton)",
        "Divides the learning rate by a running average of the squared gradients, so parameters with large gradients get smaller steps and those with small gradients get larger steps. It fixes AdaGrad's problem of the learning rate shrinking to zero.",
        "Adam (Adaptive Moment Estimation, Kingma and Ba, 2014)",
        "Combines Momentum (first moment) and RMSProp (second moment) with bias correction.",
        "Comparison:\n• Adam: default eta = 0.001; works well with sparse gradients and noisy objectives; low memory.\n• Sometimes SGD+momentum generalises slightly better; AdamW decouples weight decay."
      ],
      "mathOrCode": "v = beta*v + (1-beta)*g ;  w = w - eta*v\n\ns = rho*s + (1 - rho)*g^2         (rho ~ 0.9)\nw = w - eta * g / ( sqrt(s) + eps )  (eps ~ 1e-8)\n\nm = beta1*m + (1 - beta1)*g          (mean of gradients, beta1 = 0.9)\nv = beta2*v + (1 - beta2)*g^2        (mean of squared gradients, beta2 = 0.999)\nm_hat = m / (1 - beta1^t) ;  v_hat = v / (1 - beta2^t)    (bias correction)\nw = w - eta * m_hat / ( sqrt(v_hat) + eps )",
      "comparisonTable": {
        "headers": [
          "Feature",
          "SGD",
          "RMSProp",
          "Adam"
        ],
        "rows": [
          [
            "Learning rate",
            "Single, fixed",
            "Per-parameter adaptive",
            "Per-parameter adaptive"
          ],
          [
            "Momentum",
            "No (optional)",
            "No",
            "Yes"
          ],
          [
            "Squared-gradient average",
            "No",
            "Yes",
            "Yes"
          ],
          [
            "Bias correction",
            "-",
            "No",
            "Yes"
          ],
          [
            "Convergence",
            "Slow",
            "Fast",
            "Fast, robust defaults"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.4.2 (p.12-14) & Passing Package Q3.2. RMSProp & Adam first/second moments + bias correction equations verified."
      ]
    }
  },
  {
    "id": "PDF-Q25",
    "module": 3,
    "topic": "Q25. Describe the architecture of LeNet-5 and explain the function of each layer in the network.",
    "question": "Q25. Describe the architecture of LeNet-5 and explain the function of each layer in the network.",
    "marksRange": "10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.5(b)",
          "Q.6(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.5(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q25 (pp.24–25) · Asked in 3/4 VTU papers",
    "diagramId": "lenet5",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.24–25 (Ch.3 p.2-4 · Sec 3.2)",
      "sectionLabel": "Ch.3 p.2-4 · Sec 3.2",
      "screenshotPath": "/textbook-pages/m3-p2-lenet.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-3-1-lenet5.png",
      "figureLabel": "Fig 3.1 LeNet-5 32x32 Pipeline",
      "videoPage": "Video p.11"
    },
    "asciiDiagram": "INPUT 32x32x1\n -> C1: Conv 6 filters 5x5          -> 28x28x6\n -> S2: Avg Pool 2x2, stride 2      -> 14x14x6\n -> C3: Conv 16 filters 5x5         -> 10x10x16\n -> S4: Avg Pool 2x2, stride 2      -> 5x5x16\n -> C5: Conv 120 filters 5x5 (FC)   -> 1x1x120\n -> F6: Fully connected 84 units\n -> OUTPUT: 10 units (digits 0-9)",
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.2 (p.2-4) & Passing Package Q3.3. Parameter check: C3 full connectivity = 2416 (original LeNet-5 sparse table = 1516); total ~60K.",
    "crashBullets": [
      "LeNet-5 (Yann LeCun et al., 1998) is the first successful CNN, designed for handwritten digit recognition (MNIST, cheque reading). It has 7 layers (excluding input) with about 60,000 parameters. Input: 32x32 gr...",
      "Activation: tanh/sigmoid (original); average pooling; no padding; trained with backpropagation.",
      "Pattern: Conv -> Pool repeated, then FC - a template for later CNNs.",
      "Used in ATMs/banks for cheque digit reading.",
      "Parameter check: C1 = (5x5x1+1)x6 = 156; C3 (full connectivity) = (5x5x6+1)x16 = 2416; C5 = (5x5x16+1)x120 = 48,120; F6 = 120x84+84 = 10,164; Output = 84x10+10 = 850."
    ],
    "crashFormula": "Output = 84x10+10 = 850.",
    "fullAnswer": {
      "definition": "LeNet-5 (Yann LeCun et al., 1998) is the first successful CNN, designed for handwritten digit recognition (MNIST, cheque reading). It has 7 layers (excluding input) with about 60,000 parameters. Input: 32x32 grayscale image.",
      "workingSteps": [
        "LeNet-5 (Yann LeCun et al., 1998) is the first successful CNN, designed for handwritten digit recognition (MNIST, cheque reading). It has 7 layers (excluding input) with about 60,000 parameters. Input: 32x32 grayscale image.",
        "Features:\n• Activation: tanh/sigmoid (original); average pooling; no padding; trained with backpropagation.\n• Pattern: Conv -> Pool repeated, then FC - a template for later CNNs.\n• Used in ATMs/banks for cheque digit reading.",
        "Parameter check: C1 = (5x5x1+1)x6 = 156; C3 (full connectivity) = (5x5x6+1)x16 = 2416; C5 = (5x5x16+1)x120 = 48,120; F6 = 120x84+84 = 10,164; Output = 84x10+10 = 850."
      ],
      "comparisonTable": {
        "headers": [
          "Layer",
          "Type",
          "Output",
          "Function"
        ],
        "rows": [
          [
            "Input",
            "Image",
            "32x32x1",
            "Digit padded to 32x32 and normalised"
          ],
          [
            "C1",
            "Convolution (6 @ 5x5)",
            "28x28x6",
            "Extracts low-level features: edges, strokes"
          ],
          [
            "S2",
            "Subsampling (avg pool)",
            "14x14x6",
            "Reduces size, gives small shift invariance"
          ],
          [
            "C3",
            "Convolution (16 @ 5x5)",
            "10x10x16",
            "Combines earlier features into higher-level shapes (partial connectivity)"
          ],
          [
            "S4",
            "Subsampling",
            "5x5x16",
            "Further reduction"
          ],
          [
            "C5",
            "Convolution (120 @ 5x5)",
            "1x1x120",
            "Acts as fully connected layer, 120 feature vector"
          ],
          [
            "F6",
            "Fully connected",
            "84",
            "Combines features; 84 = 7x12 bitmap of ASCII character"
          ],
          [
            "Output",
            "FC (RBF/Softmax)",
            "10",
            "Class scores for digits 0-9"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.2 (p.2-4) & Passing Package Q3.3. Parameter check: C3 full connectivity = 2416 (original LeNet-5 sparse table = 1516); total ~60K."
      ]
    }
  },
  {
    "id": "PDF-Q26",
    "module": 3,
    "topic": "Q26. Discuss the AlexNet architecture and identify the specific features that allowed it to outperform previous models.",
    "question": "Q26. Discuss the AlexNet architecture and identify the specific features that allowed it to outperform previous models.",
    "marksRange": "10",
    "appearances": [
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.5(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.6(b)",
          "Q.6(c)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q26 (pp.25–26) · Asked in 2/4 VTU papers",
    "diagramId": "alexnet",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-3-textbook (2).pdf",
      "pdfPage": "Model Ans p.25–26 (Ch.2 p.3-4 · Sec 2.3 & Ch.3)",
      "sectionLabel": "Ch.2 p.3-4 · Sec 2.3 & Ch.3"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-3-2-alexnet.png",
      "figureLabel": "Fig 3.2 AlexNet Architecture",
      "videoPage": "Video p.11"
    },
    "asciiDiagram": "INPUT 227x227x3\n-> Conv1: 96 filters 11x11, stride 4 -> 55x55x96 -> ReLU -> LRN -> MaxPool 3x3 s2 -> 27x27x96\n-> Conv2: 256 filters 5x5, pad 2     -> 27x27x256 -> ReLU -> LRN -> MaxPool -> 13x13x256\n-> Conv3: 384 filters 3x3, pad 1     -> 13x13x384 -> ReLU\n-> Conv4: 384 filters 3x3, pad 1     -> 13x13x384 -> ReLU\n-> Conv5: 256 filters 3x3, pad 1     -> 13x13x256 -> ReLU -> MaxPool -> 6x6x256\n-> Flatten 9216 -> FC6 4096 (ReLU, Dropout 0.5)\n-> FC7 4096 (ReLU, Dropout 0.5) -> FC8 1000 -> Softmax",
    "crossVerificationNote": "Cross-verified with Ch.2 Sec 2.3 (p.3-4) & Passing Package Q3.4. Clarifies 227x227x3 ((227-11)/4+1 = 55) vs paper typo 224.",
    "crashBullets": [
      "AlexNet (Krizhevsky, Sutskever, Hinton, 2012) won ILSVRC-2012 (ImageNet) with a top-5 error of 15.3% versus 26.2% for the runner-up, which started the deep learning revolution. It has 8 learnable layers (5 conv...",
      "ReLU activation instead of tanh/sigmoid: 6x faster training, reduces vanishing gradient.",
      "GPU training: trained on two GTX 580 GPUs (model split across GPUs), making a large network feasible.",
      "Dropout (0.5) in FC layers to reduce overfitting.",
      "Data augmentation: random crops, horizontal flips, PCA colour jitter - enlarged data 2048 times."
    ],
    "fullAnswer": {
      "definition": "AlexNet (Krizhevsky, Sutskever, Hinton, 2012) won ILSVRC-2012 (ImageNet) with a top-5 error of 15.3% versus 26.2% for the runner-up, which started the deep learning revolution. It has 8 learnable layers (5 convolution + 3 FC) and about 60 million parameters. Input: 227x227x3 (224 in the paper).",
      "workingSteps": [
        "AlexNet (Krizhevsky, Sutskever, Hinton, 2012) won ILSVRC-2012 (ImageNet) with a top-5 error of 15.3% versus 26.2% for the runner-up, which started the deep learning revolution. It has 8 learnable layers (5 convolution + 3 FC) and about 60 million parameters. Input: 227x227x3 (224 in the paper).",
        "Features that made it outperform earlier models:\n• ReLU activation instead of tanh/sigmoid: 6x faster training, reduces vanishing gradient.\n• GPU training: trained on two GTX 580 GPUs (model split across GPUs), making a large network feasible.\n• Dropout (0.5) in FC layers to reduce overfitting.\n• Data augmentation: random crops, horizontal flips, PCA colour jitter - enlarged data 2048 times.\n• Overlapping max pooling (3x3 window, stride 2) - slightly lower error and less overfitting.\n• Local Response Normalisation after early layers (later replaced by batch norm).\n• Large dataset: trained on ImageNet (1.2 million images, 1000 classes).\n• Depth and size: deeper and wider than LeNet (60M vs 60K parameters); SGD with momentum 0.9 and weight decay.",
        "Impact: demonstrated the power of deep CNNs and inspired VGG, GoogLeNet and ResNet."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.2 Sec 2.3 (p.3-4) & Passing Package Q3.4. Clarifies 227x227x3 ((227-11)/4+1 = 55) vs paper typo 224."
      ]
    }
  },
  {
    "id": "PDF-Q27",
    "module": 3,
    "topic": "Q27. Explain the role of the Softmax activation function in the final layer of a multi-class classification model.",
    "question": "Q27. Explain the role of the Softmax activation function in the final layer of a multi-class classification model.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.4(b)"
        ],
        "marks": 6
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.3(b)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q27 (pp.26) · Asked in 2/4 VTU papers",
    "diagramId": "activations",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.26 (Ch.3 p.9-10 · Sec 3.3)",
      "sectionLabel": "Ch.3 p.9-10 · Sec 3.3",
      "screenshotPath": "/textbook-pages/m2-p11-activations.png"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.3 (p.9-10): exp([2.0,1.0,0.1])=[7.39,2.72,1.11], sum=11.22 -> [0.66,0.24,0.10] verified; gradient p-y with CE.",
    "crashBullets": [
      "Each output lies between 0 and 1 and all outputs sum to 1.",
      "Exponentiation makes all values positive and amplifies the largest score (a 'soft' version of argmax).",
      "Differentiable, so usable with backpropagation.",
      "Predicted class = argmax of probabilities; the value shows the model's confidence.",
      "Example: Logits z = [2.0, 1.0, 0.1]: exp = [7.39, 2.72, 1.11], sum = 11.22, so probabilities = [0.66, 0.24, 0.10]. The model predicts class 1 with 66% confidence."
    ],
    "crashFormula": "softmax(z_i) = exp(z_i) / SUM_{j=1..K} exp(z_j)",
    "fullAnswer": {
      "definition": "Definition: Softmax converts the raw scores (logits) z1...zK of the last layer into a probability distribution over K mutually exclusive classes:",
      "workingSteps": [
        "Definition: Softmax converts the raw scores (logits) z1...zK of the last layer into a probability distribution over K mutually exclusive classes:",
        "Properties:\n• Each output lies between 0 and 1 and all outputs sum to 1.\n• Exponentiation makes all values positive and amplifies the largest score (a 'soft' version of argmax).\n• Differentiable, so usable with backpropagation.\n• Predicted class = argmax of probabilities; the value shows the model's confidence.",
        "Example: Logits z = [2.0, 1.0, 0.1]: exp = [7.39, 2.72, 1.11], sum = 11.22, so probabilities = [0.66, 0.24, 0.10]. The model predicts class 1 with 66% confidence.",
        "Role in training:\n• Used with categorical cross-entropy loss L = - SUM yk log(pk). The combined gradient with respect to logits is very simple: p - y, which is numerically stable and avoids vanishing gradient.\n• Penalises confident wrong predictions heavily.",
        "Remarks:\n• Use sigmoid for binary or multi-label problems; softmax for single-label multi-class.\n• Numerical stability: subtract max(z) before exponentiation.\n• Temperature scaling can soften or sharpen the distribution."
      ],
      "mathOrCode": "softmax(z_i) = exp(z_i) / SUM_{j=1..K} exp(z_j)",
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.3 (p.9-10): exp([2.0,1.0,0.1])=[7.39,2.72,1.11], sum=11.22 -> [0.66,0.24,0.10] verified; gradient p-y with CE."
      ]
    }
  },
  {
    "id": "PDF-Q28",
    "module": 3,
    "topic": "Q28. Describe the concept of Weight Initialization and why it is critical for the convergence of deep networks.",
    "question": "Q28. Describe the concept of Weight Initialization and why it is critical for the convergence of deep networks.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q28 (pp.26–27) · Asked in 1/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.26–27 (Ch.3 p.18-20 · Sec 3.6)",
      "sectionLabel": "Ch.3 p.18-20 · Sec 3.6"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.6 'Weight Initialization Techniques' (p.18-20): Xavier/Glorot 2/(n_in+n_out) & He 2/n_in verified.",
    "crashBullets": [
      "Concept: Weight initialisation is the choice of starting values of weights before training begins. Since training by gradient descent is iterative and the loss is non-convex, the starting point strongly affects...",
      "All zeros / same constant: every neuron in a layer computes the same output and receives the same gradient, so they remain identical - the symmetry problem; the layer behaves like one neuron.",
      "Too small: activations and gradients shrink layer by layer -> vanishing gradient, no learning.",
      "Too large: activations/gradients explode; sigmoid/tanh units saturate; loss unstable (NaN).",
      "Breaks symmetry so neurons learn different features."
    ],
    "fullAnswer": {
      "definition": "Concept: Weight initialisation is the choice of starting values of weights before training begins. Since training by gradient descent is iterative and the loss is non-convex, the starting point strongly affects whether and how fast the network converges.",
      "workingSteps": [
        "Concept: Weight initialisation is the choice of starting values of weights before training begins. Since training by gradient descent is iterative and the loss is non-convex, the starting point strongly affects whether and how fast the network converges.",
        "Bad initialisations:\n• All zeros / same constant: every neuron in a layer computes the same output and receives the same gradient, so they remain identical - the symmetry problem; the layer behaves like one neuron.\n• Too small: activations and gradients shrink layer by layer -> vanishing gradient, no learning.\n• Too large: activations/gradients explode; sigmoid/tanh units saturate; loss unstable (NaN).",
        "Good initialisation strategies:",
        "Why critical:\n• Breaks symmetry so neurons learn different features.\n• Keeps the variance of activations and gradients roughly constant through depth, preventing vanishing/exploding gradients.\n• Speeds convergence and helps reach a better minimum.\n• Reduces dependence on very careful learning-rate tuning; works hand-in-hand with batch normalisation.",
        "Biases are normally initialised to zero (or a small positive constant for ReLU), while weights must be random."
      ],
      "comparisonTable": {
        "headers": [
          "Method",
          "Formula (variance / range)",
          "Used with"
        ],
        "rows": [
          [
            "Random small (Gaussian)",
            "W ~ N(0, 0.01^2)",
            "Shallow nets only"
          ],
          [
            "Xavier / Glorot",
            "Var(W) = 2/(n in + n out) _ _",
            "tanh, sigmoid"
          ],
          [
            "He / Kaiming",
            "Var(W) = 2/n in _",
            "ReLU and variants"
          ],
          [
            "Biases",
            "Usually 0",
            "All"
          ],
          [
            "Pre-trained weights",
            "Transfer learning",
            "Fine-tuning CNNs"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.6 'Weight Initialization Techniques' (p.18-20): Xavier/Glorot 2/(n_in+n_out) & He 2/n_in verified."
      ]
    }
  },
  {
    "id": "PDF-Q29",
    "module": 3,
    "topic": "Q29. Explain how Data Augmentation can be used to improve the performance and generalization of a CNN.",
    "question": "Q29. Explain how Data Augmentation can be used to improve the performance and generalization of a CNN.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.6(b)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q29 (pp.27–28) · Asked in 1/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-4-textbook (1).pdf",
      "pdfPage": "Model Ans p.27–28 (Ch.3 p.16-18 · Sec 3.5.2-3.5.3)",
      "sectionLabel": "Ch.3 p.16-18 · Sec 3.5.2-3.5.3",
      "screenshotPath": "/textbook-pages/m3-p17-overfit.png"
    },
    "crossVerificationNote": "Cross-verified with Ch.3 Sec 3.5.2-3.5.3 (p.16-18): AlexNet 2048x augmentation via crops/flips/PCA color jitter.",
    "crashBullets": [
      "Concept: Data augmentation artificially enlarges the training set by applying label-preserving transformations to existing samples. The CNN sees many varied versions of each image, so it learns features that ar...",
      "Geometric: horizontal/vertical flip, rotation, translation (shift), scaling/zoom, random cropping, shearing, affine/perspective transforms.",
      "Photometric: brightness, contrast, saturation, hue changes, colour jitter (PCA), grayscale conversion.",
      "Noise and blur: Gaussian noise, blurring, sharpening.",
      "Occlusion: random erasing / Cutout."
    ],
    "fullAnswer": {
      "definition": "Concept: Data augmentation artificially enlarges the training set by applying label-preserving transformations to existing samples. The CNN sees many varied versions of each image, so it learns features that are invariant to those variations rather than memorising the exact training images.",
      "workingSteps": [
        "Concept: Data augmentation artificially enlarges the training set by applying label-preserving transformations to existing samples. The CNN sees many varied versions of each image, so it learns features that are invariant to those variations rather than memorising the exact training images.",
        "Common techniques for images:\n• Geometric: horizontal/vertical flip, rotation, translation (shift), scaling/zoom, random cropping, shearing, affine/perspective transforms.\n• Photometric: brightness, contrast, saturation, hue changes, colour jitter (PCA), grayscale conversion.\n• Noise and blur: Gaussian noise, blurring, sharpening.\n• Occlusion: random erasing / Cutout.\n• Mixing: Mixup, CutMix; also GAN-generated synthetic images.\n• Text/audio: synonym replacement, back-translation, time-stretch, pitch shifting.",
        "How it improves performance:\n• Reduces overfitting because the effective dataset size increases.\n• Improves generalisation and robustness to viewpoint, lighting and position changes.\n• Handles class imbalance by augmenting minority classes.\n• Cheap: no extra labelling cost; done on-the-fly during training (e.g., Keras ImageDataGenerator, torchvision transforms).\n• Example: AlexNet used crops and flips to increase data by 2048x, a major cause of its accuracy.",
        "Cautions:\n• Transformations must preserve the label (flipping '6' vertically changes meaning; flipping digits/letters horizontally is wrong).\n• Apply only to the training set, never to validation/test sets.\n• Excessive augmentation may hurt accuracy."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.3 Sec 3.5.2-3.5.3 (p.16-18): AlexNet 2048x augmentation via crops/flips/PCA color jitter."
      ]
    }
  },
  {
    "id": "PDF-Q30",
    "module": 3,
    "topic": "Q30. Discuss the trade-offs between using a large batch size versus a small batch size during the training phase.",
    "question": "Q30. Discuss the trade-offs between using a large batch size versus a small batch size during the training phase.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 8
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.2(a)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.2(b)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q30 (pp.28–29) · Asked in 4/4 VTU papers",
    "diagramId": "gd-variants",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-1-textbook (1).pdf",
      "pdfPage": "Model Ans p.28–29 (Ch.8 p.14-18 · Sec 8.1.3)",
      "sectionLabel": "Ch.8 p.14-18 · Sec 8.1.3"
    },
    "crossVerificationNote": "Cross-verified with Ch.8 Sec 8.1.3 (p.14-18) 'Batch and Minibatch Algorithms' + Passing Package Q1.6.",
    "crashBullets": [
      "Batch size is the number of samples used to compute each gradient update. It affects speed, memory, stability and generalisation.",
      "Large batch: efficient and stable, great for distributed training, but memory-costly and risks poorer generalisation.",
      "Small batch: better generalisation and low memory, but noisy and slow in wall-clock time.",
      "Practical choice: Mini-batch sizes of 32-256 (powers of two for GPU alignment) are common. Tune batch size together with learning rate; if large batches are required, use learning-rate warm-up, LARS/LAMB optimi..."
    ],
    "fullAnswer": {
      "definition": "Batch size is the number of samples used to compute each gradient update. It affects speed, memory, stability and generalisation.",
      "workingSteps": [
        "Batch size is the number of samples used to compute each gradient update. It affects speed, memory, stability and generalisation.",
        "Summary of trade-offs:\n• Large batch: efficient and stable, great for distributed training, but memory-costly and risks poorer generalisation.\n• Small batch: better generalisation and low memory, but noisy and slow in wall-clock time.",
        "Practical choice: Mini-batch sizes of 32-256 (powers of two for GPU alignment) are common. Tune batch size together with learning rate; if large batches are required, use learning-rate warm-up, LARS/LAMB optimisers or gradient accumulation.",
        "Networks:"
      ],
      "comparisonTable": {
        "headers": [
          "Aspect",
          "Large batch (e.g., 512-8192)",
          "Small batch (e.g., 8-64)"
        ],
        "rows": [
          [
            "Gradient estimate",
            "Accurate, low variance",
            "Noisy, high variance"
          ],
          [
            "Updates per epoch",
            "Fewer",
            "More"
          ],
          [
            "Time per epoch",
            "Faster (better parallelism, GPU utilisation)",
            "Slower (poor hardware utilisation)"
          ],
          [
            "Memory",
            "High; may exceed GPU memory",
            "Low"
          ],
          [
            "Convergence",
            "Smooth but may need more epochs; needs larger learning rate",
            "Noisy, more updates; usually converges in fewer epochs"
          ],
          [
            "Generalisation",
            "May converge to sharp minima -> larger generalisation gap",
            "Noise acts as regulariser, finds flat minima -> better generalisation"
          ],
          [
            "Local minima",
            "Can get stuck",
            "Noise helps escape"
          ],
          [
            "Learning rate",
            "Scale up (linear scaling rule), warm-up needed",
            "Smaller learning rate"
          ],
          [
            "Batch normalisation",
            "Stable statistics",
            "Unreliable statistics with very small batches"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.8 Sec 8.1.3 (p.14-18) 'Batch and Minibatch Algorithms' + Passing Package Q1.6."
      ]
    }
  },
  {
    "id": "PDF-Q31",
    "module": 4,
    "topic": "Q31. Define Recurrent Neural Networks (RNNs) and explain how they differ from standard feedforward neural networks.",
    "question": "Q31. Define Recurrent Neural Networks (RNNs) and explain how they differ from standard feedforward neural networks.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q31 (pp.30) · Asked in 4/4 VTU papers",
    "diagramId": "rnn-unfold",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.30 (Ch.10 p.6-9 · Sec 10.2)",
      "sectionLabel": "Ch.10 p.6-9 · Sec 10.2",
      "screenshotPath": "/textbook-pages/m4-p4-unfold.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-4-1-unfold-rnn.png",
      "figureLabel": "Fig 4.1 RNN & Unfolding",
      "videoPage": "Video p.13"
    },
    "asciiDiagram": "      +------+\nx(t)->| RNN  |->y(t)      The hidden state h(t) is fed back\n      | cell |<-+         to the same cell at the next step\n      +--+---+  |\n         +------+  h(t-1)",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.2 (p.6-9): h(t)=tanh(W_hh h(t-1)+W_xh x(t)+b_h) and parameter sharing across steps.",
    "crashBullets": [
      "Definition: A Recurrent Neural Network (RNN) is a neural network specialised for processing sequential data x(1), ..., x(T) (text, speech, time series). It has a feedback loop: the hidden state at time t depend...",
      "Applications: Language modelling, machine translation, speech recognition, sentiment analysis, music generation, time-series forecasting, video captioning, handwriting recognition."
    ],
    "crashFormula": "h(t) = tanh( W_hh h(t-1) + W_xh x(t) + b_h )",
    "fullAnswer": {
      "definition": "Definition: A Recurrent Neural Network (RNN) is a neural network specialised for processing sequential data x(1), ..., x(T) (text, speech, time series). It has a feedback loop: the hidden state at time t depends on the current input and the hidden state of the previous time step, so the network has a memory of past inputs. The same parameters are shared across all time steps.",
      "workingSteps": [
        "Definition: A Recurrent Neural Network (RNN) is a neural network specialised for processing sequential data x(1), ..., x(T) (text, speech, time series). It has a feedback loop: the hidden state at time t depends on the current input and the hidden state of the previous time step, so the network has a memory of past inputs. The same parameters are shared across all time steps.",
        "Differences from feedforward networks:",
        "Applications: Language modelling, machine translation, speech recognition, sentiment analysis, music generation, time-series forecasting, video captioning, handwriting recognition."
      ],
      "mathOrCode": "h(t) = tanh( W_hh h(t-1) + W_xh x(t) + b_h )\ny(t) = W_hy h(t) + b_y   (softmax for classification)",
      "comparisonTable": {
        "headers": [
          "Feature",
          "Feedforward NN (MLP/CNN)",
          "Recurrent NN"
        ],
        "rows": [
          [
            "Information flow",
            "One direction, input to output, no cycles",
            "Has cycles/feedback through hidden state"
          ],
          [
            "Memory",
            "None - output depends only on current input",
            "Maintains state; depends on past inputs"
          ],
          [
            "Input size",
            "Fixed-size input",
            "Variable-length sequences"
          ],
          [
            "Parameters",
            "Different weights per layer",
            "Same weights shared across time steps"
          ],
          [
            "Data type",
            "Independent samples (images, tabular)",
            "Sequential/temporal (text, speech)"
          ],
          [
            "Training",
            "Backpropagation",
            "Backpropagation Through Time (BPTT)"
          ],
          [
            "Problems",
            "Overfitting",
            "Vanishing/exploding gradients, long-term dependency, hard to parallelise"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.2 (p.6-9): h(t)=tanh(W_hh h(t-1)+W_xh x(t)+b_h) and parameter sharing across steps."
      ]
    }
  },
  {
    "id": "PDF-Q32",
    "module": 4,
    "topic": "Q32. Explain the process of \"unfolding\" or \"unrolling\" an RNN computational graph over time.",
    "question": "Q32. Explain the process of \"unfolding\" or \"unrolling\" an RNN computational graph over time.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.7(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q32 (pp.30–31) · Asked in 4/4 VTU papers",
    "diagramId": "rnn-unfold",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.30–31 (Ch.10 p.3-6 · Sec 10.1)",
      "sectionLabel": "Ch.10 p.3-6 · Sec 10.1",
      "screenshotPath": "/textbook-pages/m4-p6-unfold-loss.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-4-1-unfold-rnn.png",
      "figureLabel": "Fig 4.1 Unfolded RNN",
      "videoPage": "Video p.13"
    },
    "asciiDiagram": "Folded:        h --(loop)--> h          x -> [RNN] -> y\n\nUnfolded:\n h(0) --> [ h(1) ] --> [ h(2) ] --> [ h(3) ] --> ...\n           ^   |        ^   |        ^   |\n          x(1) y(1)    x(2) y(2)    x(3) y(3)\n (U: input weights, W: recurrent weights, V: output weights - same at every step)",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.1 (p.3-6) & Passing Package Q4.1. Asked in all 4/4 VTU papers.",
    "crashBullets": [
      "Concept: An RNN's recurrent graph has a cycle. Unfolding converts it into an acyclic graph by repeating the cell once for each time step, so that every time step becomes a separate (but parameter-sharing) layer...",
      "h(t) = f(h(t-1), x(t); theta) is applied repeatedly: h(3) = f(f(f(h(0), x(1)), x(2)), x(3)).",
      "Each time step has the same function f and the same parameters theta (U, W, V, b), so the model needs far fewer parameters and generalises to sequence lengths not seen in training.",
      "After unrolling, standard backpropagation (BPTT) is applied: gradients flow backwards through all time steps, and the gradients of the shared weights are the sum of the gradients at each step.",
      "Makes the flow of information and gradients explicit."
    ],
    "crashFormula": "h(t) = f(h(t-1), x(t)",
    "fullAnswer": {
      "definition": "Concept: An RNN's recurrent graph has a cycle. Unfolding converts it into an acyclic graph by repeating the cell once for each time step, so that every time step becomes a separate (but parameter-sharing) layer. For a sequence of length 3, the unfolded graph has 3 copies of the cell.",
      "workingSteps": [
        "Concept: An RNN's recurrent graph has a cycle. Unfolding converts it into an acyclic graph by repeating the cell once for each time step, so that every time step becomes a separate (but parameter-sharing) layer. For a sequence of length 3, the unfolded graph has 3 copies of the cell.",
        "Process:\n• h(t) = f(h(t-1), x(t); theta) is applied repeatedly: h(3) = f(f(f(h(0), x(1)), x(2)), x(3)).\n• Each time step has the same function f and the same parameters theta (U, W, V, b), so the model needs far fewer parameters and generalises to sequence lengths not seen in training.\n• After unrolling, standard backpropagation (BPTT) is applied: gradients flow backwards through all time steps, and the gradients of the shared weights are the sum of the gradients at each step.",
        "Advantages of unfolding:\n• Makes the flow of information and gradients explicit.\n• Allows variable-length input to be handled with the same model.\n• Enables practical training with automatic differentiation.\n• Shows why long sequences cause vanishing/exploding gradients (product of many Jacobians) and motivates truncated BPTT."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.1 (p.3-6) & Passing Package Q4.1. Asked in all 4/4 VTU papers."
      ]
    }
  },
  {
    "id": "PDF-Q33",
    "module": 4,
    "topic": "Q33. Describe the architecture of a Bidirectional RNN and explain a scenario where it is more useful than a unidirectional one.",
    "question": "Q33. Describe the architecture of a Bidirectional RNN and explain a scenario where it is more useful than a unidirectional one.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.7(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.8(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.8(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q33 (pp.31) · Asked in 3/4 VTU papers",
    "diagramId": "brnn",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.31 (Ch.10 p.22-24 · Sec 10.3)",
      "sectionLabel": "Ch.10 p.22-24 · Sec 10.3",
      "screenshotPath": "/textbook-pages/m4-p22-brnn.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-4-2-brnn.png",
      "figureLabel": "Fig 4.2 Bidirectional RNN",
      "videoPage": "Video p.14"
    },
    "asciiDiagram": "      y(1)     y(2)     y(3)     y(4)\n       ^        ^        ^        ^\n Back: <-[hb1]<-[hb2]<-[hb3]<-[hb4]<-      (right to left)\n Fwd : ->[hf1]->[hf2]->[hf3]->[hf4]->      (left to right)\n       ^        ^        ^        ^\n      x(1)     x(2)     x(3)     x(4)",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.3 (p.22-24) & Passing Package Q4.2. Forward + backward states combined at y(t).",
    "crashBullets": [
      "Motivation: A standard RNN output at time t depends only on the past (x1...xt). In many tasks the output depends on the whole sequence - past and future context. For example, in speech and handwriting recogniti...",
      "Forward layer: reads x1 -> xT, giving forward states hf(t).",
      "Backward layer: reads xT -> x1, giving backward states hb(t).",
      "The output at time t combines both: y(t) = g(W[hf(t) ; hb(t)] + b) (concatenation, sum or average).",
      "The two directions have separate weights and no connections between them. Training uses BPTT on both. Cells may be simple RNN, LSTM (BiLSTM) or GRU."
    ],
    "crashFormula": "y(t) = g(W[hf(t)",
    "fullAnswer": {
      "definition": "Motivation: A standard RNN output at time t depends only on the past (x1...xt). In many tasks the output depends on the whole sequence - past and future context. For example, in speech and handwriting recognition the interpretation of the current sound depends on the next ones too.",
      "workingSteps": [
        "Motivation: A standard RNN output at time t depends only on the past (x1...xt). In many tasks the output depends on the whole sequence - past and future context. For example, in speech and handwriting recognition the interpretation of the current sound depends on the next ones too.",
        "Architecture: A Bidirectional RNN (BRNN) has two independent RNN layers processing the same input sequence:\n• Forward layer: reads x1 -> xT, giving forward states hf(t).\n• Backward layer: reads xT -> x1, giving backward states hb(t).\n• The output at time t combines both: y(t) = g(W[hf(t) ; hb(t)] + b) (concatenation, sum or average).",
        "The two directions have separate weights and no connections between them. Training uses BPTT on both. Cells may be simple RNN, LSTM (BiLSTM) or GRU.",
        "Scenario where it is more useful:\n• Named entity recognition / POS tagging: in 'He went to Washington to meet Mr. Washington', the word's meaning is decided by words on both sides.\n• Speech and handwriting recognition, machine translation encoders, sentiment analysis (e.g., 'not bad at all' needs future words), protein secondary-structure prediction.",
        "Limitations: Requires the complete sequence in advance, so it cannot be used for real-time/online prediction (e.g., live forecasting or generating text word by word); double the computation."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.3 (p.22-24) & Passing Package Q4.2. Forward + backward states combined at y(t)."
      ]
    }
  },
  {
    "id": "PDF-Q34",
    "module": 4,
    "topic": "Q34. Discuss the \"Long-Term Dependency\" problem in standard RNNs and why it makes training difficult.",
    "question": "Q34. Discuss the \"Long-Term Dependency\" problem in standard RNNs and why it makes training difficult.",
    "marksRange": "8-10",
    "appearances": [],
    "crossPaperCount": 0,
    "totalPapersInDataset": 4,
    "priority": "syllabus",
    "whyImportant": "Model Answers PDF Q34 (pp.31–32) · Syllabus coverage question",
    "diagramId": "lstm-gru",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.31–32 (Ch.10 p.27-28 · Sec 10.7)",
      "sectionLabel": "Ch.10 p.27-28 · Sec 10.7"
    },
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.7 'The Challenge of Long-Term Dependencies' (p.27-28): Jacobian product eigenvalue decay.",
    "crashBullets": [
      "Long-term dependency: Many tasks need information from many time steps earlier. Example: 'The clouds that we saw this morning over the hills are in the sky' - predicting 'are' requires remembering that the subj...",
      "Vanishing gradient: if the largest eigenvalue/singular value of Whh (times tanh' which is at most 1) is below 1, the product decays exponentially with T - k. Gradients from distant steps vanish, so the network ...",
      "Exploding gradient: if it is greater than 1, gradients grow exponentially, causing unstable training, NaN values.",
      "Bengio et al. (1994) showed that storing information for long durations while being robust to noise makes gradients vanish in standard RNNs.",
      "Training is also slow and sequential (cannot be parallelised over time)."
    ],
    "crashFormula": "dh(k) = PRODUCT_{t=k+1..T} ( W_hh^T . diag( tanh'(z_t) ) )",
    "fullAnswer": {
      "definition": "Long-term dependency: Many tasks need information from many time steps earlier. Example: 'The clouds that we saw this morning over the hills are in the sky' - predicting 'are' requires remembering that the subject 'clouds' is plural. If the gap between relevant information and the point where it is needed is large, a standard RNN fails to learn the dependency.",
      "workingSteps": [
        "Long-term dependency: Many tasks need information from many time steps earlier. Example: 'The clouds that we saw this morning over the hills are in the sky' - predicting 'are' requires remembering that the subject 'clouds' is plural. If the gap between relevant information and the point where it is needed is large, a standard RNN fails to learn the dependency.",
        "Why it makes training difficult: Under BPTT, the gradient of the loss at time T with respect to the hidden state at an earlier time k is a product of Jacobians:\n• Vanishing gradient: if the largest eigenvalue/singular value of Whh (times tanh' which is at most 1) is below 1, the product decays exponentially with T - k. Gradients from distant steps vanish, so the network learns only short-term patterns.\n• Exploding gradient: if it is greater than 1, gradients grow exponentially, causing unstable training, NaN values.\n• Bengio et al. (1994) showed that storing information for long durations while being robust to noise makes gradients vanish in standard RNNs.\n• Training is also slow and sequential (cannot be parallelised over time).",
        "Solutions:"
      ],
      "mathOrCode": "dh(T)/dh(k) = PRODUCT_{t=k+1..T} ( W_hh^T . diag( tanh'(z_t) ) )",
      "comparisonTable": {
        "headers": [
          "Problem",
          "Remedy"
        ],
        "rows": [
          [
            "Exploding gradients",
            "Gradient clipping (norm clipping)"
          ],
          [
            "Vanishing gradients",
            "LSTM, GRU (gated memory with additive updates)"
          ],
          [
            "Both",
            "Careful initialisation (orthogonal/identity), ReLU, truncated BPTT, skip connections, echo state networks, attention/Transformers"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.7 'The Challenge of Long-Term Dependencies' (p.27-28): Jacobian product eigenvalue decay."
      ]
    }
  },
  {
    "id": "PDF-Q35",
    "module": 4,
    "topic": "Q35. Explain the architecture of Long Short-Term Memory (LSTM) and the function of the Forget, Input, and Output gates.",
    "question": "Q35. Explain the architecture of Long Short-Term Memory (LSTM) and the function of the Forget, Input, and Output gates.",
    "marksRange": "10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.8(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.8(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.7(b)",
          "Q.8(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.7(b)",
          "Q.8(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q35 (pp.32–33) · Asked in 4/4 VTU papers",
    "diagramId": "lstm-gru",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.32–33 (Ch.10 p.28-31 · Sec 10.10.1)",
      "sectionLabel": "Ch.10 p.28-31 · Sec 10.10.1",
      "screenshotPath": "/textbook-pages/m4-p29-lstm.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-4-3-lstm.png",
      "figureLabel": "Fig 4.3 LSTM Cell & Gates",
      "videoPage": "Video p.14"
    },
    "asciiDiagram": "            C(t-1) ---(x)-----------(+)------------------> C(t)\n                       ^             ^                |\n                      f(t)       i(t)(x)C~(t)       tanh\n                       ^             ^                v\n h(t-1)-->[sigma]  [sigma]  [tanh]   [sigma] ----(x)--> h(t)\n x(t) ---> forget   input   candidate  output     o(t)\n(inputs to all gates: [h(t-1), x(t)])",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.10.1 (p.28-31) & Passing Package Q4.4. Asked in 4/4 papers (x2 in Dec25 & Jun26).",
    "crashBullets": [
      "Introduction: LSTM (Hochreiter and Schmidhuber, 1997) is a gated RNN designed to learn long-term dependencies. Its key idea is the cell state C(t), a 'conveyor belt' running through the sequence with only small...",
      "Forget gate: decides what information to discard from the previous cell state. f = 0 means 'completely forget', f = 1 means 'keep everything'. Example: when a new subject appears, forget the old subject's gende...",
      "Input gate: decides which new information from the candidate values is written into the cell state. Together with the tanh candidate layer, it adds new relevant information.",
      "Output gate: decides which parts of the (tanh-squashed) cell state are exposed as the hidden state h(t) to the next layer/time step and the output.",
      "Why LSTM solves vanishing gradient: The cell state is updated additively (Ct = f*Ct-1 + ...), so the gradient dCt/dCt-1 = ft can stay near 1 when the forget gate is open, allowing error to flow over hundreds of..."
    ],
    "fullAnswer": {
      "definition": "Introduction: LSTM (Hochreiter and Schmidhuber, 1997) is a gated RNN designed to learn long-term dependencies. Its key idea is the cell state C(t), a 'conveyor belt' running through the sequence with only small linear interactions, so information and gradients can flow unchanged over many steps. Three gates (sigmoid layers with outputs 0 to 1) decide what to remove, add and expose.",
      "workingSteps": [
        "Introduction: LSTM (Hochreiter and Schmidhuber, 1997) is a gated RNN designed to learn long-term dependencies. Its key idea is the cell state C(t), a 'conveyor belt' running through the sequence with only small linear interactions, so information and gradients can flow unchanged over many steps. Three gates (sigmoid layers with outputs 0 to 1) decide what to remove, add and expose.",
        "Equations:",
        "Function of the gates:\n• Forget gate: decides what information to discard from the previous cell state. f = 0 means 'completely forget', f = 1 means 'keep everything'. Example: when a new subject appears, forget the old subject's gender.\n• Input gate: decides which new information from the candidate values is written into the cell state. Together with the tanh candidate layer, it adds new relevant information.\n• Output gate: decides which parts of the (tanh-squashed) cell state are exposed as the hidden state h(t) to the next layer/time step and the output.",
        "Why LSTM solves vanishing gradient: The cell state is updated additively (Ct = f*Ct-1 + ...), so the gradient dCt/dCt-1 = ft can stay near 1 when the forget gate is open, allowing error to flow over hundreds of steps. Applications: machine translation, speech recognition, text generation, handwriting recognition, time-series prediction. Variants: peephole connections, bidirectional LSTM, stacked LSTM."
      ],
      "mathOrCode": "Forget gate   : f_t = sigma(W_f [h_{t-1}, x_t] + b_f)\nInput gate    : i_t = sigma(W_i [h_{t-1}, x_t] + b_i)\nCandidate     : C~_t = tanh(W_c [h_{t-1}, x_t] + b_c)\nCell update   : C_t = f_t * C_{t-1} + i_t * C~_t\nOutput gate   : o_t = sigma(W_o [h_{t-1}, x_t] + b_o)\nHidden state  : h_t = o_t * tanh(C_t)          (* = element-wise product)",
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.10.1 (p.28-31) & Passing Package Q4.4. Asked in 4/4 papers (x2 in Dec25 & Jun26)."
      ]
    }
  },
  {
    "id": "PDF-Q36",
    "module": 4,
    "topic": "Q36. Describe the Gated Recurrent Unit (GRU) and explain how it simplifies the LSTM architecture.",
    "question": "Q36. Describe the Gated Recurrent Unit (GRU) and explain how it simplifies the LSTM architecture.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.8(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.8(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.7(b)",
          "Q.8(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.7(b)",
          "Q.8(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q36 (pp.33) · Asked in 4/4 VTU papers",
    "diagramId": "lstm-gru",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.33 (Ch.10 p.31-32 · Sec 10.10.2)",
      "sectionLabel": "Ch.10 p.31-32 · Sec 10.10.2",
      "screenshotPath": "/textbook-pages/m4-p29-lstm.png"
    },
    "asciiDiagram": "h(t-1) --> [reset r] --> candidate h~ -->(z)--> h(t)\n   |_______________(1 - z)___________________^",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.10.2 (p.31-32) & Passing Package Q4.4. Update z_t & reset r_t equations verified.",
    "crashBullets": [
      "GRU: The Gated Recurrent Unit (Cho et al., 2014) is a simplified gated RNN. It merges the cell state and hidden state into one state h(t), and uses only two gates: the update gate and the reset gate.",
      "Update gate z: decides how much of the past state is carried forward and how much new candidate information is added (acts as combined forget + input gate).",
      "Reset gate r: decides how much of the previous state to ignore while computing the candidate; allows the unit to drop irrelevant history (short-term dependencies).",
      "How it simplifies LSTM: GRUs often perform comparably to LSTMs, particularly on smaller datasets, with less computation."
    ],
    "fullAnswer": {
      "definition": "GRU: The Gated Recurrent Unit (Cho et al., 2014) is a simplified gated RNN. It merges the cell state and hidden state into one state h(t), and uses only two gates: the update gate and the reset gate.",
      "workingSteps": [
        "GRU: The Gated Recurrent Unit (Cho et al., 2014) is a simplified gated RNN. It merges the cell state and hidden state into one state h(t), and uses only two gates: the update gate and the reset gate.\n• Update gate z: decides how much of the past state is carried forward and how much new candidate information is added (acts as combined forget + input gate).\n• Reset gate r: decides how much of the previous state to ignore while computing the candidate; allows the unit to drop irrelevant history (short-term dependencies).",
        "How it simplifies LSTM: GRUs often perform comparably to LSTMs, particularly on smaller datasets, with less computation."
      ],
      "mathOrCode": "Update gate : z_t = sigma(W_z [h_{t-1}, x_t])\nReset gate  : r_t = sigma(W_r [h_{t-1}, x_t])\nCandidate   : h~_t = tanh(W [r_t * h_{t-1}, x_t])\nNew state   : h_t = (1 - z_t) * h_{t-1} + z_t * h~_t",
      "comparisonTable": {
        "headers": [
          "Aspect",
          "LSTM",
          "GRU"
        ],
        "rows": [
          [
            "Gates",
            "3 (forget, input, output)",
            "2 (update, reset)"
          ],
          [
            "States",
            "Cell state C + hidden state h",
            "Only hidden state h"
          ],
          [
            "Output gate",
            "Yes",
            "No - full state exposed"
          ],
          [
            "Forget & input",
            "Separate gates",
            "Coupled through (1 - z) and z"
          ],
          [
            "Parameters",
            "More (4 weight sets)",
            "Fewer (3 weight sets, ~25% less)"
          ],
          [
            "Training",
            "Slower",
            "Faster, less memory"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.10.2 (p.31-32) & Passing Package Q4.4. Update z_t & reset r_t equations verified."
      ]
    }
  },
  {
    "id": "PDF-Q37",
    "module": 4,
    "topic": "Q37. Explain the concept of Recursive Neural Networks and how they are applied to structured data like trees.",
    "question": "Q37. Explain the concept of Recursive Neural Networks and how they are applied to structured data like trees.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.8(c)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.8(a)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q37 (pp.33–34) · Asked in 2/4 VTU papers",
    "diagramId": "recursive-tree",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.33–34 (Ch.10 p.26-27 · Sec 10.6)",
      "sectionLabel": "Ch.10 p.26-27 · Sec 10.6",
      "screenshotPath": "/textbook-pages/m4-p26-recursive.png"
    },
    "asciiDiagram": "              [ root ]  <- representation of whole sentence\n              /      \\\n        [ NP ]        [ VP ]\n        /   \\          /   \\\n     The   cat     sat   on the mat",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.6 'Recursive Neural Networks' (p.26-27) & Passing Package Q4.3: O(log2 T) tree depth.",
    "crashBullets": [
      "Concept: A Recursive Neural Network (RecNN) is a generalisation of the recurrent network from chains to trees (hierarchical structures). The same set of weights is applied recursively over a structured input, i...",
      "bottom-up manner: child representations are combined by a shared composition function to form the parent representation, until a single root vector represents the entire structure.",
      "RNN: computation graph is a chain of depth T (linear structure).",
      "Recursive net: a tree of depth about log2(T) for a balanced tree, which reduces the vanishing gradient problem and the path length between distant elements.",
      "The tree structure must be supplied by a parser or is learned."
    ],
    "fullAnswer": {
      "definition": "Concept: A Recursive Neural Network (RecNN) is a generalisation of the recurrent network from chains to trees (hierarchical structures). The same set of weights is applied recursively over a structured input, in a",
      "workingSteps": [
        "Concept: A Recursive Neural Network (RecNN) is a generalisation of the recurrent network from chains to trees (hierarchical structures). The same set of weights is applied recursively over a structured input, in a",
        "bottom-up manner: child representations are combined by a shared composition function to form the parent representation, until a single root vector represents the entire structure.",
        "Comparison with RNN:\n• RNN: computation graph is a chain of depth T (linear structure).\n• Recursive net: a tree of depth about log2(T) for a balanced tree, which reduces the vanishing gradient problem and the path length between distant elements.\n• The tree structure must be supplied by a parser or is learned.",
        "Training: Backpropagation Through Structure (BPTS): error is propagated from the root (or each node) down the tree, with gradients of shared weights summed over all nodes. Variants: Recursive Neural Tensor Network (RNTN), Tree-LSTM.",
        "Applications on tree-structured data:\n• Sentiment analysis using parse trees (Stanford Sentiment Treebank) - captures negation/scope, e.g., 'not very good'.\n• Syntactic parsing and natural language inference/paraphrase detection.\n• Scene parsing: images segmented into regions combined in a tree.\n• Mathematical expression evaluation, program/code analysis (abstract syntax trees), chemistry (molecular graphs).",
        "Limitation: Requires tree structure for each input; harder to batch; mostly replaced by Transformers."
      ],
      "mathOrCode": "parent = f( W [ child_left ; child_right ] + b )",
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.6 'Recursive Neural Networks' (p.26-27) & Passing Package Q4.3: O(log2 T) tree depth."
      ]
    }
  },
  {
    "id": "PDF-Q38",
    "module": 4,
    "topic": "Q38. Discuss the use of RNNs in Natural Language Processing (NLP) tasks such as machine translation or sentiment analysis.",
    "question": "Q38. Discuss the use of RNNs in Natural Language Processing (NLP) tasks such as machine translation or sentiment analysis.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "VTU Syllabus / MQP",
        "questionNumbers": [
          "Q4.6/Q4.7"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q38 (pp.34–35) · Asked in 1/4 VTU papers",
    "diagramId": "seq2seq-ed",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.34–35 (Ch.10 p.19-21 · Sec 10.4)",
      "sectionLabel": "Ch.10 p.19-21 · Sec 10.4",
      "screenshotPath": "/textbook-pages/m4-p21-context-rnn.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-4-4-seq2seq-attention.png",
      "figureLabel": "Fig 4.4 Seq2Seq Attention",
      "videoPage": "Video p.16"
    },
    "asciiDiagram": "Source: I  love  India  <EOS>\n         |    |     |\nEncoder: [LSTM]->[LSTM]->[LSTM] -> context vector c\nDecoder: <GO> -> [LSTM] -> [LSTM] -> [LSTM] -> [LSTM]\nTarget :           Naanu   Bharatavannu   preetisuttene  <EOS>",
    "crossVerificationNote": "Cross-verified with Ch.10 Seq2Seq Encoder-Decoder & Passing Package Q4.6 (Sentiment) & Q4.7 (MT + Attention).",
    "crashBullets": [
      "Language is sequential: the meaning of a word depends on previous (and following) words. RNNs (usually LSTM/GRU, often bidirectional) with word embeddings (Word2Vec, GloVe) can model this sequential context and...",
      "Encoder RNN reads the source sentence and compresses it into a fixed-length context vector (final hidden state).",
      "Decoder RNN generates the target sentence one word at a time, each step conditioned on its previous output and the context; softmax over vocabulary.",
      "Attention mechanism removes the fixed-vector bottleneck by letting the decoder look at all encoder states (Bahdanau/Luong attention) - used in Google Neural Machine Translation.",
      "Trained with teacher forcing and cross-entropy loss; inference by beam search."
    ],
    "fullAnswer": {
      "definition": "Language is sequential: the meaning of a word depends on previous (and following) words. RNNs (usually LSTM/GRU, often bidirectional) with word embeddings (Word2Vec, GloVe) can model this sequential context and handle variable-length text.",
      "workingSteps": [
        "Language is sequential: the meaning of a word depends on previous (and following) words. RNNs (usually LSTM/GRU, often bidirectional) with word embeddings (Word2Vec, GloVe) can model this sequential context and handle variable-length text.",
        "1. Machine translation - Encoder-Decoder (Seq2Seq):\n• Encoder RNN reads the source sentence and compresses it into a fixed-length context vector (final hidden state).\n• Decoder RNN generates the target sentence one word at a time, each step conditioned on its previous output and the context; softmax over vocabulary.\n• Attention mechanism removes the fixed-vector bottleneck by letting the decoder look at all encoder states (Bahdanau/Luong attention) - used in Google Neural Machine Translation.\n• Trained with teacher forcing and cross-entropy loss; inference by beam search.",
        "2. Sentiment analysis:\n• Many-to-one architecture: words -> embeddings -> LSTM/BiLSTM -> final hidden state (or pooled states) -> dense layer -> sigmoid/softmax (positive/negative/neutral).\n• RNN captures word order and negation: 'not good' vs 'good'.",
        "Other NLP tasks:\n• Language modelling and text generation (predict next word/character), named entity recognition, POS tagging (sequence labelling with BiLSTM-CRF), speech recognition, question answering, text summarisation, chatbots, image captioning.",
        "Limitations: Sequential processing (slow, no parallelism), long-range dependency limits, replaced largely by Transformers (BERT, GPT) - though RNNs remain useful for streaming and low-resource applications."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Seq2Seq Encoder-Decoder & Passing Package Q4.6 (Sentiment) & Q4.7 (MT + Attention)."
      ]
    }
  },
  {
    "id": "PDF-Q39",
    "module": 4,
    "topic": "Q39. Explain the concept of \"Teacher Forcing\" in the context of training recurrent models.",
    "question": "Q39. Explain the concept of \"Teacher Forcing\" in the context of training recurrent models.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.7(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.7(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q39 (pp.35) · Asked in 2/4 VTU papers",
    "diagramId": "teacher-forcing",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.35 (Ch.10 p.9-11 · Sec 10.2.1)",
      "sectionLabel": "Ch.10 p.9-11 · Sec 10.2.1",
      "screenshotPath": "/textbook-pages/m4-p11-teacher.png"
    },
    "asciiDiagram": "Training with teacher forcing:     Test / generation (free running):\n y(t-1) (true) ---> [RNN] -> y_hat(t)   y_hat(t-1) (own prediction) ---> [RNN] -> y_hat(t)",
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.2.1 (p.9-11): ground truth y(t-1) fed at train time, exposure bias & scheduled sampling.",
    "crashBullets": [
      "Concept: Teacher forcing is a training strategy for recurrent models whose output at time t is fed as input at t+1 (e.g., language models, decoders). During training, instead of feeding the model's own (possibl...",
      "Objective: maximise log p(y(t) | y(1), ..., y(t-1), x) - the conditional likelihood using true previous outputs. Since the previous outputs are known, the time steps are independent given the true history, so t...",
      "Example: Target sentence: 'I am happy'. At step 2 the decoder gets the true word 'I' (not what it predicted, e.g., 'we') as input and learns to predict 'am'.",
      "Faster convergence and stable training - errors do not accumulate in the early stage.",
      "Allows parallel training (no dependence on own earlier predictions)."
    ],
    "fullAnswer": {
      "definition": "Concept: Teacher forcing is a training strategy for recurrent models whose output at time t is fed as input at t+1 (e.g., language models, decoders). During training, instead of feeding the model's own (possibly wrong) prediction y-hat(t-1), we feed the ground-truth target y(t-1) as the input at the next step.",
      "workingSteps": [
        "Concept: Teacher forcing is a training strategy for recurrent models whose output at time t is fed as input at t+1 (e.g., language models, decoders). During training, instead of feeding the model's own (possibly wrong) prediction y-hat(t-1), we feed the ground-truth target y(t-1) as the input at the next step.",
        "Objective: maximise log p(y(t) | y(1), ..., y(t-1), x) - the conditional likelihood using true previous outputs. Since the previous outputs are known, the time steps are independent given the true history, so training can be parallelised (no BPTT through outputs).",
        "Example: Target sentence: 'I am happy'. At step 2 the decoder gets the true word 'I' (not what it predicted, e.g., 'we') as input and learns to predict 'am'.",
        "Advantages:\n• Faster convergence and stable training - errors do not accumulate in the early stage.\n• Allows parallel training (no dependence on own earlier predictions).\n• Avoids BPTT over output connections.",
        "Disadvantages - exposure bias:\n• At test time the model feeds its own predictions, which may differ from the training distribution; one early error propagates and compounds (train-test mismatch).\n• Open-loop vs closed-loop mismatch.",
        "Remedies:\n• Scheduled sampling: gradually mix model's own predictions with ground truth during training.\n• Professor forcing (adversarial), training with free-running outputs, beam search, reinforcement learning (sequence-level training)."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.2.1 (p.9-11): ground truth y(t-1) fed at train time, exposure bias & scheduled sampling."
      ]
    }
  },
  {
    "id": "PDF-Q40",
    "module": 4,
    "topic": "Q40. Compare the performance and structural differences between LSTMs and GRUs.",
    "question": "Q40. Compare the performance and structural differences between LSTMs and GRUs.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.8(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.8(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.7(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.8(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 4,
    "totalPapersInDataset": 4,
    "priority": "4-of-4",
    "whyImportant": "Model Answers PDF Q40 (pp.35–37) · Asked in 4/4 VTU papers",
    "diagramId": "lstm-gru",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-module-5-textbook (1).pdf",
      "pdfPage": "Model Ans p.35–37 (Ch.10 p.28-32 · Sec 10.10)",
      "sectionLabel": "Ch.10 p.28-32 · Sec 10.10",
      "screenshotPath": "/textbook-pages/m4-p29-lstm.png"
    },
    "crossVerificationNote": "Cross-verified with Ch.10 Sec 10.10 (p.28-32): 3 gates vs 2 gates, ~25% fewer parameters in GRU, Chung et al. (2014).",
    "crashBullets": [
      "Accuracy: Empirical studies (Chung et al., 2014; Greff et al., 2015) show similar performance on most tasks; neither is universally better.",
      "Speed: GRU trains faster and converges quicker due to fewer parameters, good for small datasets and limited computing resources.",
      "Long sequences: LSTM with separate memory and output gate can model very long dependencies and more complex patterns, often better on large datasets and long sequences (e.g., machine translation, speech).",
      "Overfitting: GRU has less tendency on small data; LSTM more flexible on large data.",
      "Both solve vanishing gradient far better than the vanilla RNN."
    ],
    "fullAnswer": {
      "definition": "Conclusion: Choose GRU for speed and efficiency with smaller data; choose LSTM for greater capacity and long, complex sequences. In practice, try both and choose by validation performance.",
      "workingSteps": [
        "Structural differences:",
        "Performance differences:\n• Accuracy: Empirical studies (Chung et al., 2014; Greff et al., 2015) show similar performance on most tasks; neither is universally better.\n• Speed: GRU trains faster and converges quicker due to fewer parameters, good for small datasets and limited computing resources.\n• Long sequences: LSTM with separate memory and output gate can model very long dependencies and more complex patterns, often better on large datasets and long sequences (e.g., machine translation, speech).\n• Overfitting: GRU has less tendency on small data; LSTM more flexible on large data.\n• Both solve vanishing gradient far better than the vanilla RNN.",
        "Conclusion: Choose GRU for speed and efficiency with smaller data; choose LSTM for greater capacity and long, complex sequences. In practice, try both and choose by validation performance.",
        "Applications of Deep Learning:"
      ],
      "comparisonTable": {
        "headers": [
          "Feature",
          "LSTM",
          "GRU"
        ],
        "rows": [
          [
            "Introduced",
            "1997 (Hochreiter and Schmidhuber)",
            "2014 (Cho et al.)"
          ],
          [
            "Number of gates",
            "3: forget, input, output",
            "2: update, reset"
          ],
          [
            "Memory",
            "Separate cell state C(t) and hidden state h(t)",
            "Single hidden state h(t)"
          ],
          [
            "Output control",
            "Output gate controls exposure of memory",
            "Whole state is exposed, no output gate"
          ],
          [
            "Update mechanism",
            "C t = f*C {t-1} + i*C~ t (independent _ _ _ forget & input)",
            "h t = (1-z)*h {t-1} + z*h~ t (coupled) _ _ _"
          ],
          [
            "Parameters (per unit)",
            "4 weight matrices sets",
            "3 weight matrices sets (~25% fewer)"
          ],
          [
            "Computational cost",
            "Higher",
            "Lower"
          ],
          [
            "Memory usage",
            "Higher",
            "Lower"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.10 Sec 10.10 (p.28-32): 3 gates vs 2 gates, ~25% fewer parameters in GRU, Chung et al. (2014)."
      ]
    }
  },
  {
    "id": "PDF-Q41",
    "module": 5,
    "topic": "Q41. Define the basic framework of Reinforcement Learning (RL), explaining the roles of the Agent, Environment, State, Action, and Reward.",
    "question": "Q41. Define the basic framework of Reinforcement Learning (RL), explaining the roles of the Agent, Environment, State, Action, and Reward.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q41 (pp.38) · Asked in 3/4 VTU papers",
    "diagramId": "rl-loop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.38 (Ch.9 p.5-7 · Sec 9.3)",
      "sectionLabel": "Ch.9 p.5-7 · Sec 9.3",
      "screenshotPath": "/textbook-pages/m5-p6-mouse.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-5-1-rl-loop.png",
      "figureLabel": "Fig 5.1 Agent-Environment Loop",
      "videoPage": "Video p.16"
    },
    "asciiDiagram": "          Action a(t)\n  +-------------------------+\n  |                         v\n[ AGENT ]             [ ENVIRONMENT ]\n  ^   ^                     |\n  |   +---- Reward r(t+1) --+\n  +-------- State s(t+1) ---+",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.3 (p.5-7) & Passing Package Q5.1: MDP (S, A, P, R, gamma).",
    "crashBullets": [
      "Definition: Reinforcement Learning is a learning paradigm in which an agent learns to make sequential decisions by interacting with an environment through trial and error, to maximise the cumulative reward. It ...",
      "Agent: the learner and decision maker (e.g., the robot, game-playing program). It selects actions using its policy pi(a|s).",
      "Environment: everything outside the agent that it interacts with (game board, road, physical world). It responds to actions with a new state and a reward.",
      "State (s): a representation of the current situation of the environment (e.g., position of pieces on a board, camera image + speed).",
      "Action (a): a choice the agent can make in a state (move left, accelerate, place X). The set of actions may be discrete or continuous."
    ],
    "fullAnswer": {
      "definition": "Definition: Reinforcement Learning is a learning paradigm in which an agent learns to make sequential decisions by interacting with an environment through trial and error, to maximise the cumulative reward. It is formalised as a Markov Decision Process (MDP) (S, A, P, R, gamma).",
      "workingSteps": [
        "Definition: Reinforcement Learning is a learning paradigm in which an agent learns to make sequential decisions by interacting with an environment through trial and error, to maximise the cumulative reward. It is formalised as a Markov Decision Process (MDP) (S, A, P, R, gamma).",
        "Components:\n• Agent: the learner and decision maker (e.g., the robot, game-playing program). It selects actions using its policy pi(a|s).\n• Environment: everything outside the agent that it interacts with (game board, road, physical world). It responds to actions with a new state and a reward.\n• State (s): a representation of the current situation of the environment (e.g., position of pieces on a board, camera image + speed).\n• Action (a): a choice the agent can make in a state (move left, accelerate, place X). The set of actions may be discrete or continuous.\n• Reward (r): a scalar feedback signal showing how good the action was (+1 for winning, -1 for losing, 0 otherwise). The agent's goal is to maximise the return Gt = rt+1 + gamma rt+2 + gamma2 rt+3 + ...",
        "Other elements:\n• Policy (strategy mapping states to actions), value function V(s) (expected return from s), Q-function Q(s,a), and optionally a model of the environment.",
        "Loop: Observe s(t) -> choose a(t) -> environment returns r(t+1), s(t+1) -> update policy/value -> repeat. Difference from supervised learning: no labelled data, feedback is evaluative and delayed, and actions influence future data."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.3 (p.5-7) & Passing Package Q5.1: MDP (S, A, P, R, gamma)."
      ]
    }
  },
  {
    "id": "PDF-Q42",
    "module": 5,
    "topic": "Q42. Explain the Exploration-Exploitation trade-off in reinforcement learning with a suitable example.",
    "question": "Q42. Explain the Exploration-Exploitation trade-off in reinforcement learning with a suitable example.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 8
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.9(b)"
        ],
        "marks": 8
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.9(b)"
        ],
        "marks": 8
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q42 (pp.38–39) · Asked in 3/4 VTU papers",
    "diagramId": "bandits-ucb",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.38–39 (Ch.9 p.3-7 · Sec 9.2-9.3)",
      "sectionLabel": "Ch.9 p.3-7 · Sec 9.2-9.3"
    },
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.2-9.3 (p.3-7): epsilon-greedy, UCB argmax[Q(a)+c*sqrt(ln t / N(a))], Thompson sampling.",
    "crashBullets": [
      "Exploitation: choose the action currently believed to give the highest reward (use existing knowledge).",
      "Exploration: try other (possibly worse-looking) actions to gather information that may reveal better rewards.",
      "An agent that only exploits may get stuck with a sub-optimal action; one that only explores wastes time and never accumulates reward. The agent must balance both - this is the exploration-exploitation dilemma.",
      "Example: Restaurant choice: You have a favourite restaurant (exploit - guaranteed good meal), but a new restaurant may be even better (explore - risk of a bad meal). Slot machines: keep pulling the arm with the...",
      "Epsilon-greedy: with probability epsilon pick a random action (explore); with 1 - epsilon pick the greedy action (exploit). epsilon is usually decayed over time (e.g., 1.0 -> 0.05)."
    ],
    "fullAnswer": {
      "definition": "An agent that only exploits may get stuck with a sub-optimal action; one that only explores wastes time and never accumulates reward. The agent must balance both - this is the exploration-exploitation dilemma.",
      "workingSteps": [
        "Concept:\n• Exploitation: choose the action currently believed to give the highest reward (use existing knowledge).\n• Exploration: try other (possibly worse-looking) actions to gather information that may reveal better rewards.",
        "An agent that only exploits may get stuck with a sub-optimal action; one that only explores wastes time and never accumulates reward. The agent must balance both - this is the exploration-exploitation dilemma.",
        "Example: Restaurant choice: You have a favourite restaurant (exploit - guaranteed good meal), but a new restaurant may be even better (explore - risk of a bad meal). Slot machines: keep pulling the arm with the best average payoff so far or test other arms? Self-driving / recommendation: show the user popular videos or try new",
        "ones.",
        "Strategies:\n• Epsilon-greedy: with probability epsilon pick a random action (explore); with 1 - epsilon pick the greedy action (exploit). epsilon is usually decayed over time (e.g., 1.0 -> 0.05).\n• Softmax (Boltzmann) exploration: choose actions in proportion to exp(Q/tau).\n• Upper Confidence Bound (UCB): A = argmax [ Q(a) + c * sqrt(ln t / N(a)) ] - favours actions with high uncertainty.\n• Optimistic initial values and Thompson sampling; entropy bonuses and curiosity-driven exploration in deep RL.",
        "Illustration: a 10-armed bandit with epsilon = 0.1 explores 10% of the time and discovers the best arm eventually; epsilon = 0 may lock onto the first decent arm. Good RL explores heavily early, then exploits more as knowledge grows."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.2-9.3 (p.3-7): epsilon-greedy, UCB argmax[Q(a)+c*sqrt(ln t / N(a))], Thompson sampling."
      ]
    }
  },
  {
    "id": "PDF-Q43",
    "module": 5,
    "topic": "Q43. Describe the Multi-Armed Bandit problem as a foundation for understanding reinforcement learning.",
    "question": "Q43. Describe the Multi-Armed Bandit problem as a foundation for understanding reinforcement learning.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.9(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.9(b)",
          "Q.10(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q43 (pp.39) · Asked in 3/4 VTU papers",
    "diagramId": "bandits-ucb",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.39 (Ch.9 p.3-5 · Sec 9.2)",
      "sectionLabel": "Ch.9 p.3-5 · Sec 9.2"
    },
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.2 (p.3-5) & Passing Package Q5.2. Incremental update Q_{n+1} = Q_n + (1/n)(R_n - Q_n) verified.",
    "crashBullets": [
      "Problem: A gambler faces a slot machine with k arms (levers). Each arm a gives a random reward from an unknown stationary distribution with mean q*(a). At each time step the gambler pulls one arm and observes a...",
      "It is the simplest RL setting: a single state, no state transitions, so actions affect only immediate reward (non-associative).",
      "It isolates the core exploration-exploitation dilemma.",
      "Introduces concepts reused in full RL: action-value estimates, incremental updates, policies, greedy/epsilon-greedy selection, regret.",
      "Greedy: A = argmax Q(a) - pure exploitation."
    ],
    "crashFormula": "Q_n(a) = (R_1 + R_2 + ... + R_n)/n        (sample average)",
    "fullAnswer": {
      "definition": "Problem: A gambler faces a slot machine with k arms (levers). Each arm a gives a random reward from an unknown stationary distribution with mean q*(a). At each time step the gambler pulls one arm and observes a reward. The goal is to maximise total reward over many pulls (say 1000), without knowing which arm is best.",
      "workingSteps": [
        "Problem: A gambler faces a slot machine with k arms (levers). Each arm a gives a random reward from an unknown stationary distribution with mean q*(a). At each time step the gambler pulls one arm and observes a reward. The goal is to maximise total reward over many pulls (say 1000), without knowing which arm is best.",
        "Why it is a foundation of RL:\n• It is the simplest RL setting: a single state, no state transitions, so actions affect only immediate reward (non-associative).\n• It isolates the core exploration-exploitation dilemma.\n• Introduces concepts reused in full RL: action-value estimates, incremental updates, policies, greedy/epsilon-greedy selection, regret.",
        "Action-value estimation:",
        "Action selection methods:\n• Greedy: A = argmax Q(a) - pure exploitation.\n• Epsilon-greedy: random with probability epsilon.\n• UCB and gradient bandit (softmax preferences), Thompson sampling.\n• Constant step-size alpha for non-stationary problems (recent rewards weighted more).",
        "Performance measures: Average reward and % optimal action over time; regret = difference between reward of the optimal arm and the chosen arm summed over time.",
        "Extension: Contextual bandits (state/context added), then full MDPs where actions also change future states and rewards are delayed. Applications: online advertising, clinical trials, A/B testing, recommender systems."
      ],
      "mathOrCode": "Q_n(a) = (R_1 + R_2 + ... + R_n)/n        (sample average)\nIncremental update:  Q_{n+1} = Q_n + (1/n) * (R_n - Q_n)\nGeneral form: NewEstimate = OldEstimate + StepSize * (Target - OldEstimate)",
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.2 (p.3-5) & Passing Package Q5.2. Incremental update Q_{n+1} = Q_n + (1/n)(R_n - Q_n) verified."
      ]
    }
  },
  {
    "id": "PDF-Q44",
    "module": 5,
    "topic": "Q44. Define the Action-Value function (Q-function) and explain how it helps an agent choose the best action.",
    "question": "Q44. Define the Action-Value function (Q-function) and explain how it helps an agent choose the best action.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "VTU Syllabus / MQP",
        "questionNumbers": [
          "Q5.5/Q5.8"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q44 (pp.40) · Asked in 1/4 VTU papers",
    "diagramId": "rl-loop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.40 (Ch.9 p.5-10 · Sec 9.3-9.4)",
      "sectionLabel": "Ch.9 p.5-10 · Sec 9.3-9.4"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-5-2-grid-world.png",
      "figureLabel": "Fig 5.2 Grid World Q-Table",
      "videoPage": "Video p.18"
    },
    "asciiDiagram": "Q_pi(s, a) = E_pi [ G_t | S_t = s, A_t = a ] = E_pi [ r_{t+1} + gamma r_{t+2} + gamma^2 r_{t+3} + ... | s, a ]",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.3-9.4 & Passing Package Q5.5 & Q5.8: Bellman optimality & Q-learning update rule verified.",
    "crashBullets": [
      "Q(s, a) tells the 'goodness' of each action in each state, so the agent need not know the environment model.",
      "Given Q, the best action is the greedy one: pi(s) = argmaxa Q(s, a).",
      "During learning an epsilon-greedy policy over the current Q gives balanced exploration and exploitation.",
      "Q-Learning (learning the Q-function)",
      "alpha = learning rate, gamma = discount factor, term in brackets = TD error. Steps: initialise Q table; observe state; choose action (epsilon-greedy); get r, s'; update; repeat until convergence."
    ],
    "crashFormula": "Q_pi(s, a) = E_pi [ G_t | S_t = s, A_t = a ] = E_pi [ r_{t+1} + gamma r_{t+2} + gamma^2",
    "fullAnswer": {
      "definition": "Definition: The action-value function Qpi(s, a) is the expected return when the agent starts in state s, takes action a, and thereafter follows policy pi: The optimal Q-function Q*(s,a) is the maximum over all policies, and satisfies the Bellman optimality equation:",
      "workingSteps": [
        "Definition: The action-value function Qpi(s, a) is the expected return when the agent starts in state s, takes action a, and thereafter follows policy pi: The optimal Q-function Q*(s,a) is the maximum over all policies, and satisfies the Bellman optimality equation:",
        "How it helps in choosing the best action:\n• Q(s, a) tells the 'goodness' of each action in each state, so the agent need not know the environment model.\n• Given Q, the best action is the greedy one: pi(s) = argmaxa Q(s, a).\n• During learning an epsilon-greedy policy over the current Q gives balanced exploration and exploitation.",
        "Q-Learning (learning the Q-function)",
        "alpha = learning rate, gamma = discount factor, term in brackets = TD error. Steps: initialise Q table; observe state; choose action (epsilon-greedy); get r, s'; update; repeat until convergence.",
        "Example (grid world)",
        "In S1 the agent chooses Right (0.9); in S2 it chooses Up (0.8). For large state spaces the table is replaced by a neural network Q(s, a; theta) -> Deep Q-Network (DQN). Relationship: V(s) = maxa Q(s, a) for the optimal policy."
      ],
      "mathOrCode": "Q*(s, a) = E [ r + gamma * max_{a'} Q*(s', a') ]\n\nQ(s,a) <- Q(s,a) + alpha * [ r + gamma * max_{a'} Q(s',a') - Q(s,a) ]",
      "comparisonTable": {
        "headers": [
          "State",
          "Up",
          "Down",
          "Left",
          "Right"
        ],
        "rows": [
          [
            "S1",
            "0.2",
            "0.5",
            "0.1",
            "0.9"
          ],
          [
            "S2",
            "0.8",
            "0.3",
            "0.2",
            "0.4"
          ]
        ]
      },
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.3-9.4 & Passing Package Q5.5 & Q5.8: Bellman optimality & Q-learning update rule verified."
      ]
    }
  },
  {
    "id": "PDF-Q45",
    "module": 5,
    "topic": "Q45. Explain how Deep Learning is combined with RL (Deep Reinforcement Learning) to handle high-dimensional state spaces.",
    "question": "Q45. Explain how Deep Learning is combined with RL (Deep Reinforcement Learning) to handle high-dimensional state spaces.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.9(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.10(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q45 (pp.40–41) · Asked in 2/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.40–41 (Ch.9 p.8-11 · Sec 9.3.3)",
      "sectionLabel": "Ch.9 p.8-11 · Sec 9.3.3",
      "screenshotPath": "/textbook-pages/m5-p9-table-vs-deep.png"
    },
    "videoDiagram": {
      "imagePath": "/video-diagrams/fig-5-3-dqn.png",
      "figureLabel": "Fig 5.3 Deep Q-Network",
      "videoPage": "Video p.19"
    },
    "asciiDiagram": "Raw pixels (4 stacked frames 84x84) -> Conv -> Conv -> Conv -> FC -> Q-values for each action\nLoss = ( r + gamma * max_a' Q(s', a'; theta_target) - Q(s, a; theta) )^2",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.3.3 (p.8-11) & Passing Package Q5.3 & Q5.6: Experience Replay + Target Network.",
    "crashBullets": [
      "Problem: Tabular RL stores a value for every state-action pair. For high-dimensional states (e.g., an Atari screen of 84x84 pixels, Go board with about 10170 positions, robot camera input) the table is impossib...",
      "Deep Reinforcement Learning: Deep neural networks (CNNs for images, RNNs for sequences) are used as function approximators for the policy pi(a|s; theta), value function V(s; theta) or Q-function Q(s, a; theta)....",
      "Experience replay: store transitions (s, a, r, s') in a buffer and train on random mini-batches - breaks correlation between consecutive samples and reuses data.",
      "Target network: a separate slowly updated copy of the network provides stable targets and prevents oscillation.",
      "Reward clipping, frame skipping and epsilon-greedy exploration."
    ],
    "fullAnswer": {
      "definition": "Problem: Tabular RL stores a value for every state-action pair. For high-dimensional states (e.g., an Atari screen of 84x84 pixels, Go board with about 10170 positions, robot camera input) the table is impossible to store, and most states are never visited. We need function approximation that generalises across similar states.",
      "workingSteps": [
        "Problem: Tabular RL stores a value for every state-action pair. For high-dimensional states (e.g., an Atari screen of 84x84 pixels, Go board with about 10170 positions, robot camera input) the table is impossible to store, and most states are never visited. We need function approximation that generalises across similar states.",
        "Deep Reinforcement Learning: Deep neural networks (CNNs for images, RNNs for sequences) are used as function approximators for the policy pi(a|s; theta), value function V(s; theta) or Q-function Q(s, a; theta). The network takes raw high-dimensional states and automatically extracts features while RL provides the training signal (reward).",
        "Deep Q-Network (DQN) - DeepMind 2015:\n• Experience replay: store transitions (s, a, r, s') in a buffer and train on random mini-batches - breaks correlation between consecutive samples and reuses data.\n• Target network: a separate slowly updated copy of the network provides stable targets and prevents oscillation.\n• Reward clipping, frame skipping and epsilon-greedy exploration.\n• Achieved human-level performance on many Atari games from pixels alone.",
        "Other Deep RL families:\n• Policy gradient / REINFORCE, Actor-Critic (A3C, A2C), PPO, TRPO, DDPG, SAC for continuous actions, Double DQN, Dueling DQN, Rainbow.",
        "Challenges: Sample inefficiency, training instability, reward design, and exploration - addressed through replay, target networks, normalisation and simulation."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.3.3 (p.8-11) & Passing Package Q5.3 & Q5.6: Experience Replay + Target Network."
      ]
    }
  },
  {
    "id": "PDF-Q46",
    "module": 5,
    "topic": "Q46. Describe the architecture and training process of the AlphaGo system (Policy networks and Value networks).",
    "question": "Q46. Describe the architecture and training process of the AlphaGo system (Policy networks and Value networks).",
    "marksRange": "10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.10(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.10(a)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.10(a)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q46 (pp.41) · Asked in 3/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.41 (Ch.9 p.11-16 · Sec 9.7.1)",
      "sectionLabel": "Ch.9 p.11-16 · Sec 9.7.1",
      "screenshotPath": "/textbook-pages/m5-p12-alphago.png"
    },
    "asciiDiagram": "Human expert games --SL--> SL policy --self-play RL--> RL policy --> self-play data --> Value network\n                                  Policy + Value + MCTS  ==> AlphaGo",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.7.1 (p.11-16): 10^170 Go states, SL policy (30M moves) -> RL self-play -> Value net + MCTS -> AlphaGo Zero.",
    "crashBullets": [
      "Background: Go has about 10170 possible board positions and branching factor about 250, so brute-force search is impossible. AlphaGo (DeepMind, 2016) defeated world champion Lee Sedol (4-1) by combining deep ne...",
      "Input: 19x19 board with several feature planes (stone positions, liberties, history).",
      "Policy network p(a|s): a deep CNN (13 layers) outputting a probability distribution over legal moves; narrows the search breadth by suggesting promising moves.",
      "Value network v(s): a CNN with a final scalar output (tanh) predicting the probability of winning from position s; reduces search depth by evaluating positions without playing to the end.",
      "Rollout policy: a small fast linear policy for quick simulations."
    ],
    "fullAnswer": {
      "definition": "Background: Go has about 10170 possible board positions and branching factor about 250, so brute-force search is impossible. AlphaGo (DeepMind, 2016) defeated world champion Lee Sedol (4-1) by combining deep neural networks with Monte Carlo Tree Search (MCTS).",
      "workingSteps": [
        "Background: Go has about 10170 possible board positions and branching factor about 250, so brute-force search is impossible. AlphaGo (DeepMind, 2016) defeated world champion Lee Sedol (4-1) by combining deep neural networks with Monte Carlo Tree Search (MCTS).",
        "Architecture:\n• Input: 19x19 board with several feature planes (stone positions, liberties, history).\n• Policy network p(a|s): a deep CNN (13 layers) outputting a probability distribution over legal moves; narrows the search breadth by suggesting promising moves.\n• Value network v(s): a CNN with a final scalar output (tanh) predicting the probability of winning from position s; reduces search depth by evaluating positions without playing to the end.\n• Rollout policy: a small fast linear policy for quick simulations.\n• MCTS: combines the networks - selection, expansion (using policy priors), evaluation (value network + rollouts), backup of results.",
        "Training pipeline:\n• 1. Supervised learning (SL) policy network psigma: trained on 30 million positions from expert human games (KGS Go server) to predict the expert's move; accuracy about 57%.\n• 2. Reinforcement learning (RL) policy network prho: initialised from SL network, then improved by self-play against earlier versions using policy gradient (REINFORCE) with reward +1 win / -1 loss.\n• 3. Value network vtheta: trained by regression (MSE) on 30 million positions from self-play games of the RL policy, to predict the game outcome.\n• 4. Play-time search: MCTS guided by p (prior) and v (leaf evaluation); the move with the most visits is selected.",
        "Later versions: AlphaGo Zero learned from scratch by self-play only, with a single network (policy + value heads) - and beat AlphaGo 100-0; AlphaZero generalised to chess and shogi."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.7.1 (p.11-16): 10^170 Go states, SL policy (30M moves) -> RL self-play -> Value net + MCTS -> AlphaGo Zero."
      ]
    }
  },
  {
    "id": "PDF-Q47",
    "module": 5,
    "topic": "Q47. Explain the simple RL algorithm used for playing a game like Tic-Tac-Toe.",
    "question": "Q47. Explain the simple RL algorithm used for playing a game like Tic-Tac-Toe.",
    "marksRange": "8-10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.9(b)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2026",
        "questionNumbers": [
          "Q.10(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 2,
    "totalPapersInDataset": 4,
    "priority": "2-of-4",
    "whyImportant": "Model Answers PDF Q47 (pp.42) · Asked in 2/4 VTU papers",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.42 (Ch.9 p.8 · Sec 9.3.2)",
      "sectionLabel": "Ch.9 p.8 · Sec 9.3.2",
      "screenshotPath": "/textbook-pages/m5-p9-table-vs-deep.png"
    },
    "asciiDiagram": "Game:  s0 -> s1 -> s2 -> ... -> s_win\nBackup:   V(s0) <- V(s1) <- V(s2) ... <- V(s_win)=1  (values flow backwards from the end)",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.3.2 (p.8) & Passing Package Q5.3: 5,478 legal states, TD value backup V(s) <- V(s) + alpha[V(s')-V(s)].",
    "crashBullets": [
      "Agent: learner playing X against an opponent (random or imperfect).",
      "State: a particular board configuration (3^9 upper bound, about 5,478 legal positions).",
      "Actions: placing X in an empty square.",
      "Reward: win = 1, loss = 0, draw = 0.5 (or via the final value), intermediate rewards 0.",
      "Step 1: Create a table V(s) = estimated probability of winning from state s. Initialise V = 1 for states with three X in a row (win), 0 for states with three O (loss), 0.5 for all others."
    ],
    "crashFormula": "V(s_win)=1  (values flow backwards from the end)",
    "fullAnswer": {
      "definition": "Setup (Sutton and Barto) • Agent: learner playing X against an opponent (random or imperfect). • State: a particular board configuration (3^9 upper bound, about 5,478 legal positions). • Actions: placing X in an empty square. • Reward: win = 1, loss = 0, draw = 0.5 (or via the final value), intermediate rewards 0.",
      "workingSteps": [
        "Setup (Sutton and Barto)\n• Agent: learner playing X against an opponent (random or imperfect).\n• State: a particular board configuration (3^9 upper bound, about 5,478 legal positions).\n• Actions: placing X in an empty square.\n• Reward: win = 1, loss = 0, draw = 0.5 (or via the final value), intermediate rewards 0.",
        "Algorithm - Temporal-Difference value learning:\n• Step 1: Create a table V(s) = estimated probability of winning from state s. Initialise V = 1 for states with three X in a row (win), 0 for states with three O (loss), 0.5 for all others.\n• Step 2: Play many games. At each turn, choose the move leading to the state with the highest V (greedy / exploit), but occasionally choose a random move (explore).\n• Step 3: After each greedy move, update the value of the earlier state s towards the value of the next state s':\n• Exploratory moves do not cause updates.\n• Step 4: Repeat for thousands of games; values converge to the true win probabilities, and the agent learns an (almost) optimal policy - it learns to block opponent's threats and create forks.",
        "Remarks:\n• Learning from the experience of play without a model of the opponent.\n• Because of the small state space, a lookup table works; larger games (Go, chess) require neural-network function approximation (deep RL) and search.\n• Alternatively Q-learning with Q(s, a) can be used."
      ],
      "mathOrCode": "V(s) <- V(s) + alpha * [ V(s') - V(s) ]        (alpha = step-size, e.g., 0.1)",
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.3.2 (p.8) & Passing Package Q5.3: 5,478 legal states, TD value backup V(s) <- V(s) + alpha[V(s')-V(s)]."
      ]
    }
  },
  {
    "id": "PDF-Q48",
    "module": 5,
    "topic": "Q48. Discuss how Reinforcement Learning is applied in Robotics, specifically for locomotion or grasping tasks.",
    "question": "Q48. Discuss how Reinforcement Learning is applied in Robotics, specifically for locomotion or grasping tasks.",
    "marksRange": "8-10",
    "appearances": [],
    "crossPaperCount": 0,
    "totalPapersInDataset": 4,
    "priority": "syllabus",
    "whyImportant": "Model Answers PDF Q48 (pp.42–43) · Syllabus coverage question",
    "diagramId": "rl-loop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.42–43 (Ch.9 p.16-19 · Sec 9.7.2)",
      "sectionLabel": "Ch.9 p.16-19 · Sec 9.7.2"
    },
    "asciiDiagram": "Camera / joint sensors -> [CNN + FC policy network] -> motor commands -> robot/environment\n          ^                                                                    |\n          +------------- reward (distance, success, energy) -------------------+",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.7.2 'Self-Learning Robots' (p.16-19): locomotion, grasping (QT-Opt, Dactyl), sim-to-real.",
    "crashBullets": [
      "Why RL for robotics?: Hand-programming controllers for complex, contact-rich, high-dimensional motion is difficult. RL lets the robot discover control policies by trial and error using reward signals, adapting ...",
      "Goal: learn gaits for biped, quadruped or humanoid robots.",
      "Reward design: + forward velocity, + staying upright/alive, - energy use (torque), - falling or large body tilt, - deviation from the heading.",
      "Algorithms: PPO, TRPO, DDPG, SAC (continuous actions) with neural-network policies.",
      "Sim-to-real transfer: train in physics simulators (MuJoCo, Isaac Gym, PyBullet) with domain randomisation (friction, mass, noise) and deploy on the real robot. Examples: ANYmal quadruped crossing rough terrain,..."
    ],
    "fullAnswer": {
      "definition": "Why RL for robotics?: Hand-programming controllers for complex, contact-rich, high-dimensional motion is difficult. RL lets the robot discover control policies by trial and error using reward signals, adapting to uncertain environments. State = joint angles, velocities, IMU, camera images, touch sensors; Action = motor torques/joint targets; Reward = task progress.",
      "workingSteps": [
        "Why RL for robotics?: Hand-programming controllers for complex, contact-rich, high-dimensional motion is difficult. RL lets the robot discover control policies by trial and error using reward signals, adapting to uncertain environments. State = joint angles, velocities, IMU, camera images, touch sensors; Action = motor torques/joint targets; Reward = task progress.",
        "1. Locomotion (walking, running, hopping):\n• Goal: learn gaits for biped, quadruped or humanoid robots.\n• Reward design: + forward velocity, + staying upright/alive, - energy use (torque), - falling or large body tilt, - deviation from the heading.\n• Algorithms: PPO, TRPO, DDPG, SAC (continuous actions) with neural-network policies.\n• Sim-to-real transfer: train in physics simulators (MuJoCo, Isaac Gym, PyBullet) with domain randomisation (friction, mass, noise) and deploy on the real robot. Examples: ANYmal quadruped crossing rough terrain, Cassie biped walking, Boston Dynamics research, simulated humanoids by DeepMind.",
        "2. Grasping and manipulation:\n• Goal: pick up objects of varied shape and position.\n• Input: camera image (CNN), arm joint state; Output: gripper pose/motor commands.\n• Reward: sparse (1 if object lifted successfully) or shaped (distance to object).\n• Examples: Google's QT-Opt - 580,000 grasp attempts by 7 robot arms learned grasping with deep Q-learning from camera images; OpenAI's Dactyl solved a Rubik's cube with a robotic hand using PPO in simulation with domain randomisation.",
        "Challenges:\n• Sample inefficiency and costly, risky real-world trials.\n• Reward shaping, safety, partial observability, reality gap between simulation and hardware.\n• Solutions: simulation, imitation learning/demonstrations, hindsight experience replay, model-based RL, curriculum learning."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.7.2 'Self-Learning Robots' (p.16-19): locomotion, grasping (QT-Opt, Dactyl), sim-to-real."
      ]
    }
  },
  {
    "id": "PDF-Q49",
    "module": 5,
    "topic": "Q49. Explain the concept of \"Rewards\" and how the \"Discount Factor\" influences an agent's long-term decision-making.",
    "question": "Q49. Explain the concept of \"Rewards\" and how the \"Discount Factor\" influences an agent's long-term decision-making.",
    "marksRange": "6-8",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.9(a)"
        ],
        "marks": 6
      }
    ],
    "crossPaperCount": 1,
    "totalPapersInDataset": 4,
    "priority": "1-of-4",
    "whyImportant": "Model Answers PDF Q49 (pp.43) · Asked in 1/4 VTU papers",
    "diagramId": "rl-loop",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.43 (Ch.9 p.5-7 · Sec 9.3)",
      "sectionLabel": "Ch.9 p.5-7 · Sec 9.3"
    },
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.3 (p.5-7). Numerical verified: rewards [1,1,10] -> gamma=0.5 gives 4.0, gamma=0.9 gives 10.0, gamma=0 gives 1.",
    "crashBullets": [
      "Rewards: A reward rt is a scalar signal from the environment after each action, indicating how good the immediate outcome was. It defines the goal of the RL problem (reward hypothesis): the agent's objective is...",
      "Return with discounting: Discount factor (gamma)",
      "It determines the present value of future rewards: a reward received k steps later is worth gammak times its face value.",
      "gamma close to 0 (myopic): agent cares almost only about immediate reward; e.g., gamma = 0 maximises only rt+1.",
      "gamma close to 1 (far-sighted): future rewards count nearly as much as immediate ones; agent plans for long-term goals."
    ],
    "crashFormula": "G_t = r_{t+1} + gamma*r_{t+2} + gamma^2*r_{t+3} + ... = SUM_{k=0..inf} gamma^k *",
    "fullAnswer": {
      "definition": "Rewards: A reward rt is a scalar signal from the environment after each action, indicating how good the immediate outcome was. It defines the goal of the RL problem (reward hypothesis): the agent's objective is to maximise the expected cumulative reward (return), not just the immediate reward. Rewards can be sparse (only at the end, e.g., win/lose) or dense (shaped, every step). Poorly designed rewards produce unintended behaviour (reward hacking).",
      "workingSteps": [
        "Rewards: A reward rt is a scalar signal from the environment after each action, indicating how good the immediate outcome was. It defines the goal of the RL problem (reward hypothesis): the agent's objective is to maximise the expected cumulative reward (return), not just the immediate reward. Rewards can be sparse (only at the end, e.g., win/lose) or dense (shaped, every step). Poorly designed rewards produce unintended behaviour (reward hacking).",
        "Return with discounting: Discount factor (gamma)\n• It determines the present value of future rewards: a reward received k steps later is worth gammak times its face value.\n• gamma close to 0 (myopic): agent cares almost only about immediate reward; e.g., gamma = 0 maximises only rt+1.\n• gamma close to 1 (far-sighted): future rewards count nearly as much as immediate ones; agent plans for long-term goals.\n• Mathematical reason: keeps infinite-horizon sums finite (G is at most Rmax/(1-gamma)) and models uncertainty about the future / preference for earlier rewards.\n• Influences convergence: higher gamma means slower, harder learning and higher variance; Bellman equation: Q(s,a) = r + gamma * max Q(s',a').",
        "Numerical example: Rewards over the next 3 steps: 1, 1, 10. With gamma = 0.5: G = 1 + 0.5(1) + 0.25(10) = 4.0. With gamma = 0.9: G = 1 + 0.9 + 0.81(10) = 10.0. With gamma = 0: G = 1. So a larger gamma makes the agent value the big delayed reward of 10 and choose a path leading to it; a small gamma prefers quick small rewards.",
        "Example: a chess agent with high gamma sacrifices a piece now (negative reward) to win later; a myopic agent would not."
      ],
      "mathOrCode": "G_t = r_{t+1} + gamma*r_{t+2} + gamma^2*r_{t+3} + ... = SUM_{k=0..inf} gamma^k * r_{t+k+1},     0 <= gamma <= 1",
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.3 (p.5-7). Numerical verified: rewards [1,1,10] -> gamma=0.5 gives 4.0, gamma=0.9 gives 10.0, gamma=0 gives 1."
      ]
    }
  },
  {
    "id": "PDF-Q50",
    "module": 5,
    "topic": "Q50. Describe the architecture of a Deep Learning system used for a Self-Driving Car control system.",
    "question": "Q50. Describe the architecture of a Deep Learning system used for a Self-Driving Car control system.",
    "marksRange": "10",
    "appearances": [
      {
        "exam": "Dec 2024 / Jan 2025",
        "questionNumbers": [
          "Q.10(a)"
        ],
        "marks": 10
      },
      {
        "exam": "June / July 2025",
        "questionNumbers": [
          "Q.10(b)"
        ],
        "marks": 10
      },
      {
        "exam": "Dec 2025 / Jan 2026",
        "questionNumbers": [
          "Q.10(b)"
        ],
        "marks": 10
      }
    ],
    "crossPaperCount": 3,
    "totalPapersInDataset": 4,
    "priority": "3-of-4",
    "whyImportant": "Model Answers PDF Q50 (pp.44) · Asked in 3/4 VTU papers",
    "diagramId": "self-driving",
    "textbookSource": {
      "pdfName": "BAI701_Deep_Learning_Model_Answers.pdf + BAI701-dec-2025-jan-2026.pdf",
      "pdfPage": "Model Ans p.44 (Ch.9 p.22-24 · Sec 9.7.4)",
      "sectionLabel": "Ch.9 p.22-24 · Sec 9.7.4",
      "screenshotPath": "/textbook-pages/m5-p23-selfdrive.png"
    },
    "asciiDiagram": "Sensors: cameras, LiDAR, RADAR, ultrasonic, GPS/IMU, HD maps\n      |\n[1. PERCEPTION]  CNNs: object detection (YOLO/Faster R-CNN), lane detection,\n      |          semantic segmentation (U-Net), traffic sign/light recognition,\n      |          depth estimation, sensor fusion (camera + LiDAR)\n      v\n[2. LOCALISATION & PREDICTION]  Where am I? (SLAM, maps)  RNN/LSTM: predict\n      |          trajectories of pedestrians and vehicles\n      v\n[3. PLANNING / DECISION]  Route planning, behaviour (overtake, stop, lane change)\n      |          using search + deep RL / imitation learning policy networks\n      v\n[4. CONTROL]  steering angle, throttle, brake (PID/MPC or end-to-end network)\n      v\nActuators -> vehicle -> feedback to sensors",
    "crossVerificationNote": "Cross-verified with Ch.9 Sec 9.7.4 'Self-Driving Cars' (p.22-24): Perception (CNN), Prediction (RNN/LSTM), Planning (RL), NVIDIA PilotNet.",
    "crashBullets": [
      "A self-driving car must perceive its surroundings, understand and predict them, plan a path and control steering/throttle/brake in real time. Deep learning is used in most modules.",
      "Perception (CNN): multiple CNNs process camera frames and LiDAR point clouds (PointNet/VoxelNet) to detect vehicles, pedestrians, lanes, signs and free space.",
      "Sensor fusion: combines complementary sensors for robustness in poor light/weather.",
      "Temporal modelling (RNN/LSTM): uses sequences of frames for motion estimation and intent prediction.",
      "Planning and decision-making: deep RL or imitation learning decides manoeuvres; safety rules are added on top."
    ],
    "fullAnswer": {
      "definition": "A self-driving car must perceive its surroundings, understand and predict them, plan a path and control steering/throttle/brake in real time. Deep learning is used in most modules.",
      "workingSteps": [
        "A self-driving car must perceive its surroundings, understand and predict them, plan a path and control steering/throttle/brake in real time. Deep learning is used in most modules.",
        "Components:\n• Perception (CNN): multiple CNNs process camera frames and LiDAR point clouds (PointNet/VoxelNet) to detect vehicles, pedestrians, lanes, signs and free space.\n• Sensor fusion: combines complementary sensors for robustness in poor light/weather.\n• Temporal modelling (RNN/LSTM): uses sequences of frames for motion estimation and intent prediction.\n• Planning and decision-making: deep RL or imitation learning decides manoeuvres; safety rules are added on top.\n• Control: converts planned trajectory into steering, acceleration and braking commands.",
        "End-to-end approach (NVIDIA)",
        "NVIDIA's PilotNet maps raw front-camera images directly to the steering angle: normalisation layer -> 5 convolution layers (24, 36, 48, 64, 64 filters) -> flatten -> FC layers (100, 50, 10) -> 1 output (steering). It is trained by supervised learning on recorded human driving (images with steering labels), with data augmentation (shifts and rotations from left/right cameras) and MSE loss.",
        "Training and deployment:\n• Large driving datasets (KITTI, Waymo, nuScenes, Udacity), simulators (CARLA, Udacity) for safe testing, and reinforcement learning in simulation.\n• Real-time inference on embedded GPUs (NVIDIA Drive), model compression.\n• Challenges: safety, rare events (corner cases), adversarial conditions, interpretability, regulation, and ethical decisions."
      ],
      "applicationsAndLimits": [
        "Cross-verified with Ch.9 Sec 9.7.4 'Self-Driving Cars' (p.22-24): Perception (CNN), Prediction (RNN/LSTM), Planning (RL), NVIDIA PilotNet."
      ]
    }
  }
];
