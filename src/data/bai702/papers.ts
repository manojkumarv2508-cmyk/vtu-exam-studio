import { ExamPaper } from "@/types/study";

export const BAI702_PAPERS: ExamPaper[] = [
  {
    id: "bai702-dec-2024-jan-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2024 / Jan. 2025",
    scheme: "CBCS Scheme",
    dateLabel: "Dec 2024 / Jan 2025",
    sourceNote: "Verified from QP2.pdf & ML-II_BAI702_QP2_Solutions.docx",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the various perspectives and issues in machine learning. Define concept learning with an example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-PERSPECTIVES-ISSUES" },
          { part: "b", prompt: "Write a Python program to implement FIND-S. Write an algorithm for candidate elimination.", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "BAI702-M1-FINDS" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the various well posed and successful learning problems falling under the scope of machine learning.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "b", prompt: "Enlist the five categories of learning; define: i) Hypothesis space ii) Instance space iii) Version space.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-LIST-THEOREM" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the mechanism of learning rules from examples. Illustrate the working of sequential covering.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M2-SEQ-COVERING" },
          { part: "b", prompt: "With examples, explain the working of General-to-specific search and AQ process.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M2-BEAM-AQ-CN2" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Define and explain the use of m-estimate with formula, explain the computation of entropy.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-BEAM-AQ-CN2" },
          { part: "b", prompt: "Explain: i) First order Horn clauses ii) FOIL iii) Analytical learning.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-FOIL" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the working of stumping. Write a Python code to read an unsupervised data set (Iris) and group the data set based on similarity based on K-means clustering.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-ADABOOST-STUMP" },
          { part: "b", prompt: "Explain with an algorithm working of Random forest. Bring out the benefits of Random forest.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Write the steps in the mixture of experts algorithm. Give applications of Hierarchical mixture of networks.", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BAI702-M3-COMBINE-MOE" },
          { part: "b", prompt: "How do you deal with K-means algorithm having noise. Explain the working of online K-means algorithm.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS-NN" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain Voronoi Tessellation of space and self organizing feature maps with example.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-VQ-VORONOI" },
          { part: "b", prompt: "Describe the various use cases of applications of self organizing feature maps. Define sampling.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-SOM-PROPERTIES" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain Gaussian random numbers with appropriate equations. Enlist the applications of Monte Carlo method.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-BOXMULLER-MC" },
          { part: "b", prompt: "Explain the working of Markov Chain Monte Carlo (MCMC) methods. Give a Python implementation for Metropolis-Hastings algorithm.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-MCMC-MH" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Write and explain Variable Elimination Algorithm. Explain Markov blanket of a node.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAYES-NET" },
          { part: "b", prompt: "Substantiate \"It is difficult to construct Bayesian networks\". Write and explain Markov Random Field Image Denoising algorithm.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BAI702-M5-APPROX-MRF" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the working of HMM Viterbi algorithm with examples.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-VITERBI" },
          { part: "b", prompt: "Give and explain the steps of extended Kalman Filter algorithm with examples.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-KALMAN-PARTICLE" },
        ],
      },
    ],
  },
  {
    id: "bai702-jun-jul-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2025",
    scheme: "CBCS Scheme",
    dateLabel: "June / July 2025",
    sourceNote: "Verified from QP1.pdf & ML-II_BAI702_QP1_Solutions.docx",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Define version space, consistent hypothesis, general boundary, specific boundary concept.", marks: 5, bloom: "L1", co: "CO1", linkedQuestionId: "BAI702-M1-CANDIDATE-ELIM" },
          { part: "b", prompt: "What are the basic design issues and approaches to machine learning?", marks: 5, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "c", prompt: "Explain Find-S algorithm with all the steps and apply this algorithm on the EnjoySport training samples (Table 1).", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "BAI702-M1-FINDS" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the list-then-eliminate algorithm with steps.", marks: 5, bloom: "L1", co: "CO1", linkedQuestionId: "BAI702-M1-LIST-THEOREM" },
          { part: "b", prompt: "List out differences between Find-S and Candidate Elimination algorithm.", marks: 5, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-FINDS-VS-CE" },
          { part: "c", prompt: "Apply Candidate Elimination algorithm steps for the given sequences of training examples (from Table 1).", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "BAI702-M1-CANDIDATE-ELIM" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain sequential covering algorithm.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEQ-COVERING" },
          { part: "b", prompt: "Write FOIL algorithm.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-FOIL" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What evaluation metric is commonly used by FOIL for rule learning? Explain briefly with an example.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-FOIL" },
          { part: "b", prompt: "Explain Explanation-Based Learning (EBL) with its architecture diagram.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-EBL-PROLOG" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the AdaBoost algorithm in detail. How does it improve classification performance?", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-ADABOOST-STUMP" },
          { part: "b", prompt: "Explain the concept of subagging and how it differs from bagging.", marks: 5, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
          { part: "c", prompt: "Explain K-means Algorithm.", marks: 9, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "What are Random forests and how do they enhance the bagging approach?", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
          { part: "b", prompt: "How does the K-means algorithm handle noise and outliers and what are some techniques to improve its performance in noisy datasets?", marks: 5, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-KMEANS" },
          { part: "c", prompt: "What is the K-means Neural Network, and how does it integrate K-means clustering principles with neural network architecture?", marks: 9, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS-NN" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Vector Quantization (VQ) and how is it used in data clustering and compression?", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-VQ-VORONOI" },
          { part: "b", prompt: "Describe the steps of the SOM algorithm. Provide an example to illustrate how it works for 1D, 2D and 3D inputs.", marks: 12, bloom: "L3", co: "CO3", linkedQuestionId: "BAI702-M4-SOM-ALGO" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain Box-Muller scheme.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-BOXMULLER-MC" },
          { part: "b", prompt: "Describe the steps of Rejection sampling algorithm and Metropolis-Hastings algorithm.", marks: 12, bloom: "L3", co: "CO3", linkedQuestionId: "BAI702-M4-MCMC-MH" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Briefly explain Graphical model with an example.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAYES-NET" },
          { part: "b", prompt: "Describe the Forward Algorithm in the context of HMMs.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-FORWARD" },
          { part: "c", prompt: "Explain the Viterbi Algorithm and its applications in system decoding.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-VITERBI" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain graphical model representation of Kalman filter.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-KALMAN-PARTICLE" },
          { part: "b", prompt: "Describe the Baum-Welch algorithm and its role in HMM parameter estimation.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAUM-WELCH" },
          { part: "c", prompt: "Describe the particle filter and its advantages over the Kalman filter.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-KALMAN-PARTICLE" },
        ],
      },
    ],
  },
  {
    id: "bai702-dec-2025-jan-2026",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2025 / Jan. 2026",
    scheme: "CBCS Scheme",
    dateLabel: "Dec 2025 / Jan 2026",
    sourceNote: "Verified from QP3.pdf & ML-II_BAI702_QP3_Solutions.docx",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the fundamental design issues and approaches considered while developing a machine learning program for playing checkers game.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "b", prompt: "Describe the key perspectives and issues in machine learning.", marks: 4, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-PERSPECTIVES-ISSUES" },
          { part: "c", prompt: "State and prove the Version space representation theorem. Clearly show that every h satisfying (∃s∈S)(∃g∈G)(g ≥g h ≥g s) is in VS(H,D) and vice versa.", marks: 6, bloom: "L3", co: "CO1", linkedQuestionId: "BAI702-M1-LIST-THEOREM" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Describe well-posed learning problems in machine learning with suitable examples.", marks: 5, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "b", prompt: "Explain EnjoySport concept learning task.", marks: 5, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-FINDS" },
          { part: "c", prompt: "Outline the steps involved in the Candidate-Elimination algorithm for computing version space and explain with an example.", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "BAI702-M1-CANDIDATE-ELIM" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain general-to-specific beam search and LEARN-ONE-RULE algorithm.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-BEAM-AQ-CN2" },
          { part: "b", prompt: "Using a small relational dataset, explain the FOIL algorithm and apply the same to generate first-order rule.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BAI702-M2-FOIL" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Outline the explanation-based learning algorithm PROLOG-EBG with help of SafeToStack example.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BAI702-M2-EBL-PROLOG" },
          { part: "b", prompt: "Describe how explanation based learning can be used to derive search control knowledge.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEARCH-CONTROL" },
          { part: "c", prompt: "List the three different methods for using prior knowledge to alter the search performed by purely inductive methods.", marks: 4, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-INDUCTIVE-ANALYTICAL" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the AdaBoost algorithm and how it sequentially improves weak classifiers.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-ADABOOST-STUMP" },
          { part: "b", prompt: "Outline the steps of basic random forest training algorithm.", marks: 4, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
          { part: "c", prompt: "Explain the K-means algorithm with an example.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M3-KMEANS" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain ensemble learning and why combining multiple models often improves performance compared to a single model.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-COMBINE-MOE" },
          { part: "b", prompt: "Explain the K-Means neural network algorithm.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS-NN" },
          { part: "c", prompt: "Outline the steps of the mixture of experts algorithm.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-COMBINE-MOE" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Describe the vector quantization with diagram that shows an interpretation of prototype vectors in two dimensions.", marks: 4, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-VQ-VORONOI" },
          { part: "b", prompt: "Illustrate the self organizing feature map algorithm.", marks: 8, bloom: "L3", co: "CO3", linkedQuestionId: "BAI702-M4-SOM-ALGO" },
          { part: "c", prompt: "Explain the following with respect to self organizing feature map: i) Self-Organization ii) Network dimensionality and boundary conditions.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M4-SOM-PROPERTIES" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Discuss the following: i) The Box-Muller scheme ii) Monte Carlo Principle.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-BOXMULLER-MC" },
          { part: "b", prompt: "Describe Markov Chain Monte Carlo (MCMC) and explain Metropolis-Hastings algorithm used for MCMC.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BAI702-M4-MCMC-MH" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Consider the Bayesian network shown in Fig. Q.9(a) (Boring, Revised, Attended, Scared) and identify: i) P(scared) ii) P(revised | scared) iii) P(attended | scared).", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BAI702-M5-BAYES-NET" },
          { part: "b", prompt: "Explain the Hidden Markov Models (HMMs) Forward algorithm and HMM Viterbi algorithm.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-FORWARD" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Illustrate the steps of Kalman filter algorithm and particle filter algorithm.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BAI702-M5-KALMAN-PARTICLE" },
          { part: "b", prompt: "Explain the Baum-Welch algorithm.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAUM-WELCH" },
        ],
      },
    ],
  },
  {
    id: "bai702-jun-jul-2026",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2026",
    scheme: "CBCS Scheme",
    dateLabel: "June / July 2026",
    sourceNote: "Verified from QP4.pdf & ML-II_BAI702_QP4_Solutions.docx",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Describe the steps in designing a machine learning system using an example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "b", prompt: "Describe the Candidate-Elimination Algorithm with example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-CANDIDATE-ELIM" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain Inductive Bias. Why is it necessary in ML?", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-INDUCTIVE-BIAS" },
          { part: "b", prompt: "Explain the perspective and key issues in machine learning.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-PERSPECTIVES-ISSUES" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the Sequential Covering Algorithm for rule learning with an example.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEQ-COVERING" },
          { part: "b", prompt: "Describe Explanation-Based Learning (EBL) with an example; what are its key assumptions?", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-EBL-PROLOG" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What are the Key Properties of EBL? What are the limitations of explanation based learning?", marks: 10, bloom: "L1", co: "CO2", linkedQuestionId: "BAI702-M2-EBL-PROLOG" },
          { part: "b", prompt: "Describe how EBL derives Search Control Knowledge.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEARCH-CONTROL" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "What is Adaboost? Explain the working method of Adaboost.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-ADABOOST-STUMP" },
          { part: "b", prompt: "Explain the effectiveness of different ways to combine classifiers in ensemble learning.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-COMBINE-MOE" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain: i) Subagging and its advantages over bagging. ii) Difference between Random Forest and AdaBoost.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-COMPARE-ENSEMBLE" },
          { part: "b", prompt: "Explain K-Mean algorithm.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the SOM algorithm in details.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-SOM-ALGO" },
          { part: "b", prompt: "Explain the concept of Vector Quantization. How does it relate to clustering and compression in unsupervised learning?", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-VQ-VORONOI" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the principle of Monte Carlo Sampling. How are random and Gaussian random numbers used to estimate probabilities?", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-BOXMULLER-MC" },
          { part: "b", prompt: "Describe the role of the proposal distribution in Markov Chain Monte Carlo. Explain how it affects convergence and sampling efficiency in algorithms like Metropolis-Hastings.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-MCMC-MH" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the structure and components of a Bayesian Network. Describe the process of constructing a Bayesian Network with an example.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAYES-NET" },
          { part: "b", prompt: "Explain the Architecture and Working of a Hidden Markov Model (HMM).", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-FORWARD" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "What is Baum-Welch Algorithm? Explain how it is used for training Hidden Markov Models. Illustrate its working with a block diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAUM-WELCH" },
          { part: "b", prompt: "Explain the working principle of Kalman Filter and the Particle Filter.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-KALMAN-PARTICLE" },
        ],
      },
    ],
  },
  {
    id: "bai702-jun-jul-2026-makeup",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2026 (Summer / Makeup)",
    scheme: "CBCS Scheme",
    dateLabel: "Jun / Jul 2026 (Makeup)",
    sourceNote: "Verified from QP5.pdf & ML-II_BAI702_QP5_Solutions (1).docx",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Describe the steps involved in designing a learning system?", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-DESIGN-SYSTEM" },
          { part: "b", prompt: "Explain the issues in Machine Learning.", marks: 5, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-PERSPECTIVES-ISSUES" },
          { part: "c", prompt: "Define version space. Write LIST-THEN-ELIMINATE Algorithm.", marks: 5, bloom: "L1", co: "CO1", linkedQuestionId: "BAI702-M1-LIST-THEOREM" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain candidate elimination algorithm.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-CANDIDATE-ELIM" },
          { part: "b", prompt: "Describe Find-S algorithm, explain its working by taking the enjoy sport concept and training instances given.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAI702-M1-FINDS" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the sequential covering algorithm for learning rules.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEQ-COVERING" },
          { part: "b", prompt: "Describe the working of the FOIL algorithm. How does it generate first-order rules from example?", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-FOIL" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the concept of Learning with Perfect Domain Theories. Write and explain the PROLOG-EBG algorithm.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-EBL-PROLOG" },
          { part: "b", prompt: "Explain Explanation-Based learning of search control knowledge.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAI702-M2-SEARCH-CONTROL" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "What is Ensemble learning? Explain AdaBoost algorithm.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-ADABOOST-STUMP" },
          { part: "b", prompt: "Explain the steps involved in training a Random Forest Classifier.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the K-means algorithm in detail.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-KMEANS" },
          { part: "b", prompt: "Describe how Random Forests use ensemble learning to improve prediction accuracy.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAI702-M3-BAGGING-RF" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Vector Quantization? How is it used in unsupervised learning?", marks: 10, bloom: "L1", co: "CO4", linkedQuestionId: "BAI702-M4-VQ-VORONOI" },
          { part: "b", prompt: "Explain the concept of a Self-Organizing Feature Map (SOM) with example.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-SOM-ALGO" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the Proposal Distribution Method in detail.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-PROPOSAL-DIST" },
          { part: "b", prompt: "Explain the concept of Markov Chain Monte Carlo in detail.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M4-MCMC-MH" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the Bayesian Network in detail with example.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAYES-NET" },
          { part: "b", prompt: "How is approximate inference performed in Bayesian Networks? Explain.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-APPROX-MRF" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the importance of Viterbi Algorithm and Forward Algorithm in HMMs.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-HMM-VITERBI" },
          { part: "b", prompt: "Describe the Baum-Welch Algorithm. Write the Python implementation code of Baum-Welch Algorithm.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAI702-M5-BAUM-WELCH" },
        ],
      },
    ],
  },
];
