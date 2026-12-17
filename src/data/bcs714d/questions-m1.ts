import { QuestionItem } from "@/types/study";

export const BCS714D_M1_QUESTIONS: QuestionItem[] = [
  {
    id: "BCS714D-M1-Q1",
    module: 1,
    topic: "Characteristics of Data, Definition & Evolution of Big Data",
    question: "What are the characteristics of data? Define big data and explain the evolution of big data.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.1a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q1a (3 + 3 + 4 mark split). Core foundation of Module 1.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "2–3",
      sectionLabel: "Q1 · Characteristics, Gartner Definition & Evolution",
      figureLabel: "Fig 2.1, Fig 2.3 & Table 2.1",
      screenshotPath: "/bcs714d-diagrams/m1-p2-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p2-img1.png", figureLabel: "Figure 2.1 – Characteristics of data", pdfPage: "2" },
      { imagePath: "/bcs714d-diagrams/m1-p2-img2.png", figureLabel: "Figure 2.3 – Definition of big data (Gartner), in three parts", pdfPage: "2" },
      { imagePath: "/bcs714d-diagrams/m1-p3-img1.png", figureLabel: "Table 2.1 – The evolution of big data", pdfPage: "3" },
    ],
    crashFormula: "Data → Information → Actionable intelligence → Better decisions → Enhanced business value",
    crashBullets: [
      "How VTU will mark this: Three parts → split marks roughly 3 + 3 + 4. Draw Fig 2.1 (Composition/Condition/Context) and the evolution table. Quote the Gartner definition word for word and explain its 3 parts.",
      "1. Characteristics of data (Figure 2.1):\n• Composition – deals with the structure of data: the sources of data, the granularity, the types, and whether the data is static or real-time streaming.\n• Condition – deals with the state of data: \"Can this data be used as is for analysis?\" or \"Does it need cleansing for further enhancement and enrichment?\"\n• Context – deals with \"Where was this data generated?\", \"Why was it generated?\", \"How sensitive is it?\", \"What events are associated with it?\"",
      "Small data vs big data: small data (data before the big data revolution) is about certainty – known sources, no major change in composition or context. Big data is about complexity – multiple and unknown datasets, exploding volume, high speed of generation and processing, and a large variety (internal/external, behavioural/social).",
      "2. Definition of big data (Gartner): \"Big data is high-volume, high-velocity and high-variety information assets that demand cost-effective, innovative forms of information processing for enhanced insight and decision making.\" — Gartner IT Glossary (3Vs proposed by Doug Laney, 2001)",
      "Three parts of Gartner definition (Figure 2.3):\n• Part I – high-volume, high-velocity, high-variety: huge data, a mix of structured, semi-structured and unstructured data, which needs good speed for storage, preparation, processing and analysis.\n• Part II – cost-effective, innovative processing: new techniques and technologies to capture, store, process, persist, integrate and visualise such data.\n• Part III – enhanced insight and decision making: deriving deeper, richer insights and using them for faster, better decisions and competitive edge.",
      "3. Evolution of big data (Table 2.1):\n• 1970s and before: Primitive and structured → Mainframes – basic data storage\n• 1980s and 1990s (Relational): Complex and relational → Relational databases – data-intensive applications\n• 2000s and beyond (Data driven): Complex and unstructured → WWW and Internet of Things (IoT) generate structured, unstructured and multimedia data",
      "Conclusion: data has moved from primitive structured mainframe data, to relational data, to today's complex unstructured multimedia data from the web and IoT – which is what we call big data.",
    ],
    pdfTable: {
      headers: ["Era", "Data type", "Data generation / utilisation"],
      rows: [
        ["1970s and before", "Primitive and structured", "Mainframes – basic data storage"],
        ["1980s and 1990s (Relational)", "Complex and relational", "Relational databases – data-intensive applications"],
        ["2000s and beyond (Data driven)", "Complex and unstructured", "WWW and Internet of Things (IoT) generate structured, unstructured and multimedia data"],
      ],
    },
    fullAnswer: {
      definition:
        "Data consists of raw facts (quantitative numbers like weight/cost and qualitative descriptions like name/gender). Understanding any dataset requires examining its three core characteristics — Composition, Condition, and Context — before contrasting traditional small data with modern Big Data as defined by Gartner (2001, 3Vs).",
      workingSteps: [
        "1. Characteristics of Data (3Cs — Composition, Condition, Context):\n• Composition: Describes the structure and anatomy of data — sources (internal ERP/CRM vs. external social/IoT), granularity (transaction-level vs. summary), types, and whether it is static batch or real-time streaming.\n• Condition: Evaluates the quality state of data before analysis — whether it can be used as-is or needs ETL cleansing, deduplication, and enrichment.\n• Context: Captures provenance and sensitivity — where and why it was generated, associated events, and sensitivity (PII/compliance).",
        "2. Small Data vs. Big Data Paradigm Shift:\n• Small data operated under certainty (known sources, fixed schemas, predictable context). Big data operates under complexity (multiple unknown datasets, exploding volume, streaming velocity, and wide variety).",
        "3. Gartner Definition & The 3Vs Framework (Doug Laney, 2001):\n• Part I (3Vs — Volume, Velocity, Variety): Terabytes–zettabytes of structured, semi-structured, and unstructured data requiring high-speed ingestion and prep.\n• Part II (Cost-Effective Innovative Processing): Commodity distributed systems (HDFS, MapReduce, Spark, NoSQL) replace costly vertical scaling.\n• Part III (Enhanced Insight & Decision Making): Turns raw data → information → actionable intelligence → better decisions → enhanced business value.",
        "4. Evolution of Big Data Across Three Eras (Table 2.1):\n• 1970s & Before: Primitive, structured mainframe files.\n• 1980s–1990s: Complex relational databases (RDBMS, EDWs) for data-intensive OLTP apps.\n• 2000s & Beyond: Web 2.0 & IoT generating massive unstructured/multimedia Big Data.",
      ],
      comparisonTable: {
        headers: ["Era", "Data Type", "Dominant Platform", "Key Driver"],
        rows: [
          ["1970s & before", "Primitive & structured", "Mainframes", "Basic enterprise record storage"],
          ["1980s–1990s", "Complex & relational", "RDBMS, Data Warehouses", "OLTP & structured reporting"],
          ["2000s & beyond", "Complex & unstructured", "WWW, IoT, Hadoop, NoSQL, Spark", "3Vs scale-out processing"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always draw Figure 2.1 and Table 2.1, and quote Gartner's 3-part definition verbatim.",
        "Module 1 Note: Good data quality requires Accuracy, Validity, Reliability, Timeliness, Relevance, and Completeness.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q2",
    module: 1,
    topic: "Techniques for Dealing with Unstructured Data",
    question: "Explain the techniques for dealing with unstructured data.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.1b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q1b. Tests all 7 standard techniques + Figure 1.11 + real-world examples.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "3–4",
      sectionLabel: "Q2 · Dealing with Unstructured Data",
      figureLabel: "Figure 1.11 – Dealing with unstructured data",
      screenshotPath: "/bcs714d-diagrams/m1-p4-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p4-img1.png", figureLabel: "Figure 1.11 – Dealing with unstructured data", pdfPage: "4" },
    ],
    crashBullets: [
      "How VTU will mark this: Start with what unstructured data is (~80% of enterprise data). Draw Fig 1.11. Then explain all 7 techniques with 2–3 lines each; give the small examples (market basket, real estate regression, collaborative filtering table).",
      "Unstructured data is data that does not conform to any pre-defined data model and cannot be used easily by a computer program – e.g. memos, chats, PowerPoint files, images, videos, letters, body of an email. It makes up about 80% of the data generated in any enterprise, so it cannot be ignored.",
      "1. Data mining – works on large data sets using methods at the intersection of AI, machine learning, statistics and database systems to unearth consistent patterns and relationships between variables. It is the analysis step of \"knowledge discovery in databases\". Popular algorithms:\n• Association rule mining (market basket / affinity analysis) – \"what goes with what?\" e.g. a customer who buys bread is likely to buy eggs or cheese.\n• Regression analysis – predicts the relationship between a dependent variable and independent variables. e.g. cost of real estate (dependent) depends on location, amenities, built-up area (independent).\n• Collaborative filtering – predicts a user's preference from the preferences of a group of similar users. e.g. if users with similar profiles prefer video learning, predict that User 4 also prefers videos.",
      "2. Text analytics / text mining – gleaning high-quality, meaningful information from text by finding patterns and trends through statistical pattern learning. Tasks: text categorisation, text clustering, sentiment analysis, concept/entity extraction.",
      "3. Natural Language Processing (NLP) – part of human-computer interaction; enables computers to understand human (natural) language input.",
      "4. Noisy text analytics – extracting structured or semi-structured information from noisy unstructured data such as chats, blogs, wikis, emails, message boards and SMS. Noise = spelling mistakes, abbreviations, acronyms, non-standard words, missing punctuation/letter case, filler words (\"uh\", \"um\").",
      "5. Manual tagging with metadata – tagging the data manually with adequate metadata to give it the semantics needed to understand it.",
      "6. Part-of-speech (POS) tagging – also called grammatical tagging; reading text and tagging each word as noun, verb, adjective, etc.",
      "7. UIMA (Unstructured Information Management Architecture) – an open-source platform from IBM for real-time content analytics; processes text and other unstructured data to find latent meaning and relevant relationships buried in it.",
      "Conclusion: since unstructured data dominates enterprise data, these techniques convert it into patterns and structured information that can support decisions.",
    ],
    fullAnswer: {
      definition:
        "Unstructured data lacks a predefined schema or relational model (~80–90% of enterprise data: emails, chats, images, videos, slides, PDFs). Organizations combine seven statistical, linguistic, and distributed techniques to extract structured patterns and actionable intelligence from it.",
      workingSteps: [
        "1. Data Mining (Analysis Step of KDD):\n• Intersects AI, machine learning, statistics, and databases to unearth patterns.\n• Association Rule Mining (Market Basket): Discovers co-occurrences ('bread → eggs/cheese').\n• Regression Analysis: Models dependent targets (real estate price) against independent features (location, amenities, area).\n• Collaborative Filtering: Predicts user preferences from similar peer profiles (video vs. text learning preferences).",
        "2. Text Analytics / Text Mining:\n• Uses statistical pattern learning for text categorization, clustering, sentiment analysis, and concept/entity extraction.",
        "3. Natural Language Processing (NLP):\n• Enables computers to parse, disambiguate, and understand human language via tokenization, parsing, and semantic analysis.",
        "4. Noisy Text Analytics:\n• Extracts structure from messy user-generated text (chats, SMS, blogs, emails) containing typos, slang, abbreviations ('C ya, BFN'), missing punctuation/case, and speech fillers ('uh', 'um').",
        "5. Manual Tagging with Metadata:\n• Attaches human-curated descriptive tags and taxonomy labels to unstructured assets so search and BI tools can index them.",
        "6. Part-of-Speech (POS) Tagging:\n• Grammatical tagging assigns noun, verb, adjective, etc., to each token based on context.",
        "7. IBM UIMA (Unstructured Information Management Architecture):\n• Open-source real-time content analytics platform from IBM that processes text, audio, and video to uncover latent entities and relationships.",
      ],
      comparisonTable: {
        headers: ["Technique", "Primary Input", "Core Output / Example"],
        rows: [
          ["Data Mining", "Large transaction/behavior logs", "Association rules, regression, recommendations"],
          ["Text Analytics", "Emails, reviews, articles", "Sentiment, topic clusters, entities"],
          ["NLP & POS Tagging", "Human language sentences", "Grammatical tags, parse trees, meaning"],
          ["Noisy Text Analytics", "SMS, chats, tweets, blogs", "Normalized clean tokens"],
          ["Manual Metadata Tagging", "Docs, media files", "Semantic labels for indexing"],
          ["IBM UIMA", "Real-time unstructured streams", "Latent meaning & relationships"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 1.11 and explicitly give the 3 Data Mining examples (market basket, real estate regression, collaborative filtering).",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q3",
    module: 1,
    topic: "CAP Theorem (Brewer's Theorem) & Advantages of NoSQL",
    question: "Explain CAP Theorem. List the advantages of NoSQL.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.2a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q2a (5 + 5 marks). Core distributed systems & NoSQL concept.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "5–6",
      sectionLabel: "Q3 · CAP Theorem & Advantages of NoSQL",
      figureLabel: "Fig 3.14, Fig 3.15 & Fig 4.4",
      screenshotPath: "/bcs714d-diagrams/m1-p5-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p5-img1.png", figureLabel: "Figure 3.14 – Brewer's CAP", pdfPage: "5" },
      { imagePath: "/bcs714d-diagrams/m1-p5-img2.png", figureLabel: "Figure 3.15 – Databases and CAP", pdfPage: "5" },
      { imagePath: "/bcs714d-diagrams/m1-p6-img1.png", figureLabel: "Figure 4.4 – Advantages of NoSQL", pdfPage: "6" },
    ],
    crashBullets: [
      "How VTU will mark this: 5 + 5. CAP: statement, meaning of C, A, P, \"pick any two\" triangle with example databases (Fig 3.15). NoSQL advantages: draw Fig 4.4 and explain 5–6 points.",
      "CAP Theorem (Brewer's Theorem): The CAP theorem states that in a distributed computing environment (a collection of interconnected nodes that share data) it is impossible to provide all three of the following guarantees at the same time. At best you can have two of the three – one must be sacrificed.",
      "Three guarantees (Figure 3.14):\n1. Consistency (C) – every read fetches the last write.\n2. Availability (A) – reads and writes always succeed; every non-failing node returns a response in a reasonable time.\n3. Partition tolerance (P) – the system continues to function even when a network partition (communication loss between nodes) occurs.",
      "Example (from the notes): a training institute has two office administrators (Amey and Joey) sharing one helpdesk. If an update reaches only Joey, Amey gives a wrong schedule – inconsistent. If both must update their files every time, the system is consistent and available. If the two stop talking (partition) and stop taking calls until they patch up, the system is partition tolerant but not available.",
      "Databases and CAP (Figure 3.15):\n• CA – Consistency + Availability: Traditional RDBMS: PostgreSQL, MySQL\n• CP – Consistency + Partition tolerance: HBase, MongoDB, Redis, MemcacheDB, BigTable-like systems\n• AP – Availability + Partition tolerance: Riak, Cassandra, CouchDB, Dynamo-like systems\n• Choose availability over consistency when the business allows some flexibility about when data synchronises. Choose consistency over availability when the business needs atomic reads and writes.",
      "Advantages of NoSQL (Figure 4.4):\n1. Can easily scale up and down – scales rapidly and elastically, even to the cloud. Cluster scale (100+ nodes across data centres), performance scale (100,000+ reads/writes per second), data scale (1 billion+ documents).\n2. Doesn't require a pre-defined schema – documents in the same collection can have different key-value pairs, e.g. {_id:101, BookName, AuthorName, Publisher} and {_id:102, BookName}.\n3. Cheap, easy to implement – gives scale, high availability and fault tolerance while lowering operational cost.\n4. Relaxes the data consistency requirement – follows CAP; most NoSQL stores trade consistency for availability and partition tolerance, but go for eventual consistency.\n5. Data can be replicated and partitioned – sharding: data automatically spread across servers, servers added/removed without downtime; replication: multiple copies across the cluster/data centres for high availability and fault tolerance.\n6. Easy to distribute – data is distributed over low-cost commodity nodes of a cluster.",
    ],
    pdfTable: {
      headers: ["Combination", "Databases"],
      rows: [
        ["CA – Consistency + Availability", "Traditional RDBMS: PostgreSQL, MySQL"],
        ["CP – Consistency + Partition tolerance", "HBase, MongoDB, Redis, MemcacheDB, BigTable-like systems"],
        ["AP – Availability + Partition tolerance", "Riak, Cassandra, CouchDB, Dynamo-like systems"],
      ],
    },
    fullAnswer: {
      definition:
        "Proposed by Eric Brewer (2000), the CAP Theorem proves a distributed datastore can simultaneously guarantee at most two of Consistency (C), Availability (A), and Partition Tolerance (P). Because network partitions occur inevitably across clusters, real systems choose either CP or AP.",
      workingSteps: [
        "1. C, A, and P Explained:\n• Consistency: Every read returns the most recent write across all nodes.\n• Availability: Every non-failing node returns a non-error response promptly.\n• Partition Tolerance: System keeps running even when network links drop messages between nodes.",
        "2. Amey & Joey Helpdesk Analogy:\n• If both administrators sync every update immediately, they are Consistent & Available. During a communication break (partition), stopping calls preserves Consistency (CP) while continuing with local copies preserves Availability (AP).",
        "3. Database Classification (CA / CP / AP):\n• CA: PostgreSQL, MySQL (single-site ACID).\n• CP: MongoDB, HBase, Redis, MemcacheDB (atomic reads/writes prioritized).\n• AP: Cassandra, CouchDB, Riak, Dynamo (eventual consistency prioritized).",
        "4. Six Advantages of NoSQL:\n• Elastic Scale (100+ nodes, 100k+ ops/sec, 1B+ docs).\n• Schema-less flexibility (heterogeneous JSON documents in one collection).\n• Low cost on commodity hardware.\n• Eventual consistency (BASE) aligned with CAP.\n• Built-in auto-sharding (horizontal spread) & replication (fault tolerance).\n• Easy cluster distribution.",
      ],
      comparisonTable: {
        headers: ["CAP Pair", "Sacrificed", "Examples", "When to Choose"],
        rows: [
          ["CA", "Partition Tolerance", "MySQL, PostgreSQL", "Single-node / tightly coupled ACID"],
          ["CP", "Availability during split", "MongoDB, HBase, Redis", "Needs atomic reads/writes"],
          ["AP", "Strong Consistency", "Cassandra, CouchDB, Riak", "Allows eventual sync for high uptime"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Fig 3.14/3.15 and Fig 4.4 and include the Amey & Joey example.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q4",
    module: 1,
    topic: "Growth of Analytics & Comparison of Analytics 1.0, 2.0 and 3.0",
    question: "Examine the growth of analytics and compare Analytics 1.0, 2.0 and 3.0.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.2b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q2b. The 3-column comparison table and Fig 3.6/3.5 carry full marks.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "6–8",
      sectionLabel: "Q4 · Growth of Analytics & 1.0 vs 2.0 vs 3.0",
      figureLabel: "Fig 3.6 & Fig 3.5",
      screenshotPath: "/bcs714d-diagrams/m1-p7-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p7-img1.png", figureLabel: "Figure 3.6 – Growth of analytics (Analytics 1.0, 2.0, 3.0)", pdfPage: "7" },
      { imagePath: "/bcs714d-diagrams/m1-p7-img2.png", figureLabel: "Figure 3.5 – What big data entails", pdfPage: "7" },
    ],
    crashBullets: [
      "How VTU will mark this: Draw Fig 3.6 (Descriptive → Diagnostic → Predictive → Prescriptive, hindsight→insight→foresight). Then the 3-column comparison table – this is where most marks are. Mention the reasons for the hype (Fig 3.5) briefly.",
      "Growth of analytics (Figure 3.6):\n• Descriptive analytics → What happened? → Gives Hindsight\n• Diagnostic analytics → Why did it happen? → Gives Hindsight / Insight\n• Predictive analytics → What will happen? → Gives Insight\n• Prescriptive analytics → How can we make it happen? → Gives Foresight",
      "Drivers of growth (Figure 3.5): more data produced → more data stored → more data analysed → better predictions → steady growth of analysis. Data grows at ~40% compound annual rate, the cost per GB of storage has dropped hugely, and many user-friendly analytics tools are available.",
      "Comparison (Analytics 1.0 vs 2.0 vs 3.0):\n• Era: 1.0 (Mid 1950s to 2009) | 2.0 (2005 to 2012) | 3.0 (2012 to present)\n• Type: 1.0 (Descriptive statistics) | 2.0 (Descriptive + predictive statistics) | 3.0 (Descriptive + predictive + prescriptive)\n• Key questions: 1.0 (What happened? Why did it happen?) | 2.0 (What will happen? Why will it happen?) | 3.0 (What will happen? When? Why? What action should be taken to take advantage of it?)\n• Data: 1.0 (Legacy systems, ERP, CRM, 3rd-party apps; small & structured; EDW/data marts) | 2.0 (Big data – mainly unstructured, arriving fast; massive parallel Hadoop servers) | 3.0 (Blend of big data and legacy/ERP/CRM/3rd-party apps)\n• Source: 1.0 (Internally sourced) | 2.0 (Often externally sourced) | 3.0 (Both internal and external)\n• Technology: 1.0 (Relational databases) | 2.0 (Database appliances, Hadoop clusters, SQL-to-Hadoop) | 3.0 (In-memory analytics, in-database processing, agile analytical methods, machine learning)",
      "Conclusion: analytics has moved from hindsight (1.0) to insight (2.0) to foresight with recommended actions (3.0).",
    ],
    pdfTable: {
      headers: ["Basis", "Analytics 1.0", "Analytics 2.0", "Analytics 3.0"],
      rows: [
        ["Era", "Mid 1950s to 2009", "2005 to 2012", "2012 to present"],
        ["Type", "Descriptive statistics (report on past events)", "Descriptive + predictive statistics (use the past to predict the future)", "Descriptive + predictive + prescriptive (predict and also recommend actions)"],
        ["Key questions", "What happened? Why did it happen?", "What will happen? Why will it happen?", "What will happen? When? Why? What action should be taken to take advantage of it?"],
        ["Data", "Legacy systems, ERP, CRM, 3rd-party apps; small and structured; stored in enterprise data warehouses / data marts", "Big data – mainly unstructured, arriving fast; stored and processed on massive parallel servers running Hadoop", "A blend of big data and data from legacy systems, ERP, CRM and 3rd-party apps"],
        ["Source", "Internally sourced", "Often externally sourced", "Both internal and external"],
        ["Technology", "Relational databases", "Database appliances, Hadoop clusters, SQL-to-Hadoop environments", "In-memory analytics, in-database processing, agile analytical methods, machine learning"],
      ],
    },
    fullAnswer: {
      definition:
        "Analytics evolved from backward-looking reporting (Hindsight) through diagnostic/predictive forecasting (Insight) to automated optimization and action recommendations (Foresight), categorized by Davenport into Analytics 1.0, 2.0, and 3.0.",
      workingSteps: [
        "1. Four Analytics Stages (Fig. 3.6):\n• Descriptive ('What happened?' → Hindsight): Historical KPI reports & dashboards.\n• Diagnostic ('Why did it happen?' → Hindsight/Insight): Drill-down root-cause analysis.\n• Predictive ('What will happen?' → Insight): Regression & ML forecasting.\n• Prescriptive ('How can we make it happen?' → Foresight): Optimization & recommended decisions.",
        "2. Drivers Behind the ~40% Compound Annual Growth (Fig. 3.5):\n• Falling $/GB storage costs + self-service BI tools create a flywheel: more data produced → stored → analyzed → better predictions.",
        "3. Analytics 1.0 vs 2.0 vs 3.0:\n• 1.0 (Mid-1950s–2009): Internal structured ERP/CRM data in RDBMS/EDWs; descriptive BI.\n• 2.0 (2005–2012): External fast unstructured Big Data on Hadoop appliances; predictive modeling.\n• 3.0 (2012–present): Hybrid internal + external data powered by in-memory, in-database, and ML pipelines delivering prescriptive actions.",
      ],
      comparisonTable: {
        headers: ["Basis", "Analytics 1.0", "Analytics 2.0", "Analytics 3.0"],
        rows: [
          ["Era", "Mid 1950s – 2009", "2005 – 2012", "2012 – present"],
          ["Focus", "Hindsight (Descriptive)", "Insight (Descriptive + Predictive)", "Foresight (Descriptive + Predictive + Prescriptive)"],
          ["Data & Source", "Internal structured (EDW/CRM)", "External unstructured Big Data", "Blended Internal + External"],
          ["Technology", "RDBMS", "Hadoop, Appliances, SQL-to-Hadoop", "In-memory, In-database, Agile ML"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 3.6 + Figure 3.5 and reproduce the complete 6-row comparison table.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q5",
    module: 1,
    topic: "Big Data Analytics Definition & Classification of Analytics",
    question: "Define Big Data Analytics. Explain the classification of analytics.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.1a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.2a"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q1a and June/July 2026 Make-up Q2a! High-priority Module 1 question.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "8–9",
      sectionLabel: "Q5 · Big Data Analytics & Classification",
      figureLabel: "Figure 3.6 – Descriptive → Diagnostic → Predictive → Prescriptive",
      screenshotPath: "/bcs714d-diagrams/m1-p9-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p9-img1.png", figureLabel: "Figure 3.6 – Descriptive → Diagnostic → Predictive → Prescriptive", pdfPage: "9" },
    ],
    crashBullets: [
      "How VTU will mark this: Definition as the 6 \"Big data analytics is…\" points (3–4 M). Classification: both schools of thought – basic/operationalized/advanced/monetized AND 1.0/2.0/3.0 with a short table (6–7 M).",
      "Big Data Analytics – definition: Big data analytics is the process of analysing big data to gain meaningful, deeper insight for better and faster decisions. According to the notes:\n1. Technology-enabled analytics – uses analytics and visualisation tools from vendors such as IBM, Tableau, SAS, R, Statistica, WPS to process and analyse big data.\n2. About gaining meaningful, deeper, richer insight into the business – understanding customer demographics to cross-sell and up-sell, better use of vendors and suppliers (e.g. an online retailer recommending a favourite brand and colour from past purchases).\n3. About a competitive edge – findings that allow quicker and better decision making.\n4. A tight handshake between three communities – IT, business users and data scientists.\n5. Working with datasets whose volume and variety exceed the current storage and processing capability of the enterprise.\n6. About moving code to data – the distributed program is tiny (a few KB) compared to the data (TB/PB).",
      "Classification of analytics — First school of thought (basic, operationalized, advanced, monetized):\n1. Basic analytics – slicing and dicing of data for basic business insights; reporting on historical data, basic visualisation.\n2. Operationalized analytics – analytics that is woven into the enterprise's business processes.\n3. Advanced analytics – forecasting the future through predictive and prescriptive modelling.\n4. Monetized analytics – analytics used to derive direct business revenue.",
      "Second school of thought – Analytics 1.0, 2.0 and 3.0:\n• Analytics 1.0 (Mid 1950s–2009): Descriptive; What happened? Why?; Small, structured, internal data warehouses; Relational databases.\n• Analytics 2.0 (2005–2012): Descriptive + predictive; What will happen? Why?; Big data, mostly unstructured, external, Hadoop clusters; Database appliances, Hadoop, SQL-to-Hadoop.\n• Analytics 3.0 (2012–present): Descriptive + predictive + prescriptive; What, when, why will it happen, what action to take?; Blend of big data + legacy/ERP/CRM data (internal + external); In-memory analytics, in-database processing, machine learning.",
    ],
    pdfTable: {
      headers: ["Analytics 1.0", "Analytics 2.0", "Analytics 3.0"],
      rows: [
        ["Mid 1950s – 2009", "2005 – 2012", "2012 – present"],
        ["Descriptive", "Descriptive + predictive", "Descriptive + predictive + prescriptive"],
        ["What happened? Why?", "What will happen? Why?", "What, when, why will it happen; what action to take?"],
        ["Small, structured, internal; data warehouses", "Big data, mostly unstructured, external; Hadoop clusters", "Blend of big data + legacy/ERP/CRM data; internal + external"],
        ["Relational databases", "Database appliances, Hadoop, SQL-to-Hadoop", "In-memory analytics, in-database processing, machine learning"],
      ],
    },
    fullAnswer: {
      definition:
        "Big Data Analytics is the technology-enabled analysis of high-volume, high-variety datasets (exceeding traditional enterprise systems) by shipping compact code to distributed data, uniting IT, business users, and data scientists for faster, deeper decisions.",
      workingSteps: [
        "1. Six Pillars of Big Data Analytics:\n• Technology-enabled (IBM, Tableau, SAS, R, Statistica, WPS).\n• Deeper insight for cross-selling/up-selling & supplier optimization.\n• Competitive edge via faster decisions.\n• Tight handshake across IT, business users, and data scientists.\n• Datasets beyond legacy storage/compute limits.\n• Moving code (KB) to data (TB/PB) instead of moving data across the network.",
        "2. First School of Thought (4 Maturity Levels):\n• Basic (slicing/dicing historical reports), Operationalized (woven into live business processes), Advanced (predictive/prescriptive forecasting), Monetized (direct revenue from data products).",
        "3. Second School of Thought (Analytics 1.0 / 2.0 / 3.0):\n• Tracks progression from descriptive RDBMS reporting (1.0) → Hadoop predictive analytics (2.0) → blended real-time ML prescriptive analytics (3.0).",
      ],
      comparisonTable: {
        headers: ["Category (1st School)", "Purpose", "Real-World Example"],
        rows: [
          ["Basic", "Slicing/dicing historical BI", "Monthly sales summary"],
          ["Operationalized", "Embedded in daily workflows", "Real-time fraud check at checkout"],
          ["Advanced", "Predictive & prescriptive ML", "Customer churn prediction"],
          ["Monetized", "Direct data revenue", "Selling market insights / ad targeting"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Include BOTH schools of thought + the 6-point definition + Figure 3.6.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q6",
    module: 1,
    topic: "Terminologies Used in Big Data Environments",
    question: "List and explain the terminologies used in Big Data environments.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.1b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q1b. Tests all 7 core architectural terms + SMP & Parallel diagrams.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "9–10",
      sectionLabel: "Q6 · Big Data Environment Terminologies",
      figureLabel: "Fig 3.9 (SMP) & Fig 3.10 (Parallel System)",
      screenshotPath: "/bcs714d-diagrams/m1-p10-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p10-img1.png", figureLabel: "Figure 3.9 – Symmetric Multiprocessor System", pdfPage: "10" },
      { imagePath: "/bcs714d-diagrams/m1-p10-img2.png", figureLabel: "Figure 3.10 – Parallel system", pdfPage: "10" },
    ],
    crashBullets: [
      "How VTU will mark this: List all 7 terms first, then explain each with 3–4 lines. Draw at least the SMP figure and the parallel-system figure; add the shared-nothing advantages and CAP in brief.",
      "The key terms used in big data environments are: (1) In-memory analytics, (2) In-database processing, (3) Symmetric Multiprocessor System (SMP), (4) Massively Parallel Processing (MPP), (5) Parallel vs distributed systems, (6) Shared nothing architecture, (7) CAP theorem.",
      "1. In-memory analytics: Reading data from non-volatile storage (hard disk) is slow. Pre-computing cubes and aggregate tables needs advance planning. In in-memory analytics all the relevant data is stored in RAM (primary storage), removing the need to access the disk. Advantages: faster access, rapid deployment, better insights, minimal IT involvement.",
      "2. In-database processing (in-database analytics): Works by fusing data warehouses with analytical systems. Normally, data from OLTP systems is cleaned through ETL, stored in the EDW/data marts, and then exported to analytical programs. With in-database processing the database itself runs the computations, removing the export step and saving time.",
      "3. Symmetric Multiprocessor System (SMP) (Figure 3.9): A single common main memory is shared by two or more identical processors, with full access to all I/O devices, controlled by a single OS instance. SMPs are tightly coupled; each processor has its own cache and they are connected by a system bus.",
      "4. Massively Parallel Processing (MPP): Coordinated processing of a program by many processors working in parallel, each with its own OS and dedicated memory, working on different parts of the same program and communicating through a messaging interface. Harder to program than SMP. (SMP shares OS and memory – tightly coupled.)",
      "5. Parallel vs distributed systems (Figure 3.10):\n• Parallel database system – tightly coupled; processors co-operate for query processing; the user is unaware of the parallelism. Processors share a common memory or use message passing.\n• Distributed database system – loosely coupled, made of individual machines, each can run its own application and serve its own user. Data is spread across machines, so many machines may be accessed to answer one query.",
      "6. Shared nothing architecture: Three architectures for multiprocessor systems: Shared Memory (common central memory), Shared Disk (common disks, private memory) and Shared Nothing (neither memory nor disk shared). Advantages of shared nothing: fault isolation (a fault stays in one node) and scalability (no shared disk/controller to become a bottleneck). Hadoop uses shared nothing architecture.",
      "7. CAP theorem: In a distributed system, only two of Consistency, Availability and Partition tolerance can be guaranteed at a time (e.g. RDBMS = CA, MongoDB/HBase = CP, Cassandra/CouchDB = AP).",
    ],
    fullAnswer: {
      definition:
        "Big Data environments combine seven core architectural concepts — In-Memory Analytics, In-Database Processing, SMP, MPP, Parallel vs. Distributed Systems, Shared-Nothing Architecture, and the CAP Theorem — to maximize throughput and fault isolation.",
      workingSteps: [
        "1. In-Memory Analytics: Keeps working datasets in primary RAM instead of slow disks or rigid OLAP cubes for sub-second speed and minimal IT effort.",
        "2. In-Database Processing: Executes analytics inside the database/EDW itself, eliminating costly ETL export steps to external analytical servers.",
        "3. SMP vs. MPP: SMP shares one main memory, bus, and OS across tightly coupled CPUs; MPP gives each processor its own dedicated RAM, OS, and message-passing interface.",
        "4. Parallel vs. Distributed Systems: Parallel systems are tightly coupled and execute one query cooperatively; distributed systems are loosely coupled autonomous machines serving local users and distributed queries.",
        "5. Shared Nothing Architecture (Used by Hadoop): Neither memory nor disk is shared across nodes → provides fault isolation and linear scalability without a shared-disk bottleneck.",
        "6. CAP Theorem: At most 2 of Consistency, Availability, Partition Tolerance simultaneously (CA: RDBMS; CP: MongoDB/HBase; AP: Cassandra/CouchDB).",
      ],
      comparisonTable: {
        headers: ["Architecture", "Memory", "Disk", "OS", "Key Advantage"],
        rows: [
          ["Shared Memory (SMP)", "Shared", "Shared", "Single", "Simple programming model"],
          ["Shared Disk", "Private", "Shared", "Multiple", "Shared storage pool"],
          ["Shared Nothing (Hadoop/MPP)", "Private", "Private", "Multiple", "Fault isolation + linear scale-out"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: List all 7 terms first, then draw Fig 3.9 (SMP) and Fig 3.10 (Parallel System).",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q7",
    module: 1,
    topic: "Hadoop Ecosystem Architecture & Components",
    question: "Explain Hadoop ecosystem with a neat diagram.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.2a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q2a. The ecosystem architecture diagram alone carries 3–4 marks.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "11–12",
      sectionLabel: "Q7 · Hadoop Ecosystem",
      figureLabel: "Figure 4.11 – Hadoop ecosystem",
      screenshotPath: "/bcs714d-diagrams/m1-p11-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p11-img1.png", figureLabel: "Figure 4.11 – Hadoop ecosystem", pdfPage: "11" },
    ],
    crashFormula: "Data Ingestion → Data Processing → Data Analysis",
    crashBullets: [
      "How VTU will mark this: The ecosystem diagram is worth 3–4 marks – draw it large and labelled. Group components into ingestion / processing / analysis, then explain each component in 2–3 lines.",
      "Hadoop is an open-source Apache framework written in Java (Doug Cutting, 2005) for distributed storage and processing of very large data sets on commodity hardware. The Hadoop ecosystem is the set of components built around the core (HDFS + MapReduce/YARN) for data ingestion, processing and analysis.",
      "Storage:\n• HDFS – distributed storage unit of Hadoop, based on Google File System. Streams file data, stores files across machines redundantly (replication) for fault tolerance; scales to thousands of nodes on commodity hardware.\n• HBase – column-oriented NoSQL database on top of HDFS, based on Google BigTable. First non-batch component; quick random, real-time read/write with low latency.",
      "Data ingestion:\n• Sqoop (SQL to Hadoop) – imports data from RDBMS (MySQL, Oracle, DB2) into HDFS/HBase/Hive and exports back. Connector-based; integrates with Oozie for scheduling.\n• Flume – log aggregator from Cloudera; collects high-volume event/log data from many machines into HDFS (default sink), HBase or Solr.",
      "Data processing:\n• MapReduce – programming paradigm for distributed, parallel processing. Map phase converts input to intermediate key-value pairs; Reduce phase aggregates them; result stored back in HDFS.\n• Spark – in-memory processing framework (UC Berkeley AMPLab, written in Scala), 10–100× faster than disk-based processing; libraries: Spark SQL, Spark Streaming, MLlib, GraphX.\n• YARN – resource management layer of Hadoop 2.0 (ResourceManager, NodeManager, ApplicationMaster).",
      "Data analysis:\n• Pig – high-level scripting (Pig Latin, from Yahoo) translated into MapReduce jobs; used for ETL data flows.\n• Hive – data warehouse on Hadoop; HiveQL (SQL-like) queries converted into MapReduce jobs; summarisation, querying, analysis.\n• Impala – high-performance, low-latency (milliseconds) SQL engine for interactive analysis.",
      "Management and coordination:\n• ZooKeeper – coordination service for distributed applications.\n• Oozie – workflow scheduler for Hadoop jobs.\n• Mahout – scalable machine learning and data mining library.\n• Chukwa – data collection system for large distributed systems.\n• Ambari – web-based tool for provisioning, managing and monitoring Hadoop clusters.",
    ],
    fullAnswer: {
      definition:
        "Apache Hadoop (Doug Cutting, 2005) is a Java-based open-source ecosystem built around HDFS (storage) and MapReduce/YARN (processing & scheduling), surrounded by specialized tools for ingestion, NoSQL random access, SQL/ETL analysis, ML, and cluster monitoring.",
      workingSteps: [
        "1. Storage Layer (HDFS & HBase): HDFS (inspired by Google GFS) splits files into replicated blocks across commodity hardware; HBase (inspired by Google BigTable) provides low-latency random NoSQL read/write on top of HDFS.",
        "2. Data Ingestion (Sqoop & Flume): Sqoop bulk-transfers relational RDBMS tables into HDFS/Hive/HBase; Flume aggregates high-velocity streaming event logs into HDFS/HBase/Solr.",
        "3. Data Processing & Resource Layer (MapReduce, YARN & Spark): MapReduce processes batches via Map & Reduce; YARN manages cluster resources across multiple engines; Spark executes DAGs in memory 10–100× faster with SQL, Streaming, MLlib, and GraphX.",
        "4. Data Analysis (Pig, Hive & Impala): Pig Latin scripts simplify ETL pipelines; Hive provides SQL-like HiveQL warehousing; Impala executes sub-second interactive SQL directly on HDFS/HBase.",
        "5. Coordination, Scheduling, ML & Operations: ZooKeeper (distributed coordination), Oozie (workflow DAG scheduler), Mahout (scalable ML), Chukwa (distributed data collection), and Ambari (web cluster monitoring/provisioning).",
      ],
      comparisonTable: {
        headers: ["Layer", "Components", "Role"],
        rows: [
          ["Storage", "HDFS, HBase", "Distributed block storage & real-time column store"],
          ["Ingestion", "Sqoop, Flume, Chukwa", "RDBMS transfer & streaming log aggregation"],
          ["Processing", "MapReduce, Spark, YARN", "Batch, in-memory compute & cluster scheduling"],
          ["Analysis", "Pig, Hive, Impala", "ETL scripting, HiveQL warehousing & fast SQL"],
          ["Coordination & ML", "ZooKeeper, Oozie, Mahout, Ambari", "Locking, workflows, ML & web UI monitoring"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 4.11 large and neatly labelled — Ambari top, HDFS bottom, Sqoop/Flume left, Oozie/ZooKeeper right.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q8",
    module: 1,
    topic: "NoSQL Databases & Types of NoSQL with Examples",
    question: "What is NoSQL? Explain the different types of NoSQL databases with an example.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.2b"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.2b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q2b and June/July 2026 Make-up Q2b! Must-know 10M question.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "12–13",
      sectionLabel: "Q8 · NoSQL & 4 Types of NoSQL Databases",
      figureLabel: "Figure 4.3 – Types of NoSQL databases",
      screenshotPath: "/bcs714d-diagrams/m1-p12-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p12-img1.png", figureLabel: "Figure 4.3 – Types of NoSQL databases", pdfPage: "12" },
    ],
    crashBullets: [
      "How VTU will mark this: Definition + features (3 M), then the 4 types each with a small example in the notes' format (key-value pair table, JSON document, column, graph) (6 M). Fig 4.3 / Table 4.1 for products.",
      "What is NoSQL?: NoSQL stands for \"Not Only SQL\". NoSQL databases are non-relational, open-source, distributed databases. They are popular because they can scale out (horizontally) and handle a rich variety of data – structured, semi-structured and unstructured. (Term coined by Carlo Strozzi in 1998; reintroduced by Johan Oskarsson / Eric Evans in 2009.)",
      "Features: open source; non-relational (key-value, document, column or graph – not the relational model); distributed across a cluster of commodity nodes; schema-less (no fixed table schema); cluster friendly; no support for ACID – they follow CAP and often compromise consistency for availability and partition tolerance; born out of 21st-century web applications.\nWhere used: log analysis, social networking feeds, time-based data that is not easily analysed in an RDBMS.",
      "Types of NoSQL databases (broadly (1) key-value / big hash table and (2) schema-less: document, column, graph — Figure 4.3):",
      "1. Key-value database – maintains a big hash table of keys and values. Fast lookup by key. Examples: Dynamo, Redis, Riak, Membase. Use: shopping carts, web user data (Amazon, LinkedIn). Example: First Name → Simmonds; Last Name → David.",
      "2. Document database – stores data in collections made of documents (JSON/BSON); each document can have different fields. Examples: MongoDB, Apache CouchDB, Couchbase, MarkLogic, RavenDB.",
      "3. Column-oriented database – each storage block holds data from only one column, which makes aggregation over a column fast. Examples: Cassandra, HBase, HyperTable. Use: sensor feeds, time-series, Netflix/Twitter/eBay.",
      "4. Graph database (network database) – stores data as nodes and relationships (edges with labels). Examples: Neo4j, HyperGraphDB, InfiniteGraph, AllegroGraph. Use: social networks, network modelling, recommendations (Walmart up-sell/cross-sell).",
    ],
    pdfCode: `1. Key-Value Example:
Key: First Name  |  Value: Simmonds
Key: Last Name   |  Value: David

2. Document Example:
{
  "Book Name": "Fundamentals of Business Analytics",
  "Publisher": "Wiley India",
  "Year of Publication": "2011"
}

4. Graph Example:
(ID:1001 Name:John Age:28) --[knows since 2002]--> (ID:1002 Name:Joe Age:32)
(ID:1001) --[is member since 2002]--> (ID:1003 Name:Group)`,
    pdfTable: {
      headers: ["Key-value", "Column-oriented", "Document", "Graph"],
      rows: [
        ["Riak, Redis, Membase", "Cassandra, HBase, HyperTable", "MongoDB, CouchDB, RavenDB", "InfiniteGraph, Neo4j, AllegroGraph"],
      ],
    },
    fullAnswer: {
      definition:
        "NoSQL ('Not Only SQL') denotes non-relational, open-source, schema-less, horizontally scalable distributed databases built to manage web-scale structured, semi-structured, and unstructured data under CAP/BASE trade-offs.",
      workingSteps: [
        "1. Key-Value Database: Stores (Key, Value) pairs in a distributed hash table for fast O(1) lookup (Dynamo, Redis, Riak, Membase) — used for shopping carts and user sessions.",
        "2. Document Database: Stores JSON/BSON documents in schema-flexible collections (MongoDB, CouchDB, Couchbase, RavenDB) — used for product catalogs and CMS.",
        "3. Column-Oriented Database: Stores all values of a single column contiguously per block for ultra-fast aggregations (Cassandra, HBase, HyperTable) — used for time-series and sensor telemetry.",
        "4. Graph Database: Stores entities as Nodes and labeled Edges for fast multi-hop traversals (Neo4j, InfiniteGraph, HyperGraphDB, AllegroGraph) — used for social networks and Walmart recommendations.",
      ],
      mathOrCode: `Key-Value: Key="First Name" -> "Simmonds"
Document:  {"Book Name":"Fundamentals of Business Analytics", "Publisher":"Wiley India"}
Graph:     (ID:1001 John)--[knows since 2002]->(ID:1002 Joe)`,
      comparisonTable: {
        headers: ["NoSQL Type", "Model", "Examples", "Use Cases"],
        rows: [
          ["Key-Value", "Big hash table", "Riak, Redis, Membase, Dynamo", "Carts, web sessions"],
          ["Document", "JSON/BSON collections", "MongoDB, CouchDB, RavenDB", "Profiles, catalogs"],
          ["Column-Oriented", "Column blocks", "Cassandra, HBase, HyperTable", "Sensor feeds, Netflix/eBay"],
          ["Graph", "Nodes & labeled edges", "Neo4j, InfiniteGraph, AllegroGraph", "Social graphs, recommendations"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 4.3 and include all 4 concrete examples plus the 4-column product summary table.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q9",
    module: 1,
    topic: "Classification of Digital Data with Appropriate Examples",
    question: "Explain the classification of digital data with appropriate examples.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.1a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q1a. Covers Structured, Semi-Structured & Unstructured data with exact examples.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "13–14",
      sectionLabel: "Q9 · Classification of Digital Data",
      figureLabel: "Figure 1.1 – Classification of digital data",
      screenshotPath: "/bcs714d-diagrams/m1-p13-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p13-img1.png", figureLabel: "Figure 1.1 – Classification of digital data", pdfPage: "13" },
    ],
    crashBullets: [
      "How VTU will mark this: Fig 1.1 + the % distribution, then each of the 3 types: definition, features, sources, example. The Employee table, HTML/JSON snippet and Twitter/log examples are the \"appropriate examples\".",
      "Digital data can be broadly classified into structured, semi-structured and unstructured data. Roughly 80% of enterprise data is unstructured and about 10% each is structured and semi-structured.",
      "1. Structured data: Data in an organised form (rows and columns) that conforms to a pre-defined schema and can be easily used by a computer program. Most structured data is held in an RDBMS (rows/tuples, columns/attributes, primary and foreign keys). Number of rows = cardinality, number of columns = degree.\n• Sources: databases (Oracle, DB2, Teradata, MySQL, PostgreSQL), spreadsheets, OLTP systems.\n• Ease of working: insert/update/delete (DML), security (encryption, tokenisation), indexing, scalability (scale up), transaction processing with ACID properties.",
      "2. Semi-structured data: Data that does not conform to a data model but has some structure; also called self-describing structure. Metadata is available but not sufficient. Features: uses tags to separate semantic elements and enforce hierarchies; no separation between data and schema; entities of the same class need not have the same attributes or order.\n• Sources/examples: XML, JSON, HTML and other markup languages, emails.",
      "3. Unstructured data: Data that does not conform to any pre-defined data model and cannot be used easily by a program. About 80–90% of an organisation's data. Even when some structure exists (e.g. a text file has a name and owner), it does not help the analysis, so it is treated as unstructured.\n• Other sources: web pages, images, audio, video, chats, PowerPoint, memos, white papers, body of email.",
    ],
    pdfCode: `Structured Data (Employee Table):
EmpNo | EmpName | Designation       | DeptNo | ContactNo
E101  | Allen   | Software Engineer | D1     | 0999999999
E102  | Simon   | Consultant        | D1     | 0777777777

Semi-Structured Data (JSON):
{ _id: 9, BookTitle: "Fundamentals of Business Analytics",
  AuthorName: "Seema Acharya", Publisher: "Wiley India", YearofPublication: "2011" }

Unstructured Data Examples:
• Twitter message: Feeling miffed. Victim of twishing.
• Facebook post: LOL. C ya. BFN
• Log file: 127.0.0.1 - frank [10/Oct/2000:13:55:36] "GET /apache_pb.gif HTTP/1.0" 200 2326
• Email: Hey Joan, possible to send across the first cut on the Hadoop chapter by Friday EOD…`,
    fullAnswer: {
      definition:
        "Digital data is grouped by schema rigidity into Structured (~10%, tabular RDBMS), Semi-Structured (~10%, self-describing tagged formats like JSON/XML), and Unstructured (~80%, schema-less documents, logs, and media).",
      workingSteps: [
        "1. Structured Data (~10%): Fixed rows (cardinality) & columns (degree) in RDBMS/OLTP/Excel; supports DML, indexing, encryption, vertical scale-up, and ACID transactions.",
        "2. Semi-Structured Data (~10%): Self-describing hierarchies using tags/keys (XML, JSON, HTML) where data and schema are intertwined and sibling entities can vary in attributes.",
        "3. Unstructured Data (~80–90%): No predefined data model (social posts, logs, emails, images, audio/video); requires NLP, text analytics, and Hadoop/NoSQL pipelines.",
      ],
      comparisonTable: {
        headers: ["Type", "Share", "Schema", "Examples"],
        rows: [
          ["Structured", "~10%", "Predefined RDBMS tables", "Employee table, Oracle/MySQL/OLTP"],
          ["Semi-Structured", "~10%", "Self-describing tags/keys", "JSON, XML, HTML, emails"],
          ["Unstructured", "~80%", "No predefined data model", "Tweets, logs, videos, PowerPoint"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 1.1 and include the Employee table, JSON BookTitle example, and Twitter/Facebook/Log/Email table.",
      ],
    },
  },
  {
    id: "BCS714D-M1-Q10",
    module: 1,
    topic: "Definition & Challenges of Big Data",
    question: "Define Big Data. Explain the challenges of Big Data.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.1b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q1b. Tests Gartner definition + 3Vs + Fig 2.4 challenges + top challenges.",
    textbookSource: {
      pdfName: "BCS714D_Module1_Answers.pdf",
      pdfPage: "14–15",
      sectionLabel: "Q10 · Big Data Definition & Challenges",
      figureLabel: "Figure 2.4 – Challenges with big data",
      screenshotPath: "/bcs714d-diagrams/m1-p15-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m1-p15-img1.png", figureLabel: "Figure 2.4 – Challenges with big data", pdfPage: "15" },
    ],
    crashBullets: [
      "How VTU will mark this: Gartner definition + 3Vs (3–4 M). Draw Fig 2.4 and explain 6 challenges (6 M). You can also add \"top challenges facing big data\" (scale, security, schema, availability, consistency, partition tolerance, data quality).",
      "Definition of Big Data (Gartner): \"Big data is high-volume, high-velocity and high-variety information assets that demand cost-effective, innovative forms of information processing for enhanced insight and decision making.\" — Gartner\n• Volume – data has grown from bits to bytes to petabytes, exabytes, zettabytes.\n• Velocity – batch → periodic → near real-time → real-time processing.\n• Variety – structured (RDBMS), semi-structured (HTML, XML) and unstructured (text, audio, video, social media).",
      "Challenges with Big Data (Figure 2.4):\n1. Exponential growth of data – most of today's data was generated in the last 2–3 years. Questions: Will all of it be useful? Should we use all of it or a subset? How do we separate knowledge from noise?\n2. Cloud computing and virtualisation – the cloud is cost-efficient and elastic for big data infrastructure, but it complicates the decision of hosting solutions outside the enterprise.\n3. Retention period – how long should data be kept? Some data is useful for long-term decisions; some becomes obsolete a few hours after being generated.\n4. Lack of skilled professionals – shortage of people with high proficiency in data science.\n5. Capture, storage, curation, search, analysis, transfer, security and visualisation – the data is too big, moves too fast and does not fit typical database structures; changes are dynamic so it must be ingested quickly. Privacy violations are also a concern.\n6. Data visualisation – becoming a separate discipline, and there is a shortage of business visualisation experts.",
      "Top challenges facing big data (also accepted):\n• Scale – RDBMS or NoSQL? scale vertically or horizontally?\n• Security – NoSQL platforms have weak authentication/authorisation, yet hold sensitive data.\n• Schema – need dynamic schema, not rigid pre-defined ones.\n• Continuous availability – 24/7 support despite built-in downtime.\n• Consistency – strong or eventual consistency?\n• Partition tolerance – handling hardware and software failures.\n• Data quality – accuracy, completeness, timeliness, metadata.",
    ],
    fullAnswer: {
      definition:
        "Big Data is defined by Gartner as high-volume, high-velocity, and high-variety information assets requiring cost-effective, innovative processing for enhanced insight and decision making. Its scale creates organizational, cloud, retention, talent, and technical challenges.",
      workingSteps: [
        "1. The 3Vs (Volume, Velocity, Variety): PB/EB/ZB scale, batch-to-real-time streaming speeds, and mixed structured/semi-structured/unstructured formats.",
        "2. Six Challenges (Figure 2.4): (1) Exponential data growth & signal-vs-noise separation, (2) Cloud computing & off-premise governance trade-offs, (3) Retention period lifecycle decisions, (4) Shortage of skilled data scientists, (5) End-to-end capture, curation, search, transfer, privacy & security bottlenecks, and (6) Shortage of business data visualization experts.",
        "3. Seven Technical Challenges: Scale (vertical vs. horizontal), weak NoSQL security/auth, dynamic schema requirements, 24/7 continuous availability, strong vs. eventual consistency, partition tolerance under node failures, and data quality (accuracy, completeness, timeliness, metadata).",
      ],
      comparisonTable: {
        headers: ["Challenge", "Impact", "Mitigation"],
        rows: [
          ["Volume & Growth", "Noise overwhelms storage", "Distributed HDFS + tiered retention"],
          ["Velocity", "Batch pipelines miss real-time events", "Spark Streaming / Flume"],
          ["Security & Privacy", "Sensitive PII in NoSQL clusters", "Encryption, RBAC, governance policies"],
          ["Talent & Visualization", "Shortage of data/viz specialists", "Self-service BI (Tableau) + training"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw Figure 2.4 cleanly and list both the 6 Figure 2.4 challenges and the 7 technical challenges.",
      ],
    },
  },
];
