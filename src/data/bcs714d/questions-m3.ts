import { QuestionItem } from "@/types/study";

export const BCS714D_M3_QUESTIONS: QuestionItem[] = [
  {
    id: "BCS714D-M3-Q1",
    module: 3,
    topic: "MongoDB Unique Key (_id), Database, Collection & Document",
    question: "What is MongoDB? Explain the following with regard to MongoDB – creating or generating a unique key: (i) Database (ii) Collection (iii) Document.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.5a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q5a. Tests JSON/BSON, _id ObjectId, Database, Collection, Document & RDBMS mapping.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "3–4",
      sectionLabel: "Q1 · MongoDB, Unique Key _id, DB/Collection/Doc",
      figureLabel: "A collection “students” with three documents",
      screenshotPath: "/bcs714d-diagrams/m3-p4-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m3-p4-img1.png", figureLabel: "A collection “students” with three documents", pdfPage: "4" },
    ],
    crashBullets: [
      "How VTU will mark this: Definition + JSON/BSON (2 M), unique key _id (2 M), then database, collection, document – 2 M each – with the \"students\" collection diagram and a sample insert.",
      "MongoDB is a cross-platform, open-source, non-relational, distributed, NoSQL, document-oriented data store. Data is stored as JSON-like documents (internally BSON – Binary JSON) inside collections, instead of rows inside tables.",
      "Why JSON/BSON: CSV is flat and cannot hold repeating values (multiple phone numbers/emails); XML is verbose and needs schemas. JSON is lightweight, extensible and handles arrays naturally. MongoDB uses BSON – an open binary standard that usually takes less space and converts quickly into a programming language's native data structures.",
      "Creating or generating a unique key:\n• Each JSON document must have a unique identifier – the _id key.\n• It is similar to the primary key in relational databases and helps search documents by this identifier.\n• An index is automatically built on _id.\n• You can either supply unique values yourself or let the mongo shell generate them. A generated value is a 12-byte ObjectId (timestamp, machine ID, process ID, counter), e.g. ObjectId(\"507f1f77bcf86cd799439011\").",
      "(i) Database: A database is a collection of collections – a container for collections. It is created the first time a collection refers to it, or on demand (use myDB). Each database gets its own set of files on the file system, and a single MongoDB server can house several databases.",
      "(ii) Collection: A collection is analogous to a table in an RDBMS. It is created on demand – the first time you save a document that references it. A collection exists within a single database and holds several documents. It does not enforce a schema: documents in a collection can have different fields, and even the order of fields can differ.",
      "(iii) Document: A document is analogous to a row/record/tuple. It has a dynamic schema – documents in the same collection need not have the same set of fields/key-value pairs.",
    ],
    pdfCode: `db.Students.insert({_id:1, StudName:"Michelle Jacintha", Grade:"VII"})   // user-given _id
db.Students.insert({StudName:"Vamsi Bapat", Grade:"VII"})                // _id auto-generated

// Collection "students" with three documents (different fields allowed):
db.students.insert({RollNo:101, Age:19, ContactNo:"0123456789"})
db.students.insert({RollNo:102, Age:18, ContactNo:"0123456789", EmailID:"Sample@abc.com"})
db.students.insert({RollNo:103, Age:19, ContactNo:"0123456789", EmailID:"Sample@abc.com"})`,
    pdfTable: {
      headers: ["RDBMS", "MongoDB"],
      rows: [
        ["Database", "Database"],
        ["Table", "Collection"],
        ["Row", "Document"],
        ["Column", "Field"],
        ["Primary key", "_id field"],
      ],
    },
    fullAnswer: {
      definition:
        "MongoDB is a cross-platform, open-source, non-relational, distributed NoSQL document database storing JSON-like documents serialized internally as Binary JSON (BSON) inside schema-flexible collections.",
      workingSteps: [
        "1. Why JSON / BSON Beats CSV & XML:\n• CSV fails on multi-valued attributes (arrays of phone numbers/emails) and complex joins. XML is heavyweight and verbose.\n• JSON naturally models nested sub-documents and arrays; BSON extends JSON with binary types (Date, ObjectId, BinData, Decimal128) for fast traversal and native language mapping.",
        "2. Unique Key `_id` & 12-Byte ObjectId Anatomy:\n• Every document mandates an immutable `_id` field (automatically indexed by MongoDB, analogous to an RDBMS primary key).\n• Users may supply custom unique `_id` values (`_id: 1`) or omit `_id` so MongoDB generates a globally unique 12-byte `ObjectId` composed of: 4-byte timestamp + 3-byte machine ID + 2-byte process ID + 3-byte incrementing counter.",
        "3. Hierarchy — Database → Collection → Document:\n• Database: Logical container of collections with dedicated OS files; lazily created when the first document is inserted after `use myDB`.\n• Collection: Analogous to an RDBMS table, created on demand with no rigid schema — sibling documents can hold different fields.\n• Document: Analogous to a row/tuple; key-value BSON map supporting dynamic schemas.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 3-document `students` collection diagram (`RollNo: 101` without `EmailID`, `102/103` with `EmailID`) and include the RDBMS↔MongoDB 5-row mapping table.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q2",
    module: 3,
    topic: "MongoDB Import (mongoimport) & Export (mongoexport) Commands",
    question: "Examine MongoDB import and MongoDB export commands.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.5b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q5b (L4, 5 + 5 marks). Requires CLI syntax, option meanings, sample files & output messages.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "4–5",
      sectionLabel: "Q2 · mongoimport & mongoexport",
    },
    crashFormula: "Run at OS command prompt (NOT inside mongo shell): mongoimport / mongoexport",
    crashBullets: [
      "How VTU will mark this: L4 – give purpose, full command, meaning of every option, sample input file, output message and the verified result for BOTH commands (5 M each).",
      "mongoimport and mongoexport are run at the command prompt (not inside the mongo shell). They move data between MongoDB and CSV, TSV or JSON files.",
      "A. mongoimport:\n• Purpose: import data into MongoDB from CSV, TSV or JSON files.\n• Options: --db test (Target database), --collection SampleJSON (Target collection), --type csv (Input file type: csv / tsv / json), --headerline (Use first line as field names), --file d:\\sample.txt (Input file path).\n• Key observations: Quoted values (\"A Simpson\") are read correctly; empty fields are stored as empty strings (FName of record 4); --headerline maps CSV headers to field names.",
      "B. mongoexport:\n• Purpose: export MongoDB documents into CSV, TSV or JSON files.\n• Step 1: create fields.txt with the field names to export, one per line (case-sensitive): CustID, AccBal, AccType.\n• Step 2: run mongoexport with --db test, --collection Customers, --csv (Output format CSV), --fieldFile d:\\fields.txt (File listing fields to include), --out d:\\output.txt (Output file location).",
    ],
    pdfCode: `=== A. mongoimport ===
Input file d:\\sample.txt:
_id,FName,LName
1,Samuel,Jones
2,Virat,Kumar
3,Raul,"A Simpson"
4,,"Andrew Simon"

Command:
mongoimport --db test --collection SampleJSON --type csv --headerline --file d:\\sample.txt

Console Output:
connected to: 127.0.0.1
imported 4 objects

Verify in mongo shell:
use test
show collections
db.SampleJSON.find().pretty()
{ "_id": 1, "FName": "Samuel", "LName": "Jones" }
{ "_id": 2, "FName": "Virat",  "LName": "Kumar" }
{ "_id": 3, "FName": "Raul",   "LName": "A Simpson" }
{ "_id": 4, "FName": "",       "LName": "Andrew Simon" }

=== B. mongoexport ===
Customers documents in db test:
{ "_id": ObjectId("..."), "CustID": "C123", "AccBal": 500,  "AccType": "S" }
{ "_id": ObjectId("..."), "CustID": "C123", "AccBal": 900,  "AccType": "S" }
{ "_id": ObjectId("..."), "CustID": "C111", "AccBal": 1200, "AccType": "S" }
{ "_id": ObjectId("..."), "CustID": "C123", "AccBal": 1500, "AccType": "C" }

Step 1 (d:\\fields.txt): CustID / AccBal / AccType (one per line)
Step 2 Command:
mongoexport --db test --collection Customers --csv --fieldFile d:\\fields.txt --out d:\\output.txt

Console Output:
connected to: 127.0.0.1
exported 4 records

Output d:\\output.txt:
CustID,AccBal,AccType
"C123",500.0,"S"
"C123",900.0,"S"
"C111",1200.0,"S"
"C123",1500.0,"C"`,
    pdfTable: {
      headers: ["Aspect", "mongoimport", "mongoexport"],
      rows: [
        ["Direction", "File → MongoDB collection", "MongoDB collection → file"],
        ["Formats", "CSV, TSV, JSON", "CSV, TSV, JSON"],
        ["Key options", "--type, --headerline, --file", "--csv, --fieldFile, --out"],
        ["Message", "imported n objects", "exported n records"],
      ],
    },
    fullAnswer: {
      definition:
        "`mongoimport` and `mongoexport` are OS-level CLI utilities (executed outside the `mongo` shell) that exchange human-readable CSV, TSV, or JSON datasets between external files and MongoDB collections.",
      workingSteps: [
        "1. `mongoimport` Mechanics & Flags:\n• Reads CSV/TSV/JSON (`--type`) into `--db` and `--collection`. With `--headerline`, line 1 provides field names.\n• Handles quoted strings containing spaces (`\"A Simpson\"`) cleanly and converts missing CSV cells (`4,,\"Andrew Simon\"`) into empty strings `\"\"`.",
        "2. `mongoexport` Mechanics & Flags:\n• Exports documents from `--db` and `--collection` to `--out`.\n• When exporting to CSV (`--csv`), field names must be listed explicitly (either via `--fields` or `--fieldFile d:\\fields.txt`, which are case-sensitive).",
        "3. Verification Best Practice: Always verify `mongoimport` in the shell using `use test`, `show collections`, and `db.SampleJSON.find().pretty()`.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Explicitly state they run at the OS command prompt (NOT inside `mongo` shell), list every option meaning, and include the comparison table.",
        "Limitation: JSON/CSV loses strict BSON fidelity for large backups — use `mongodump`/`mongorestore` for binary production backups.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q3",
    module: 3,
    topic: "Replication & Sharding in MongoDB",
    question: "Explain the process of replication and sharding in MongoDB.",
    marksRange: "10",
    appearances: [
      { exam: "June/July 2026", questionNumbers: ["Q.6a"], marks: 10 },
      { exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.6a"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 3,
    priority: "3-of-4",
    whyImportant: "★ REPEATED in June/July 2026 Q6a & June/July 2026 Make-up Q6a! Covers Replica Set + Oplog + 1TB Sharding.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "6–7",
      sectionLabel: "Q3 · Replication & Sharding",
      figureLabel: "Replication (Replica Set) & Sharding (1 TB → 4 × 256 GB)",
      screenshotPath: "/bcs714d-diagrams/m3-p6-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m3-p6-img1.png", figureLabel: "Replication in MongoDB (replica set)", pdfPage: "6" },
      { imagePath: "/bcs714d-diagrams/m3-p6-img2.png", figureLabel: "Sharding – a 1 TB collection split into four 256 GB shards", pdfPage: "6" },
    ],
    crashBullets: [
      "How VTU will mark this: 5 + 5. Replication: why, replica set (1 primary + secondaries), oplog, read preference, diagram. Sharding: definition, horizontal scaling, diagram with 1 TB → 4 × 256 GB, two advantages.",
      "A. Replication:\n• Why replication? It provides data redundancy and high availability, and helps recover from hardware failure and service interruptions.\n• Replication in MongoDB (replica set):\n1. In MongoDB a replica set has a single primary and several secondaries.\n2. Every write request from the client is directed to the primary.\n3. The primary logs all write requests in its Oplog (operations log).\n4. The secondary members use the Oplog to synchronise their data with the primary – this gives strict adherence to consistency.\n5. Clients usually read from the primary, but can specify a read preference to direct reads to a secondary.\n6. MongoDB replica sets provide automatic failover and redundancy (compared with master–slave replication in RDBMS). The Oplog also allows point-in-time recovery.",
      "B. Sharding:\n• Sharding is akin to horizontal scaling. A large dataset is divided and distributed over multiple servers (shards). Each shard is an independent database, and collectively the shards form one logical database. MongoDB supports auto-sharding.\n• Advantages:\n1. Reduces the data each shard stores and manages – e.g. a 1 TB dataset over four shards gives just 256 GB per shard; as the cluster grows, each shard stores even less.\n2. Reduces the number of operations each shard handles – e.g. on insert, the application accesses only the shard that houses that data.",
    ],
    pdfTable: {
      headers: ["Replication", "Sharding"],
      rows: [
        ["Copies the same data to many servers", "Splits different data across many servers"],
        ["Goal: high availability, redundancy, fault tolerance", "Goal: scalability (scale out), load distribution"],
        ["Replica set: 1 primary + secondaries, Oplog", "Shards together form one logical database"],
        ["RDBMS equivalent: master–slave replication", "RDBMS equivalent: partitioning"],
      ],
    },
    fullAnswer: {
      definition:
        "MongoDB achieves high availability and fault tolerance via Replica Sets (asynchronous Oplog-driven replication from 1 Primary to multiple Secondaries) and horizontal scalability via Auto-Sharding (partitioning chunks of data across independent shard servers forming one logical database).",
      workingSteps: [
        "1. Replication & Oplog Synchronization:\n• A Replica Set consists of 1 Primary node (receives all client writes) and 2+ Secondary nodes.\n• Every write applied on the Primary is recorded as an idempotent operation in its capped `oplog.rs` collection.\n• Secondaries continuously tail the Primary's Oplog to replicate writes. If the Primary fails, remaining members hold an automatic election to promote a new Primary (automatic failover).\n• Configurable `readPreference` allows read scaling by routing analytics reads to Secondaries.",
        "2. Sharding (Horizontal Scale-Out):\n• Splits massive collections (e.g., 1 TB) across multiple shards (e.g., 4 shards × 256 GB each) based on a shard key (ranged or hashed).\n• Each shard is itself deployed as a replica set for redundancy, and all shards together present one unified logical database.\n• Reduces per-server storage footprint and routes reads/writes only to the target shard holding that key range.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw BOTH diagrams (Primary + 3 Secondaries replica set AND 1 TB → 4 × 256 GB Shards) + the 4-row Replication vs. Sharding table.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q4",
    module: 3,
    topic: "Compare Insert, Delete & Update Statements in RDBMS and MongoDB",
    question: "Compare how insert, delete and update statements are written in RDBMS and MongoDB.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026", questionNumbers: ["Q.6b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Q6b (L4). Side-by-side SQL vs MongoDB statements for Students collection.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "7–8",
      sectionLabel: "Q4 · RDBMS vs MongoDB Insert, Update & Delete",
      figureLabel: "RDBMS vs MongoDB statements (from the notes)",
      screenshotPath: "/bcs714d-diagrams/m3-p7-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m3-p7-img1.png", figureLabel: "RDBMS vs MongoDB statements (from the notes)", pdfPage: "7" },
    ],
    crashBullets: [
      "How VTU will mark this: L4 – a side-by-side table with the SQL statement and the MongoDB statement for insert, update (one and many), delete (one and all) is the answer. Add a line on each difference.",
      "Consider a table/collection Students with columns StudRollNo, StudName, Grade, Hobbies, DOJ. In MongoDB, CRUD is done with insert() / save(), find(), update() and remove().",
      "Insert differences:\n• SQL needs the table to exist with a fixed schema; MongoDB creates the collection on first insert and the document can have any fields.\n• MongoDB adds a unique _id (given or auto-generated). save() can also insert.",
      "Update differences:\n• WHERE clause → first argument (criteria document); SET → $set operator.\n• By default MongoDB updates only one matching document; {multi:true} is needed to update all.\n• MongoDB can add new fields with $set, remove fields with $unset, and insert-if-absent with {upsert:true} – no ALTER TABLE needed.",
      "Delete differences:\n• WHERE clause → criteria document passed to remove(); an empty document {} removes all documents.",
    ],
    pdfCode: `-- INSERT
RDBMS (SQL):
INSERT INTO Students (StudRollNo, StudName, Grade, Hobbies, DOJ)
VALUES ('S101', 'Simon David', 'VII', 'Net Surfing', '10-Oct-2012');

MongoDB:
db.Students.insert({_id:1, StudRollNo:'S101', StudName:'Simon David',
  Grade:'VII', Hobbies:'Net Surfing', DOJ:'10-Oct-2012'});

-- UPDATE (one & many)
RDBMS (SQL):
UPDATE Students SET Hobbies = 'Ice Hockey' WHERE StudRollNo = 'S101';
UPDATE Students SET Hobbies = 'Ice Hockey';   -- all rows

MongoDB:
db.Students.update({StudRollNo:'S101'}, {$set:{Hobbies:'Ice Hockey'}});
db.Students.update({}, {$set:{Hobbies:'Ice Hockey'}}, {multi:true});

-- DELETE (one & all)
RDBMS (SQL):
DELETE FROM Students WHERE StudRollNo = 'S101';
DELETE FROM Students;   -- all rows

MongoDB:
db.Students.remove({StudRollNo:'S101'});
db.Students.remove({});`,
    pdfTable: {
      headers: ["Aspect", "RDBMS", "MongoDB"],
      rows: [
        ["Language", "Declarative SQL statements", "JavaScript-like method calls on db.collection"],
        ["Schema", "Fixed; table must be created first", "Dynamic; collection created on first insert"],
        ["Condition", "WHERE clause", "Criteria document {field: value}"],
        ["Update many", "Default – all matching rows", "Needs {multi:true}"],
        ["New column", "ALTER TABLE", "$set adds a field to a document"],
        ["Insert-or-update", "Separate logic / MERGE", "{upsert:true}"],
      ],
    },
    fullAnswer: {
      definition:
        "While RDBMS uses declarative SQL statements over predefined fixed-schema tables, MongoDB uses JavaScript-style method calls (`insert()`, `update()`, `remove()`) over dynamic BSON collections using JSON criteria and operator documents (`$set`, `$unset`, `multi`, `upsert`).",
      workingSteps: [
        "1. Insert Comparison: SQL requires `CREATE TABLE` beforehand and strict column alignment; MongoDB auto-creates the collection on the first `insert()` (or `save()`), attaches `_id`, and allows arbitrary fields per document.",
        "2. Update Comparison: SQL `UPDATE` affects all matching `WHERE` rows by default; MongoDB `update(criteria, action, options)` modifies only the FIRST matched document unless `{multi: true}` is passed. Missing fields can be added dynamically via `$set` (no `ALTER TABLE`), removed via `$unset`, or inserted when absent via `{upsert: true}`.",
        "3. Delete Comparison: SQL `DELETE FROM Students WHERE ...` maps to `db.Students.remove({criteria})`, and truncating all rows maps to `db.Students.remove({})`.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always show both single-record and all-records syntax for UPDATE and DELETE, plus the 6-row summary table.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q5",
    module: 3,
    topic: "MongoDB Database Creation, Dropping & Data Types",
    question: "What is MongoDB? Explain creation of database, dropping of database and data types of MongoDB.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.5a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q5a (2 + 3 + 2 + 3 marks). Tests use/dropDatabase and BSON data types table.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "9–10",
      sectionLabel: "Q5 · Create/Drop DB & Data Types",
    },
    crashBullets: [
      "How VTU will mark this: Definition (2 M), create db with use/db/show dbs + note (3 M), drop db with confirmation message (2 M), data types – at least 8 with an example each (3 M).",
      "MongoDB is a cross-platform, open-source, non-relational, distributed, NoSQL, document-oriented data store. Data is stored as JSON-like documents (internally BSON – Binary JSON) inside collections, instead of rows inside tables.",
      "Creating a database:\n• use DATABASE_Name switches to the database and creates it if it does not exist.\n• A new database (myDB) does not appear in show dbs until it contains at least one document.\n• The default database is test – collections inserted without selecting a database go there.",
      "Dropping a database:\n• First switch to the database to be dropped (use myDB), then run db.dropDatabase().\n• Returns { \"dropped\" : \"myDB\", \"ok\" : 1 }.\n• Always check you are in the correct database – if none is selected, the default test database is dropped.",
    ],
    pdfCode: `// Creating a database:
use myDB
// switched to db myDB
db                          // shows the current database -> myDB
show dbs                    // lists all databases (myDB appears only after 1 doc is inserted)

// Dropping a database:
use myDB
db.dropDatabase();
// { "dropped" : "myDB", "ok" : 1 }`,
    pdfTable: {
      headers: ["Data type", "Description", "Example"],
      rows: [
        ["String", "Must be UTF-8 encoded; most common", "{ \"name\": \"John Doe\" }"],
        ["Integer", "32-bit or 64-bit", "{ \"age\": 25 }"],
        ["Double", "Floating-point values", "{ \"Salary\": 1900.54 }"],
        ["Boolean", "true / false", "{ \"isActive\": true }"],
        ["Array", "Multiple values in one field", "{ \"skills\": [\"JavaScript\",\"Python\"] }"],
        ["Object (embedded document)", "Document inside a document", "{ \"address\": { \"city\": \"New York\" } }"],
        ["ObjectId", "12-byte id (timestamp, machine, process, counter)", "ObjectId(\"507f1f77bcf86cd799439011\")"],
        ["Date", "ISODate format", "ISODate(\"2024-03-25T10:30:00Z\")"],
        ["Null", "Missing / unknown value", "{ \"deletedAt\": null }"],
        ["Binary data", "Images, audio, encrypted data", "BinData(0, \"base64…\")"],
        ["Regular expression", "Regex patterns", "{ \"pattern\": /mongodb/i }"],
        ["JavaScript code (with scope)", "Stores JS functions", "function(){ return \"Hello\"; }"],
        ["Timestamp", "High-precision, internal use", "Timestamp(1618928492, 1)"],
        ["Decimal128", "128-bit decimal (financial)", "NumberDecimal(\"1234.5678\")"],
        ["MinKey / MaxKey", "Lowest / highest possible value (sorting)", "MinKey(), MaxKey()"],
      ],
    },
    fullAnswer: {
      definition:
        "MongoDB is an open-source, distributed, document-oriented NoSQL store using BSON (Binary JSON). Databases are created lazily on first write via `use <db>`, dropped explicitly via `db.dropDatabase()`, and support rich BSON scalar, composite, and binary data types.",
      workingSteps: [
        "1. Lazy Database Creation (`use myDB`): Switches current shell context (`db`) to `myDB` without immediately allocating disk files. Only once a collection receives its first document does `myDB` show up in `show dbs`. Without `use`, documents write to `test`.",
        "2. Safe Database Deletion (`db.dropDatabase()`): Removes all collections, indexes, and files of the active database `db` and confirms `{ \"dropped\": \"myDB\", \"ok\": 1 }`.",
        "3. Rich BSON Data Types Beyond Plain JSON: While JSON only has string, number, boolean, null, array, and object, BSON adds `Integer` (32/64-bit), `Double`, `Decimal128` (exact currency math), `ObjectId` (12-byte PK), `ISODate`, `BinData`, `Regex`, `JS Code`, `Timestamp`, and `MinKey`/`MaxKey`.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always mention why `myDB` stays hidden in `show dbs` until at least 1 document is inserted, and list at least 8–10 BSON data types with examples.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q6",
    module: 3,
    topic: "MongoDB Query Commands: count(), limit(), sort(), skip()",
    question: "Write the MongoDB commands to: (i) find the number of documents in the students collection, (ii) retrieve the first 3 documents where the grade is VII, (iii) sort in ascending order of StudName, (iv) skip the first 2 documents, (v) sort in descending order of StudName.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.5b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q5b (2 marks each). Cursor modifiers + SQL equivalents earn bonus credit.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "10",
      sectionLabel: "Q6 · count(), limit(), sort(), skip()",
    },
    crashBullets: [
      "How VTU will mark this: 2 marks each: command + one-line explanation; the SQL equivalent is a bonus that examiners like.",
      "(i) Number of documents in the Students collection:\ndb.Students.count()\n• Returns the total number of documents. (With a condition: db.Students.count({Grade:\"VII\"}).) SQL: SELECT COUNT(*) FROM Students;",
      "(ii) First 3 documents where Grade is VII:\ndb.Students.find({Grade:\"VII\"}).limit(3).pretty();\n• find() filters on Grade = VII; limit(3) returns only the first three; pretty() formats the output. SQL: SELECT * FROM Students WHERE Grade = 'VII' AND ROWNUM < 4;",
      "(iii) Sort in ascending order of StudName:\ndb.Students.find().sort({StudName:1}).pretty();\n• 1 means ascending. SQL: SELECT * FROM Students ORDER BY StudName ASC;",
      "(iv) Skip the first 2 documents:\ndb.Students.find().skip(2).pretty();\n• skip(2) ignores the first two documents and returns the rest.",
      "(v) Sort in descending order of StudName:\ndb.Students.find().sort({StudName:-1}).pretty();\n• -1 means descending. SQL: SELECT * FROM Students ORDER BY StudName DESC;",
    ],
    pdfCode: `(i)   db.Students.count()
      // Condition: db.Students.count({Grade:"VII"})
      // SQL: SELECT COUNT(*) FROM Students;

(ii)  db.Students.find({Grade:"VII"}).limit(3).pretty();
      // SQL: SELECT * FROM Students WHERE Grade = 'VII' AND ROWNUM < 4;

(iii) db.Students.find().sort({StudName:1}).pretty();
      // SQL: SELECT * FROM Students ORDER BY StudName ASC;

(iv)  db.Students.find().skip(2).pretty();

(v)   db.Students.find().sort({StudName:-1}).pretty();
      // SQL: SELECT * FROM Students ORDER BY StudName DESC;

// Related commands from the notes:
db.Students.find().sort({Grade:1, Hobbies:-1}).pretty();   // multi-key sort
db.Students.find().pretty().skip(2).limit(3);              // 3rd, 4th, 5th documents
db.Students.find().pretty().skip(db.Students.count()-2);   // last 2 documents`,
    fullAnswer: {
      definition:
        "`db.collection.find()` returns a cursor object that supports chainable cursor modifiers — `.count()`, `.limit(n)`, `.skip(n)`, `.sort({field: 1|-1})`, and `.pretty()` — enabling SQL-equivalent counting, pagination, and ordering.",
      workingSteps: [
        "1. `count()` / `count({filter})`: Returns document count efficiently using collection/index metadata.",
        "2. `limit(3)` & `skip(2)`: Together implement pagination (`skip(pageSize * pageNum).limit(pageSize)`). Note: MongoDB always executes `sort()` before `skip()` and `limit()`, regardless of chaining order!",
        "3. `sort({StudName: 1})` vs `sort({StudName: -1})`: `1` sorts ascending (A→Z / smallest→largest) and `-1` sorts descending; multi-key sorts like `{Grade: 1, Hobbies: -1}` break ties cleanly.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Write exact shell commands + 1-line explanation + SQL equivalent for each of the 5 parts.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q7",
    module: 3,
    topic: "Aggregate Function & MapReduce Function in MongoDB",
    question: "Demonstrate the following: (i) Aggregate function with examples (ii) MapReduce function in MongoDB with examples.",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.6a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q6a (5 + 5 marks). Customers collection example + 2 diagrams.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "11–12",
      sectionLabel: "Q7 · Aggregate Pipeline & MapReduce",
      figureLabel: "Aggregation pipeline & MapReduce flow",
      screenshotPath: "/bcs714d-diagrams/m3-p11-img1.png",
    },
    pdfDiagrams: [
      { imagePath: "/bcs714d-diagrams/m3-p11-img1.png", figureLabel: "Aggregation pipeline: $match → $group", pdfPage: "11" },
      { imagePath: "/bcs714d-diagrams/m3-p12-img1.png", figureLabel: "MapReduce flow: Customers → query → map → reduce → Customer_Totals", pdfPage: "12" },
    ],
    crashBullets: [
      "How VTU will mark this: 5 + 5. Use the Customers collection: show the data, then $match → $group → $match pipeline with output and its diagram; then map, reduce, mapReduce() call and output with diagram.",
      "(i) Aggregate function: The aggregation framework (pipeline) replaces SQL aggregate functions and GROUP BY using stages like $match (filter), $group (group) and operators $sum, $avg, $max, $min.\nObjective: keep only AccType \"S\", group by CustID, sum AccBal, and show groups with total > 1200. Without the last $match the output is C123 → 1400 and C111 → 1200.",
      "(ii) MapReduce function: Objective: filter documents with AccType \"S\"; the mapper prepares, for each CustID, a list of AccBal values (C123 → 500, 900); the reducer sums the list for each CustID (C123 → 1400).\n• map – emit(key, value) for each document: key = CustID, value = AccBal.\n• reduce – receives a key and the array of its values and returns their sum.\n• query – filters input documents before mapping; out – collection where results are stored.",
    ],
    pdfCode: `Sample collection "Customers":
db.Customers.insert([{CustID:"C123", AccBal:500,  AccType:"S"},
                     {CustID:"C123", AccBal:900,  AccType:"S"},
                     {CustID:"C111", AccBal:1200, AccType:"S"},
                     {CustID:"C123", AccBal:1500, AccType:"C"}]);

// (i) Aggregate Pipeline:
db.Customers.aggregate(
   { $match : { AccType : "S" } },
   { $group : { _id : "$CustID", TotAccBal : { $sum : "$AccBal" } } },
   { $match : { TotAccBal : { $gt : 1200 } } } );
// Output: { "_id" : "C123", "TotAccBal" : 1400 }
// SQL: SELECT CustID, SUM(AccBal) FROM Customers WHERE AccType='S' GROUP BY CustID HAVING SUM(AccBal) > 1200;

db.Customers.aggregate({$group:{_id:"$CustID", TotAccBal:{$avg:"$AccBal"}}});   // average
db.Customers.aggregate({$group:{_id:"$CustID", TotAccBal:{$max:"$AccBal"}}});   // maximum
db.Customers.aggregate({$group:{_id:"$CustID", TotAccBal:{$min:"$AccBal"}}});   // minimum

// (ii) MapReduce:
var map = function() { emit(this.CustID, this.AccBal); }
var reduce = function(key, values) { return Array.sum(values); }
db.Customers.mapReduce(map, reduce,
      { out: "Customer_Totals", query: { AccType: "S" } });

db.Customer_Totals.find().pretty();
// { "_id" : "C111", "value" : 1200 }
// { "_id" : "C123", "value" : 1400 }`,
    fullAnswer: {
      definition:
        "MongoDB offers two server-side data aggregation paradigms: the declarative Aggregation Pipeline (`$match`, `$group`, `$sum`, `$avg`, `$max`, `$min`) written in native C++ stages, and the JavaScript `mapReduce(map, reduce, options)` engine for custom programmable reductions.",
      workingSteps: [
        "1. Aggregation Pipeline (`$match → $group → $match`):\n• Stage 1 (`$match: {AccType: \"S\"}`): Filters out `AccType: \"C\"` early (equivalent to SQL `WHERE`), leaving 3 savings documents.\n• Stage 2 (`$group: {_id: \"$CustID\", TotAccBal: {$sum: \"$AccBal\"}}`): Groups by `CustID` (`C123`: 500+900=1400, `C111`: 1200) — equivalent to SQL `GROUP BY`.\n• Stage 3 (`$match: {TotAccBal: {$gt: 1200}}`): Post-group filter (equivalent to SQL `HAVING`), returning `{_id: \"C123\", TotAccBal: 1400}`.",
        "2. MapReduce (`mapReduce`):\n• `query: {AccType: \"S\"}` pre-filters documents before `map()`.\n• `map()` emits `(CustID, AccBal)` pairs.\n• MongoDB shuffles and groups values by key (`C123 → [500, 900]`, `C111 → [1200]`).\n• `reduce(key, values)` runs `Array.sum(values)` and writes `{_id, value}` documents into the `out: \"Customer_Totals\"` collection.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw BOTH diagrams (Aggregation pipeline `$match → $group` and MapReduce flow `Customers → query → map → reduce → Customer_Totals`) and show exact outputs.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q8",
    module: 3,
    topic: "MongoDB Methods: save(), find(), update() & insert()",
    question: "Demonstrate the following methods with an example for each: (i) save() (ii) find() (iii) update() (iv) insert().",
    marksRange: "10",
    appearances: [{ exam: "Dec 2025/Jan 2026", questionNumbers: ["Q.6b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in Dec 2025/Jan 2026 Q6b (2.5 marks each). Show upsert and multi with update().",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "12–13",
      sectionLabel: "Q8 · save(), find(), update(), insert()",
    },
    crashBullets: [
      "How VTU will mark this: 2½ marks each: what the method does, syntax, an example on the Students collection, and the result. Show upsert and multi with update().",
      "(i) insert(): Inserts a new document into a collection; the collection is created if it does not exist.",
      "(ii) save(): Inserts a new document if no document with the given _id exists; if one exists, it replaces the existing document. If no _id is given, MongoDB generates one and inserts.",
      "(iii) update(): Syntax: db.collection.update(criteria, action, options) – criteria selects documents, action says what to change, options such as upsert and multi.\n• Result: WriteResult({ \"nMatched\":1, \"nUpserted\":0, \"nModified\":1 }).\n• With upsert:false nothing is inserted if no match (nUpserted:0); with upsert:true a new document is inserted (nUpserted:1).",
      "(iv) find(): Reads documents matching the criteria; a second argument (projection) chooses the fields.",
    ],
    pdfCode: `(i) insert():
db.Students.insert({_id:1, StudName:"Michelle Jacintha", Grade:"VII", Hobbies:"Internet Surfing"})
db.Students.insert({_id:2, StudName:"Mabel Mathews", Grade:"VII", Hobbies:"Baseball"})
db.Students.find().pretty()

(ii) save():
db.Students.save({StudName:"Vamsi Bapat", Grade:"VII"})           // inserted with auto ObjectId
db.Students.save({_id:2, StudName:"Mabel Mathews", Grade:"VIII"}) // replaces document _id:2

(iii) update():
db.Students.update({_id:4}, {$set:{Location:"Newark"}})           // add a field
db.Students.update({_id:4}, {$unset:{Location:"Newark"}})         // remove a field
db.Students.update({Grade:"VII"}, {$set:{Sports:"Cricket"}}, {multi:true})  // many docs
db.Students.update({_id:4, StudName:"Hersch Gibbs", Grade:"VII"},
                   {$set:{Hobbies:"Graffiti"}}, {upsert:true})    // insert if not found

(iv) find():
db.Students.find()                                         // all documents
db.Students.find({StudName:"Aryan David"}).pretty()        // condition
db.Students.find({}, {StudName:1, Grade:1, _id:0})         // projection
db.Students.find({Grade:{$ne:"VII"}})                      // operators
db.Students.findOne({Grade:"VII"})                         // only one document`,
    pdfTable: {
      headers: ["Method", "CRUD role", "SQL equivalent"],
      rows: [
        ["insert()", "Create", "INSERT"],
        ["save()", "Create / replace", "INSERT or full-row UPDATE"],
        ["update()", "Update (upsert can create)", "UPDATE"],
        ["find()", "Read", "SELECT"],
      ],
    },
    fullAnswer: {
      definition:
        "MongoDB CRUD relies on `insert()` (create), `save()` (create or full replace by `_id`), `update()` (partial modification with `$set`/`$unset`/`multi`/`upsert`), and `find()` (query + projection).",
      workingSteps: [
        "1. `insert()` vs `save()`: `insert()` throws a duplicate-key error if `_id` already exists; `save()` acts as an upsert/full-document replacement when `_id` matches an existing document.",
        "2. `update(criteria, action, options)`: Modifies specific fields in place using `$set` or deletes fields using `$unset` without rewriting unaffected fields. Always mention `{multi: true}` (update all matches instead of just the first) and `{upsert: true}` (insert if no match found, reporting `nUpserted: 1` in `WriteResult`).",
        "3. `find(criteria, projection)`: First argument filters (`{Grade: {$ne: \"VII\"}}`), second argument projects fields (`{StudName: 1, Grade: 1, _id: 0}`); `findOne()` returns a single document directly instead of a cursor.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Include the 4-row Method/CRUD/SQL table and show `WriteResult` for `update()` with both `multi:true` and `upsert:true`.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q9",
    module: 3,
    topic: "Definition & Need for MongoDB",
    question: "Define MongoDB. Explain the need of MongoDB.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.5a"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q5a. Tests 6 properties + RDBMS struggles + 8 key reasons (JSON/BSON, GridFS, in-place update, etc.).",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "13–14",
      sectionLabel: "Q9 · Definition & Need of MongoDB",
    },
    crashBullets: [
      "How VTU will mark this: Definition with the six properties (2 M), problems of RDBMS (2 M), then 7–9 features explaining why MongoDB is needed – JSON/BSON, unique key, dynamic queries, GridFS, replication, sharding, in-place update (6 M).",
      "MongoDB is a cross-platform, open-source, non-relational, distributed, NoSQL, document-oriented data store. Data is stored as JSON-like documents (internally BSON – Binary JSON) inside collections, instead of rows inside tables.",
      "Need for MongoDB: Traditional RDBMS struggles with large volumes of data, a rich variety of data (especially unstructured data), and the scale needs of enterprise data. We need a database that can scale out horizontally, has schema flexibility, is fault tolerant, consistent and partition tolerant, and can be easily distributed over many nodes. MongoDB offers: Full index support · rich query language · auto-sharding · document-oriented · high performance · fast in-place updates · replication · easy scalability · high availability.",
      "1. JSON/BSON documents – JSON is expressive, handles arrays (multiple phones/emails) unlike flat CSV, and is lighter than XML. BSON is compact and converts quickly into native data structures for drivers in C, C++, Python, PHP, C#, etc.",
      "2. Unique key _id – every document has a unique _id (given or auto-generated) with an automatic index, like a primary key.",
      "3. Flexible schema – collections do not enforce a schema; documents can have different fields.",
      "4. Support for dynamic queries – rich query language; query any field including nested documents and arrays with operators ($gt, $in, $or). (CouchDB, by contrast, has static queries on dynamic data.)",
      "5. Storing binary data – GridFS – stores metadata in a \"files\" collection and breaks the data into chunks in a \"chunks\" collection; suitable for photos and audio clips.",
      "6. Replication – replica set with one primary and secondaries; writes go to primary and are synced via the Oplog → redundancy and high availability.",
      "7. Sharding – the dataset is divided over multiple shards forming one logical database → horizontal scaling.",
      "8. Updating information in-place – updates data where it lies without allocating new space; indexes stay unaltered. Lazy writes (to disk once a second) make it fast, with the trade-off that data is not guaranteed safely on disk immediately.",
    ],
    fullAnswer: {
      definition:
        "MongoDB is a cross-platform, open-source, non-relational, distributed, NoSQL, document-oriented database designed to overcome RDBMS rigid schemas and vertical scaling limits using BSON documents, GridFS, dynamic queries, in-place updates, replica sets, and auto-sharding.",
      workingSteps: [
        "1. Why Traditional RDBMS Fails at Web Scale: Struggles with multi-TB/PB horizontal scale-out, heterogeneous unstructured/array payloads, and zero-downtime schema changes.",
        "2. Eight Core Reasons Organizations Choose MongoDB:\n• JSON/BSON Storage: Expressive nested objects/arrays (solves CSV's flat/multi-value limit and XML's verbosity) with compact binary encoding.\n• Automatic `_id` Unique Index: Every document carries an indexed `_id` primary key.\n• Flexible Schema: Zero `ALTER TABLE` migrations.\n• Dynamic Queries: Ad-hoc querying on nested fields & arrays via `$gt`, `$in`, `$or` (unlike CouchDB's static pre-defined views).\n• GridFS Binary Storage: Splits large binary files (>16 MB or media/audio/images) into `chunks` + `files` metadata collections.\n• Replica Sets + Oplog: Automatic failover & high availability.\n• Auto-Sharding: Horizontal scale-out across commodity nodes.\n• Fast In-Place Updates & Lazy Writes: Modifies fields directly in RAM/disk space without relocating documents or rebuilding unchanged indexes, flushing lazily every ~1 second.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Explicitly contrast dynamic queries vs. CouchDB static views, explain GridFS (`files` + `chunks`), and mention the lazy-write trade-off of in-place updates.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q10",
    module: 3,
    topic: "MongoDB DDL/DML Commands: Create/Drop DB & Collection, Insert Document",
    question: "Write the MongoDB commands for the following and explain them with syntax: (i) Create Database (ii) Drop Database (iii) Create collection (iv) Insert document in collection (v) Drop the collection.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.5b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q5b (2 marks each). Include syntax, example, shell response & explanation.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "14–15",
      sectionLabel: "Q10 · MongoDB DB & Collection Commands",
    },
    crashBullets: [
      "How VTU will mark this: 2 marks each: syntax line, example, the shell's response, and 1–2 lines of explanation.",
      "(i) Create database: Syntax: use DATABASE_Name\n• use switches to the database, creating it if it does not exist. It shows up in show dbs only after it holds at least one document.",
      "(ii) Drop database: Syntax: db.dropDatabase()\n• Drops the current database – so switch to it first; otherwise the default test database is dropped.",
      "(iii) Create collection: Syntax: db.createCollection(\"name\")\n• Creates an empty collection explicitly. A collection is also created automatically the first time a document is inserted into it.",
      "(iv) Insert document in a collection: Syntax: db.collection.insert(document)\n• Inserts a document; if _id is not given MongoDB generates an ObjectId. save() can also be used.",
      "(v) Drop the collection: Syntax: db.collection.drop()\n• Removes the whole collection (documents and indexes); returns true on success.",
    ],
    pdfCode: `(i) Create database:
Syntax :  use DATABASE_Name
> use myDB
switched to db myDB
> db
myDB

(ii) Drop database:
Syntax :  db.dropDatabase()
> use myDB
> db.dropDatabase();
{ "dropped" : "myDB", "ok" : 1 }

(iii) Create collection:
Syntax :  db.createCollection("name")
> db.createCollection("Person")
{ "ok" : 1 }
> show collections
Person
Students

(iv) Insert document in a collection:
Syntax :  db.collection.insert(document)
> db.Students.insert({_id:1, StudName:"Michelle Jacintha", Grade:"VII", Hobbies:"Internet Surfing"})
WriteResult({ "nInserted" : 1 })
> db.Students.find().pretty()

(v) Drop the collection:
Syntax :  db.collection.drop()
> db.food.drop()
true
> show collections
Person
Students`,
    fullAnswer: {
      definition:
        "MongoDB shell database and collection lifecycle commands manage namespace creation/deletion (`use`, `db.dropDatabase()`) and collection/document lifecycle (`createCollection`, `insert`, `drop`).",
      workingSteps: [
        "1. `use DATABASE_Name` & `db.dropDatabase()`: `use` lazily selects/creates a DB; `dropDatabase()` deletes the active DB (always run `db` first so you don't accidentally drop `test`).",
        "2. `db.createCollection(name)` & `db.collection.drop()`: `createCollection` explicitly creates an empty collection (also supports capped collection options); `drop()` deletes all documents and secondary indexes, returning `true`.",
        "3. `db.collection.insert(doc)`: Auto-creates the collection if absent, attaches `ObjectId` if `_id` is omitted, and outputs `WriteResult({ \"nInserted\": 1 })`.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Write the exact `Syntax :` line, interactive `>` prompt, shell return message (`ok : 1`, `WriteResult`, `true`), and 1–2 lines of explanation for each part.",
      ],
    },
  },
  {
    id: "BCS714D-M3-Q11",
    module: 3,
    topic: "MongoDB Query & Projection Commands ($eq, $in, $ne)",
    question: "Implement the MongoDB commands: (i) find documents where StudName is \"Aryan David\", (ii) display only StudName and Grade from all documents, (iii) documents where grade is VII, (iv) documents where Hobbies is either 'chess' or 'skating', (v) documents where grade is NOT EQUAL to 'VII'.",
    marksRange: "10",
    appearances: [{ exam: "June/July 2026 (Make-up)", questionNumbers: ["Q.6b"], marks: 10 }],
    crossPaperCount: 1,
    totalPapersInDataset: 3,
    priority: "1-of-4",
    whyImportant: "Asked in June/July 2026 Make-up Q6b (2 marks each). Exact queries + projections + SQL equivalents.",
    textbookSource: {
      pdfName: "BCS714D_Module3_Answers.pdf",
      pdfPage: "15–16",
      sectionLabel: "Q11 · MongoDB Find, Projection, $eq, $in, $ne",
    },
    crashBullets: [
      "How VTU will mark this: 2 marks each: exact command + explanation; write the RDBMS equivalent below each.",
      "(i) StudName is \"Aryan David\":\ndb.Students.find({StudName:\"Aryan David\"}).pretty();\n• First argument is the criteria document. SQL: SELECT * FROM Students WHERE StudName LIKE 'Aryan David';",
      "(ii) Display only StudName and Grade from all documents:\ndb.Students.find({}, {StudName:1, Grade:1, _id:0});\n• Empty criteria {} = all documents; the second argument is the projection – 1 includes a field, _id:0 suppresses _id (shown by default). SQL: SELECT StudName, Grade FROM Students;",
      "(iii) Grade is VII:\ndb.Students.find({Grade:{$eq:\"VII\"}}).pretty();   // or db.Students.find({Grade:\"VII\"})\n• $eq – equal to. SQL: SELECT * FROM Students WHERE Grade LIKE 'VII';",
      "(iv) Hobbies is either Chess or Skating:\ndb.Students.find({Hobbies:{$in:['Chess','Skating']}}).pretty();\n• $in matches any value in the array. SQL: SELECT * FROM Students WHERE Hobbies IN ('Chess', 'Skating');",
      "(v) Grade is NOT equal to VII:\ndb.Students.find({Grade:{$ne:'VII'}}).pretty();\n• $ne – not equal. SQL: SELECT * FROM Students WHERE Grade <> 'VII';",
    ],
    pdfCode: `(i)   db.Students.find({StudName:"Aryan David"}).pretty();
(ii)  db.Students.find({}, {StudName:1, Grade:1, _id:0});
(iii) db.Students.find({Grade:{$eq:"VII"}}).pretty();
(iv)  db.Students.find({Hobbies:{$in:['Chess','Skating']}}).pretty();
(v)   db.Students.find({Grade:{$ne:'VII'}}).pretty();

// Other operators from the notes:
db.Students.find({Hobbies:{$nin:['Chess','Skating']}})          // neither
db.Students.find({Hobbies:'Graffiti', StudName:'Hersch Gibbs'})  // AND
db.Students.find({StudName:/^M/})                               // begins with M
db.Students.find({StudName:/s$/})                               // ends with s`,
    fullAnswer: {
      definition:
        "`db.collection.find(query, projection)` accepts a filter criteria document (supporting comparison operators `$eq`, `$ne`, `$in`, `$nin`, regex) and a projection document (`1` to include, `0` to exclude) to replicate SQL `WHERE` and `SELECT` column lists.",
      workingSteps: [
        "1. Criteria Matching (`{StudName: \"Aryan David\"}`, `$eq`, `$ne`, `$in`): Exact equality `{Grade: \"VII\"}` is shorthand for `{Grade: {$eq: \"VII\"}}`. `$in` checks array membership (OR semantics across listed values), `$nin` negates it, and `$ne` excludes matching values.",
        "2. Field Projection (`{StudName: 1, Grade: 1, _id: 0}`): Notice `_id` is always returned by default unless explicitly suppressed with `_id: 0`. Mixing inclusion (`1`) and exclusion (`0`) for non-`_id` fields in the same projection is disallowed.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always include `_id:0` in (ii) and write the SQL equivalent underneath every single command.",
      ],
    },
  },
];
