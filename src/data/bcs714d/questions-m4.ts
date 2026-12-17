import { QuestionItem } from "@/types/study";

export const BCS714D_M4_QUESTIONS: QuestionItem[] = [
  {
    id: "BCS714D-M4-Q1",
    module: 4,
    topic: "Hive File Formats (Text File, Sequence File & RCFile)",
    question: "Explain different Hive file formats.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.7a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q7a. Covers Text, Sequence & RCFile with Table 1–3 horizontal-then-vertical layout.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "2–3",
      sectionLabel: "Q1 · Hive File Formats",
      figureLabel: "RCFile Tables 1, 2 & 3",
      screenshotPath: "/bcs714d-diagrams/m4-p2-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p2-img1.png", figureLabel: "Table 1 – original table", pdfPage: "2" },
      { imagePath: "/bcs714d-diagrams/m4-p2-img2.png", figureLabel: "Table 2 – two row groups (horizontal partition)", pdfPage: "2" },
      { imagePath: "/bcs714d-diagrams/m4-p3-img1.png", figureLabel: "Table 3 – serialised RCFile layout (vertical partition)", pdfPage: "3" },
    ],
    crashBullets: [
      "How VTU will mark this: Three formats – Text file, Sequence file, RCFile. Text file: delimiters ^A ^B ^C and supported CSV/TSV/JSON/XML (3 M). Sequence file (2 M). RCFile with the horizontal-then-vertical partition tables (4–5 M) + STORED AS RCFILE example.",
      "Hive supports different file formats for storing table data. The main ones are: (1) Text file, (2) Sequential (Sequence) file, (3) RCFile (Record Columnar File).",
      "1. Text file:\n• The default file format. Each record is a line in the file.\n• Control characters are used as default delimiters: ^A (octal 001) separates all fields; ^B (octal 002) separates elements of an array or struct; ^C (octal 003) separates a key-value pair; \\n separates records. \"Field\" is used when overriding the default delimiter (e.g. FIELDS TERMINATED BY '\\t').\n• Supported text formats: CSV (Alice,22,Delhi), TSV (Bob\\t23\\tMumbai), and JSON / XML documents – all are text because the data is stored in readable form.",
      "2. Sequential (Sequence) file:\n• Flat files that store binary key-value pairs.\n• Include compression support, which reduces CPU and I/O requirements.",
      "3. RCFile (Record Columnar File):\n• RCFile is a data placement structure that stores data in a column-oriented manner, so aggregation operations are not expensive. Instead of only partitioning the table horizontally like a row-store, RCFile partitions it first horizontally and then vertically to serialise the data.\n• Step 1 – horizontal partition: using a user-specified row-group size (here 3 rows), the table is split into row groups (Table 2).\n• Step 2 – vertical partition: inside every row group the data is stored column by column (Table 3).",
    ],
    pdfCode: `CREATE TABLE STUDENT (rollno INT, name STRING, gpa FLOAT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t';      -- stored as TEXTFILE by default

CREATE TABLE STUDENT_RC (rollno int, name string, gpa float) STORED AS RCFILE;
INSERT OVERWRITE TABLE STUDENT_RC SELECT * FROM STUDENT;
SELECT SUM(gpa) FROM STUDENT_RC;          -- reads only the gpa column`,
    pdfTable: {
      headers: ["Format", "Storage", "Key feature"],
      rows: [
        ["Text file", "Row-wise, readable text", "Default; delimiters ^A ^B ^C; CSV/TSV/JSON/XML"],
        ["Sequence file", "Binary key-value pairs", "Compression → less CPU and I/O"],
        ["RCFile", "Row groups, then columns", "Fast aggregation; reads only needed columns"],
      ],
    },
    fullAnswer: {
      definition:
        "Hive supports pluggable storage formats — primarily TextFile (default readable delimited rows), SequenceFile (compressed binary key-value pairs), and RCFile (Record Columnar File, hybrid horizontal + vertical partitioning for fast analytical aggregations).",
      workingSteps: [
        "1. TextFile (Default): Human-readable lines delimited by `\n` (rows), `^A` (`\\001`, fields), `^B` (`\\002`, array/struct items), and `^C` (`\\003`, map key-value). Supports CSV, TSV, JSON, and XML, though uncompressed text consumes high disk/I/O.",
        "2. SequenceFile: Hadoop-native binary `<Key, Value>` flat files supporting record-level or block-level compression (Snappy/Gzip), reducing disk footprint and network I/O while remaining splittable across mappers.",
        "3. RCFile (Record Columnar File) — Two-Step Placement:\n• First splits the table horizontally into **row groups** (e.g., 3 rows per group, preserving co-location on the same HDFS block).\n• Second partitions each row group vertically **column-by-column** (`C1` values together, `C2` values together).\n• Queries like `SELECT SUM(gpa) FROM STUDENT_RC` skip irrelevant columns completely, achieving fast columnar aggregation without sacrificing row-reconstruction speed.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always list the 3 octal delimiters (`^A=001, ^B=002, ^C=003`), draw RCFile Tables 1–3, and include the `STORED AS RCFILE` SQL snippet.",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q2",
    module: 4,
    topic: "Hive Features & Hive Data Units (Databases, Tables, Partitions, Buckets)",
    question: "Identify and explain Hive features and Hive data units.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.7b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q7b (4 + 6 marks). Includes workflow + data unit diagrams & Partition vs Bucket rules.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "3–4",
      sectionLabel: "Q2 · Hive Features & Data Units",
      figureLabel: "Hive Workflow, Data Units & Structure",
      screenshotPath: "/bcs714d-diagrams/m4-p4-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p3-img2.png", figureLabel: "Hive integration and workflow", pdfPage: "3" },
      { imagePath: "/bcs714d-diagrams/m4-p4-img1.png", figureLabel: "Hive data units arranged in a Hive cluster", pdfPage: "4" },
      { imagePath: "/bcs714d-diagrams/m4-p4-img2.png", figureLabel: "Hive structure compared with a database", pdfPage: "4" },
    ],
    crashBullets: [
      "How VTU will mark this: Features (4 M): the 5 listed + workflow figure. Data units (6 M): databases, tables, partitions, buckets with the data-unit diagram, folder/sub-directory/file mapping and when to use partition vs bucket.",
      "Hive is a data warehousing tool that sits on top of Hadoop, used to process structured data. Its three main tasks are summarization, querying and analysis. It was created at Facebook to manage their growing log data and later became Apache Hive.\nHive uses HDFS for storage, MapReduce for execution and stores metadata/schemas in an RDBMS. It provides HQL (HiveQL), similar to SQL; queries are compiled into MapReduce jobs and run on the cluster. Hive supports OLAP – it is not an RDBMS, not for OLTP, not for real-time queries or row-level updates.",
      "Hive features:\n1. It is similar to SQL.\n2. HQL is easy to code.\n3. Hive supports rich data types such as structs, lists (arrays) and maps.\n4. Hive supports SQL filters, group-by and order-by clauses.\n5. Custom types and custom functions (UDFs) can be defined.\nIntegration and workflow: hourly log data is stored directly into HDFS, data cleansing/compression is done, and Hive tables are created on it to query the logs.",
      "Hive data units:\n1. Databases – the namespace for tables.\n2. Tables – a set of records that have a similar schema.\n3. Partitions – logical separation of data based on the values of specific attributes. Once Hive partitions the data on a key, it puts records into specific folders as they are inserted. Hive creates sub-directories reflecting the partition structure (e.g. Year/Month/Day).\n4. Buckets (clusters) – similar to partitions but use a hash function on a column to decide which bucket a record goes into, with a user-defined number of buckets.",
      "Hive structure compared with a database: A database contains tables. In Hive, a table is stored as a folder, a partition as a sub-directory and a bucket as a file.",
      "When to use partitioning vs bucketing:\n• Partitioning works best when the cardinality (number of distinct values) of the column is not too high; it can be done on multiple fields in an order. Too many partitions can hurt some queries.\n• Bucketing works well when the field has high cardinality and data is evenly distributed – e.g. customer_id would create far too many partitions, so bucket on it instead. Bucketing is done on only one field.",
    ],
    fullAnswer: {
      definition:
        "Apache Hive (created at Facebook) is an OLAP data warehouse built atop Hadoop (HDFS storage + MapReduce execution + RDBMS Metastore) for summarization, querying, and analysis of immutable structured logs via SQL-like HiveQL.",
      workingSteps: [
        "1. Core Hive Capabilities & Data Types:\n• SQL-like HQL lowers barrier for analysts (no Java MapReduce needed).\n• Supports primitive types (`TINYINT`, `INT`, `BIGINT`, `FLOAT`, `DOUBLE`, `STRING`, `BOOLEAN`, `TIMESTAMP`) AND collection types (`STRUCT`, `ARRAY`/List, `MAP`) plus extensible User-Defined Functions (`UDF`, `UDAF`, `UDTF`).",
        "2. Four Hierarchical Data Units & HDFS Mapping:\n• Database → warehouse directory (`*.db` namespace).\n• Table → HDFS directory (`/user/hive/warehouse/students/`).\n• Partition → HDFS sub-directory (`year=2026/month=06/`), enabling partition pruning.\n• Bucket → Individual hashed file inside the table/partition directory (`hash(col) mod N`).",
        "3. Partitioning vs. Bucketing Design Rule: Partition on low-cardinality columns (`country`, `year/month`); bucket on high-cardinality evenly distributed keys (`customer_id`) into a fixed file count for fast map-side joins and `TABLESAMPLE`.",
      ],
      comparisonTable: {
        headers: ["Data Unit", "HDFS Physical Mapping", "Best Used When"],
        rows: [
          ["Database", "Namespace directory (*.db)", "Separating projects/environments"],
          ["Table", "Folder in HDFS", "Logical schema over immutable files"],
          ["Partition", "Sub-directory per distinct value", "Low-cardinality columns (Year/Month/Day)"],
          ["Bucket", "Fixed number of hashed files", "High-cardinality columns (customer_id)"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Explicitly state Hive is OLAP (NOT OLTP / not real-time / not row-level updates) and draw all 3 diagrams.",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q3",
    module: 4,
    topic: "Apache Pig Features & Pig Philosophy",
    question: "What is Pig? What are its features? Explain Pig philosophy.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.8a"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.7c"], marks: 5 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q8a (10M) & Dec 2025/Jan 2026 Q7c (5M)! Includes the 4-pillar Pig philosophy diagram.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "5",
      sectionLabel: "Q3 · Apache Pig, Features & Philosophy",
      figureLabel: "Pig philosophy",
      screenshotPath: "/bcs714d-diagrams/m4-p5-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p5-img1.png", figureLabel: "Pig philosophy", pdfPage: "5" },
    ],
    crashBullets: [
      "How VTU will mark this: June paper: 10 M = definition (2) + features (4) + philosophy with figure (4). Dec paper asks \"What is Pig? Key features\" for 5 M – write only the definition and the features list.",
      "Apache Pig is a platform for data analysis and an alternative to writing MapReduce programs. It was developed as a research project at Yahoo. Pig scripts are written in Pig Latin, a data-flow language; the Pig engine converts them into MapReduce jobs that run in parallel on the Hadoop cluster.",
      "Features of Pig:\n1. Provides an engine for executing data flows (how your data should flow); processes data in parallel on the Hadoop cluster.\n2. Provides a language called Pig Latin to express data flows.\n3. Pig Latin has operators for traditional data operations – join, filter, sort, group, etc.\n4. Allows users to develop their own User Defined Functions (UDFs) for reading, processing and writing data; shared functions are available in Piggy Bank.\n5. Runs on Hadoop – uses HDFS and MapReduce; reads input from and stores intermediate data and output in HDFS by default (but also other sources).\n6. Supports HDFS commands, UNIX shell commands, relational operators, positional parameters, common mathematical functions, custom functions and complex data types (tuple, bag, map).",
      "Pig philosophy:\n1. Pigs eat anything – Pig can process different kinds of data: structured and unstructured.\n2. Pigs live anywhere – Pig processes files not only in HDFS but also in other sources such as the local file system.\n3. Pigs are domestic animals – Pig allows you to develop user-defined functions and include them in scripts for complex operations.\n4. Pigs fly – Pig processes data quickly.",
    ],
    pdfCode: `// Example Pig Latin script (load, filter, transform, store):
A = load 'student' (rollno, name, gpa);
A = filter A by gpa > 4.0;
A = foreach A generate UPPER(name);
STORE A INTO 'myreport';`,
    fullAnswer: {
      definition:
        "Developed at Yahoo Research, Apache Pig is a high-level data-flow analysis platform on Hadoop whose procedural scripting language, Pig Latin, compiles concise multi-step transformations directly into parallel MapReduce jobs.",
      workingSteps: [
        "1. Key Features of Apache Pig: Parallel data-flow execution engine, expressive Pig Latin language (JOIN, FILTER, GROUP, ORDER, DISTINCT), custom UDFs + community repository Piggy Bank, seamless HDFS + UNIX shell integration, and nested complex types (`tuple`, `bag`, `map`).",
        "2. The Four Pillars of Pig Philosophy:\n• Pigs eat anything: Handles relational/structured, semi-structured, and raw unstructured data (even schema-less).\n• Pigs live anywhere: Runs on HDFS clusters, local filesystems, HBase, or Amazon S3.\n• Pigs are domestic animals: Easily controlled and extended via Java/Python UDFs.\n• Pigs fly: Parallelizes and optimizes DAG pipelines for rapid execution.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 4-quadrant Pig philosophy diagram and write the 4-line `student` Pig Latin script (`load → filter → foreach → STORE`).",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q4",
    module: 4,
    topic: "Pig Relational Operators (FILTER, FOREACH, GROUP BY, DISTINCT, ORDER BY)",
    question: "Demonstrate relational operators in Pig with examples: FILTER, FOREACH, GROUP BY. / Explain any five relational operators of Pig with an example.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.8b"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.8b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q8b & Dec 2025/Jan 2026 Q8b! Covers FILTER, FOREACH, GROUP, DISTINCT, ORDER BY + JOIN/LIMIT/UNION/SPLIT/SAMPLE.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "6–7",
      sectionLabel: "Q4 · Pig Relational Operators",
    },
    crashBullets: [
      "How VTU will mark this: For each operator: purpose, Pig Latin statements (LOAD + operator + DUMP) and output. June paper names three – do those fully. Dec paper says \"any five\" – add DISTINCT and ORDER BY (or JOIN/LIMIT).",
      "Relational operators take a relation as input and produce a new relation.",
      "1. FILTER: Selects tuples from a relation based on a condition. Objective: students with GPA > 4.0.",
      "2. FOREACH … GENERATE: Transforms data column-wise – applies an expression to every tuple. Objective: names of all students in uppercase.",
      "3. GROUP (GROUP BY): Groups tuples that have the same value of a column. Each group is (group_key, bag of tuples). Objective: group students by GPA. GROUP is usually followed by FOREACH with an eval function, e.g. C = FOREACH B GENERATE group, COUNT(A);",
      "4. DISTINCT: Removes duplicate tuples (works on entire tuples, not single fields).",
      "5. ORDER BY: Sorts a relation on a column (ascending by default; DESC for descending).",
    ],
    pdfCode: `Input relation (student.tsv):
A = LOAD '/pigdemo/student.tsv' AS (rollno:int, name:chararray, gpa:float);
-- (1001,John,3.0) (1002,Jack,4.0) (1003,Smith,4.5) (1004,Scott,4.2) (1005,Joshi,3.5)
-- (1006,Alex,4.5) (1007,David,4.2) (1008,James,4.0) (1001,John,3.0) (1005,Joshi,3.5)

-- 1. FILTER
B = FILTER A BY gpa > 4.0;
DUMP B;
-- (1003,Smith,4.5)  (1004,Scott,4.2)  (1006,Alex,4.5)  (1007,David,4.2)

-- 2. FOREACH ... GENERATE
B = FOREACH A GENERATE UPPER(name);
DUMP B;
-- (JOHN)  (JACK)  (SMITH)  (SCOTT)  (JOSHI) ...

-- 3. GROUP (GROUP BY)
B = GROUP A BY gpa;
DUMP B;
-- (3.0,{(1001,John,3.0),(1001,John,3.0)})
-- (3.5,{(1005,Joshi,3.5),(1005,Joshi,3.5)})
-- (4.0,{(1008,James,4.0),(1002,Jack,4.0)})
-- (4.2,{(1007,David,4.2),(1004,Scott,4.2)})
-- (4.5,{(1006,Alex,4.5),(1003,Smith,4.5)})

-- 4. DISTINCT
B = DISTINCT A;
DUMP B;      -- duplicate (1001,John,3.0) and (1005,Joshi,3.5) appear only once

-- 5. ORDER BY
B = ORDER A BY name;          -- or ORDER A BY name DESC;
DUMP B;
-- (1006,Alex,4.5) (1007,David,4.2) (1002,Jack,4.0) (1008,James,4.0) (1001,John,3.0) ...`,
    pdfTable: {
      headers: ["Operator", "Purpose", "Example"],
      rows: [
        ["JOIN", "Inner join of two relations on a key (default inner)", "C = JOIN A BY rollno, B BY rollno;"],
        ["LIMIT", "Restrict the number of output tuples", "B = LIMIT A 3;"],
        ["UNION", "Merge relations with the same schema", "C = UNION A_proj, B_proj;"],
        ["SPLIT", "Partition a relation into two or more", "SPLIT A INTO X IF gpa==4.0, Y IF gpa<=4.0;"],
        ["SAMPLE", "Random sample of the data", "B = SAMPLE A 0.01;"],
      ],
    },
    fullAnswer: {
      definition:
        "Pig Latin relational operators transform an input relation (bag of tuples) into a new output relation, enabling row filtering (`FILTER`), column projection/transformation (`FOREACH`), grouping (`GROUP`), deduplication (`DISTINCT`), sorting (`ORDER BY`), and combining (`JOIN`/`UNION`/`SPLIT`).",
      workingSteps: [
        "1. `FILTER` (Row-wise Selection): Keeps only tuples satisfying a Boolean predicate (`gpa > 4.0`). Analogous to SQL `WHERE`.",
        "2. `FOREACH ... GENERATE` (Column-wise Projection & UDFs): Applies expressions or eval functions (`UPPER(name)`, `COUNT(A)`) across every tuple. Analogous to SQL `SELECT`.",
        "3. `GROUP BY` (Bag Creation): Produces `(group_key, {bag_of_matching_tuples})` pairs; commonly paired with `FOREACH ... GENERATE group, COUNT(A)` (note: `GROUP ALL` puts all tuples into one bag).",
        "4. `DISTINCT` & `ORDER BY`: `DISTINCT` deduplicates full tuples (requires a reduce phase); `ORDER BY` performs global sorting across reducers (supports `ASC`/`DESC`).",
        "5. Additional Operators: `JOIN` (inner/outer), `LIMIT`, `UNION`, `SPLIT`, `SAMPLE`.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Notice `DUMP B;` outputs tuples in `(col1,col2)` format and `GROUP` outputs `(key, {(tuple1),(tuple2)})` bag format — examiners check that bag syntax!",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q5",
    module: 4,
    topic: "Hive Architecture & Types of Metastore",
    question: "What is Hive? Explain Hive architecture with a neat diagram.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.7a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.7a"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q7a & Make-up Q7a! Includes Hive Architecture + Embedded/Local/Remote Metastore diagrams.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "7–9",
      sectionLabel: "Q5 · Hive Architecture & 3 Metastores",
      figureLabel: "Hive architecture + Embedded, Local & Remote Metastores",
      screenshotPath: "/bcs714d-diagrams/m4-p8-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p8-img1.png", figureLabel: "Hive architecture", pdfPage: "8" },
      { imagePath: "/bcs714d-diagrams/m4-p8-img2.png", figureLabel: "Embedded metastore", pdfPage: "8" },
      { imagePath: "/bcs714d-diagrams/m4-p8-img3.png", figureLabel: "Local metastore", pdfPage: "8" },
      { imagePath: "/bcs714d-diagrams/m4-p9-img1.png", figureLabel: "Remote metastore", pdfPage: "9" },
    ],
    crashBullets: [
      "How VTU will mark this: Definition (2 M), architecture diagram (3 M), explanation of CLI, Web interface, Hive Server, JDBC/ODBC, Driver, Metastore (3 M) and the three metastore types with small figures (2 M).",
      "Hive is a data warehousing tool that sits on top of Hadoop, used to process structured data. Its three main tasks are summarization, querying and analysis. It was created at Facebook to manage their growing log data and later became Apache Hive.\nHive uses HDFS for storage, MapReduce for execution and stores metadata/schemas in an RDBMS. It provides HQL (HiveQL), similar to SQL; queries are compiled into MapReduce jobs and run on the cluster. Hive supports OLAP – it is not an RDBMS, not for OLTP, not for real-time queries or row-level updates.",
      "Hive architecture components:\n1. Hive Command-Line Interface (Hive CLI) – the most commonly used interface to interact with Hive.\n2. Hive Web Interface – a simple graphical user interface to interact with Hive and execute queries.\n3. Hive Server (Thrift) – an optional server used to submit Hive jobs from a remote client.\n4. JDBC/ODBC – jobs can be submitted from a JDBC client; one can write Java code to connect to Hive and submit jobs.\n5. Driver – Hive queries are sent to the driver for compilation, optimisation and execution (query compiler, executor). It converts HQL into MapReduce jobs that run on Hadoop (JobTracker/TaskTracker, HDFS).\n6. Metastore – stores Hive table definitions and their mappings to the data. It has a metastore service (interface to Hive) and a database (stores data definitions and mappings). Metadata includes IDs of databases, tables and indexes, table creation time, input/output format of a table, etc. It is updated whenever a table is created or deleted.",
      "Three kinds of metastore:\n1. Embedded metastore – used mainly for unit tests and as the default setup. Only one process can connect at a time. Uses Apache Derby; the database and metastore service both run inside the main Hive Server process.\n2. Local metastore – metadata stored in an RDBMS such as MySQL; allows multiple connections. The metastore service runs in the Hive Server process, but the database runs in a separate process/host.\n3. Remote metastore – the Hive driver and the metastore interface run in different JVMs (even different machines). The database can be firewalled from Hive users and credentials are fully isolated.",
    ],
    fullAnswer: {
      definition:
        "Apache Hive is a Hadoop-based OLAP data warehouse whose architecture connects client interfaces (CLI, Web UI, Thrift Server, JDBC/ODBC) to a query Driver (Compiler, Optimizer, Executor) backed by an RDBMS Metastore and Hadoop (MapReduce + HDFS).",
      workingSteps: [
        "1. Client Interfaces: Hive CLI (interactive shell), Hive Web UI, Hive Server (Thrift RPC for remote clients), and JDBC/ODBC drivers (for Java/BI apps).",
        "2. Driver Pipeline (Compiler → Optimizer → Executor): Parses HQL, validates schemas against the Metastore, builds a DAG execution plan, optimizes predicate pushdown/joins, and submits MapReduce jobs to JobTracker/YARN over HDFS.",
        "3. Metastore & Three Deployment Topologies:\n• Embedded Metastore: Derby DB + Metastore service inside Hive JVM (1 client max, dev/testing only).\n• Local Metastore: Metastore service inside Hive JVM, external RDBMS (MySQL) in separate process/host (supports concurrent sessions).\n• Remote Metastore: Metastore service runs in its own dedicated JVM(s) over Thrift, completely isolating RDBMS credentials behind a firewall (production standard).",
      ],
      comparisonTable: {
        headers: ["Metastore Mode", "Database", "JVM Separation", "Concurrency & Use"],
        rows: [
          ["Embedded", "Apache Derby", "Same JVM as Hive Server", "Single connection; unit testing"],
          ["Local", "External RDBMS (MySQL)", "Service in Hive JVM; DB separate", "Multi-user; DB credentials visible to Hive host"],
          ["Remote", "External RDBMS (MySQL)", "Separate JVM / separate machine", "Production; firewalled & isolated credentials"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw the main Hive Architecture diagram AND the 3 mini Metastore topology diagrams (Embedded, Local, Remote).",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q6",
    module: 4,
    topic: "Bucketing in Hive with Example",
    question: "Explain bucketing with an example.",
    marksRange: "5",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.7b"], marks: 5 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q7b (5 Marks). Requires CLUSTERED BY ... INTO 3 BUCKETS, hive.enforce.bucketing & TABLESAMPLE.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "9",
      sectionLabel: "Q6 · Bucketing in Hive",
    },
    crashBullets: [
      "How VTU will mark this: 5 M: definition and difference from partitioning (2 M), the CREATE … CLUSTERED BY … INTO 3 BUCKETS example with the enforce property and TABLESAMPLE (3 M).",
      "Bucketing is a technique for managing large datasets in Hive. It is similar to partitioning, but instead of one partition per unique value, it uses a hash function on a column to place each record into one of a fixed, user-defined number of buckets. This avoids ending up with thousands of partitions. A bucket is a file, whereas a partition is a directory. Bucketing suits high-cardinality columns (e.g. customer_id) and is done on only one column.",
      "Key points in example:\n• CLUSTERED BY (grade) INTO 3 BUCKETS – hash(grade) mod 3 decides the bucket, so 3 files are created.\n• set hive.enforce.bucketing = true; enables automatic reducer count matching bucket count.\n• TABLESAMPLE reads just one bucket – useful for sampling and faster queries/joins.",
    ],
    pdfCode: `CREATE TABLE IF NOT EXISTS STUDENT (rollno INT, name STRING, grade FLOAT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t';
LOAD DATA LOCAL INPATH '/root/hivedemos/student.tsv' INTO TABLE STUDENT;

set hive.enforce.bucketing = true;          -- enable bucketing

-- bucketed table with 3 buckets on grade
CREATE TABLE IF NOT EXISTS STUDENT_BUCKET (rollno INT, name STRING, grade FLOAT)
CLUSTERED BY (grade) INTO 3 BUCKETS;

-- load data into the bucketed table
FROM STUDENT
INSERT OVERWRITE TABLE STUDENT_BUCKET SELECT rollno, name, grade;

-- display content of the first bucket
SELECT DISTINCT GRADE FROM STUDENT_BUCKET
TABLESAMPLE(BUCKET 1 OUT OF 3 ON GRADE);`,
    fullAnswer: {
      definition:
        "Bucketing (clustering) decomposes Hive table or partition data into a fixed, user-defined number of files using `hash(bucket_column) mod N`, preventing NameNode small-file explosion on high-cardinality columns and accelerating sampling and bucket-map joins.",
      workingSteps: [
        "1. Partition vs. Bucket: A partition creates a sub-directory per distinct value (poor for `customer_id` with millions of IDs); a bucket hashes rows into `N` fixed files inside the folder.",
        "2. Enabling & Creating Bucketed Tables: Run `set hive.enforce.bucketing = true;` so Hive sets the exact number of reducers equal to `N` (`INTO 3 BUCKETS`), and load data via `INSERT OVERWRITE ... SELECT` (never `LOAD DATA` directly, which bypasses hashing!).",
        "3. Querying with `TABLESAMPLE`: `TABLESAMPLE(BUCKET 1 OUT OF 3 ON GRADE)` scans only 1/3rd of the files directly.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always remember `set hive.enforce.bucketing = true;`, `INSERT OVERWRITE` (not `LOAD DATA`), and `TABLESAMPLE(BUCKET 1 OUT OF 3 ON GRADE)`.",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q7",
    module: 4,
    topic: "Anatomy of Pig, Pig Philosophy & Execution Modes",
    question: "Explain the anatomy of Pig, Pig philosophy and execution modes of Pig. / Explain the anatomy of Pig.",
    marksRange: "10",
    appearances: [
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.8a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.8b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in Dec 2025/Jan 2026 Q8a & Make-up Q8b! Covers Anatomy, Pig on Hadoop, Grunt, Philosophy & Local vs MapReduce modes.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "10–11",
      sectionLabel: "Q7 · Anatomy, Philosophy & Execution Modes of Pig",
      figureLabel: "Anatomy of Pig & Pig philosophy",
      screenshotPath: "/bcs714d-diagrams/m4-p10-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p10-img1.png", figureLabel: "Anatomy of Pig: Pig Latin script → Pig interpreter/execution engine → MapReduce jobs on Hadoop", pdfPage: "10" },
      { imagePath: "/bcs714d-diagrams/m4-p11-img1.png", figureLabel: "Pig philosophy", pdfPage: "11" },
    ],
    crashBullets: [
      "How VTU will mark this: Dec paper: three parts ≈ 4 + 3 + 3. Make-up paper asks only anatomy for 10 M – then expand anatomy with Pig on Hadoop, Pig Latin statements and running modes (interactive/batch).",
      "Apache Pig is a platform for data analysis and an alternative to writing MapReduce programs. It was developed as a research project at Yahoo. Pig scripts are written in Pig Latin, a data-flow language; the Pig engine converts them into MapReduce jobs that run in parallel on the Hadoop cluster.",
      "1. Anatomy of Pig — main components:\n1. Data flow language – Pig Latin: the language in which scripts are written. Statements are operators that take a relation and produce another relation; e.g. LOAD → FILTER → FOREACH → STORE.\n2. Interactive shell – Grunt: the shell where Pig Latin statements are typed and executed interactively (started with the command pig).\n3. Pig interpreter and execution engine: parses and checks the script, optimises it, creates a logical/physical plan, compiles it into MapReduce jobs, submits them to Hadoop and monitors their progress.",
      "Pig on Hadoop & Running Pig:\n• Pig runs on Hadoop and uses both HDFS and MapReduce. By default it reads input from HDFS and stores intermediate data and output in HDFS.\n• Pig Latin statements are ordered as: (1) LOAD statement, (2) series of transformation statements, (3) DUMP or STORE. Each ends with `;`. Keywords are case-insensitive; relation and function names are case-sensitive.\n• Running Pig: Interactive mode – type pig to open Grunt shell. Batch mode – write statements in a .pig script file and run it.",
      "2. Pig philosophy: (1) Pigs eat anything (structured & unstructured), (2) Pigs live anywhere (HDFS + local FS), (3) Pigs are domestic animals (UDFs), (4) Pigs fly (fast parallel execution).",
      "3. Execution modes of Pig: Local mode (`pig -x local filename`, local FS, not default, small test data) vs MapReduce mode (`pig filename`, HDFS + Hadoop cluster, default, big data production).",
    ],
    pdfCode: `grunt> A = LOAD '/pigdemo/student.tsv' AS (rollno:int, name:chararray, gpa:float);
grunt> B = FILTER A BY gpa > 4.0;
grunt> DUMP B;`,
    pdfTable: {
      headers: ["Aspect", "Local mode", "MapReduce mode"],
      rows: [
        ["Data location", "Files in the local file system", "Needs access to a Hadoop cluster; reads/writes HDFS"],
        ["Default?", "No", "Yes – default mode"],
        ["Command", "pig -x local filename", "pig filename"],
        ["Use", "Testing on small data", "Production runs on big data"],
      ],
    },
    fullAnswer: {
      definition:
        "Apache Pig comprises three architectural layers — Pig Latin (data-flow language), the Grunt interactive shell, and the Pig Parser/Optimizer/Compiler Execution Engine — running in either Local Mode or distributed MapReduce Mode.",
      workingSteps: [
        "1. Compilation Pipeline inside Pig Execution Engine: Pig Latin Script → Parser (syntax & schema check) → Logical Plan → Optimizer (push filters/projections early) → Physical Plan → MapReduce Plan → Submitted to Hadoop JobTracker/YARN.",
        "2. Interactive (Grunt) vs. Batch (`.pig`) Execution: Grunt (`grunt>`) executes step-by-step interactively (note: lazy evaluation means MapReduce jobs trigger only upon `DUMP` or `STORE`). Batch mode executes `.pig` scripts non-interactively.",
        "3. Local Mode (`-x local`) vs. MapReduce Mode (Default): Local mode runs in a single JVM against local disk for unit testing; MapReduce mode distributes jobs across HDFS and YARN.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw both the Anatomy flow diagram and the Pig Philosophy diagram, plus the Local vs. MapReduce comparison table.",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q8",
    module: 4,
    topic: "Five HiveQL (HIVE) Commands with Syntax and Example",
    question: "Explain any five HIVE commands with syntax and example.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.7b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q7b (2 marks each). Covers DB, Managed/External Table, LOAD DATA, SELECT GROUP/HAVING & Partitioning.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "11–12",
      sectionLabel: "Q8 · Five HiveQL Commands",
    },
    crashBullets: [
      "How VTU will mark this: 2 marks each: syntax, example, one line of explanation. Pick commands from different groups (database, table, load, query, partition/view) so the answer shows range.",
      "HiveQL has DDL statements (create/drop/alter database, table, view, index; show; describe) and DML statements (load data, insert from queries).",
      "1. CREATE DATABASE: IF NOT EXISTS avoids an error if it already exists; COMMENT describes it; DBPROPERTIES stores key-value metadata. Created under /user/hive/warehouse/students.db. (Related: SHOW DATABASES; USE STUDENTS; DESCRIBE DATABASE EXTENDED STUDENTS;)",
      "2. CREATE TABLE (managed and external): A managed table is fully controlled by Hive – dropping it deletes data and metadata. An EXTERNAL table keeps the data at LOCATION when dropped.",
      "3. LOAD DATA: LOCAL loads from the local file system (file is copied); without LOCAL it loads from HDFS (file is moved). OVERWRITE replaces existing data.",
      "4. SELECT with GROUP BY / HAVING and aggregation: Queries are compiled into MapReduce jobs. GROUP BY groups rows; HAVING filters groups; avg, count, etc. are aggregates.",
      "5. Partitioning with INSERT OVERWRITE … PARTITION: Creates a sub-directory gpa=4.0 so queries on gpa read only that folder. For dynamic partitioning: SET hive.exec.dynamic.partition.mode = nonstrict; and PARTITION (gpa) without a value.",
    ],
    pdfCode: `-- 1. CREATE DATABASE
Syntax : CREATE DATABASE [IF NOT EXISTS] db_name [COMMENT 'text'] [WITH DBPROPERTIES (k=v)];
CREATE DATABASE IF NOT EXISTS STUDENTS
COMMENT 'STUDENT Details'
WITH DBPROPERTIES ('creator' = 'JOHN');

-- 2. CREATE TABLE (managed and external)
Syntax : CREATE [EXTERNAL] TABLE [IF NOT EXISTS] tbl (col type, ...)
         ROW FORMAT DELIMITED FIELDS TERMINATED BY 'c' [LOCATION 'path'];
CREATE TABLE IF NOT EXISTS STUDENT (rollno INT, name STRING, gpa FLOAT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t';
CREATE EXTERNAL TABLE IF NOT EXISTS EXT_STUDENT (rollno INT, name STRING, gpa FLOAT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t' LOCATION '/STUDENT_INFO';

-- 3. LOAD DATA
Syntax : LOAD DATA [LOCAL] INPATH 'path' [OVERWRITE] INTO TABLE tbl;
LOAD DATA LOCAL INPATH '/root/hivedemos/student.tsv' OVERWRITE INTO TABLE EXT_STUDENT;

-- 4. SELECT with GROUP BY / HAVING
Syntax : SELECT cols FROM tbl [WHERE cond] [GROUP BY cols [HAVING cond]] [ORDER BY col];
SELECT * FROM EXT_STUDENT;
SELECT avg(gpa) FROM STUDENT;
SELECT rollno, name, gpa FROM STUDENT GROUP BY rollno, name, gpa HAVING gpa > 4.0;

-- 5. Partitioning with INSERT OVERWRITE ... PARTITION
CREATE TABLE IF NOT EXISTS STATIC_PART_STUDENT (rollno INT, name STRING)
PARTITIONED BY (gpa FLOAT) ROW FORMAT DELIMITED FIELDS TERMINATED BY '\\t';
INSERT OVERWRITE TABLE STATIC_PART_STUDENT PARTITION (gpa = 4.0)
SELECT rollno, name FROM EXT_STUDENT WHERE gpa = 4.0;

-- Other commands:
CREATE VIEW STUDENT_VIEW AS SELECT rollno, name FROM EXT_STUDENT;
ALTER DATABASE STUDENTS SET DBPROPERTIES ('edited-by' = 'JAMES');
DROP DATABASE STUDENTS CASCADE;
DESCRIBE FORMATTED STUDENT;
SELECT a.rollno, a.name, b.deptno FROM STUDENT a JOIN DEPARTMENT b ON a.rollno = b.rollno;`,
    fullAnswer: {
      definition:
        "HiveQL (HQL) provides SQL-compatible DDL (databases, managed/external tables, partitions, views) and DML (`LOAD DATA`, `INSERT OVERWRITE`, `SELECT ... GROUP BY ... HAVING`, joins) compiled into MapReduce/Tez jobs.",
      workingSteps: [
        "1. Managed vs. External Tables (`CREATE [EXTERNAL] TABLE`): Dropping a Managed table deletes both Metastore metadata AND the underlying HDFS files; dropping an External table deletes only the schema while preserving files at `LOCATION`.",
        "2. `LOAD DATA LOCAL INPATH` vs `LOAD DATA INPATH`: `LOCAL` copies from local disk into HDFS warehouse; omitting `LOCAL` moves an existing HDFS file into the table folder.",
        "3. Static vs. Dynamic Partitioning: Static specifies `PARTITION (gpa = 4.0)`; Dynamic sets `hive.exec.dynamic.partition.mode = nonstrict` and infers partition subdirectories from the `SELECT` column.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Pick 5 commands spanning DB creation, Managed/External tables, Load, Select/Aggregation, and Partitioning, writing `Syntax :` before each example.",
      ],
    },
  },
  {
    id: "BCS714D-M4-Q9",
    module: 4,
    topic: "Pig ETL Processing Pipeline with Diagram & Script",
    question: "Explain PIG ETL processing with a neat diagram.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.8a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q8a (3 + 4 + 3 marks). Covers ETL diagram, E/T/L stages & Pig Latin script.",
    textbookSource: {
      pdfName: "BCS714D_Module4_Answers.pdf",
      pdfPage: "13–14",
      sectionLabel: "Q9 · Pig ETL Processing",
      figureLabel: "Use case for Pig – ETL processing",
      screenshotPath: "/bcs714d-diagrams/m4-p13-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m4-p13-img1.png", figureLabel: "Use case for Pig – ETL processing", pdfPage: "13" },
    ],
    crashBullets: [
      "How VTU will mark this: Diagram (3 M): sources → Pig jobs on the cluster (validation, fixing errors, removing duplicates, encoding) → data warehouse. Explain E, T, L stages (4 M) and show a Pig Latin ETL script mapped to the stages (3 M).",
      "Apache Pig is a platform for data analysis and an alternative to writing MapReduce programs. It was developed as a research project at Yahoo. Pig scripts are written in Pig Latin, a data-flow language; the Pig engine converts them into MapReduce jobs that run in parallel on the Hadoop cluster.",
      "Pig is widely used for ETL – Extract, Transform and Load. Pig extracts data from different sources such as ERP, accounting systems and flat files, uses its operators to transform the data, and loads it into the data warehouse.",
      "Stages:\n1. Extract – data is read from heterogeneous sources (ERP, accounting, flat files, logs) using the LOAD statement. Pig Latin reads from HDFS by default and can read from other sources (\"Pigs live anywhere\"); it can take structured and unstructured data (\"Pigs eat anything\").\n2. Transform – Pig jobs running on the Hadoop cluster clean and reshape the data: data validation (FILTER bad records), fixing errors (FOREACH … GENERATE with functions/UDFs), removing duplicates (DISTINCT), encoding values, joining (JOIN), grouping and aggregating (GROUP, COUNT, AVG). The Pig engine turns these steps into parallel MapReduce jobs.\n3. Load – the transformed result is written with STORE into HDFS / the data warehouse, where reporting and analytics tools (e.g. Hive) use it.",
      "Why Pig suits ETL:\n• Data-flow style (step after step) matches how ETL pipelines are designed.\n• Rich operators (join, filter, group, sort, distinct) plus UDFs and Piggy Bank for custom cleansing.\n• Runs in parallel on the Hadoop cluster – handles very large data quickly (\"Pigs fly\").\n• Less code than MapReduce; developers not comfortable with Java MapReduce can write ETL.",
    ],
    pdfCode: `-- EXTRACT
raw   = LOAD '/pigdemo/student.tsv' AS (rollno:int, name:chararray, gpa:float);
-- TRANSFORM
valid = FILTER raw BY gpa IS NOT NULL AND gpa > 0.0;              -- validation
clean = DISTINCT valid;                                             -- remove duplicates
fixed = FOREACH clean GENERATE rollno, UPPER(name) AS name, gpa;    -- fix/encode
-- LOAD
STORE fixed INTO '/warehouse/student_clean' USING PigStorage(',');`,
    fullAnswer: {
      definition:
        "Apache Pig's primary enterprise use case is large-scale **ETL (Extract, Transform, Load)**: ingesting raw heterogeneous logs/ERP/flat files (`LOAD`), cleaning/validating/deduplicating/transforming them in parallel (`FILTER`, `DISTINCT`, `FOREACH`, `JOIN`, UDFs), and writing curated datasets (`STORE`) into a data warehouse.",
      workingSteps: [
        "1. Extract (`LOAD`): Reads structured, semi-structured, or unstructured data via `PigStorage`, `TextLoader`, `BinStorage`, or `HBaseStorage` from HDFS or external stores.",
        "2. Transform (Parallel MapReduce DAG): Validates schemas and drops malformed rows (`FILTER`), deduplicates (`DISTINCT`), standardizes casing/encoding or invokes Piggy Bank UDFs (`FOREACH ... GENERATE`), and enriches via `JOIN`/`GROUP`.",
        "3. Load (`STORE`): Writes clean delimited/Parquet/warehouse output into HDFS so Hive, BI dashboards, or ML pipelines can consume trusted data.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 3-stage ETL diagram (Sources → Pig Cluster Jobs [validation, fixing errors, removing duplicates, encoding] → Data Warehouse) and map the 4-line ETL script directly to E, T, L.",
      ],
    },
  },
];
