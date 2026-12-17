import { QuestionItem } from "@/types/study";

export const BCS714D_M2_QUESTIONS: QuestionItem[] = [
  {
    id: "BCS714D-M2-Q1",
    module: 2,
    topic: "Hadoop Components & Why Hadoop is Popular",
    question: "Explain Hadoop components. Why is Hadoop a popular technology?",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.3a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q3a (5 + 5 marks). Covers HDFS, MapReduce, YARN, ecosystem, Master–Slave & 5 popularity reasons.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "3–4",
      sectionLabel: "Q1 · Hadoop Components & Popularity",
      figureLabel: "Core Components, Master-Slave & Why Hadoop?",
      screenshotPath: "/bcs714d-diagrams/m2-p3-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m2-p3-img1.png", figureLabel: "Hadoop core components and ecosystem", pdfPage: "3" },
      { imagePath: "/bcs714d-diagrams/m2-p4-img1.png", figureLabel: "High-level master–slave architecture of Hadoop", pdfPage: "4" },
      { imagePath: "/bcs714d-diagrams/m2-p4-img2.png", figureLabel: "Why Hadoop?", pdfPage: "4" },
    ],
    crashBullets: [
      "How VTU will mark this: 5 + 5. Components: HDFS, MapReduce, YARN (core) + ecosystem list + master–slave architecture diagram. Popularity: draw the \"Why Hadoop?\" figure and explain the 5 reasons; add RDBMS limitations in 2 lines.",
      "Hadoop is an open-source Apache framework for distributed storage and processing of large data sets on clusters of commodity computers. It splits big data into smaller parts and processes them on many machines at the same time. It does two tasks: massive data storage and faster data processing.",
      "A. Core components:\n1. HDFS (Hadoop Distributed File System) – the storage component. Distributes data across several nodes; natively redundant (replication factor 3 by default); block-structured (default block 64 MB / 128 MB). Like Google Drive – stores data across many computers.\n2. MapReduce – the computational framework. Splits a task across multiple nodes and processes the data in parallel, then combines the results (like group work).\n3. YARN (Yet Another Resource Negotiator) – the resource manager (Hadoop 2.x). Assigns tasks and resources to the different computers, like a manager.",
      "B. Hadoop ecosystem – support projects that enhance the core: Hive (data warehouse, SQL-like), Pig (data-flow scripting), Sqoop (RDBMS ↔ HDFS transfer), HBase (NoSQL column store), Flume (log collection), Oozie (workflow scheduling), Mahout (machine learning).",
      "C. Conceptual layers and architecture: a data storage layer (HDFS) and a data processing layer (MapReduce). Hadoop is a master–slave architecture: the master node (NameNode / Master HDFS – partitions storage and tracks block locations; Master MapReduce – schedules computation) and slave nodes (DataNodes) that store data and run computation.",
      "Why Hadoop is popular (5 reasons):\n1. Low cost – open source; runs on commodity hardware (cheap, widely available general-purpose computers). ~$4,000 per TB vs $10,000–14,000 per TB for RDBMS.\n2. Computing power – distributed computing model; more nodes = more processing power.\n3. Scalability – just add nodes as the system grows; little administration.\n4. Storage flexibility – data need not be pre-processed before storing; can store unstructured data (images, videos, free text) and decide later how to use it.\n5. Inherent data protection – if a node fails, jobs are redirected to other nodes; multiple replicas of data are stored across the cluster.",
      "Why not RDBMS: RDBMS is not suitable for large files, images and videos, not good for advanced analytics/ML, and needs huge investment as data grows. Companies like Google, Facebook and Amazon generate terabytes every second – a single computer and traditional databases cannot store or process it efficiently.",
    ],
    fullAnswer: {
      definition:
        "Apache Hadoop (originated by Doug Cutting and Mike Cafarella from Nutch & Google's 2003–2004 GFS/MapReduce papers, spun out at Yahoo in 2006) is a distributed master–slave framework providing massive fault-tolerant storage (HDFS), parallel computation (MapReduce), and cluster resource management (YARN) on commodity servers.",
      workingSteps: [
        "1. Core Components & Master–Slave Architecture:\n• HDFS (Storage Layer): Splits files into 64 MB / 128 MB blocks with replication factor 3 across DataNodes; NameNode (Master) tracks metadata and block maps.\n• MapReduce (Processing Layer): Master MapReduce schedules parallel Map & Reduce tasks across slave TaskTrackers/NodeManagers close to the data.\n• YARN (Resource Layer, Hadoop 2.x): Replaces monolithic JobTracker with ResourceManager, NodeManagers, and per-job ApplicationMasters.",
        "2. Ecosystem Support Tools:\n• Hive (SQL warehousing), Pig (Pig Latin ETL), Sqoop (RDBMS import/export), HBase (random-access column store), Flume (streaming log collection), Oozie (workflow scheduler), Mahout (ML).",
        "3. Five Reasons Behind Hadoop's Popularity:\n• Low Cost (~$4,000/TB vs. $10,000–$14,000/TB for RDBMS) using open-source software on commodity PCs.\n• Massive Computing Power via horizontal parallel execution.\n• Linear Scalability with minimal admin overhead when adding nodes.\n• Schema-on-Read Storage Flexibility for images, videos, logs, and text without upfront ETL.\n• Inherent Data Protection through automatic block re-replication and job failover.",
      ],
      comparisonTable: {
        headers: ["Parameter", "Traditional RDBMS", "Apache Hadoop"],
        rows: [
          ["Data Type", "Structured tabular data", "Structured, semi-structured & unstructured"],
          ["Processing", "OLTP (real-time transactions)", "Analytical & batch Big Data processing"],
          ["Hardware & Cost", "Expensive proprietary servers ($10k–14k/TB)", "Commodity nodes (~$4,000/TB)"],
          ["Fault Tolerance", "Expensive clustering/failover", "Built-in 3× replication & task retry"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw all 3 figures (Core+Ecosystem, Master–Slave, and Why Hadoop 5-spoke diagram) + mention the $4,000/TB vs $10k–14k/TB stat.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q2",
    module: 2,
    topic: "HDFS Shell Commands (ls, mkdir, put/get, cat, rm)",
    question: "Give the HDFS commands to: (i) list directories and files at the root of HDFS, (ii) create a directory (say sample), (iii) copy a file from local file system to HDFS / from HDFS to local, (iv) display the contents of an HDFS file on console, (v) remove a directory from HDFS.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.3b"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.3b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q3b & Dec 2025/Jan 2026 Q3b! 2 marks per exact command + explanation.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "5–6",
      sectionLabel: "Q2 · HDFS Shell Commands",
    },
    crashFormula: "All HDFS shell commands start with: hadoop fs (or hdfs dfs)",
    crashBullets: [
      "How VTU will mark this: L3 \"apply\" question: 2 marks per command. Write the exact command, then explain each part (hadoop fs, the option, source, destination). The June paper asks local→HDFS, the Dec paper asks HDFS→local – write both to be safe.",
      "All HDFS shell commands start with hadoop fs (or the equivalent hdfs dfs), which is the interface to interact with the Hadoop file system.",
      "(i) List the directories and files at the root of HDFS:\nhadoop fs -ls /\n• -ls lists files and directories in the given path; / is the HDFS root directory.\n• To list everything recursively (all sub-directories): hadoop fs -ls -R /",
      "(ii) Create a directory (sample) in HDFS:\nhadoop fs -mkdir /sample\n• -mkdir creates a new directory; /sample is the directory path to be created under the root. Used to organise data and prepare directories for Hadoop jobs.",
      "(iii-a) Copy a file from the local file system to HDFS [June/July 2026]:\nhadoop fs -put /root/sample/test.txt /sample/test.txt   (or)   hadoop fs -copyFromLocal /root/sample/test.txt /sample/testsample.txt\n• -put / -copyFromLocal copies a local file into HDFS. First path = source on local file system, second path = destination in HDFS. Use: uploading data, logs, CSVs to HDFS.",
      "(iii-b) Copy a file from HDFS to the local file system [Dec 2025/Jan 2026]:\nhadoop fs -get /sample/test.txt /root/sample/testsample.txt   (or)   hadoop fs -copyToLocal /sample/test.txt /root/sample/testsample1.txt\n• -get / -copyToLocal downloads a file from HDFS (source) to local file system (destination). Use: retrieving processed results, backup.",
      "(iv) Display the contents of an HDFS file on the console:\nhadoop fs -cat /sample/test.txt\n• -cat prints the contents of the HDFS file /sample/test.txt on the terminal.",
      "(v) Remove a directory from HDFS:\nhadoop fs -rm -r /sample1\n• -rm removes files; -r deletes the directory and all its contents recursively; /sample1 is the target directory.",
      "Extra (from the notes) – copy within HDFS: hadoop fs -cp /sample/test.txt /sample1/",
    ],
    pdfCode: `(i)   hadoop fs -ls /                      # list root (use -ls -R / for recursive)
(ii)  hadoop fs -mkdir /sample             # create /sample directory
(iii) hadoop fs -put /root/sample/test.txt /sample/test.txt
      hadoop fs -copyFromLocal /root/sample/test.txt /sample/testsample.txt
      hadoop fs -get /sample/test.txt /root/sample/testsample.txt
      hadoop fs -copyToLocal /sample/test.txt /root/sample/testsample1.txt
(iv)  hadoop fs -cat /sample/test.txt      # print file to console
(v)   hadoop fs -rm -r /sample1            # remove directory recursively
Extra: hadoop fs -cp /sample/test.txt /sample1/`,
    pdfTable: {
      headers: ["Operation", "Command"],
      rows: [
        ["List root", "hadoop fs -ls /"],
        ["Make directory", "hadoop fs -mkdir /sample"],
        ["Local → HDFS", "hadoop fs -put | -copyFromLocal"],
        ["HDFS → Local", "hadoop fs -get | -copyToLocal"],
        ["Show file", "hadoop fs -cat /sample/test.txt"],
        ["Remove directory", "hadoop fs -rm -r /sample1"],
      ],
    },
    fullAnswer: {
      definition:
        "The Hadoop File System (FS) shell provides UNIX-like commands prefixed with `hadoop fs` (or `hdfs dfs`) to inspect, upload, download, read, copy, and delete files and directories stored across the distributed HDFS namespace.",
      workingSteps: [
        "1. Listing Root Directory (`hadoop fs -ls /`): Queries the NameNode namespace and prints permissions, replication factor, owner, group, size, timestamp, and path. Add `-R` for recursive traversal.",
        "2. Creating Directories (`hadoop fs -mkdir /sample`): Creates directory metadata in the NameNode's FsImage/EditLog. Use `-p` (`-mkdir -p /a/b`) to create missing parent folders.",
        "3. Uploading Local → HDFS (`-put` / `-copyFromLocal`): Streams local file bytes into 64/128 MB blocks across a pipeline of DataNodes. `-copyFromLocal` strictly enforces a local source.",
        "4. Downloading HDFS → Local (`-get` / `-copyToLocal`): Fetches blocks from nearest DataNodes via FSDataInputStream and reconstructs the file locally.",
        "5. Displaying Contents (`hadoop fs -cat /sample/test.txt`): Streams file contents sequentially to stdout (useful for inspecting small outputs like `part-r-00000`).",
        "6. Deleting Directories (`hadoop fs -rm -r /sample1`): Recursively unlinks directory and all child blocks (moving to Trash if enabled, or permanent delete with `-skipTrash`).",
      ],
      mathOrCode: `hadoop fs -ls /
hadoop fs -mkdir /sample
hadoop fs -put /root/sample/test.txt /sample/test.txt
hadoop fs -get /sample/test.txt /root/sample/testsample.txt
hadoop fs -cat /sample/test.txt
hadoop fs -rm -r /sample1`,
      applicationsAndLimits: [
        "Exam Tip: Always write BOTH `-put`/`-copyFromLocal` AND `-get`/`-copyToLocal` so both J26 and D25 variations are fully covered!",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q3",
    module: 2,
    topic: "HDFS Commands Scenario: /projects/sales-data & report.txt",
    question: "Write the HDFS commands to: (i) create a directory \"projects\" in the HDFS root, (ii) inside /projects create a directory sales-data, (iii) list /projects to verify sales-data was created, (iv) create a file \"report.txt\" with some content, (v) upload report.txt from local system into /projects/sales-data.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.3b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q3b (2 marks per step). Watch step (iv): Linux echo creates the local file first!",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "6–7",
      sectionLabel: "Q3 · HDFS /projects/sales-data Scenario",
    },
    crashBullets: [
      "How VTU will mark this: 2 marks per step. Exact commands in order. For step (iv) the file is created on the local system with a Linux command, then uploaded in (v).",
      "(i) Create \"projects\" inside the HDFS root:\nhadoop fs -mkdir /projects\n• -mkdir creates the directory projects directly under the HDFS root /.",
      "(ii) Inside /projects, create sales-data:\nhadoop fs -mkdir /projects/sales-data\n• The full path is given so the new directory is created inside /projects. (To create parents in one go: hadoop fs -mkdir -p /projects/sales-data.)",
      "(iii) List /projects to verify:\nhadoop fs -ls /projects\n• -ls lists the contents of /projects; the entry /projects/sales-data (type d = directory) confirms it was created.",
      "(iv) Create report.txt with some content (on the local system):\necho \"Q1 sales report: total sales = 1,20,000\" > /root/report.txt\ncat /root/report.txt\n• The Linux echo command writes the text into a new local file report.txt; cat checks the content. (Note: this is a local Linux command, not an HDFS command – the file is created locally first so it can be uploaded in step v.)",
      "(v) Upload report.txt into /projects/sales-data:\nhadoop fs -put /root/report.txt /projects/sales-data/   (or)   hadoop fs -copyFromLocal /root/report.txt /projects/sales-data/report.txt\n• -put / -copyFromLocal copies the local file (source) into the HDFS directory (destination).",
      "Verify: hadoop fs -ls /projects/sales-data  and  hadoop fs -cat /projects/sales-data/report.txt",
    ],
    pdfCode: `(i)   hadoop fs -mkdir /projects
(ii)  hadoop fs -mkdir /projects/sales-data
(iii) hadoop fs -ls /projects
      # Found 1 items
      # drwxr-xr-x - root supergroup 0 2026-06-20 10:15 /projects/sales-data
(iv)  echo "Q1 sales report: total sales = 1,20,000" > /root/report.txt
      cat /root/report.txt
(v)   hadoop fs -put /root/report.txt /projects/sales-data/
      # Verify:
      hadoop fs -ls /projects/sales-data
      hadoop fs -cat /projects/sales-data/report.txt`,
    fullAnswer: {
      definition:
        "This 5-step applied HDFS workflow demonstrates directory creation in the distributed namespace, verification listing, local file creation using Linux shell redirection, and block-level ingestion into HDFS.",
      workingSteps: [
        "1. Step (i) — Create `/projects` (`hadoop fs -mkdir /projects`): Registers top-level directory `/projects` in NameNode metadata.",
        "2. Step (ii) — Create nested `/projects/sales-data` (`hadoop fs -mkdir /projects/sales-data`): Creates child folder under `/projects` (note: `-mkdir -p` creates both in one command).",
        "3. Step (iii) — Verify via Listing (`hadoop fs -ls /projects`): Confirms directory entry `drwxr-xr-x` for `/projects/sales-data`.",
        "4. Step (iv) — Create Local File (`echo \"...\" > /root/report.txt`): Important distinction — HDFS is write-once and files are normally created on local Linux disk via `echo` or `cat >` before ingestion (or via `-touchz` for an empty HDFS file).",
        "5. Step (v) — Upload to HDFS (`hadoop fs -put /root/report.txt /projects/sales-data/`): Contacts NameNode, allocates DataNode pipeline, and writes blocks; verify with `-ls` and `-cat`.",
      ],
      mathOrCode: `hadoop fs -mkdir /projects
hadoop fs -mkdir /projects/sales-data
hadoop fs -ls /projects
echo "Q1 sales report: total sales = 1,20,000" > /root/report.txt
hadoop fs -put /root/report.txt /projects/sales-data/
hadoop fs -cat /projects/sales-data/report.txt`,
      applicationsAndLimits: [
        "Exam Tip: Explicitly point out that step (iv) runs on the local Linux filesystem before step (v) uploads it to HDFS.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q4",
    module: 2,
    topic: "HDFS Architecture (NameNode, DataNodes, Secondary NameNode, FsImage & EditLog)",
    question: "With a neat diagram explain Hadoop Distributed File System architecture.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.3a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q3a. Requires HDFS architecture diagram, Heartbeat diagram, and FsImage + EditLog.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "7–8",
      sectionLabel: "Q4 · HDFS Architecture",
      figureLabel: "HDFS architecture & NameNode–DataNode heartbeat",
      screenshotPath: "/bcs714d-diagrams/m2-p7-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m2-p7-img1.png", figureLabel: "HDFS architecture", pdfPage: "7" },
      { imagePath: "/bcs714d-diagrams/m2-p8-img1.png", figureLabel: "NameNode–DataNode heartbeat", pdfPage: "8" },
    ],
    crashBullets: [
      "How VTU will mark this: Big labelled diagram (Client, NameNode with metadata, DataNodes with replicated blocks) – 3–4 marks. Then key points of HDFS, NameNode, DataNode (heartbeat), Secondary NameNode, block/replication. FsImage + EditLog fetch extra marks.",
      "HDFS is the storage component of Hadoop – a distributed file system modelled after the Google File System, optimised for high throughput on large files. It follows a master–slave architecture with one NameNode and many DataNodes.",
      "Key components:\n1. Client application – talks to HDFS through the Hadoop File System Client to read/write data. It gets block locations from the NameNode and then reads/writes data directly to DataNodes.\n2. NameNode (master) – stores the metadata (file names, file-to-block mapping, block locations); e.g. Sample.txt → Block A, B, C. It assigns blocks to DataNodes but does not store actual data. Manages the file system namespace and operations (read, write, create, delete). Uses rack IDs to identify DataNodes. One NameNode per cluster.\n3. DataNodes (slaves) – actual storage of blocks; many per cluster. Each block is replicated on multiple DataNodes. DataNodes talk to each other during pipelined read/write and send a heartbeat to the NameNode regularly.\n4. Secondary NameNode – takes a snapshot (checkpoint) of HDFS metadata at configured intervals. Needs as much memory as the NameNode, so it runs on a different machine. It can be configured manually to bring up the cluster if the NameNode fails, but does not record real-time changes.",
      "Metadata: FsImage and EditLog:\nThe namespace (block-to-file mapping, file properties) is stored in FsImage. Every change to metadata is recorded in the EditLog (transaction log). At start-up the NameNode reads FsImage and EditLog, applies all EditLog transactions to the in-memory FsImage, writes a new FsImage and truncates the old EditLog.",
      "Heartbeat and fault tolerance:\nIf no heartbeat arrives from a DataNode, the NameNode assumes it has failed and re-replicates its blocks on other DataNodes, so the cluster keeps running.",
      "Key points of HDFS:\n• Block-structured: a file is split into fixed-size blocks (default 64 MB, 128 MB in newer versions) distributed across DataNodes.\n• Default replication factor = 3; replica placement: 1st on the client's node, 2nd on a node in a different rack, 3rd on a different node in the same rack as the 2nd.\n• Re-replicates blocks automatically when nodes fail; works above native file systems (ext3/ext4).\n• Moves computation to where the data is stored (data locality) → high throughput.",
    ],
    fullAnswer: {
      definition:
        "HDFS (modeled on Google File System) is a write-once, read-many distributed filesystem optimized for streaming large files across commodity clusters using a Master–Slave topology: a single metadata-managing NameNode, a checkpointing Secondary NameNode, and multiple block-storing DataNodes.",
      workingSteps: [
        "1. Client Application & Data Locality: Client queries NameNode for block locations, then streams directly from/to the nearest DataNodes (avoiding NameNode data bottlenecks).",
        "2. NameNode (Master) & Metadata (FsImage + EditLog): Holds the entire namespace tree and file-to-block mapping in RAM for fast lookups, persisted via FsImage (snapshot) and EditLog (append-only journal). On startup, NameNode merges EditLog into FsImage and truncates EditLog.",
        "3. DataNodes (Slaves) & Heartbeat Protocol: Store actual 64/128 MB blocks on local ext3/ext4 disks, form write pipelines, and send periodic Heartbeats + BlockReports to NameNode. Missing heartbeats trigger automatic re-replication of under-replicated blocks.",
        "4. Secondary NameNode (Checkpointer): Not a hot standby! Periodically merges NameNode's FsImage + EditLog on a separate high-RAM host so EditLog doesn't grow unbounded and restart stays fast.",
        "5. Rack-Aware 3× Replication Policy: Replica 1 on local client node (or same rack), Replica 2 on a remote rack (survives rack switch failure), Replica 3 on another node in that remote rack (balances bandwidth and durability).",
      ],
      comparisonTable: {
        headers: ["Daemon / File", "Runs On", "Primary Responsibility"],
        rows: [
          ["NameNode", "Master node", "Namespace, block mapping, rack awareness, client RPCs"],
          ["DataNode", "Slave nodes (many)", "Store/serve 64/128 MB blocks, send heartbeats & block reports"],
          ["Secondary NameNode", "Dedicated checkpointer", "Periodic FsImage + EditLog merge"],
          ["FsImage & EditLog", "NameNode local disk", "Persistent snapshot + transaction log of metadata"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw both the HDFS Architecture (Client, NameNode, Secondary NameNode, Rack 1/Rack 2 DataNodes) and the Heartbeat diagram.",
        "Limitation: Not optimized for thousands of tiny files (each file consumes ~150 bytes of NameNode RAM) or low-latency random writes.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q5",
    module: 2,
    topic: "Anatomy of HDFS File Read and File Write",
    question: "Explain the anatomy of HDFS file read and file write (with appropriate figures).",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.4b"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.4a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.3a"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 3,
    priority: "4-of-4",
    whyImportant: "★ REPEATED IN ALL 3 PAPERS (June 2026 Q4b, Dec 2025 Q4a, Make-up Q3a)! Highest-priority Module 2 question.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "8–10",
      sectionLabel: "Q5 · Anatomy of File Read & File Write",
      figureLabel: "Anatomy of file read, Anatomy of file write & Replica pipeline",
      screenshotPath: "/bcs714d-diagrams/m2-p9-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m2-p9-img1.png", figureLabel: "Anatomy of file read", pdfPage: "9" },
      { imagePath: "/bcs714d-diagrams/m2-p9-img2.png", figureLabel: "Anatomy of file write", pdfPage: "9" },
      { imagePath: "/bcs714d-diagrams/m2-p10-img1.png", figureLabel: "Replica pipeline across racks", pdfPage: "10" },
    ],
    crashBullets: [
      "How VTU will mark this: Asked in all three papers. For \"write only\" (June paper, L3) write the write part in full with the figure + replica pipeline. For \"read and write\" give 5 marks each: figure + numbered steps with the method names (open, read, close / create, write, close).",
      "A. Anatomy of file read:\n1. The client opens the file it wants to read by calling open() on the DistributedFileSystem.\n2. DistributedFileSystem contacts the NameNode (RPC) to get the locations of the data blocks. The NameNode returns the addresses of the DataNodes holding the blocks. DistributedFileSystem returns an FSDataInputStream to the client.\n3. The client calls read() on the stream (DFSInputStream), which has the DataNode addresses for the first few blocks and connects to the closest DataNode for the first block.\n4. The client calls read() repeatedly to stream data from the DataNode.\n5. At the end of a block, DFSInputStream closes the connection to that DataNode and finds the best DataNode for the next block, and so on.\n6. When the client finishes reading, it calls close() on the FSDataInputStream.",
      "B. Anatomy of file write:\n1. The client calls create() on DistributedFileSystem to create a file.\n2. DistributedFileSystem makes an RPC call to the NameNode to create a new file. The NameNode checks (e.g. whether the file already exists) and creates the file without any data blocks. DistributedFileSystem returns an FSDataOutputStream to the client.\n3. As the client writes data, DFSOutputStream splits it into packets and puts them in an internal data queue. The DataStreamer consumes this queue and asks the NameNode to allocate new blocks by choosing a list of suitable DataNodes for the replicas. This list forms a pipeline – with replication factor 3 there are three DataNodes.\n4. The DataStreamer streams packets to the first DataNode, which stores each packet and forwards it to the second; the second stores and forwards to the third.\n5. DFSOutputStream also keeps an ack queue of packets waiting for acknowledgement. A packet is removed from the ack queue only when all DataNodes in the pipeline have acknowledged it.\n6. When the client finishes writing it calls close() on the stream.\n7. close() flushes the remaining packets to the pipeline, waits for acknowledgements and then tells the NameNode that the file is complete.",
      "Replica placement used in the write pipeline: First replica on the same node as the client, second on a node in a different rack, third on the same rack as the second but a different node. Once locations are set, the pipeline is built. This gives good reliability.",
    ],
    fullAnswer: {
      definition:
        "HDFS file read and write operations separate metadata control (via RPCs to NameNode) from high-bandwidth data streaming (directly between Client JVM and DataNodes using `FSDataInputStream` and `FSDataOutputStream` pipelines).",
      workingSteps: [
        "1. File Read Step-by-Step (6 Steps):\n• Step 1: Client invokes `open()` on `DistributedFileSystem`.\n• Step 2: `DistributedFileSystem` makes an RPC to NameNode to obtain sorted DataNode addresses (closest by network topology/rack distance) for the first few blocks, returning `FSDataInputStream` wrapping `DFSInputStream`.\n• Step 3–4: Client repeatedly calls `read()`, streaming bytes directly from the nearest DataNode.\n• Step 5: Upon block EOF, `DFSInputStream` closes the current DataNode socket, fetches next block locations (if needed), and connects to the best DataNode for the next block; if a DataNode fails mid-read, it transparently switches to another replica.\n• Step 6: Client calls `close()` on `FSDataInputStream`.",
        "2. File Write Step-by-Step (7 Steps + Pipeline):\n• Step 1–2: Client calls `create()` → NameNode checks file existence & permissions, creates zero-block namespace entry, and returns `FSDataOutputStream` wrapping `DFSOutputStream`.\n• Step 3: `DFSOutputStream` chunks data into 64 KB packets inside an internal **data queue**; `DataStreamer` asks NameNode to allocate a block and 3 DataNode targets forming a write pipeline.\n• Step 4: `DataStreamer` pushes packets to DataNode 1 → DataNode 1 writes locally & forwards to DataNode 2 → DataNode 2 writes & forwards to DataNode 3.\n• Step 5: Sent packets sit in an **ack queue** until ACKs ripple back (`DN3 → DN2 → DN1 → Client`), guaranteeing durability.\n• Step 6–7: `close()` flushes remaining packets, awaits all ACKs, and signals NameNode that the file write is complete.",
        "3. Rack-Aware Replica Placement Policy:\n• Replica 1: Same node as client (or random node if client is outside cluster).\n• Replica 2: Different rack (protects against entire rack power/switch failure).\n• Replica 3: Different node on the same remote rack as Replica 2 (minimizes cross-rack traffic while keeping node redundancy).",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always label exact API classes (`DistributedFileSystem`, `FSDataInputStream`, `FSDataOutputStream`, `DataStreamer`, `ack queue`) on your diagrams and numbered steps.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q6",
    module: 2,
    topic: "YARN Architecture & Daemons",
    question: "Describe the daemons that are part of YARN architecture. / With a neat diagram, demonstrate YARN architecture.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.4a"], marks: 10 },
      { exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.4b"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q4a & Dec 2025/Jan 2026 Q4b! Covers Hadoop 1 vs 2, all YARN daemons, and 8 working steps.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "10–12",
      sectionLabel: "Q6 · YARN Architecture & Daemons",
      figureLabel: "Hadoop 2 YARN & YARN architecture",
      screenshotPath: "/bcs714d-diagrams/m2-p11-img2.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m2-p11-img1.png", figureLabel: "Hadoop 2 – YARN takes Hadoop beyond batch", pdfPage: "11" },
      { imagePath: "/bcs714d-diagrams/m2-p11-img2.png", figureLabel: "YARN architecture", pdfPage: "11" },
    ],
    crashBullets: [
      "How VTU will mark this: Same content, two wordings. Start with why YARN (Hadoop 1.0 limits). Daemons: ResourceManager (Scheduler + ApplicationsManager), NodeManager, ApplicationMaster + Container. For the \"demonstrate\" version, the diagram + 8 numbered steps carry most marks.",
      "Why YARN?: In Hadoop 1.0, MapReduce did both cluster resource management and data processing (JobTracker/TaskTracker). Limitations: single NameNode, batch-only processing, not suitable for interactive analysis, ML or graph algorithms, and poor resource utilisation (map slots full while reduce slots are empty). YARN (Hadoop 2.x) is a general processing platform – not limited to MapReduce – so batch, interactive, online, streaming and graph applications can share common resource management.\nFundamental idea: split the JobTracker's two responsibilities – resource management and job scheduling/monitoring – into separate daemons.",
      "YARN daemons:\n1. Global ResourceManager – distributes resources among all applications in the system. Two components:\n  (a) Scheduler – pluggable; decides allocation of resources to running applications. It is a pure scheduler – it does NOT monitor or track application status.\n  (b) ApplicationsManager – accepts job submissions, negotiates the first container for the application-specific ApplicationMaster, and restarts the ApplicationMaster if it fails.\n2. NodeManager – per-machine slave daemon. Launches application containers, monitors their resource usage (memory, CPU, disk, network) and reports it to the ResourceManager.\n3. Per-application ApplicationMaster – application-specific; negotiates the required resources from the ResourceManager and works with NodeManagers to execute and monitor the tasks.",
      "Basic concepts: Application – a job submitted to the framework (e.g. a MapReduce job). Container – the basic unit of allocation; fine-grained resources (e.g. container_0 = 2 GB, 1 CPU; container_1 = 1 GB, 6 CPU). Containers replace the fixed map/reduce slots.",
      "YARN architecture – working (8 steps):\n1. A client program submits the application, including the specification to launch the application-specific ApplicationMaster.\n2. The ResourceManager launches the ApplicationMaster by assigning it a container.\n3. On boot-up the ApplicationMaster registers with the ResourceManager, so the client can query the ResourceManager for details.\n4. The ApplicationMaster negotiates resource containers through the resource-request protocol.\n5. On successful allocation, the ApplicationMaster launches the container by giving the container launch specification to the NodeManager.\n6. The NodeManager executes the application code and reports progress and status to the ApplicationMaster.\n7. During execution the client communicates directly with the ApplicationMaster for status and progress.\n8. When the application completes, the ApplicationMaster deregisters from the ResourceManager and shuts down, freeing its container.",
    ],
    fullAnswer: {
      definition:
        "YARN (Yet Another Resource Negotiator), introduced in Hadoop 2.x, decouples cluster resource management from per-application job scheduling/monitoring by splitting the Hadoop 1.0 JobTracker into a global ResourceManager, per-node NodeManagers, per-application ApplicationMasters, and flexible Containers.",
      workingSteps: [
        "1. Why YARN Replaced Hadoop 1.0 JobTracker:\n• Hadoop 1.0 suffered from JobTracker scalability bottlenecks, fixed map/reduce slot fragmentation (idle reduce slots couldn't run map tasks), and batch-only MapReduce coupling.\n• YARN turns Hadoop into a multi-tenant OS supporting MapReduce, Spark, Tez, Giraph, and Storm simultaneously.",
        "2. Core Daemons & Concepts:\n• ResourceManager (Master): Houses (a) Scheduler (pure capacity/fair allocation without job monitoring) and (b) ApplicationsManager (accepts submissions, allocates initial ApplicationMaster container, restarts failed AMs).\n• NodeManager (Slave, per machine): Launches containers, enforces CPU/RAM/disk/network isolation, and sends node health to RM.\n• ApplicationMaster (Per-job): Negotiates containers from RM, coordinates task execution with NodeManagers, handles task failures.\n• Container: Dynamic resource lease (e.g., 2 GB RAM + 1 vCPU) replacing rigid slots.",
        "3. End-to-End 8-Step Execution Flow: Client submits app → RM starts AM in Container 0 → AM registers with RM → AM negotiates worker containers → AM sends Container Launch Context (CLC) to NodeManagers → NodeManagers run tasks & report to AM → Client polls AM for progress → AM deregisters and frees containers on completion.",
      ],
      comparisonTable: {
        headers: ["Hadoop 1.0", "Hadoop 2.x (YARN)"],
        rows: [
          ["Single JobTracker (resource + job tracking)", "ResourceManager + per-job ApplicationMaster"],
          ["Fixed Map Slots & Reduce Slots", "Dynamic fine-grained Containers (RAM + CPU)"],
          ["Batch MapReduce only", "Batch, Interactive (Impala/Tez), Streaming, Graph, ML (Spark)"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw both the YARN daemon/container diagram and trace all 8 numbered arrows clearly.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q7",
    module: 2,
    topic: "Chores of Mapper, Combiner, Partitioner and Reducer (Word Count)",
    question: "Explain the chores of Mapper, Combiner, Partitioner and Reducer with an appropriate example.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.4a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q4a. Includes the full word-count trace, custom partitioner Java code, and flow diagram.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "12–13",
      sectionLabel: "Q7 · Mapper, Combiner, Partitioner & Reducer",
      figureLabel: "Chores of Mapper, Combiner, Partitioner and Reducer (word count)",
      screenshotPath: "/bcs714d-diagrams/m2-p12-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m2-p12-img1.png", figureLabel: "Chores of Mapper, Combiner, Partitioner and Reducer (word count)", pdfPage: "12" },
    ],
    crashFormula: "Map Task: RecordReader → Mapper → Combiner → Partitioner | Reduce Task: Shuffle → Sort → Reducer → OutputFormat",
    crashBullets: [
      "How VTU will mark this: Explain each of the four with its phases (RecordReader/Map; Shuffle-Sort/Reduce/OutputFormat), then trace the word-count example through all four. The flow diagram is strongly expected.",
      "In MapReduce a job is split into map tasks and reduce tasks that run in parallel on the cluster. A map task has the phases RecordReader → Mapper → Combiner → Partitioner; a reduce task has Shuffle → Sort → Reducer → Output Format.",
      "1. Mapper: Maps input key-value pairs to a set of intermediate key-value pairs.\n• RecordReader – converts the byte-oriented view of an InputSplit into a record-oriented view; the key is usually positional information and the value is the record.\n• Map – works on each key-value pair from the RecordReader and emits zero or more intermediate pairs. Word count: emits (word, 1) for every word.",
      "2. Combiner: Optional \"local reducer\". Applies a user-specified aggregate function to the output of one mapper only, before data leaves the machine. Saves network bandwidth and disk space. Usually the reducer class is set as the combiner: job.setCombinerClass(WordCounterRed.class);. Its output is still intermediate data passed to the reducer.",
      "3. Partitioner: Takes the intermediate pairs from the mapper, splits them into shards and decides which reducer gets each shard. Keys with the same value go to the same reducer. Number of partitions = number of reducers. Default is the hash partitioner; custom partitioners can be written. Partitioned data is written to the local disk and pulled by the reducers.",
      "4. Reducer: Reduces a set of intermediate values sharing a key to a smaller set.\n• Shuffle and sort – downloads partitioner outputs to the reducer's machine and sorts them by key, so values for one key are grouped together.\n• Reduce – processes one group at a time, iterating over all values of a key (aggregation, filtering, combining).\n• Output format – writes key-value pairs separated by a tab (default) to a file using a RecordWriter (e.g. part-r-00000).",
    ],
    pdfCode: `Input: "Welcome to Hadoop Session / Introduction to Hadoop / Introducing Hive / Hive Session / Pig Session"

public class WordCountPartitioner extends Partitioner<Text, IntWritable> {
  public int getPartition(Text key, IntWritable value, int numPartitions) {
    char alphabet = key.toString().toUpperCase().charAt(0);
    int partitionNumber = 0;
    switch (alphabet) {
      case 'A': partitionNumber = 1; break;
      ...
      case 'Z': partitionNumber = 26; break;
      default:  partitionNumber = 0;          // non-alphabet words
    }
    return partitionNumber;
  }
}
// Driver
job.setNumReduceTasks(27);
job.setPartitionerClass(WordCountPartitioner.class);
job.setCombinerClass(WordCounterRed.class);`,
    pdfTable: {
      headers: ["Phase", "Output"],
      rows: [
        ["Mapper", "(Welcome,1) (to,1) (Hadoop,1) (Session,1) (Introduction,1) (to,1) (Hadoop,1) (Introducing,1) (Hive,1) (Hive,1) (Session,1) (Pig,1) (Session,1)"],
        ["Combiner (local sum)", "(Hadoop,2) (Session,3) (Hive,2) (to,2) (Pig,1) (Introduction,1) (Introducing,1) (Welcome,1)"],
        ["Partitioner (by first letter, 27 reducers)", "H → partition 8, I → 9, P → 16, S → 19, T → 20, W → 23"],
        ["Reducer output", "part-r-00008: Hadoop 2, Hive 2 · part-r-00009: Introducing 1, Introduction 1 · part-r-00016: Pig 1 · part-r-00019: Session 3 · part-r-00020: to 2 · part-r-00023: Welcome 1"],
      ],
    },
    fullAnswer: {
      definition:
        "A Hadoop MapReduce job executes through four coordinated logical roles: Mapper (record parsing & map emission), Combiner (optional map-side local aggregation), Partitioner (sharding keys to target reducers), and Reducer (shuffle, sort, reduce & output writing).",
      workingSteps: [
        "1. Mapper (`RecordReader` + `map()`): `InputFormat` defines `InputSplit`s; `RecordReader` translates byte offsets into `(LongWritable offset, Text line)` pairs. `map()` splits text and emits `(word, 1)` intermediate pairs.",
        "2. Combiner (Mini/Local Reducer): Runs on each mapper node's output buffer before network shuffle. For associative/commutative functions (like `sum` or `max` — NOT `average` directly!), it collapses `(Hadoop, 1), (Hadoop, 1)` into `(Hadoop, 2)`, slashing network transfer and disk spill.",
        "3. Partitioner (`getPartition(key, value, numPartitions)`): Guarantees all records with the same key land on the exact same reducer. Default `HashPartitioner` uses `(key.hashCode() & Integer.MAX_VALUE) % numReducers`; custom partitioners (like A–Z alphabet bucketing across 27 reducers) organize outputs deterministically.",
        "4. Reducer (Shuffle → Sort → Reduce → OutputFormat): Reducers HTTP-pull their assigned partitions from all mappers (Shuffle), merge-sort them by key to group values `(Hadoop, [2, ...])` (Sort), execute `reduce()` to emit final `(Hadoop, 2)`, and persist `part-r-00008` in HDFS via `RecordWriter`.",
      ],
      mathOrCode: `// Word Count Trace:
// Input: "Welcome to Hadoop Session / Introduction to Hadoop / Introducing Hive / Hive Session / Pig Session"
// Mapper: (Welcome,1) (to,1) (Hadoop,1) (Session,1) ...
// Combiner: (Hadoop,2) (Session,3) (Hive,2) (to,2) ...
// Partitioner (27 reducers by first letter): H->8, I->9, P->16, S->19, T->20, W->23
// Reducer Output: part-r-00008 -> Hadoop 2, Hive 2`,
      applicationsAndLimits: [
        "Exam Tip: Draw the InputSplit → Mapper → Combiner → Partitioner → Shuffle & Sort → Reducer flow diagram and trace the exact 5-line Word Count example.",
      ],
    },
  },
  {
    id: "BCS714D-M2-Q8",
    module: 2,
    topic: "MapReduce Program to Sort Data by Student Name",
    question: "Implement a MapReduce program to sort data by student name.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.4b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q4b (L5 program). Tests complete Mapper, Reducer, Driver, input/output & run command.",
    textbookSource: {
      pdfName: "BCS714D_Module2_Answers.pdf",
      pdfPage: "14–15",
      sectionLabel: "Q8 · MapReduce Student Name Sort Program",
    },
    crashFormula: "Mapper emits (Name, \"ID,Score\") → Shuffle & Sort sorts keys alphabetically → Reducer emits (NullWritable, \"Name,ID,Score\")",
    crashBullets: [
      "How VTU will mark this: L5 question – full program is expected: Mapper (key = name), Reducer, Driver, input, output and the run command. Explain that sorting happens automatically in the shuffle-and-sort phase because name is the key.",
      "Objective: sort student records by name. Idea: the mapper emits the student name as the key. The MapReduce framework automatically sorts keys during shuffle and sort, so the reducer receives names in alphabetical order and simply writes them out.",
      "Explanation:\n• Mapper splits each line on \",\" and emits (Name, \"ID,Score\") – e.g. (John, \"1001,45\").\n• Shuffle and sort – the framework sorts all intermediate keys (names) alphabetically and groups values per key.\n• Reducer writes each record as \"Name,ID,Score\"; NullWritable is used as the output key so only the text line is written.\n• Driver sets the job name, jar, mapper, reducer, key/value classes and input/output paths.",
    ],
    pdfCode: `Input (student.csv):
1001,John,45
1002,Jack,39
1003,Alex,44
1004,Smith,38
1005,Bob,33

import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.LongWritable;
import org.apache.hadoop.io.NullWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class SortStudNames {
  // Mapper: key = Name, value = "ID,Score"
  public static class SortMapper extends Mapper<LongWritable, Text, Text, Text> {
    protected void map(LongWritable key, Text value, Context context)
        throws IOException, InterruptedException {
      String[] token = value.toString().split(",");
      context.write(new Text(token[1]), new Text(token[0] + "," + token[2]));
    }
  }
  // Reducer: keys arrive sorted; write "Name,ID,Score"
  public static class SortReducer extends Reducer<Text, Text, NullWritable, Text> {
    public void reduce(Text key, Iterable<Text> values, Context context)
        throws IOException, InterruptedException {
      for (Text details : values) {
        context.write(NullWritable.get(),
                      new Text(key.toString() + "," + details.toString()));
      }
    }
  }
  // Driver
  public static void main(String[] args) throws Exception {
    Configuration conf = new Configuration();
    Job job = Job.getInstance(conf, "Sort Students by Name");
    job.setJarByClass(SortStudNames.class);
    job.setMapperClass(SortMapper.class);
    job.setReducerClass(SortReducer.class);
    job.setMapOutputKeyClass(Text.class);
    job.setMapOutputValueClass(Text.class);
    job.setOutputKeyClass(NullWritable.class);
    job.setOutputValueClass(Text.class);
    FileInputFormat.addInputPath(job, new Path(args[0]));
    FileOutputFormat.setOutputPath(job, new Path(args[1]));
    System.exit(job.waitForCompletion(true) ? 0 : 1);
  }
}

Run and output:
hadoop jar StudentSort.jar SortStudNames /mapreduce/student.csv /mapreduce/output
hdfs dfs -cat /mapreduce/output/part-r-00000
Alex,1003,44
Bob,1005,33
Jack,1002,39
John,1001,45
Smith,1004,38`,
    fullAnswer: {
      definition:
        "MapReduce provides built-in lexicographical sorting on intermediate keys during the Shuffle-and-Sort phase. By emitting the Student Name (`token[1]`) as the Mapper output key, the framework guarantees the Reducer receives all student records sorted alphabetically by name.",
      workingSteps: [
        "1. Input Parsing in `SortMapper` (`Mapper<LongWritable, Text, Text, Text>`): Each CSV line `1001,John,45` is split on `,`; `token[1]` (`John`) becomes the intermediate `Text` key and `token[0] + \",\" + token[2]` (`1001,45`) becomes the intermediate value.",
        "2. Automatic Shuffle-and-Sort: Before invoking `reduce()`, Hadoop sorts every intermediate `Text` key using `Text.Comparator` (UTF-8 lexicographical order: `Alex`, `Bob`, `Jack`, `John`, `Smith`) and groups duplicate names into an `Iterable<Text>`.",
        "3. `SortReducer` (`Reducer<Text, Text, NullWritable, Text>`): Iterates over `values` (so duplicate student names are never lost!) and emits `NullWritable.get()` as key so Hadoop omits any extra tab prefix, writing clean CSV lines `Alex,1003,44`.",
        "4. Driver Configuration (`main`): Notice `setMapOutputKeyClass(Text.class)` and `setMapOutputValueClass(Text.class)` differ from `setOutputKeyClass(NullWritable.class)` — explicitly declaring both prevents type-mismatch runtime exceptions.",
      ],
      mathOrCode: `hadoop jar StudentSort.jar SortStudNames /mapreduce/student.csv /mapreduce/output
hdfs dfs -cat /mapreduce/output/part-r-00000
# Output:
# Alex,1003,44
# Bob,1005,33
# Jack,1002,39
# John,1001,45
# Smith,1004,38`,
      applicationsAndLimits: [
        "Exam Tip: Explicitly state WHY sorting happens without writing a custom comparator — Hadoop automatically sorts keys during Shuffle & Sort — and use a single reducer (default 1) for global total order.",
      ],
    },
  },
];
