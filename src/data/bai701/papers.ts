import { ExamPaper } from "@/types/study";

export const BAI701_PAPERS: ExamPaper[] = [
  {
    id: "dec-2024-jan-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2024 / Jan. 2025",
    scheme: "CBCS Scheme",
    dateLabel: "Dec 2024 / Jan 2025",
    sourceNote: "Extracted from BAI701-Deep-Learning-SnapYT.App.mp4 (Slides 00:13–00:22)",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Define Deep Learning and differentiate it from Shallow Learning.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-ML-VS-DL" },
          { part: "b", prompt: "Explain why Deep Learning is widely used in real-world applications.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-WHY-DL-PARADIGMS" },
          { part: "c", prompt: "Discuss the challenges in optimizing Neural Networks.", marks: 8, bloom: "L2", co: "CO1", linkedQuestionId: "M1-OPT-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain how Deep Learning works with the help of a suitable example.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-WHY-DL-PARADIGMS" },
          { part: "b", prompt: "How does learning differ from pure optimization in Neural Networks?", marks: 6, bloom: "L1", co: "CO1", linkedQuestionId: "M1-LEARNING-VS-OPT" },
          { part: "c", prompt: "Discuss the major challenges in Deep Learning and how they can be addressed.", marks: 8, bloom: "L2", co: "CO1", linkedQuestionId: "M1-OPT-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What is a Convolution Neural Network (CNN)? Explain its significance in Deep Learning.", marks: 6, bloom: "L1", co: "CO1", linkedQuestionId: "M2-CNN-LAYERS" },
          { part: "b", prompt: "Describe the evolution of the CNN architecture over time.", marks: 6, bloom: "L1", co: "CO1", linkedQuestionId: "M2-CNN-EVOLUTION" },
          { part: "c", prompt: "Explain the convolution operation with an example.", marks: 8, bloom: "L1", co: "CO1", linkedQuestionId: "M2-CONV-OP" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Illustrate the architecture of a Convolution Neural Network with a neat diagram.", marks: 6, bloom: "L3", co: "CO2", linkedQuestionId: "M2-CNN-LAYERS" },
          { part: "b", prompt: "Explain different types of layers used in CNN and their functions.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M2-CNN-LAYERS" },
          { part: "c", prompt: "How does a CNN differ from a fully connected neural network? Discuss with examples.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "M2-RECEPTIVE-STRIDE" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the process of training a Convolution Neural Network.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M3-CNN-TRAIN-BACKPROP" },
          { part: "b", prompt: "Discuss different Gradient Descent-Based Optimization Techniques used in Deep Learning.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M3-GD-OPTIMIZERS" },
          { part: "c", prompt: "What are the challenges in training Deep Networks? Explain.", marks: 8, bloom: "L1", co: "CO2", linkedQuestionId: "M3-TRAINING-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Illustrate the feature map transformations in LeNet-5 for an input image of size 32 × 32. Develop and implement a deep learning network for forecasting time series data.", marks: 10, bloom: "L2,3", co: "CO2", linkedQuestionId: "M3-LENET5" },
          { part: "b", prompt: "List and explain the Gradient Descent Variants. What are the challenges in Training Deep Networks?", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "M3-GD-OPTIMIZERS" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "How does unfolding a Recurrent Neural Network (RNN) represent recurrence as a computational graph? State any two advantages of unfolding.", marks: 10, bloom: "L1", co: "CO3", linkedQuestionId: "M4-RNN-UNFOLDING" },
          { part: "b", prompt: "Explain Gated Recurrent Neural Networks (RNNs) with reference of LSTM and GRU. Describe their purpose and working.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M4-LSTM-GRU" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "List and explain the three parameter transformations in a RNN. What roles do skip connections play in deep RNNs?", marks: 10, bloom: "L1", co: "CO3", linkedQuestionId: "M4-DEEP-RNN-SKIP" },
          { part: "b", prompt: "Explain the architecture and working of Bidirectional Recurrent Neural Networks (BRNN). How do they address the limitations of causal RNNs? List the applications in which they are most effective.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M4-BRNN" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain with an example how Reinforcement Learning uses reward-driven trial and error in two environments, such as video games and self-driving cars.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "b", prompt: "Compare traditional table-based Reinforcement Learning and Deep Reinforcement Learning using examples of Tic-Tac-Toe and chess.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M5-TABLE-VS-DEEP-RL" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain how a Mouse learns to find cheese in maze through interaction with its environment using the Reinforcement Learning framework.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "b", prompt: "Explain how Reinforcement Learning was applied in Facebook's negotiation chatbot. How did self-play and reward-based learning improve negotiation behavior?", marks: 10, bloom: "L1", co: "CO3", linkedQuestionId: "M5-CASE-STUDIES" },
        ],
      },
    ],
  },
  {
    id: "jun-jul-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2025",
    scheme: "2022 Scheme",
    dateLabel: "June / July 2025",
    sourceNote: "Extracted from BAI701-Deep-Learning-SnapYT.App.mp4 (Slides 00:03–00:12)",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "What is machine learning and explain different ways to carry it with examples.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "M1-WHY-DL-PARADIGMS" },
          { part: "b", prompt: "With block diagrams explain how machine learning and deep learning work for learning features.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "M1-ML-VS-DL" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "With appropriate mathematical equations, explain how learning differs from pure optimization.", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "M1-LEARNING-VS-OPT" },
          { part: "b", prompt: "\"Training deep neural networks is a complex and difficult optimization problem\" — Explain with various specific challenges.", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "M1-OPT-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Bring out the historical evolution of CNN.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M2-CNN-EVOLUTION" },
          { part: "b", prompt: "Write a python program to implement a CNN for classification of image objects.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "M3-CNN-CODE-TIMESERIES" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "With an example, explain the complete working of convolution process.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "M2-CONV-OP" },
          { part: "b", prompt: "With examples, explain stride, padding and pooling functionalities.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M2-RECEPTIVE-STRIDE" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the loss layer, hidden layer and fully connected layers in the convolution neural network.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M2-CNN-LAYERS" },
          { part: "b", prompt: "With examples differentiate the mechanisms of batch, stochastic and mini-batch gradient descent.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M1-MINIBATCH-GD" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Define: (i) Vanishing gradients (ii) Overfitting (iii) Underfitting (iv) Dropouts (v) Tensor Processing Unit (TPU).", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M3-TRAINING-CHALLENGES" },
          { part: "b", prompt: "With an architectural diagram, explain the working of AlexNet.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "M3-ALEXNET" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the concept of unfolding of computational graphs.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "M4-RNN-UNFOLDING" },
          { part: "b", prompt: "Define Teacher-forcing. Explain the working of Recurrent Networks as Directed Graphical models.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "M4-TEACHER-FORCING" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Write a python code that uses LSTM to forecast time series data.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "M3-CNN-CODE-TIMESERIES" },
          { part: "b", prompt: "With appropriate mathematical equations and diagrams explain the working of Gated RNNs.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "M4-LSTM-GRU" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain at least five applications of Deep Reinforcement Learning.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "M5-CASE-STUDIES" },
          { part: "b", prompt: "Explain with example 'Multiarmed bandits' problem. Further give working of ε-greedy and upper bounding techniques.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "M5-BANDITS" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the application of reinforcement learning in AlphaGo and AlphaZero.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "M5-CASE-STUDIES" },
          { part: "b", prompt: "With neural network architecture, give working of reinforcement learning in self-driving cars.", marks: 10, bloom: "L3", co: "CO5", linkedQuestionId: "M5-CASE-STUDIES" },
        ],
      },
    ],
  },
  {
    id: "dec-2025-jan-2026",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2025 / Jan. 2026",
    scheme: "2022 Scheme",
    dateLabel: "Dec 2025 / Jan 2026",
    sourceNote: "Extracted from BAI701-Deep-Learning-SnapYT.App.mp4 (Slides 00:23–00:32)",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "What is Deep Learning? Write a program to demonstrate the working of a deep neural network for classification task.", marks: 7, bloom: "L1", co: "CO1", linkedQuestionId: "M1-WHY-DL-PARADIGMS" },
          { part: "b", prompt: "Explain the prominent challenges involved in optimization during training deep neural networks.", marks: 7, bloom: "L2", co: "CO1", linkedQuestionId: "M1-OPT-CHALLENGES" },
          { part: "c", prompt: "Explain with an example how maximum likelihood estimation decomposes into a sum over training examples. List the key factors that influence the choice of mini-batch size in deep learning.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-MINIBATCH-GD" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Differentiate between conventional Machine learning and Deep Learning approaches in terms of feature extraction and representation learning. Illustrate your answer with a suitable diagram. List the challenges associated with deep learning.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "M1-ML-VS-DL" },
          { part: "b", prompt: "Define surrogate Loss function and early stopping. What are the key factors that influence the choice of minibatch size in deep learning?", marks: 10, bloom: "L1", co: "CO1", linkedQuestionId: "M1-SURROGATE-EARLYSTOP" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What is convolution layer? Explain the convolution neural network layers in detail.", marks: 10, bloom: "L1", co: "CO1", linkedQuestionId: "M2-CNN-LAYERS" },
          { part: "b", prompt: "Explain the activation functions used in Artificial Neural Networks: i) ReLU (Rectified Linear Unit) ii) Logistic / Sigmoid Function iii) Tanh Function iv) Softmax Function.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "M2-ACTIVATIONS" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "With the help of an example, explain the convolution Operation. List the applications of Deep Learning.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M2-CONV-OP" },
          { part: "b", prompt: "List and explain the evolution of Convolution Neural Network.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M2-CNN-EVOLUTION" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Outline the CNN architecture in detail including its mathematical operations.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M3-CNN-TRAIN-BACKPROP" },
          { part: "b", prompt: "Explain the working of AlexNet, highlighting its key layers and features, with a suitable architecture diagram. Design and implement a Convolutional Neural Network for classification of image data set.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M3-ALEXNET" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the architecture and working of LeNet-5.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M3-LENET5" },
          { part: "b", prompt: "Discuss the architecture and features of AlexNet.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M3-ALEXNET" },
          { part: "c", prompt: "Compare LeNet-5 and AlexNet in terms of architecture and applications.", marks: 8, bloom: "L3", co: "CO2", linkedQuestionId: "M3-LENET5" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What are Unfolding Computational Graphs? Explain with an example.", marks: 6, bloom: "L1", co: "CO3", linkedQuestionId: "M4-RNN-UNFOLDING" },
          { part: "b", prompt: "Describe the working of a Recurrent Neural Network (RNN).", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "M4-DEEP-RNN-SKIP" },
          { part: "c", prompt: "Explain the concept and importance of Bidirectional RNNs.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "M4-BRNN" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Long Short-Term Memory (LSTM)? How does it address the vanishing gradient problems?", marks: 6, bloom: "L1", co: "CO3", linkedQuestionId: "M4-LSTM-GRU" },
          { part: "b", prompt: "Differentiate between Recursive Neural Networks and Recurrent Neural Networks.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "M4-RECURSIVE-VS-RNN" },
          { part: "c", prompt: "Explain Gated RNNs and their advantages in sequence modeling tasks.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "M4-LSTM-GRU" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "What is Reinforcement Learning? Explain its significance in Deep Learning.", marks: 6, bloom: "L1", co: "CO3", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "b", prompt: "Discuss the concept of Multi-Armed Bandits in Reinforcement Learning.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "M5-BANDITS" },
          { part: "c", prompt: "Explain the basic framework of Reinforcement Learning with an example.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "M5-RL-FRAMEWORK" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Describe the role of rewards and policies in Reinforcement Learning.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "b", prompt: "Explain how Reinforcement Learning can be applied in real-world case studies.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "M5-CASE-STUDIES" },
          { part: "c", prompt: "Discuss a case study where Deep Reinforcement Learning has been successfully implemented.", marks: 8, bloom: "L3", co: "CO3", linkedQuestionId: "M5-CASE-STUDIES" },
        ],
      },
    ],
  },
  {
    id: "jun-jul-2026",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2026",
    scheme: "2022 Scheme",
    dateLabel: "June / July 2026",
    sourceNote: "Extracted from BAI701-Deep-Learning-SnapYT.App.mp4 (Slides 00:33–00:42)",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "What are the Shallow Architectures in Machine Learning? How do they differ from deep learning architecture in their feature extraction ability?", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-ML-VS-DL" },
          { part: "b", prompt: "Explain the key differences between Supervised, Unsupervised and Semisupervised learning with example.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-WHY-DL-PARADIGMS" },
          { part: "c", prompt: "Describe the major challenges faced by Deep Learning Models.", marks: 8, bloom: "L1", co: "CO2", linkedQuestionId: "M1-OPT-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Define Batch, Stochastic and Mini-batch gradient descent, discuss the trade-offs.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "M1-MINIBATCH-GD" },
          { part: "b", prompt: "Explain the Vanishing and Exploding gradient problem and their effects.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M1-OPT-CHALLENGES" },
          { part: "c", prompt: "Explain the Ill-conditioning, Local Minima and Long-term dependencies challenges in optimizing deep networks.", marks: 6, bloom: "L1", co: "CO2", linkedQuestionId: "M1-OPT-CHALLENGES" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Define Local Receptive Field, Weight Sharing and Subsampling / Activation functions in CNN.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "M2-RECEPTIVE-STRIDE" },
          { part: "b", prompt: "Explain the architecture of CNN by considering the major layers and their roles.", marks: 12, bloom: "L2", co: "CO1", linkedQuestionId: "M2-CNN-LAYERS" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What are Activation Functions? Explain Tanh and ReLU Activation functions with necessary graph and expressions.", marks: 8, bloom: "L2", co: "CO1", linkedQuestionId: "M2-ACTIVATIONS" },
          { part: "b", prompt: "Explain GoogLeNet with necessary diagram.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M2-GOOGLENET" },
          { part: "c", prompt: "Explain convolution operation with an example.", marks: 6, bloom: "L1", co: "CO2", linkedQuestionId: "M2-CONV-OP" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the Architecture of LeNet-5 with various layers of LeNet-5 by considering the input size of 32×32, filter size of 5×5, stride = 1. List the steps involved in training LeNet-5.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M3-LENET5" },
          { part: "b", prompt: "Describe the working of back propagation for training a CNN with necessary gradient and expressions.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M3-CNN-TRAIN-BACKPROP" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Discuss the major challenges in training the deep networks.", marks: 8, bloom: "L1", co: "CO1", linkedQuestionId: "M3-TRAINING-CHALLENGES" },
          { part: "b", prompt: "Explain AdaDelta and Adam optimizers.", marks: 6, bloom: "L1", co: "CO1", linkedQuestionId: "M3-GD-OPTIMIZERS" },
          { part: "c", prompt: "Explain Batch gradient Descent and mini-batch gradient descent.", marks: 6, bloom: "L1", co: "CO1", linkedQuestionId: "M1-MINIBATCH-GD" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the concept of unfolding a computational graph in RNN.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M4-RNN-UNFOLDING" },
          { part: "b", prompt: "Explain the concept of teacher forcing in RNN with a suitable diagram.", marks: 8, bloom: "L2", co: "CO1", linkedQuestionId: "M4-TEACHER-FORCING" },
          { part: "c", prompt: "Explain the working principle and advantages of Recursive Neural Network.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M4-RECURSIVE-VS-RNN" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Describe the architecture and functioning of the LSTM network.", marks: 8, bloom: "L3", co: "CO2", linkedQuestionId: "M4-LSTM-GRU" },
          { part: "b", prompt: "Explain the working principle of Bidirectional RNN.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M4-BRNN" },
          { part: "c", prompt: "What are GRUs? List the differences between LSTM and GRU architecture.", marks: 6, bloom: "L3", co: "CO2", linkedQuestionId: "M4-LSTM-GRU" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Describe the basic framework of Reinforcement learning using the relationship between agent and the environment.", marks: 8, bloom: "L3", co: "CO2", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "b", prompt: "Explain the challenges of Reinforcement Learning.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "M5-RL-FRAMEWORK" },
          { part: "c", prompt: "Explain Multi-Armed Bandit Problem and explain what is ε-greedy algorithm and its working.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "M5-BANDITS" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the role of Deep Learning and Straw-Man Algorithm in detail.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "M5-TABLE-VS-DEEP-RL" },
          { part: "b", prompt: "Explain Naive based and upper bound methods in Reinforcement learning.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "M5-BANDITS" },
        ],
      },
    ],
  },
];
