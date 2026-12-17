import { QuestionItem } from "@/types/study";

export const BCS714D_M5_QUESTIONS: QuestionItem[] = [
  {
    id: "BCS714D-M5-Q1",
    module: 5,
    topic: "Features & Main Components of Apache Spark",
    question: "Explain the features of Spark. / Explain the main features of Spark with a neat diagram.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.9a"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.9b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q9a & Dec 2025/Jan 2026 Q9b! RDD + in-memory computing + 11 features + 2 diagrams.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "3–4",
      sectionLabel: "Q1 · Spark Components & Features",
      figureLabel: "Main components & Main features of Spark",
      screenshotPath: "/bcs714d-diagrams/m5-p3-img2.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m5-p3-img1.png", figureLabel: "Main components of Apache Spark", pdfPage: "3" },
      { imagePath: "/bcs714d-diagrams/m5-p3-img2.png", figureLabel: "Main features of Spark", pdfPage: "3" },
    ],
    crashBullets: [
      "How VTU will mark this: Short intro to Spark and its components (2 M), the features diagram (2–3 M), then 8–10 features with one line each (5–6 M). RDD and in-memory computing are the must-mention points.",
      "Apache Spark is a fast and general compute engine that powers analytics applications up to 100 times faster (than Hadoop MapReduce). It supports HDFS-compatible data and has a simple, expressive programming model – many mathematical and logical operations in small, easy code. It is used for analytics, ETL, machine learning, stream processing and graph computations. Spark runs on Windows and UNIX-like systems and needs Java (JAVA_HOME must be set).",
      "Main components of the Spark architecture:\n1. Data storage – HDFS or a Hadoop-compatible source: HBase, Cassandra, Ceph, or the object store S3.\n2. Standard API – applications can be developed in Scala, Java, Python and R.\n3. Resource management – a stand-alone server or a distributed framework such as YARN or Mesos.",
      "Features of Spark (11 features):\n1. In-memory computing – supports applications on complex data; the in-memory engine gives up to 100× the performance of Hadoop.\n2. In-memory + on-disk execution – intermediate results are kept in memory and spill over to disk when needed.\n3. Object store support – data can be uploaded from an object store for immediate use as a Spark object instance; the Spark service interface sets up the object store.\n4. High performance when an application accesses the memory cache from the disk.\n5. RDD (Resilient Distributed Datasets) – the core programming abstraction. An RDD is a collection of object stores distributed across many compute nodes for parallel processing, stored in partitions like a table that can hold any type of data. RDDs are fault tolerant.\n6. Processes any kind of data – structured, semi-structured or unstructured, from various sources.\n7. Many functions beyond Map and Reduce – a general execution engine that supports general execution graphs.\n8. Lazy evaluation – optimises performance by delaying the evaluation of big-data queries until a result is needed.\n9. Concise and consistent APIs in Scala, Java and Python; Spark code is in Scala and runs on the JVM.\n10. Interactive shell – analyse data interactively using the Scala or Python shell; also useful to learn the API.\n11. General-purpose cluster computing – one stack that combines SQL, streaming, GraphX and the ML library.",
    ],
    fullAnswer: {
      definition:
        "Apache Spark is a fast, general-purpose distributed compute engine written in Scala (runs on JVM; requires JDK + `JAVA_HOME`) that achieves up to 100× speedup over disk-bound MapReduce via in-memory DAG execution and fault-tolerant Resilient Distributed Datasets (RDDs).",
      workingSteps: [
        "1. Core Architecture Triad: (a) Storage (HDFS, HBase, Cassandra, Ceph, Amazon S3), (b) Multi-language APIs (Scala, Java, Python/PySpark, R/SparkR), and (c) Cluster Resource Managers (Standalone, Apache YARN, or Mesos).",
        "2. How RDDs & Lazy Evaluation Deliver 100× Speed:\n• An RDD is an immutable, partitioned collection of objects distributed across cluster RAM. If a partition is lost, Spark recomputes only that partition from its lineage DAG (Resilient!).\n• Transformations (`map`, `filter`, `flatMap`) build a logical DAG lazily without executing until an Action (`count`, `collect`, `save`) is called — enabling Catalyst/DAG optimization and avoiding unnecessary disk writes.",
        "3. Unified Stack: Replaces separate clusters for SQL (Spark SQL), Real-time Streams (Spark Streaming), Machine Learning (MLlib), and Graphs (GraphX) with one unified engine.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw BOTH diagrams (`Main components of Apache Spark` and `Main features of Spark`) and highlight RDD + In-Memory Computing + Lazy Evaluation.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q2",
    module: 5,
    topic: "Spark Software Stack (Five-Layer Architecture)",
    question: "Discuss Spark software stack. / Explain the five-layer architecture for running applications using Spark stack.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.9b"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.9a"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q9b & Dec 2025/Jan 2026 Q9a! Includes the 5-layer stack diagram & all 6 stack libraries.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "4–5",
      sectionLabel: "Q2 · Spark Five-Layer Software Stack",
      figureLabel: "Five-layer architecture for running applications using the Spark stack",
      screenshotPath: "/bcs714d-diagrams/m5-p4-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m5-p4-img1.png", figureLabel: "Five-layer architecture for running applications using the Spark stack", pdfPage: "4" },
    ],
    crashBullets: [
      "How VTU will mark this: Draw the five-layer stack (3 M), name each layer (2 M), then explain the stack components – Spark SQL, Streaming, SparkR, MLlib, GraphX, Arrow (5 M).",
      "Spark uses a five-layer architecture to run applications. The Spark stack gives Spark its generality – one engine supports many kinds of applications.",
      "Five-layer architecture:\n• Layer 5 – Application layer: User applications for ETL, analytics, BI, data visualisation, R descriptive statistics, ML algorithms (What the user builds).\n• Layer 4 – Application support layer: Spark SQL, Spark Streaming, SparkR, Spark GraphX, Spark MLlib, Spark Arrow (Libraries / the Spark stack).\n• Layer 3 – Processing engine: Spark Core (Executes the jobs; RDD processing).\n• Layer 2 – Data storage: HDFS-compatible stores: HBase, Cassandra, Ceph, S3 (Supplies data to the engine).\n• Layer 1 – Parallel tasks and resource management: Hadoop YARN or Apache Mesos (Runs tasks in parallel; manages and schedules resources).",
      "Components of the Spark stack:\n1. Spark SQL – for structured data. Runs SQL queries on Spark data; traditional business HQL queries also run. Supports UDFs for inline SQL, distributed DataFrames, Parquet, Hive, and analytics/visualisation applications. Lets Spark datasets use JDBC or ODBC APIs and Cassandra data stores.\n2. Spark Streaming – processes real-time streaming data in a micro-batch style. Uses the DStream, which is basically a series of RDDs.\n3. SparkR – an R package that is a light-weight front end for Spark from R; jobs can be run interactively from the R shell on a cluster via the RDD class.\n4. Spark MLlib – Spark's scalable machine learning library: classification, regression, clustering, collaborative filtering, dimensionality reduction and optimisation primitives. Used in recommendation systems, clustering and classification.\n5. Spark GraphX – API for graphs. Extends the RDD with the Resilient Distributed Property graph; uses operators such as subgraph, joinVertices and aggregateMessages and a collection of graph algorithms.\n6. Spark Arrow – columnar in-memory analytics; enables vectorised UDFs and high-performance Python UDFs for SerDe and data pipelines.",
      "Spark Core is the processing engine underneath all of these, the data store supplies data to it, and YARN/Mesos handles parallel running of tasks and the management and scheduling of resources.",
    ],
    pdfTable: {
      headers: ["Layer", "Contents", "Role"],
      rows: [
        ["5. Application layer", "User applications for ETL, analytics, BI, data visualisation, R descriptive statistics, ML algorithms", "What the user builds"],
        ["4. Application support layer", "Spark SQL, Spark Streaming, SparkR, Spark GraphX, Spark MLlib, Spark Arrow", "Libraries (the Spark stack)"],
        ["3. Processing engine", "Spark Core", "Executes the jobs; RDD processing"],
        ["2. Data storage", "HDFS-compatible stores: HBase, Cassandra, Ceph, S3", "Supplies data to the engine"],
        ["1. Parallel tasks and resource management", "Hadoop YARN or Apache Mesos", "Runs tasks in parallel; manages and schedules resources"],
      ],
    },
    fullAnswer: {
      definition:
        "The Apache Spark Software Stack is a 5-layer architecture unifying resource management (YARN/Mesos), storage (HDFS/HBase/Cassandra/Ceph/S3), core RDD execution (Spark Core), six specialized libraries (SQL, Streaming, SparkR, MLlib, GraphX, Arrow), and user applications.",
      workingSteps: [
        "1. Bottom Layers (1–3): Resource Management (YARN/Mesos/Standalone) schedules executors; Storage supplies partitioned blocks; Spark Core handles task scheduling, memory management, fault recovery, and RDD DAG execution.",
        "2. Layer 4 — The Six Spark Stack Libraries:\n• Spark SQL: Catalyst optimizer + Tungsten execution engine over DataFrames/Datasets, Parquet, HiveQL, JDBC/ODBC, and Cassandra.\n• Spark Streaming: Micro-batch stream processing via DStreams (discretized streams = sequence of RDDs).\n• SparkR: Lightweight R frontend exposing distributed DataFrames/RDDs to statisticians.\n• Spark MLlib: Scalable ML algorithms (classification, regression, clustering, ALS collaborative filtering, PCA, optimization).\n• Spark GraphX: Resilient Distributed Property Graph supporting `subgraph`, `joinVertices`, `aggregateMessages`, and PageRank.\n• Apache Arrow: Zero-copy columnar in-memory format accelerating Python/pandas vectorised UDFs and serialization.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 5-layer horizontal stack diagram neatly and explain all 6 libraries in Layer 4.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q3",
    module: 5,
    topic: "Web Data Definition & Features",
    question: "Define Web Data. What are the features of Web Data?",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.10a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q10a (Raj Kamal & Saxena, Ch. 9). Definition + 11 features of Web Data.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "5–6",
      sectionLabel: "Q3 · Web Data & Its Features (Raj Kamal Ch. 9)",
    },
    crashBullets: [
      "How VTU will mark this: Definition with the kinds of web content (2–3 M), then 7–9 features with a line of explanation each (7 M). A small figure of web data types helps.",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9) as Module 5 PDF notes end at Spark.",
      "Definition: Web data is the data available on and generated by the World Wide Web. It includes the content of web pages (text, images, audio, video, structured tables and records), the structure of the web (hyperlinks between and within pages, HTML/DOM structure), and usage data (web server logs, clickstreams, cookies and user profiles generated when people browse). Web data is the input for web mining – discovering useful information from web content, structure and usage.",
      "Features of web data (11 features):\n1. Huge volume, rapidly growing – billions of pages; information is easily available to everyone.\n2. Variety and diversity – almost every topic is covered, by many authors in many languages.\n3. Heterogeneous – many formats and authoring styles; the same information may be presented differently on different pages.\n4. Multiple data types – text, images, audio, video, tables, metadata.\n5. Semi-structured / unstructured – HTML pages carry some tags but no fixed schema; much of the content is free text.\n6. Linked (hyperlinked) – pages are connected by hyperlinks within and across sites; links indicate authority/trust (used by PageRank).\n7. Redundant – the same or similar content appears on many pages and sites (mirrors, copies).\n8. Noisy – a page contains advertisements, navigation panels, copyright notices etc. apart from the main content; content quality varies.\n9. Dynamic – pages change constantly; new pages appear and old ones disappear.\n10. Services – the web also offers services: forms, e-commerce, payments, search.\n11. Virtual society – the web connects people (social media, forums), so data reflects human interactions and opinions.",
      "Conclusion: these features make web data valuable but hard to analyse, which is why special web content, structure and usage mining techniques are needed.",
    ],
    fullAnswer: {
      definition:
        "Web data encompasses all information published on and generated by the World Wide Web across three dimensions: Web Content (text, images, audio, video, tables), Web Structure (intra-page DOM trees and inter-page hyperlinks), and Web Usage (server access logs, clickstreams, cookies, user profiles).",
      workingSteps: [
        "1. Three Constituents of Web Data: Content (what users read/watch), Structure (hyperlink graph & HTML DOM), and Usage (behavioral clickstreams & server logs).",
        "2. Key Characteristics Making Web Mining Challenging & Valuable:\n• Huge, Rapidly Growing Volume & Diversity across languages/topics.\n• Heterogeneity & Multiple Data Types (text, multimedia, tables) with semi-structured HTML / unstructured prose.\n• Hyperlinked Graph Topology (enables PageRank/HITS authority scoring).\n• High Redundancy (mirrors, syndicated duplicates) & Noise (ads, navbars, boilerplate footers).\n• Dynamic Volatility (pages mutate/vanish continuously), Interactive Services (e-commerce/payments), and Virtual Society (opinions, reviews, social networks).",
      ],
      comparisonTable: {
        headers: ["Web Data Dimension", "Examples", "Corresponding Mining Type"],
        rows: [
          ["Web Content", "HTML text, images, video, product tables", "Web Content Mining"],
          ["Web Structure", "Hyperlinks, anchor text, DOM tree", "Web Structure Mining (PageRank, HITS)"],
          ["Web Usage", "Server logs, proxy logs, cookies, clicks", "Web Usage Mining"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Group your definition around Content + Structure + Usage (draw a 3-box diagram) and list all 11 features cleanly.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q4",
    module: 5,
    topic: "Text Mining Definition & Five-Phase Process",
    question: "Define text mining. With a neat diagram explain the text mining process. / Explain phases in the text mining process.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.10a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.9a"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q10a & Make-up Q9a! Includes the 5-phase flowchart diagram + all sub-steps.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "6–8",
      sectionLabel: "Q4 · Text Mining Process (5 Phases)",
      figureLabel: "Text mining process – five phases",
      screenshotPath: "/bcs714d-diagrams/m5-p7-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m5-p7-img1.png", figureLabel: "Text mining process – five phases", pdfPage: "7" },
    ],
    crashBullets: [
      "How VTU will mark this: Definition (2 M), five-phase process diagram (3 M), each phase explained with its sub-steps (5 M). Mention applications briefly if time allows.",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9).",
      "Definition: Text mining (text analytics) is the process of discovering useful, high-quality patterns and knowledge from unstructured text using techniques from natural language processing, statistics, machine learning and data mining. It turns free text (emails, documents, reviews, social media posts, web pages) into structured data that can be analysed – e.g. for classification, clustering, sentiment analysis and entity extraction.",
      "Phase 1 – Text pre-processing:\n• Text clean-up – remove unwanted parts such as HTML tags, advertisements, special characters, wrong spellings/abbreviations.\n• Tokenisation – split the text into words (tokens) using white space and punctuation.\n• Part-of-speech (POS) tagging – tag each word as noun, verb, adjective, etc.\n• Word sense disambiguation – decide the correct meaning of a word with many meanings from the context.\n• Parsing – build the grammatical structure (parse tree) of sentences.",
      "Phase 2 – Feature generation:\n• Bag of words – represent a document by the words it contains, ignoring order.\n• Stop-word removal – drop common words like \"a\", \"the\", \"is\".\n• Stemming – reduce words to their root (\"connected\", \"connecting\" → \"connect\").\n• Vector space model – each document becomes a vector of term weights, e.g. term frequency (TF) or TF-IDF.",
      "Phase 3 – Feature selection:\n• Text produces a very large number of features (high dimensionality). Select only the relevant ones and remove irrelevant/redundant features – reduces dimension, noise and computation (e.g. keep terms with high TF-IDF or high information gain).",
      "Phase 4 – Data mining:\n• Apply mining algorithms to the structured feature vectors: classification (supervised, e.g. Naive Bayes for spam/not-spam), clustering (unsupervised grouping of similar documents), association analysis, sentiment analysis, information extraction.",
      "Phase 5 – Analysing results:\n• Evaluate the output (accuracy, precision, recall), interpret and visualise the patterns, and use them for decisions; if results are poor, go back and refine earlier phases.\nApplications: spam filtering, customer-review sentiment, document categorisation, resume screening, news clustering, fraud detection from claim text.",
    ],
    fullAnswer: {
      definition:
        "Text mining (text analytics) extracts high-quality structured patterns, trends, and insights from unstructured text using a 5-phase pipeline combining NLP, feature engineering, dimensionality reduction, machine learning, and evaluation.",
      workingSteps: [
        "1. Phase 1 — Text Pre-processing: Cleans HTML/ads/noise, tokenizes sentences into words, runs POS tagging, resolves polysemy via Word Sense Disambiguation, and constructs parse trees.",
        "2. Phase 2 — Feature Generation: Drops stop-words ('the', 'is', 'a'), applies stemming/lemmatization ('connecting → connect'), builds Bag-of-Words representations, and encodes documents as numerical vectors using TF or TF-IDF weights.",
        "3. Phase 3 — Feature Selection: Prunes thousands of sparse/noisy terms using Information Gain, Chi-square, or TF-IDF thresholds to combat the curse of dimensionality.",
        "4. Phase 4 — Data Mining: Runs supervised classifiers (Naive Bayes, SVM for spam/sentiment), unsupervised clustering (k-Means for news grouping), association rules, or NER.",
        "5. Phase 5 — Analysing Results: Measures Accuracy, Precision, Recall, and F1; visualizes patterns and loops back to refine pre-processing/features if performance lags.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the vertical 5-phase flowchart cleanly (`Text docs → Phase 1..5 → Knowledge/patterns`) and name all sub-steps under Phases 1 and 2.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q5",
    module: 5,
    topic: "Text Mining Challenges (NLP Issues & Mining-Technique Issues)",
    question: "Discuss text mining challenges.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.10b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q10b. Group into (A) NLP issues (8 points) and (B) Mining-technique issues (8 points).",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "8–9",
      sectionLabel: "Q5 · Text Mining Challenges",
    },
    crashBullets: [
      "How VTU will mark this: Group the challenges into NLP issues and mining-technique issues (examiners like the grouping), then 8–10 points with a short example each.",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9). Text is unstructured, ambiguous and huge in volume, so text mining faces challenges at two levels: (A) natural language processing (NLP) issues and (B) mining-technique issues.",
      "A. NLP issues:\n1. Ambiguity – the same word or sentence can have different meanings (\"bank\" – river bank or money bank; \"I saw the man with a telescope\"). Word sense disambiguation is hard.\n2. Synonymy and polysemy – different words with the same meaning (car / automobile) and one word with many meanings; simple keyword matching fails.\n3. Tokenisation – deciding word boundaries is hard for hyphenated words, abbreviations, URLs, dates, and languages without spaces.\n4. POS tagging and parsing – errors in tagging and in building parse trees propagate to later phases.\n5. Stemming / lemmatisation errors – over-stemming joins unrelated words, under-stemming misses related ones.\n6. Noisy and informal text – spelling mistakes, slang, abbreviations, emoticons in chats, tweets and SMS (\"C ya. BFN\").\n7. Multilingual and mixed-language text – text in many languages or code-mixed text needs separate resources.\n8. Context, sarcasm and sentiment – \"Great, the phone died again\" is negative though it says \"great\".",
      "B. Mining-technique issues:\n1. Massive volume – very large document collections need scalable, parallel processing (e.g. on Hadoop/Spark).\n2. High dimensionality and sparsity – thousands of distinct terms, each document uses only a few; feature selection is essential.\n3. Choice of a suitable algorithm – classification vs clustering, which model, which parameters for the data at hand.\n4. Over-fitting – a model may fit the training documents too closely and fail on new text.\n5. Lack of labelled data – supervised methods need many manually labelled documents, which is costly.\n6. Domain knowledge – meaning depends on the domain (medical, legal), so domain dictionaries/ontologies are needed.\n7. Dynamic text – new words and topics keep appearing, so models must be updated.\n8. Evaluation and interpretation – measuring quality and presenting results meaningfully is difficult.",
    ],
    fullAnswer: {
      definition:
        "Text mining must overcome two distinct tiers of difficulty: linguistic/NLP challenges (ambiguity, synonymy/polysemy, noisy/sarcastic/code-mixed language) and algorithmic/data-mining challenges (massive volume, sparse high-dimensional feature spaces, overfitting, and scarcity of labeled corpora).",
      workingSteps: [
        "1. Linguistic & NLP Challenges (8 Factors): Lexical & structural ambiguity ('bank', 'man with a telescope'), synonymy/polysemy breaking bag-of-words matching, tricky tokenization (URLs, hyphens, CJK scripts), cascading POS/parse errors, over-/under-stemming, noisy SMS/tweet slang, multilingual/code-mixed text, and sarcasm inverting literal polarity.",
        "2. Data Mining & Modeling Challenges (8 Factors): Distributed scale (Hadoop/Spark needed), curse of dimensionality & sparse TF-IDF matrices, algorithm/hyperparameter selection, training overfitting, high cost of manual annotation, domain ontology dependence (medical/legal), concept drift in evolving vocabulary, and subjective evaluation.",
      ],
      comparisonTable: {
        headers: ["Challenge Tier", "Examples", "Mitigation"],
        rows: [
          ["NLP Issues", "Ambiguity, polysemy, sarcasm, noisy text", "WSD, embeddings, lemmatization, normalization"],
          ["Mining Issues", "High dimensionality, overfitting, unlabelled data", "Feature selection, regularization, Spark/Hadoop, domain ontologies"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Explicitly split the answer into Heading A (NLP Issues) and Heading B (Mining-Technique Issues) with a short concrete example for each point.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q6",
    module: 5,
    topic: "Three Phases of Web Usage Mining",
    question: "With a neat diagram, explain the three phases of web usage mining. / Explain different phases of web usage mining.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.10b"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.10b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q10b & Make-up Q10b! Includes the 3-phase flowchart & all sub-steps.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "9–11",
      sectionLabel: "Q6 · Three Phases of Web Usage Mining",
      figureLabel: "Three phases of web usage mining",
      screenshotPath: "/bcs714d-diagrams/m5-p10-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m5-p10-img1.png", figureLabel: "Three phases of web usage mining", pdfPage: "10" },
    ],
    crashBullets: [
      "How VTU will mark this: Define web usage mining and its data sources (2 M), draw the three-phase diagram (3 M), explain pre-processing, pattern discovery and pattern analysis with their sub-steps (5 M).",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9). Web usage mining is the discovery of meaningful patterns from the data generated by users' interactions with web sites – clickstream data. It helps understand user behaviour for personalisation, recommendations, site improvement and marketing. Data sources: web server access logs, proxy server logs, browser/client-side data (cookies), and user profiles/registration data.",
      "Phase 1 – Pre-processing (Raw log data is incomplete and noisy, so it is converted into a form suitable for mining):\n• Data cleaning – remove irrelevant entries such as requests for images/CSS/scripts, failed requests and robot (crawler) accesses.\n• User identification – identify distinct users from IP address, user agent, cookies or login.\n• Session identification – split each user's clicks into sessions (e.g. a new session after 30 minutes of inactivity).\n• Path completion – add page views missing from the log because of browser/proxy caching (e.g. using the referrer field).\n• Transaction identification / formatting – group page views into meaningful transactions and convert them into tables for mining.",
      "Phase 2 – Pattern discovery:\n• Statistical analysis – most visited pages, average view time, entry/exit pages, page views per session.\n• Association rules – pages accessed together (\"users who visit /laptops also visit /laptop-bags\").\n• Clustering – group users with similar browsing behaviour, or pages with similar access.\n• Classification – assign users to predefined classes (e.g. likely buyer / browser).\n• Sequential patterns – common ordered navigation paths (home → product → cart → checkout).\n• Dependency modelling – models of dependencies between variables, e.g. stages of a visit.",
      "Phase 3 – Pattern analysis:\n• Filters out uninteresting or obvious patterns discovered in phase 2 and keeps the useful ones.\n• Uses knowledge query mechanisms such as SQL, OLAP data cubes and visualisation tools to explore and present the patterns.\n• The output – interesting rules, patterns and statistics – is used for personalisation, recommendations, site redesign and targeted marketing.",
    ],
    fullAnswer: {
      definition:
        "Web usage mining extracts behavioral insights from clickstream data (web server logs, proxy logs, cookies, and user profiles) through three sequential phases: Pre-processing, Pattern Discovery, and Pattern Analysis.",
      workingSteps: [
        "1. Phase 1 — Pre-processing (5 Sub-steps): Cleans noisy HTTP requests (`.jpg`/`.css`/`.js`, 404 errors, search-engine bots), identifies unique users (IP + user-agent + cookies), segments clicks into sessions (30-min inactivity timeout), reconstructs browser-cached back-button hits (Path Completion via HTTP Referer), and formats page-view transactions.",
        "2. Phase 2 — Pattern Discovery (6 Techniques): Applies statistical summaries, association rules (`/laptops → /laptop-bags`), user/page clustering, buyer-vs-browser classification, sequential navigation paths (`home → product → cart → checkout`), and dependency modeling.",
        "3. Phase 3 — Pattern Analysis: Prunes trivial/obvious rules using SQL queries, OLAP cubes, and visualizers so actionable patterns drive personalization, recommendations, and UX redesign.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 3-phase vertical flowchart (`Raw usage data → 1. Pre-processing → 2. Pattern discovery → 3. Pattern analysis → Interesting rules/patterns`) and explain all 5 sub-steps of Phase 1.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q7",
    module: 5,
    topic: "Naive Bayes Classifier with Worked Numerical Example",
    question: "Explain the Naive Bayes classifier with an example.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.9b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q9b. Tests Bayes theorem, Laplace +1 smoothing & the worked 'a very close game' calculation.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "11–12",
      sectionLabel: "Q7 · Naive Bayes Classifier & Numerical",
    },
    crashFormula: "P(C | X) = P(X | C) × P(C) / P(X) | P(word | C) = (count + 1) / (total words in C + |V|)",
    crashBullets: [
      "How VTU will mark this: Bayes theorem and the \"naive\" independence assumption (3 M), the algorithm steps (2 M), a fully worked numerical example (4 M), advantages/limitations (1 M). Show every multiplication – examiners give marks for the working.",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9). The Naive Bayes classifier is a simple probabilistic supervised classifier based on Bayes' theorem. It is widely used in text mining – spam filtering, document categorisation, sentiment analysis.",
      "Bayes' theorem & \"Naive\" assumption:\n• P(C | X) = P(X | C) × P(C) / P(X)  [P(C|X) = posterior, P(X|C) = likelihood, P(C) = prior, P(X) = evidence (constant across classes)].\n• \"Naive\" assumption: all features (words) x1, x2, …, xn are conditionally independent given the class: P(X | C) = P(x1|C) × P(x2|C) × … × P(xn|C). Predicted class maximizes P(C) × ∏ P(xi|C).",
      "Algorithm steps:\n1. Compute the prior P(C) = (documents of class C) / (total documents).\n2. For each word, compute P(word | C) = (count of word in C + 1) / (total words in C + |V|) – the +1 is Laplace smoothing so an unseen word does not make the product zero; |V| = vocabulary size.\n3. For a new document, multiply the prior by the probabilities of its words for every class.\n4. Assign the class with the highest score.",
      "Worked example result: Classify \"a very close game\" → Score(Sports) = 2.76 × 10^-5 vs Score(Not sports) = 0.57 × 10^-5 → classified as Sports.",
      "Advantages and limitations:\n• Advantages: simple and fast to train and predict; needs little training data; works well with high-dimensional text; handles many classes.\n• Limitations: the independence assumption is rarely true (words are related); zero-frequency problem needs smoothing; probability estimates are not very accurate even when the classification is right.",
    ],
    pdfCode: `Training Corpus (5 docs, Total words: Sports=11, Not sports=9, Vocab |V|=14):
1. "a great game"                -> Sports
2. "the election was over"       -> Not sports
3. "very clean match"            -> Sports
4. "a clean but forgettable game"-> Sports
5. "it was a close election"     -> Not sports

Priors: P(Sports) = 3/5,  P(Not sports) = 2/5
Test document: "a very close game"

Score(Sports)     = (3/5) × (3/25) × (2/25) × (1/25) × (3/25) = 2.76 × 10^-5
Score(Not sports) = (2/5) × (2/23) × (1/23) × (2/23) × (1/23) = 0.57 × 10^-5
Since 2.76 × 10^-5 > 0.57 × 10^-5 -> Classified as Sports.`,
    pdfTable: {
      headers: ["Word", "Count in Sports", "P(word | Sports)", "Count in Not sports", "P(word | Not sports)"],
      rows: [
        ["a", "2", "(2+1)/(11+14) = 3/25", "1", "(1+1)/(9+14) = 2/23"],
        ["very", "1", "(1+1)/25 = 2/25", "0", "(0+1)/23 = 1/23"],
        ["close", "0", "(0+1)/25 = 1/25", "1", "(1+1)/23 = 2/23"],
        ["game", "2", "(2+1)/25 = 3/25", "0", "(0+1)/23 = 1/23"],
      ],
    },
    fullAnswer: {
      definition:
        "Multinomial Naive Bayes is a fast probabilistic text classifier applying Bayes' Theorem under the conditional-independence ('naive') assumption between words, using Laplace (+1) smoothing to prevent zero-probability wipeouts on unseen vocabulary.",
      workingSteps: [
        "1. Bayes Rule & MAP Decision: Maximize `P(C) × ∏ P(w_i | C)` across candidate classes (ignoring denominator `P(X)` since it is constant across all classes).",
        "2. Laplace (+1) Smoothing Formula: `P(w | C) = (count(w, C) + 1) / (total_words(C) + |V|)`. Without `+1`, an unseen word like `'close'` in Sports (`count=0`) would multiply the entire likelihood to `0`!",
        "3. Step-by-Step Numerical Trace ('a very close game'):\n• Priors: 3 Sports docs (`3/5`), 2 Not sports docs (`2/5`).\n• Word counts: Sports has 11 tokens (`11 + 14 = 25`), Not sports has 9 tokens (`9 + 14 = 23`), unique vocabulary `|V| = 14`.\n• `Score(Sports) = 3/5 × 3/25 × 2/25 × 1/25 × 3/25 = 54 / 1,953,125 ≈ 2.76 × 10^-5`.\n• `Score(Not sports) = 2/5 × 2/23 × 1/23 × 2/23 × 1/23 = 8 / 1,399,205 ≈ 0.57 × 10^-5`.\n• Winner: **Sports**.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Show every fraction in the word-probability table and write out the full multiplication for both classes.",
      ],
    },
  },
  {
    id: "BCS714D-M5-Q8",
    module: 5,
    topic: "Web Mining Taxonomy (Content, Structure & Usage Mining)",
    question: "Explain the Web Mining Taxonomy.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.10a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q10a. Includes the full taxonomy tree diagram + Content/Structure/Usage + comparison table.",
    textbookSource: {
      pdfName: "BCS714D_Module5_Answers.pdf",
      pdfPage: "12–14",
      sectionLabel: "Q8 · Web Mining Taxonomy",
      figureLabel: "Web mining taxonomy",
      screenshotPath: "/bcs714d-diagrams/m5-p13-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m5-p13-img1.png", figureLabel: "Web mining taxonomy", pdfPage: "13" },
    ],
    crashBullets: [
      "How VTU will mark this: Define web mining (2 M), draw the taxonomy tree (3 M), explain content, structure and usage mining with their sub-types and examples (5 M). A comparison table at the end is a bonus.",
      "Note: Covered from prescribed textbook (Raj Kamal & Preeti Saxena, Big Data Analytics, Ch. 9). Web mining is the application of data mining techniques to discover useful information and patterns from the World Wide Web – its content, its hyperlink structure and its usage data. Based on which of these is mined, web mining is classified into three categories.",
      "1. Web content mining: Extracting useful information from the content of web pages – text, images, audio, video, and structured records/tables.\n• Web page content mining – mining the text and multimedia of pages: classification and clustering of pages, topic and sentiment detection, extracting product names and prices from pages.\n• Search result mining – improving and organising search engine results, e.g. clustering results or ranking by relevance.\n• Uses text mining / NLP techniques because content is mostly unstructured or semi-structured.",
      "2. Web structure mining: Discovering knowledge from the hyperlink structure of the web, viewing the web as a graph (pages = nodes, hyperlinks = edges).\n• Hyperlink mining – inter-page links (between pages/sites) and intra-page links (within a page). Used to find authoritative pages and hubs – e.g. PageRank (a page is important if important pages link to it) and HITS.\n• Document structure mining – analysing the tree-like (HTML tag / DOM) structure inside a page to extract schemas and data.\n• Applications: ranking search results, finding communities of related sites, detecting link spam.",
      "3. Web usage mining: Discovering patterns from web usage data – server logs, proxy logs, cookies, clickstreams – to understand how users navigate.\n• General access pattern tracking – analyses logs to find overall trends: popular pages, common paths, peak times; used to improve site structure.\n• Customised usage tracking – analyses individual user behaviour to personalise the site (recommendations, adaptive content).\n• Works in three phases: pre-processing → pattern discovery → pattern analysis.",
    ],
    pdfTable: {
      headers: ["Basis", "Content mining", "Structure mining", "Usage mining"],
      rows: [
        ["Data mined", "Text, images, multimedia in pages", "Hyperlinks, document structure", "Server/proxy logs, cookies, clicks"],
        ["View of data", "Unstructured / semi-structured", "Graph (links)", "Interaction records"],
        ["Techniques", "NLP, text mining, classification, clustering", "Graph analysis, PageRank, HITS", "Statistics, association rules, sequential patterns, clustering"],
        ["Applications", "Topic detection, information extraction", "Ranking pages, finding authorities", "Personalisation, recommendations, site design"],
      ],
    },
    fullAnswer: {
      definition:
        "Web mining applies data mining to discover actionable knowledge from the World Wide Web, organized taxonomically into three branches based on the primary data source mined: Web Content Mining, Web Structure Mining, and Web Usage Mining.",
      workingSteps: [
        "1. Web Content Mining (Web Page Content Mining + Search Result Mining): Extracts structured records, entities, topics, and sentiment from unstructured HTML text, images, audio, and video using NLP and text analytics.",
        "2. Web Structure Mining (Hyperlink Mining + Document Structure/DOM Mining): Models the web as a directed graph (pages = vertices, hyperlinks = edges) to compute PageRank and HITS (Hubs & Authorities), detect link spam, and extract page schemas from DOM trees.",
        "3. Web Usage Mining (General Access Pattern Tracking + Customised Usage Tracking): Mines server/proxy logs, cookies, and clickstreams across Pre-processing → Pattern Discovery → Pattern Analysis for site redesign and personalized recommendations.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the full 3-level Web Mining Taxonomy tree (`Web Mining → Content / Structure / Usage → 2 sub-types each`) and finish with the 4-row comparison table.",
      ],
    },
  },
];
