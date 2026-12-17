import { ExamPaper } from "@/types/study";

export const BCS714D_PAPERS: ExamPaper[] = [
  {
    id: "bcs714d-j26",
    title: "VTU BCS714D — June / July 2026",
    scheme: "2022 Scheme (CBCS)",
    dateLabel: "June / July 2026",
    sourceNote: "Reconstructed from BCS714D_Module1..5_Answers.pdf (J26 paper question mapping).",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "What are the characteristics of data? Define big data and explain the evolution of big data.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q1" },
          { part: "b", prompt: "Explain the techniques for dealing with unstructured data.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q2" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain CAP Theorem. List the advantages of NoSQL.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q3" },
          { part: "b", prompt: "Examine the growth of analytics and compare Analytics 1.0, 2.0 and 3.0.", marks: 10, bloom: "L4", co: "CO1", linkedQuestionId: "BCS714D-M1-Q4" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain Hadoop components. Why is Hadoop a popular technology?", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q1" },
          { part: "b", prompt: "Give the HDFS commands to: (i) list directories/files at root, (ii) create directory sample, (iii) copy local file to HDFS, (iv) display HDFS file contents, (v) remove a directory.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BCS714D-M2-Q2" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Describe the daemons that are part of YARN architecture.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q6" },
          { part: "b", prompt: "Explain the anatomy of HDFS file write (with appropriate figures).", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BCS714D-M2-Q5" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "What is MongoDB? Explain creating/generating a unique key: (i) Database (ii) Collection (iii) Document.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BCS714D-M3-Q1" },
          { part: "b", prompt: "Examine MongoDB import and MongoDB export commands.", marks: 10, bloom: "L4", co: "CO3", linkedQuestionId: "BCS714D-M3-Q2" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the process of replication and sharding in MongoDB.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BCS714D-M3-Q3" },
          { part: "b", prompt: "Compare how insert, delete and update statements are written in RDBMS and MongoDB.", marks: 10, bloom: "L4", co: "CO3", linkedQuestionId: "BCS714D-M3-Q4" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain different Hive file formats.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q1" },
          { part: "b", prompt: "Identify and explain Hive features and Hive data units.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q2" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Pig? What are its features? Explain Pig philosophy.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q3" },
          { part: "b", prompt: "Demonstrate relational operators in Pig with examples: FILTER, FOREACH, GROUP BY.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BCS714D-M4-Q4" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the features of Spark.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q1" },
          { part: "b", prompt: "Discuss Spark software stack.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q2" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Define Web Data. What are the features of Web Data?", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q3" },
          { part: "b", prompt: "Discuss text mining challenges.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q5" },
        ],
      },
    ],
  },
  {
    id: "bcs714d-d25",
    title: "VTU BCS714D — Dec 2025 / Jan 2026",
    scheme: "2022 Scheme (CBCS)",
    dateLabel: "Dec 2025 / Jan 2026",
    sourceNote: "Reconstructed from BCS714D_Module1..5_Answers.pdf (D25 paper question mapping).",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Define Big Data Analytics. Explain the classification of analytics.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q5" },
          { part: "b", prompt: "List and explain the terminologies used in Big Data environments.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q6" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain Hadoop ecosystem with a neat diagram.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q7" },
          { part: "b", prompt: "What is NoSQL? Explain the different types of NoSQL databases with an example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q8" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "With a neat diagram explain Hadoop Distributed File System architecture.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q4" },
          { part: "b", prompt: "Give HDFS commands to: (i) list root, (ii) create directory sample, (iii) copy file HDFS to local, (iv) display HDFS file, (v) remove directory.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BCS714D-M2-Q2" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the anatomy of HDFS file read and file write (with appropriate figures).", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q5" },
          { part: "b", prompt: "With a neat diagram, demonstrate YARN architecture.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q6" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "What is MongoDB? Explain creation of database, dropping of database and data types of MongoDB.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BCS714D-M3-Q5" },
          { part: "b", prompt: "Write MongoDB commands to: count documents, limit 3 Grade VII, sort asc StudName, skip 2, sort desc StudName.", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BCS714D-M3-Q6" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Demonstrate: (i) Aggregate function with examples (ii) MapReduce function in MongoDB with examples.", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BCS714D-M3-Q7" },
          { part: "b", prompt: "Demonstrate with examples: (i) save() (ii) find() (iii) update() (iv) insert().", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BCS714D-M3-Q8" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Hive? Explain Hive architecture with a neat diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q5" },
          { part: "b", prompt: "Explain bucketing with an example.", marks: 5, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q6" },
          { part: "c", prompt: "What is Pig? What are its key features?", marks: 5, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q3" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the anatomy of Pig, Pig philosophy and execution modes of Pig.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q7" },
          { part: "b", prompt: "Explain any five relational operators of Pig with an example.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BCS714D-M4-Q4" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the five-layer architecture for running applications using Spark stack.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q2" },
          { part: "b", prompt: "Explain the main features of Spark with a neat diagram.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q1" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Define text mining. With a neat diagram explain the text mining process.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q4" },
          { part: "b", prompt: "With a neat diagram, explain the three phases of web usage mining.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q6" },
        ],
      },
    ],
  },
  {
    id: "bcs714d-m26",
    title: "VTU BCS714D — June / July 2026 (Make-up)",
    scheme: "2022 Scheme (CBCS)",
    dateLabel: "June / July 2026 (Make-up)",
    sourceNote: "Reconstructed from BCS714D_Module1..5_Answers.pdf (M26 make-up paper mapping).",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the classification of digital data with appropriate examples.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q9" },
          { part: "b", prompt: "Define Big Data. Explain the challenges of Big Data.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q10" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Define Big Data Analytics. Explain the classification of analytics.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q5" },
          { part: "b", prompt: "What is NoSQL? Explain the different types of NoSQL databases with an example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BCS714D-M1-Q8" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the anatomy of HDFS file read and file write (with appropriate figures).", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BCS714D-M2-Q5" },
          { part: "b", prompt: "Write HDFS commands for /projects, sales-data, ls /projects, create report.txt, and upload into /projects/sales-data.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BCS714D-M2-Q3" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the chores of Mapper, Combiner, Partitioner and Reducer with an appropriate example.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BCS714D-M2-Q7" },
          { part: "b", prompt: "Implement a MapReduce program to sort data by student name.", marks: 10, bloom: "L5", co: "CO2", linkedQuestionId: "BCS714D-M2-Q8" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Define MongoDB. Explain the need of MongoDB.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BCS714D-M3-Q9" },
          { part: "b", prompt: "Write MongoDB commands with syntax: Create DB, Drop DB, Create collection, Insert document, Drop collection.", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BCS714D-M3-Q10" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the process of replication and sharding in MongoDB.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BCS714D-M3-Q3" },
          { part: "b", prompt: "Implement MongoDB commands for Aryan David, projection StudName+Grade, Grade=VII, Hobbies chess/skating, Grade!=VII.", marks: 10, bloom: "L3", co: "CO3", linkedQuestionId: "BCS714D-M3-Q11" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Hive? Explain Hive architecture with a neat diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q5" },
          { part: "b", prompt: "Explain any five HIVE commands with syntax and example.", marks: 10, bloom: "L3", co: "CO4", linkedQuestionId: "BCS714D-M4-Q8" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain PIG ETL processing with a neat diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q9" },
          { part: "b", prompt: "Explain the anatomy of Pig.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BCS714D-M4-Q7" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain phases in the text mining process.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q4" },
          { part: "b", prompt: "Explain the Naive Bayes classifier with an example.", marks: 10, bloom: "L3", co: "CO5", linkedQuestionId: "BCS714D-M5-Q7" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the Web Mining Taxonomy.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q8" },
          { part: "b", prompt: "Explain different phases of web usage mining.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BCS714D-M5-Q6" },
        ],
      },
    ],
  },
];
