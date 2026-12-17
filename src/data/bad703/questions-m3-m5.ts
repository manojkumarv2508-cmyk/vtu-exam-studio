import { QuestionItem } from "@/types/study";

export const BAD703_M3_M5_QUESTIONS: QuestionItem[] = [
  {
    id: "BAD703-M3-KEY-MGMT-LIFECYCLE",
    module: 3,
    topic: "Key Management Fundamentals, Requirements & End-to-End Key Lifecycle",
    question:
      "Explain key management fundamentals, its significance, core requirements (Secrecy & Assurance of Purpose), and the main phases of the cryptographic key lifecycle with a neat diagram.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q5(a)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q6(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — Q5(a) in P1, P2, P3 and Q6(a) in P4.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q3.1. Anchor question of Module 3 (Keith Martin Ch. 10.1).",
    diagramId: "key-lifecycle",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "2–7",
      sectionLabel: "Sec 10.1 Key Management Fundamentals & Sec 10.1.2 The Key Lifecycle",
      figureLabel: "Fig. 10.1 The Key Lifecycle",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-3-1-key-lifecycle.png",
      figureLabel: "Figure 3.1: End-to-End Cryptographic Key Management Lifecycle and Governance Layer",
      videoPage: "Page 11 (Q3.1)",
    },
    crashFormula: "Generation → Establishment → Storage (+ Backup / Archival) → Active Usage (+ Key Change) → Destruction",
    crashBullets: [
      "Significance (Kerckhoffs' Principle): Strong cryptographic primitives are rarely broken directly — real systems fail through poor key management.",
      "4 Control Pillars: Technical controls (HSMs, protocols), Process controls (policies/BCP), Environmental controls (physical location), Human factors.",
      "2 Fundamental Requirements: (1) Secrecy of keys across all phases (keys are most vulnerable when 'sitting around' or 'moved around'), (2) Assurance of purpose (entity binding, algorithm, usage limits).",
      "8 Lifecycle Phases (Martin Fig 10.1): Generation → Establishment → Storage (with Backup & Archival) → Usage (with Key Change) → Destruction (zeroization/overwrite).",
      "KMS Alignment: Tailored to network topology, symmetric vs. PKI mechanisms, legal compliance (escrow/archival), and legacy compatibility.",
    ],
    fullAnswer: {
      definition:
        "Key management is the secure administration of cryptographic keys throughout their entire lifecycle—serving as the critical interface between abstract cryptographic primitives and real-world system security.",
      workingSteps: [
        "1. Significance & Four Control Categories:\n• Cryptographic algorithms are rarely broken mathematically; real-world compromises almost always stem from poor key generation, plaintext storage, or weak distribution.\n• Four Controls: (1) Technical controls (HSMs, key-establishment protocols), (2) Process controls (policies, business continuity), (3) Environmental controls (physical access around storage), (4) Human factors (training, ceremonies).",
        "2. Two Fundamental Key Management Requirements:\n• (a) Secrecy of Keys: Secret/private keys must remain confidential from generation to destruction — weak RNGs leak entropy; keys in transit ('moved around') need secure distribution; keys at rest ('sitting around') need hardware protection; retired keys must be overwritten.\n• (b) Assurance of Purpose: Relying parties must be sure who owns the key, which algorithm it serves, and its usage restrictions (implicitly in closed symmetric KDCs; explicitly via X.509 certificates in open PKI).",
        "3. Main Phases of the Key Lifecycle (P2 Q5a, 8M · Martin Fig 10.1):\n• (1) Key Generation: Creating keys via hardware TRNG/CSPRNG, key derivation, components, or PKI pair generation.\n• (2) Key Establishment: Delivering keys to endpoints (KDC translation/despatch, Diffie–Hellman, UKPT, hybrid encryption, quantum BB84).\n• (3) Key Storage: Protecting keys at rest (HSMs, TPMs, encrypted under KEK).\n• (4) Key Backup & (5) Key Archival: Redundant copies against accidental loss (backup) and long-term post-expiry retention for legal/audit decryption (archival).\n• (6) Key Usage: Enforcing key separation (encrypt vs. MAC) and secure activation.\n• (7) Key Change: Planned (cryptoperiod expiry) or unplanned (compromise/staff departure) replacement.\n• (8) Key Destruction: Repeated random overwriting / physical media destruction upon expiry or end of archival.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Always draw the horizontal lifecycle flow (Generation → Establishment → Storage/Backup/Archival → Usage/Key Change → Destruction) + Governance bar underneath, and state both fundamental requirements.",
      ],
    },
  },
  {
    id: "BAD703-M3-KEY-LENGTHS-LIFETIMES",
    module: 3,
    topic: "Key Lengths, Finite Key Lifetimes (Cryptoperiods) & Governing Factors",
    question:
      "Explain why cryptographic keys have finite lifetimes (cryptoperiods), and discuss the relationship between key length and key lifetime.",
    marksRange: "6–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q5(b)"], marks: 6 },
    ],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant:
      "Asked in June/July 2025 Q5(b) (6M) + Video Q3.2. Crisp 6-reason answer on cryptoperiods & ECRYPT II/NIST key length recommendations.",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "7–9",
      sectionLabel: "Sec 10.2 Key Lengths and Lifetimes",
    },
    crashFormula: "Symmetric: AES-128 (2040), AES-256 (Foreseeable future)   |   Asymmetric: RSA-2048/3072 or ECC-256",
    crashBullets: [
      "Key Length vs Efficiency Trade-off: Longer keys resist brute force better, but increase computation, storage, and bandwidth cost. Asymmetric keys (RSA-2048/3072) must be much longer than symmetric keys (AES-128/256) due to sub-exponential factoring/DLP attacks.",
      "Key Lifetime (Cryptoperiod): The finite authorized window during which a key is active before expiry/archival/destruction.",
      "6 Reasons for Finite Lifetimes (P2 Q5b): (1) Mitigate key compromise (limit brute-force/storage attack window), (2) Mitigate key management failures (departed staff), (3) Mitigate future attack advances, (4) Enforce management/subscription cycles, (5) Cost flexibility (short-lived cheap data keys), (6) Limit ciphertext exposure per key.",
      "Typical Lifetimes: Ephemeral session key = minutes–hours (1 TLS session); Data-at-rest key = 1–2 years; Root CA signing key = 2–10 years.",
    ],
    fullAnswer: {
      definition:
        "A key's lifetime (cryptoperiod) is the specified time span during which the key is authorized for active cryptographic use; once expired, it is retired (archived for verification/decryption or destroyed).",
      workingSteps: [
        "1. Key Length & Security–Efficiency Trade-off:\n• Brute-force resistance depends on key length. Symmetric ciphers (AES-128/256) lack algebraic shortcuts, whereas asymmetric schemes (RSA, DH) have mathematical structure exploitable by sub-exponential algorithms (GNFS) and thus need 2048–3072-bit keys.\n• Guidance (ECRYPT II / NIST SP 800-57): 112-bit symmetric up to 2030; 128-bit symmetric up to 2040; 256-bit symmetric for the foreseeable future.",
        "2. Six Reasons Why Cryptographic Keys Have Finite Lifetimes (P2 Q5b, 6M):\n• (1) Mitigation Against Key Compromise: Bounds the window during which brute-force or storage-compromise attacks could succeed before key rotation.\n• (2) Mitigation Against Key Management Failures: Annual rotation ensures departed employees or leaked backup copies cannot decrypt future traffic.\n• (3) Mitigation Against Future Attack Advances: Keys expire well ahead of projected breakthroughs in cryptanalysis or hardware speed.\n• (4) Enforcement of Management Cycles: Aligns cryptographic access with business contracts (e.g., annual software/media subscription keys).\n• (5) Economic Flexibility: Shorter (cheaper) keys are acceptable when paired with very short lifetimes (e.g., per-session data keys vs. multi-year master keys).\n• (6) Limitation of Ciphertext Exposure: Every ciphertext encrypted under a single key theoretically leaks tiny statistical clues; limiting volume/time per key bounds exposure.",
      ],
      comparisonTable: {
        headers: ["Key Type", "Typical Lifetime (Cryptoperiod)", "Primary Governing Factors"],
        rows: [
          ["Ephemeral Session Key", "Minutes to Hours (1 TLS / IPsec session)", "Data volume encrypted, Perfect Forward Secrecy (PFS)"],
          ["Symmetric Data-at-Rest Key", "1 – 2 Years", "Compliance mandates (PCI-DSS), re-encryption cost"],
          ["Asymmetric Signing / Root CA Key", "2 – 10 Years", "Algorithm strength, HSM protection, cert re-issuance cost"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Notice the 6 numbered reasons in Martin Sec 10.2 map 1-to-1 to P2 Q5(b) (6M) — 1 mark per clear reason + example!",
      ],
    },
  },
  {
    id: "BAD703-M3-KEY-GEN-EST-STORAGE",
    module: 3,
    topic: "Key Generation, Key Establishment (KDC, UKPT, Quantum) & Key Storage Methods",
    question:
      "Illustrate and explain the methods of Key Generation (Direct, Derivation, Components, PKI), Key Establishment (Key Centres, UKPT, Quantum BB84), and Key Storage used in cryptographic systems.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q6(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q6(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "Asked verbatim for 10M in BOTH Dec 25/Jan 26 Q6(a) and June/July 26 Q6(b) + Video Q3.3!",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "10–33",
      sectionLabel: "Sec 10.3 Key Generation, Sec 10.4 Key Establishment & Sec 10.5 Key Storage",
      figureLabel: "Fig. 10.3–10.4 Key Translation & Key Despatch via KDC",
    },
    crashFormula: "Derivation: K₁ = h(K||0), K₂ = h(K||1) · PKCS#5 f(P,S,C,L)   |   Components: K = K_A ⊕ K_B ⊕ K_C",
    crashBullets: [
      "4 Key Generation Methods: (1) Direct TRNG/CSPRNG (reject DES weak keys), (2) Key Derivation via one-way hash / PKCS#5 PBKDF2 f(P,S,C,L), (3) Components XORed in HSM (K = K_A ⊕ K_B ⊕ K_C; Shamir k-of-n), (4) Off-card PKI pair generation.",
      "Key Establishment via Key Centre (KC): Cuts n(n−1)/2 pairwise keys down to n master keys using Key Translation (Alice generates K → KC re-encrypts for Bob) or Key Despatch (KC generates K for both).",
      "UKPT (Unique Key Per Transaction): Derives fresh per-transaction keys on cheap POS terminals without extra establishment traffic (Racal register vs. Visa Derived UKPT).",
      "Quantum Key Establishment (BB84): Photons (qubits) over fiber/air; eavesdropping disturbs polarization, detected via authenticated spot-checks (~150 km limit).",
      "Key Storage Overview: Avoid storage (passphrase on-the-fly), Software encrypted under KEK (never plaintext!), Hardware HSMs with LMK & tamper mesh, or Component split.",
    ],
    fullAnswer: {
      definition:
        "Comprehensive key management integrates three core operational stages: unpredictable Key Generation, scalable Key Establishment across endpoints, and tamper-resistant Key Storage at rest.",
      workingSteps: [
        "1. Key Generation Methods (Martin Sec 10.3):\n• Direct Symmetric Generation: Hardware TRNG (thermal noise/ring oscillator) for master keys or CSPRNG for session keys; reject known weak keys.\n• Key Derivation: Derive multiple task-specific keys from one master key via one-way hash: K₁ = h(K || 0) (encryption), K₂ = h(K || 1) (MAC); password-based derivation via PKCS#5 f(P, S, C, L) (Password, Salt, Iteration Count, Length).\n• Generation from Components: No single custodian knows K. Three custodians generate K_A, K_B, K_C and feed them into an HSM combiner: K = K_A ⊕ K_B ⊕ K_C (even two colluding holders learn nothing; generalized by Shamir k-of-n secret sharing).\n• Public-Key Pair Generation: Algorithm-specific (RSA primes, EC scalars); slow pairs generated off-card and imported to smart cards.",
        "2. Key Establishment Methods (Martin Sec 10.4):\n• Key Hierarchies & Key Centres (KC): Avoids n(n−1)/2 pairwise master keys (4,950 for 100 users) by sharing n master keys with a trusted KC:\n  – Key Translation: Alice generates K, sends E_(K_AC)(K) to KC → KC decrypts and sends E_(K_BC)(K) to Bob.\n  – Key Despatch: KC generates K and sends E_(K_AC)(K) || E_(K_BC)(K) to Alice → Alice forwards Bob's half.\n• Unique Key Per Transaction (UKPT): Used in retail POS terminals — derives a new key per transaction from shared seed/counter + terminal ID (Racal vs. Visa Derived).\n• Asymmetric / Agreement: Diffie–Hellman / ECDHE key agreement and Hybrid Encryption (RSA/ECC wraps symmetric session key).\n• Quantum Key Distribution (BB84): Sends polarized qubits; eavesdropping alters states and reveals itself during authenticated parity spot-checks.",
        "3. Key Storage Methods (Martin Sec 10.5):\n• Avoid Storage: Recompute on the fly from user passphrase.\n• Software Storage: NEVER store in plaintext (security by obscurity). Encrypt keys under a Key-Encrypting Key (KEK) stored in hardware or split into components.\n• Hardware Storage (HSMs & Smart Cards): Tamper-resistant HSMs keep a Local Master Key (LMK) permanently inside battery-backed memory; penetration triggers active zeroization.",
      ],
      applicationsAndLimits: [
        "Exam Tip: For P3 Q6(a) and P4 Q6(b) ('methods of key generation, establishment and storage' — 10M), allocate ~3 marks per stage plus a neat 3-level hierarchy or KDC translation/despatch diagram.",
      ],
    },
  },
  {
    id: "BAD703-M3-KEY-HIERARCHIES",
    module: 3,
    topic: "Three-Level Key Hierarchies & Key Establishment Challenges",
    question:
      "Explain the three-level key hierarchy in detail with a neat diagram, and discuss the process of key establishment and its practical challenges.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q6(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "Directly covers P1 Q5(c) (Key Establishment & Challenges, 8M) and P2 Q6(a) (Three-Level Key Hierarchies, 10M).",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "14–24",
      sectionLabel: "Sec 10.4.1 Key Hierarchies & Sec 10.4 Key Establishment Challenges",
      figureLabel: "Fig. 10.2 Three-Level Key Hierarchy",
    },
    crashFormula: "Master Keys (Years, HSM)  ─encrypt→  KEKs (Months)  ─encrypt→  Data / Session Keys (1 Session)",
    crashBullets: [
      "3 Hierarchy Levels (Martin Fig 10.2): (1) Master Keys (top-level, longest key & lifetime, stored in HSMs, backed up in components), (2) Key-Encrypting Keys / KEKs (encrypt lower keys, medium lifetime), (3) Data / Session Keys (encrypt/MAC user data, high exposure, short lifetime).",
      "Core Rule: A key at level L must be at least as strong (long) as all keys below it.",
      "Advantages: Lower keys can be distributed/stored encrypted; frequent rotation of exposed data keys without replacing expensive master keys.",
      "6 Key Establishment Challenges (P1 Q5c): (1) O(n²) pairwise key explosion without KC, (2) Single point of trust/availability at KC, (3) Top-level master keys still need ceremonies/HSMs, (4) Re-keying pre-distributed devices post-deployment, (5) UKPT sync/compromise risks, (6) Quantum distance (~150 km) & authentication limits.",
    ],
    fullAnswer: {
      definition:
        "A key hierarchy structures cryptographic keys into ranked tiers where keys at each level exclusively encrypt keys at the tier immediately below, isolating high-exposure operational keys from ultra-sensitive root keys.",
      workingSteps: [
        "1. Three-Level Key Hierarchy (P2 Q6a, 10M · Martin Fig 10.2):\n• Level 1 — Master Keys: Top-tier keys stored inside HSMs and managed via formal key ceremonies and component backups. Longest lifetime (years) and maximum key length; used ONLY to encrypt KEKs.\n• Level 2 — Key-Encrypting Keys (KEKs): Distributed and stored encrypted under Master Keys; used ONLY to encrypt Data Keys. Shorter lifetime than master keys.\n• Level 3 — Data (Session) Keys: Distributed and stored encrypted under KEKs; directly encrypt/MAC application traffic. Highest exposure and shortest lifetime (often a single session).\n• Design Rule: Key strength/length decreases (or stays equal) moving down the hierarchy; some systems collapse Level 2 into a 2-tier hierarchy (Master → Data).",
        "2. Advantages & Managing Top-Level Keys:\n• Secure distribution/storage (lower keys travel encrypted) and scalable key rotation (front-line data keys rotate cheaply without touching master keys).\n• Top-level master keys are shared between HSMs by regenerating from physical components or running an authenticated key-agreement protocol.",
        "3. Key Establishment Process & Six Core Challenges (P1 Q5c, 8M):\n• Process: Uses AKE/KDC protocols (Key Translation & Key Despatch), Diffie–Hellman, Hybrid Encryption, UKPT, or Quantum BB84.\n• Challenges: (1) Scalability — n(n−1)/2 = 4,950 pairwise keys for 100 users without a KDC; (2) KDC Trust & Availability — central bottleneck/target; (3) Master-Key Bootstrap — hierarchies push root trust onto physical key ceremonies; (4) Pre-distributed Devices — hard to re-key SIMs/set-top boxes after deployment; (5) UKPT Trade-offs — Racal suffers transaction desync, Visa Derived leaks future keys if terminal compromised; (6) Quantum Limits — high cost, ~150 km fiber ceiling, still requires classical authentication.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 3-box vertical pyramid (Master Keys → KEKs → Data Keys) with arrows labeled 'encrypts' and note lifetime/exposure at each tier.",
      ],
    },
  },
  {
    id: "BAD703-M3-KEY-STORAGE-RISKS",
    module: 3,
    topic: "Key Storage Mechanisms: Software vs. Hardware (HSM), Tamper Resistance & Risk Zones",
    question:
      "Describe key storage mechanisms in Software and Hardware (HSMs & Tamper-Resistance techniques), explain the four Key Storage Risk Zones, and discuss backup, archival, and recovery.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q5(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q5(c)", "Q6(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    withinPaperNotes: "Covers 3 distinct PYQ questions: P1 Q5(b) Storage Mechanisms, P2 Q5(c) Risk Zones, and P2 Q6(b) SW & HW Storage (10M).",
    priority: "2-of-4",
    whyImportant:
      "Essential Module 3 deep dive (Martin Sec 10.5) covering HSM tamper defenses and the 2×3 Risk Zone matrix.",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "25–33",
      sectionLabel: "Sec 10.5 Key Storage (Software, Hardware, Risk Zones, Backup/Archival)",
      figureLabel: "Fig. 10.6 Key Storage Risk Zones",
    },
    crashFormula: "Risk Zones = Device (General / Dedicated / Specialised) × Environment (Uncontrolled / Partial / Controlled)",
    crashBullets: [
      "Avoiding Storage: Derive keys on-the-fly from a user passphrase (zero disk footprint, security = passphrase strength).",
      "Software Storage: Storing keys in clear is forbidden ('security by obscurity' — diffing binaries exposes keys). Encrypt under a KEK held in hardware or split components.",
      "Hardware Storage (HSM): Dedicated tamper-resistant processor holding Local Master Key (LMK) in battery-backed memory; penetration triggers instant zeroization.",
      "8 HSM Tamper Defenses: Micro-switches, Anti-drill electronic mesh, Epoxy resin, Temperature detectors, Light diodes, Tilt/movement switches, Voltage/current monitors, Security chips (evaluated under FIPS 140).",
      "4 Risk Zones (P2 Q5c): Zone 1 (General + Uncontrolled: home PC/portable POS, highest risk), Zone 2 (General + Controlled: locked office PC), Zone 3 (Specialised + Uncontrolled: ATM), Zone 4 (Specialised + Controlled: bank/CA data center, highest security).",
    ],
    fullAnswer: {
      definition:
        "Cryptographic keys are most vulnerable when 'sitting around' at rest; Key Storage combines software encryption, tamper-resistant Hardware Security Modules (HSMs), and environmental controls matched to risk zones.",
      workingSteps: [
        "1. Software Key Storage (P2 Q6b):\n• Plaintext ('In the Clear'): Cheapest and most dangerous — relies on security by obscurity (developer knows locations; binary diffing reveals keys).\n• Encrypted Under a KEK: Encrypt stored keys under a Key-Encrypting Key (KEK), which itself is either generated on the fly from a passphrase, stored inside hardware (most common), or split into smart-card components.",
        "2. Hardware Key Storage — HSMs & Smart Tokens (P2 Q6b):\n• Hardware Security Modules (HSMs): Dedicated tamper-resistant appliances performing fast crypto while keeping a Local Master Key (LMK) permanently inside battery-backed memory. Operational keys live inside or outside encrypted under the LMK.\n• Eight Tamper-Resistance Mechanisms: (1) Micro-switches (casing open), (2) Electronic anti-drilling mesh, (3) Epoxy resin encapsulation, (4) Abnormal temperature detectors (freeze attacks), (5) Light-sensitive diodes, (6) Mercury tilt/movement switches, (7) Voltage/current glitch detectors, (8) Shielded security microprocessors. Evaluated against FIPS 140.\n• Smart Cards / Tokens: Portable, low-cost hardware suited for individual user keys (not system root keys).",
        "3. Four Key Storage Risk Zones (P2 Q5c, 6M · Martin Fig 10.6):\n• Dimensions: Device type (General-purpose, Dedicated, Specialised) vs. Environment (Uncontrolled, Partially Controlled, Controlled).\n• Zone 1 (General Device, Uncontrolled/Partial Env): Lowest security, highest risk (e.g., encrypted files on home laptop or portable POS).\n• Zone 2 (General Device, Controlled Env): Better physical/network perimeter (e.g., PC inside locked corporate office).\n• Zone 3 (Specialised Device, Uncontrolled Env): Tamper-resistant device exposed to physical lab removal (e.g., street ATMs).\n• Zone 4 (Specialised Device, Controlled Env): Maximum security & cost (e.g., HSMs inside bank/CA data centers).",
        "4. Backup, Archival & Recovery:\n• Backup: Guard against accidental loss or HSM tamper-wipe; backup must use equal-or-stronger protection (top keys backed up in component form).\n• Archival: Legal retention past expiry (e.g., 5–7 years in banking/stock exchange), destroyed securely afterward.",
      ],
      comparisonTable: {
        headers: ["Zone", "Device Type", "Environment", "Example & Risk Profile"],
        rows: [
          ["Zone 1", "General-purpose / Dedicated", "Uncontrolled / Partial", "Home laptop, mobile POS — highest risk"],
          ["Zone 2", "General-purpose / Dedicated", "Controlled", "Server in locked office — moderate"],
          ["Zone 3", "Specialised (HSM-grade)", "Uncontrolled", "Street ATM — physical removal threat"],
          ["Zone 4", "Specialised (HSM)", "Controlled (Data Center)", "Bank / Root CA vault — maximum security"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: For P2 Q6(b) (10M), cover Software (clear vs KEK), Hardware (HSM + LMK + 6+ tamper techniques + FIPS 140), and Smart Cards.",
      ],
    },
  },
  {
    id: "BAD703-M3-KEY-USAGE-GOVERNANCE",
    module: 3,
    topic: "Key Usage (Separation, Activation, Destruction) & Governing Aspects of Key Management",
    question:
      "Explain the importance of Key Usage (Key Separation, Masquerade Attacks, Key Change, Activation, Destruction) and Secure Storage, and describe the Governing Aspects of Key Management (Policies, Practices, Procedures & Key Ceremonies).",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q5(b)", "Q6(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q5(b)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    withinPaperNotes: "Covers P3 Q5(b) Governing Aspects (10M), P3 Q6(b) Key Usage & Storage (10M), and P4 Q5(b) Key Usage & Secure Storage (10M).",
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency (3 × 10M questions!) + Video Q3.4. Must know Key Separation (PIN vs MAC), Key Masquerade attack, and the 4-role Key Ceremony!",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "34–45",
      sectionLabel: "Sec 10.6 Key Usage & Sec 10.7 Governing Key Management",
      figureLabel: "Fig. 10.7 Key Masquerade Attack & Key Ceremony Phases",
    },
    crashFormula: "Enforce Key Separation (Variant Keys / ANSI TR-31 / X.509 KeyUsage)   |   Governance: Policies → Practices → Procedures",
    crashBullets: [
      "Key Separation Principle: A single key must NEVER be reused across different cryptographic roles (e.g., PIN-generation key misused as CBC-MAC key leaks PINs!).",
      "Key Masquerade Attack: Export PIN key under transport key TK, re-import tagged as MAC key → HSM stores under wrong Storage Master Key (SMK₂).",
      "Enforcing Separation: Variant master keys (SMK₁ vs SMK₂), Key Tagging (DES parity bits), ANSI TR-31 key blocks (authenticated header), X.509 KeyUsage extension, or KDF derivation.",
      "Activation & Destruction: Key is only as strong as its activation (passphrase/token); delete ≠ destroy (must overwrite repeatedly with random data — zeroization).",
      "Governance (P3 Q5b): Policies (strategy) → Practices (tactics) → Procedures (step-by-step tasks, e.g., 4-phase Key Generation Ceremony with Operation Mgr, Key Mgr, Custodians, Witnesses).",
    ],
    fullAnswer: {
      definition:
        "Even properly generated and distributed keys fail if used for unauthorized operations or left unmanaged; Key Usage enforces strict role separation, controlled activation, and secure destruction, while Governance codifies policies, practices, and audited procedures.",
      workingSteps: [
        "1. Key Usage Controls (P3 Q6b / P4 Q5b, 10M · Martin Sec 10.6):\n• Key Separation: Never use one key for two roles. Example: If an HSM computes a PIN by encrypting an account number with PGK, and an attacker invokes CBC-MAC on that account number using the same key, the MAC output reveals the PIN!\n• Key Masquerade Attack: Attacker exports E_TK(PGK) and re-imports it labeled as a MAC key under SMK₂.\n• Enforcing Separation: (1) Variant Storage Master Keys (SMK₁ vs SMK₂); (2) Key Blocks (ANSI TR-31 binds purpose header with MAC); (3) X.509v3 KeyUsage extensions (digitalSignature vs keyEncipherment); (4) Key derivation K₁=h(K||0), K₂=h(K||1).\n• Key Change: Planned (expiry) vs. Unplanned (compromise, staff departure — requires revoking public keys or cascading re-encryption under new master key).\n• Key Activation: Security reduces to activation mechanism (login password, passphrase, or smart-card PIN).\n• Key Destruction: OS file deletion leaves copies; perform multi-pass random overwriting (sanitization) and shred physical media.",
        "2. Governing Key Management (P3 Q5b, 10M · Martin Sec 10.7):\n• Three Governance Tiers:\n  – Policies: High-level strategic rules ('All root keys must reside solely in FIPS 140 HSMs').\n  – Practices: Tactical architectures achieving policies ('Every crypto server deploys an internal HSM').\n  – Procedures: Step-by-step operational scripts ('Key generation ceremony steps').\n• Three Governance Design Principles: By Design (planned from day one), Coherent (unified lifecycle), Integrated (aligned with org risk/audit).\n• Key Generation Ceremony (Example Procedure):\n  – 4 Roles: Operation Manager (venue/HSM setup), Key Manager (policy compliance), Key Custodians (hold physical components, often isolated), Witnesses (independent observers/audit log).\n  – 4 Phases: (1) Initialization → (2) Component Retrieval → (3) Key Generation/Establishment in HSM → (4) Validation & Official Audit Record.",
      ],
      comparisonTable: {
        headers: ["Governance Tier", "Defines", "Example"],
        rows: [
          ["Key Management Policies", "Overall security requirements & strategy", "All master keys must be stored only in hardware (HSM)"],
          ["Key Management Practices", "Tactical mechanisms implementing policy", "Every cryptographic service uses a FIPS 140-3 HSM"],
          ["Key Management Procedures", "Step-by-step operational instructions", "Audited 4-phase Key Generation Ceremony script"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: For P3 Q6(b) and P4 Q5(b), combine Key Usage (Separation + Masquerade + Activation + Destruction) with a crisp summary of Secure Storage (Software KEK vs HSM LMK).",
      ],
    },
  },
  {
    id: "BAD703-M3-X509-CERTIFICATES",
    module: 3,
    topic: "Certification of Public Keys (X.509v3 Certificates), CA Role & Certificate Lifecycle",
    question:
      "Explain the role of public-key certification and X.509 certificates in key management, list X.509 v3 fields, and illustrate the complete Digital Certificate Lifecycle (including Revocation via CRL/OCSP).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(a)", "Q6(b)"], marks: 6 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q5(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q3.5. Covers X.509v3 certificate anatomy, CA/RA roles, Proof of Possession, and CRL vs. OCSP revocation.",
    diagramId: "x509-lifecycle",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "47–59",
      sectionLabel: "Sec 11.1 Certification of Public Keys & Sec 11.2 The Certificate Lifecycle",
      figureLabel: "Fig. 11.1–11.5 X.509 Certificate & Certificate Lifecycle",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-3-2-x509-lifecycle.png",
      figureLabel: "Figure 3.2: X.509 Digital Certificate Lifecycle from Registration to Revocation/Renewal",
      videoPage: "Page 13 (Q3.5)",
    },
    crashFormula: "Cert = Sig_CA( Version || Serial || Algo || Issuer || Validity || Subject || PublicKey || Extensions )",
    crashBullets: [
      "Why Certificates? Solves Assurance of Purpose in open networks — binds Owner Identity + Public Key + Validity + Usage Rights via a trusted CA's digital signature (stopping MITM impersonation).",
      "X.509 v3 Fields: Version, Serial Number, Signature Algorithm, Issuer (CA), Validity (Not Before / Not After), Subject (Owner), Subject Public Key Info, Extensions (KeyUsage, SAN, CRL/OCSP URLs), CA Signature.",
      "Role of CA: (1) Creation/Issuance (verifies info & signs), (2) Revocation (CRL/OCSP), (3) Trust Anchor for relying parties.",
      "Certificate Lifecycle: Key Pair Gen (TTP / Combined / Self-signed) → Registration (RA checks ID + Proof of Possession) → CA Issuance → Push/Pull Distribution & Validation → Revocation (CRL blacklist / OCSP whitelist / rapid expiry) → Renewal.",
      "Key Difference from Symmetric Lifecycle: Certificates are public (no confidentiality needed during storage/distribution), but withdrawal requires explicit revocation (CRL/OCSP).",
    ],
    fullAnswer: {
      definition:
        "A public-key certificate (standardized by X.509 v3) is a digitally signed data structure issued by a trusted Certificate Authority (CA) that binds a subject's identity and usage attributes to their public key, enabling relying parties to verify key authenticity without a centralized online directory.",
      workingSteps: [
        "1. Motivation & Role of Certification / CA (P1 Q6a, 6M · Martin Sec 11.1):\n• Without certification, anyone can publish a fake public key claiming to be Alice (MITM attack).\n• CA Roles: (1) Vetting & Issuance (signs identity + public key + validity), (2) Revocation (invalidating compromised certs), (3) Trust Anchor (root key pre-installed in OS/browsers).\n• Relying Party Verification (3 Checks): (a) Trust the CA, (b) Verify CA signature with CA's public key, (c) Check Subject name, Validity dates, KeyUsage extensions, and CRL/OCSP revocation status.",
        "2. Key Fields of an X.509 v3 Certificate:\n• Version (v3) | Serial Number (unique per CA) | Signature Algorithm | Issuer Name (CA) | Validity Period (Not Before / Not After) | Subject Name (Owner) | Subject Public Key Info (value + algorithm ID) | Extensions (KeyUsage, Subject Alternative Name, CRL/OCSP endpoints) | CA Digital Signature.",
        "3. Digital Certificate Lifecycle (P1 Q6b, 6M & P4 Q5a, 10M · Martin Sec 11.2):\n• Step 1 — Key Pair Generation: Either TTP/CA-generated (closed orgs), Combined (owner generates pair locally, submits CSR — private key never travels), or Self-certified (Root CAs).\n• Step 2 — Registration (RA) & Proof of Possession (PoP): Applicant submits identity credentials + CSR to Registration Authority (RA). PoP prevents an attacker registering Alice's public key under his name (e.g., applicant signs CSR or decrypts RA challenge).\n• Step 3 — CA Issuance: CA binds fields and signs with CA private key.\n• Step 4 — Distribution & Active Use: Pushed by owner (TLS handshake) or pulled from directory; relying party validates signature & status.\n• Step 5 — Revocation (Early Termination): Needed if private key leaks before expiry:\n  – Blacklisting (CRL — Certificate Revocation List): Periodic signed list of revoked serial numbers (suffers update gap delays).\n  – Whitelisting (OCSP — Online Certificate Status Protocol, RFC 6960): Real-time query of certificate validity.\n  – Rapid Expiration: Short-lived certificates (hours/days) eliminate revocation lists.\n• Step 6 — Renewal / Expiry: Re-issue fresh certificate prior to Not-After timestamp.",
      ],
      applicationsAndLimits: [
        "Note: A certificate alone does NOT prove sender identity — the sender must prove possession of the matching private key (e.g., signing the TLS CertificateVerify handshake message).",
      ],
    },
  },
  {
    id: "BAD703-M3-PKI-MODELS",
    module: 3,
    topic: "Public-Key Management Models: Centralised (PKI / IDPKC) vs. Decentralised (Web of Trust)",
    question:
      "Compare centralised and decentralised public-key management models (Closed CA, Hierarchical PKI, Identity-Based PKC, CA-Free, Web of Trust, and Cross-Certified CAs).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q6(c)"], marks: 8 },
    ],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant:
      "Asked for 8M in Dec 2024/Jan 2025 Q6(c) + Video Q3.6. High-scoring comparison table + trust-chain diagrams.",
    textbookSource: {
      pdfName: "BAD703-module-3-textbook (1).pdf",
      pdfPage: "60–72",
      sectionLabel: "Sec 11.3 Public-Key Management Models & Sec 11.4 Alternative Approaches",
      figureLabel: "Fig. 11.6 Certification Hierarchy & Web of Trust",
    },
    crashFormula: "Centralised: Root CA → Intermediate CA → End Entity (PKI)   |   Decentralised: Peer-signed Key Rings (PGP Web of Trust)",
    crashBullets: [
      "Centralised Models: Trust anchored in one central CA / Root CA / Trusted Key Centre (TKC) — Closed Single CA, Hierarchical PKI (Root → CA1/CA2 → Users), Identity-Based PKC (IDPKC — email/ID is public key, TKC derives private keys; suffers key escrow).",
      "Decentralised Models: Trust distributed across peers or multiple independent CAs — CA-Free (direct key exchange), Web of Trust (PGP — users sign each other's keys forming transitive trust chains), Cross-Certified Distributed CAs (e.g., browser root store).",
      "Centralised Pros/Cons: Strong uniform policies & simple CRLs, ideal for closed/enterprise orgs; but single point of failure / root CA compromise breaks entire tree.",
      "Decentralised Pros/Cons: Scales across open Internet without central bottleneck; but variable assurance, complex liability, and long certificate chains (Alice ← CA1 ← CA2 ← CA3).",
    ],
    fullAnswer: {
      definition:
        "Public-key management models classify how relying parties establish trust in a certificate owner's public key—ranging from strictly hierarchical centralised authorities to peer-driven decentralised trust networks.",
      workingSteps: [
        "1. Centralised Public-Key Management Models (Martin Sec 11.3):\n• Closed Certification Model: A single CA issues and manages all certificates under uniform policies and CRLs inside one organization.\n• Certification Hierarchy (Hierarchical PKI): A single Root CA signs Intermediate CAs (CA₁, CA₂), which sign end-entity certificates (Alice, Bob). Relying party verifies the chain up to the pre-trusted Root CA (used on the Web / HTTPS).\n• Identity-Based Public-Key Cryptography (IDPKC): Eliminates certificates altogether — user's email/ID string IS their public key, and a central Trusted Key Centre (TKC) computes every private key using a system master secret (drawback: inherent key escrow).",
        "2. Decentralised Public-Key Management Models (Martin Sec 11.3–11.4):\n• CA-Free / Direct Trust Model: Owner distributes self-signed key directly (SSH known_hosts, business card); relying party bears all verification risk.\n• Web of Trust (PGP): No central CA — users act as 'lightweight CAs' signing peers' keys to build public key rings. Relying party trusts Alice's key via transitive trust through mutually trusted signers.\n• Connected / Cross-Certified CAs: Independent CAs cross-certify one another, forming trust paths (Alice ← CA₁ ← CA₂ ← CA₃); web browsers embed dozens of independent Root CAs.",
      ],
      comparisonTable: {
        headers: ["Aspect", "Centralised (Single CA / Hierarchy / IDPKC)", "Decentralised (Web of Trust / Cross-Certified CAs)"],
        rows: [
          ["Trust Anchor", "One Root CA or Trusted Key Centre (TKC)", "Peers (key rings) or multiple independent CAs"],
          ["Best Environment", "Closed organizations, enterprise / TLS PKI", "Open Internet, PGP communities, federated orgs"],
          ["Policy Assurance", "High & uniform (strict RA vetting)", "Variable (depends on peer/CA reputation)"],
          ["Revocation & Liability", "Simple — unified CRL/OCSP & clear legal CP", "Complex — conflicting policies & multi-hop chains"],
          ["Scalability & Risk", "Root CA is bottleneck / single point of failure", "High scalability; complex chain verification"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Draw both (a) Root CA → CA₁/CA₂ → Alice/Bob tree and (b) Peer-to-peer Web of Trust mesh alongside the 5-row comparison table for full 8/10 marks.",
      ],
    },
  },
  {
    id: "BAD703-M4-WEB-SECURITY-SSL-TLS",
    module: 4,
    topic: "Web Security Considerations, Threats, Traffic Security Approaches & SSL vs. TLS",
    question:
      "Explain Web Security considerations, the four threat categories (Integrity, Confidentiality, DoS, Authentication), web traffic security placement (Network vs. Transport vs. Application), and compare SSL vs. TLS.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(a)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(a)"], marks: 8 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q4.1. Covers Stallings Ch. 17.1 Web Security Threats, TCP/IP security placement, and SSL vs TLS comparison.",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "1–3",
      sectionLabel: "Sec 17.1 Web Security Considerations",
      figureLabel: "Fig. 17.1 Relative Location of Security Facilities in the TCP/IP Stack",
    },
    crashFormula: "Network Layer (IPsec)  |  Transport Layer (SSL / TLS — HTTPS port 443)  |  Application Layer (Kerberos / S/MIME)",
    crashBullets: [
      "Why Web Security? Browsers & servers are easy to deploy yet hide complex flaws; a compromised Web server exposes internal enterprise networks; untrained end-users lack defensive tools.",
      "4 Web Security Threats: (1) Integrity (data/memory modification, Trojan browser → checksums), (2) Confidentiality (eavesdropping → encryption/proxies), (3) Denial of Service (thread/DNS flooding → hard to prevent), (4) Authentication (impersonation/forgery → crypto).",
      "3 Placement Layers (Stallings Fig 17.1): Network level (IPsec — transparent to apps), Transport level (SSL/TLS above TCP — protects HTTPS/SMTP/FTP), Application level (S/MIME, Kerberos — app-tailored).",
      "Importance of TLS (RFC 5246 / TLS 1.3): Encrypts URLs, cookies, forms, headers & payloads over HTTPS (port 443); authenticates servers via X.509 certs; defends against POODLE/BEAST/CRIME.",
    ],
    fullAnswer: {
      definition:
        "Web Security protects client/server HTTP interactions over untrusted TCP/IP networks against passive eavesdropping and active tampering, impersonation, or denial-of-service attacks.",
      workingSteps: [
        "1. Web Security Considerations & Threat Matrix (P1 Q7a / P3 Q7a · Stallings Sec 17.1):\n• Why Tailored Tools Are Mandatory: (1) Web software is extraordinarily complex with hidden bugs; (2) A subverted Web server serves as a launchpad into internal databases; (3) Casual users are untrained.\n• Passive Threats: Eavesdropping on login credentials, cookies, and credit cards.\n• Active Threats: Impersonation, tampering messages/web pages in transit, replay attacks, and Denial of Service (DoS).\n• Four Threat Categories: Integrity (modification → cryptographic MACs/checksums), Confidentiality (eavesdropping → encryption), Denial of Service (flooding bogus requests/DNS → rate-limiting/filtering), Authentication (impersonation → X.509 certs & signatures).",
        "2. Security Placement in the TCP/IP Stack (Fig 17.1):\n• Network Level (IPsec): Sits inside IP; transparent to applications and end users; policy filtering selects traffic.\n• Transport Level (SSL/TLS): Sits directly above TCP (protects HTTP → HTTPS port 443, FTP, SMTP); universally built into browsers & servers.\n• Application Level (S/MIME, Kerberos, PGP): Embedded inside specific applications for fine-grained semantics.",
        "3. Importance of TLS & SSL vs. TLS:\n• TLS (RFC 5246 TLS 1.2; RFC 8446 TLS 1.3) evolved from Netscape's SSL (now deprecated due to POODLE/DROWN).\n• Encrypts entire HTTP traffic (URL path, cookies, form inputs, headers, body) via symmetric AEAD ciphers (AES-GCM, ChaCha20), authenticates via X.509 certificates, and achieves 1-RTT handshakes in TLS 1.3.",
      ],
      comparisonTable: {
        headers: ["Feature", "SSL (v2 / v3 — Deprecated)", "TLS (v1.2 / v1.3 — Modern Standard)"],
        rows: [
          ["Security & Status", "Broken (POODLE, DROWN); prohibited by RFC 7568", "Secure; TLS 1.3 drops RC4, SHA-1, static RSA"],
          ["Message Auth", "Ad-hoc MAC construction", "Standardized HMAC (TLS 1.2) / AEAD (TLS 1.3)"],
          ["Handshake Speed", "2 full round-trips (2-RTT)", "TLS 1.3 achieves 1-RTT (and 0-RTT resumption)"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always draw the 3-column TCP/IP layer placement diagram (Network IPsec vs Transport SSL/TLS vs Application Kerberos/S/MIME) and the 4-row Web Threat table.",
      ],
    },
  },
  {
    id: "BAD703-M4-TLS-PROTOCOL",
    module: 4,
    topic: "Transport Layer Security (TLS): Architecture, Record Protocol & 4-Phase Handshake",
    question:
      "Illustrate and explain the working of Transport Layer Security (TLS), covering Session vs. Connection, TLS Record Protocol steps, Change Cipher Spec/Alert protocols, and the 4-phase TLS Handshake Protocol.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(b)"], marks: 6 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q7(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q4.2. Draw the TLS stack + 5-step Record pipeline + 4-phase Handshake diagram!",
    diagramId: "tls-handshake",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "3–20",
      sectionLabel: "Sec 17.2 Transport Layer Security (Record, CCS, Alert, Handshake, HTTPS)",
      figureLabel: "Fig. 17.2 TLS Protocol Stack, Fig. 17.3 Record Protocol & Fig. 17.6 Handshake",
    },
    crashFormula: "Record: Fragment (≤16KB) → Compress → Add HMAC → Encrypt → Prepend 5B Header   |   Master Secret = PRF(pre_master, randoms)",
    crashBullets: [
      "Two-Layer Architecture: Lower layer = TLS Record Protocol (over TCP); Upper layer = Handshake, Change Cipher Spec (CCS), Alert, and Heartbeat protocols + HTTP.",
      "Session vs Connection: A Session (created by Handshake) stores cipher suite, X.509 cert & 48-byte master secret across multiple transient Connections (write keys, IVs, sequence numbers).",
      "TLS Record Protocol (5 Steps): (1) Fragmentation (≤ 2¹⁴ = 16,384 bytes), (2) Compression (optional; disabled in TLS 1.3 due to CRIME), (3) Add HMAC (seq_num || type || ver || len || fragment), (4) Symmetric Encryption (AES/3DES/ChaCha20), (5) Prepend 5-byte Record Header.",
      "4-Phase Handshake Protocol: Phase 1 (client_hello ↔ server_hello: versions, randoms, cipher suite), Phase 2 (Server certificate, server_key_exchange, certificate_request, server_hello_done), Phase 3 (Client cert, client_key_exchange, certificate_verify), Phase 4 (change_cipher_spec + finished ↔ change_cipher_spec + finished).",
      "CCS & Alert: CCS (1 byte = 1) activates pending cipher suite; Alert (2 bytes: warning/fatal + code) terminates on fatal errors (bad_record_mac, handshake_failure).",
    ],
    fullAnswer: {
      definition:
        "Transport Layer Security (TLS, RFC 5246 / RFC 8446) provides end-to-end confidentiality, message integrity, and server/client authentication over reliable TCP connections using two protocol layers: the Record Protocol and four upper-layer management protocols.",
      workingSteps: [
        "1. Session vs. Connection & Protocol Stack (Stallings Fig 17.2):\n• Session: Logical association negotiated by Handshake; holds Session ID, Peer X.509v3 Cert, Compression, CipherSpec, 48-byte Master Secret, and IsResumable flag (amortizes expensive asymmetric handshakes across connections).\n• Connection: Transient peer-to-peer transport carrying client/server Randoms, write MAC secrets, write encryption keys, IVs, and 64-bit sequence numbers.",
        "2. TLS Record Protocol — Five Operations (Fig 17.3):\n• Step 1 (Fragmentation): Splits application data into blocks ≤ 2¹⁴ (16,384) bytes.\n• Step 2 (Compression): Optional lossless compression (null by default; removed in TLS 1.3 to prevent CRIME).\n• Step 3 (Add MAC): Computes HMAC_hash(MAC_write_secret, seq_num || type || version || length || fragment).\n• Step 4 (Encrypt): Encrypts fragment + MAC (+ padding) via AES-128/256, 3DES, or ChaCha20.\n• Step 5 (Prepend 5-Byte Header): Content Type (8b) | Major Version (8b) | Minor Version (8b) | Compressed Length (16b).",
        "3. Change Cipher Spec, Alert & Heartbeat Protocols:\n• Change Cipher Spec (CCS): Single byte (value 1) copying pending cipher state into active current state.\n• Alert Protocol: 2 bytes — Severity (1=warning, 2=fatal) + Alert Code (e.g., close_notify, bad_record_mac, handshake_failure, certificate_revoked).\n• Heartbeat (RFC 6250): Keep-alive request/response echo.",
        "4. Four-Phase TLS Handshake Protocol (Fig 17.6):\n• Phase 1 — Establish Security Capabilities: client_hello (TLS version, 32-byte Random, Session ID, supported CipherSuites) ↔ server_hello (chosen version, server Random, selected CipherSuite).\n• Phase 2 — Server Auth & Key Exchange: Server sends X.509 Certificate chain, optional server_key_exchange (for DHE/ECDHE parameters + signature), optional certificate_request, and server_hello_done.\n• Phase 3 — Client Auth & Key Exchange: Client verifies server cert; sends optional client Certificate; sends client_key_exchange (RSA-encrypted 48-byte pre-master secret, or client ECDHE public share); optional certificate_verify.\n• Phase 4 — Finish & Key Expansion: Both derive 48-byte master_secret = PRF(pre_master, 'master secret', ClientRandom || ServerRandom) and expand keys; both exchange change_cipher_spec + encrypted finished MAC over all handshake messages.",
      ],
      applicationsAndLimits: [
        "Exam Tip: For P4 Q7(a) (10M), draw BOTH the TLS Stack + Record pipeline AND the 4-phase Handshake message flow.",
      ],
    },
  },
  {
    id: "BAD703-M4-IPSEC-OVERVIEW-POLICY",
    module: 4,
    topic: "IP Security (IPsec): Overview, Applications, Benefits, Components & Policies (SPD / SAD)",
    question:
      "Explain the IP Security (IPsec) overview, applications, benefits, key components (RFC documents), and the need for IP Security Policies using SPD and SAD (inbound/outbound packet processing).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q7(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(a)"], marks: 8 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q8(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — Components in P1, Apps & Benefits in P2, Overview & Policy in P3 & P4.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q4.3. Core Module 4 foundation (Stallings Ch. 20.1–20.2).",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "21–31",
      sectionLabel: "Sec 20.1 IP Security Overview & Sec 20.2 IP Security Policy (SPD & SAD)",
      figureLabel: "Fig. 20.1 IPsec VPN Scenario, Fig. 20.2 Architecture & Fig. 20.3–20.4 Processing",
    },
    crashFormula: "SPD Actions: PROTECT (apply AH/ESP via SAD)  |  BYPASS (plaintext)  |  DISCARD (drop packet)",
    crashBullets: [
      "What is IPsec? Suite of IETF protocols securing traffic at the IP Layer (Network Layer) — protecting both security-aware and security-ignorant applications transparently.",
      "4 Applications (P2 Q7a): (1) Site-to-site branch-office VPNs over Internet, (2) Remote user access, (3) Extranet/intranet partner links, (4) Extra layer beneath e-commerce + securing OSPF routing updates.",
      "5 Benefits: Strong firewall perimeter protection, resistant to bypass, transparent to applications (below TCP/UDP), transparent to end users, supports individual remote workers.",
      "Key Components (P1 Q7b): Architecture (RFC 4301), AH (RFC 4302 — auth only), ESP (RFC 4303 — encryption + auth), IKEv2 (RFC 7296 — key exchange), Crypto algorithms, SPD & SAD.",
      "IPsec Policies (P3 Q8a / P4 Q8b): Security Policy Database (SPD) maps traffic selectors (IPs, ports, protocol) to DISCARD / BYPASS / PROTECT; Security Association Database (SAD) holds active SA keys, SPIs, and anti-replay counters.",
    ],
    fullAnswer: {
      definition:
        "IP Security (IPsec) is a suite of open IETF protocols (RFC 4301–4303, RFC 7296) providing authentication, data integrity, access control, anti-replay, and confidentiality directly at the IP layer for IPv4 and IPv6 traffic.",
      workingSteps: [
        "1. Applications & Benefits of IPsec (P2 Q7a, 10M · Stallings Sec 20.1):\n• Applications: (1) Branch-office VPN connectivity over public Internet (replacing leased lines), (2) Secure remote access for off-site employees, (3) Extranet/intranet partner tunnels, (4) Securing routing protocols (OSPF) & e-commerce traffic.\n• Five Benefits: (a) Protects all perimeter traffic crossing firewall/router with zero LAN overhead; (b) Resistant to bypass when firewall is sole entry; (c) Below TCP/UDP — 100% transparent to applications; (d) Transparent to end users (no per-user training); (e) Fine-grained per-host or gateway VPN support.",
        "2. Key Components of IPsec (P1 Q7b, 6M):\n• Architecture (RFC 4301): Defines SPD, SAD, SAs, Transport vs. Tunnel modes.\n• Authentication Header (AH, RFC 4302): Connectionless integrity & origin auth (no encryption; legacy).\n• Encapsulating Security Payload (ESP, RFC 4303): Confidentiality + optional authentication + anti-replay.\n• Internet Key Exchange (IKEv2, RFC 7296): Automated SA negotiation & key management over UDP 500.\n• Cryptographic Suites: AES, HMAC-SHA, Diffie–Hellman/ECDH.",
        "3. Need for IP Security Policy — SPD & SAD Processing (P3 Q8a / P4 Q8b, 10M · Sec 20.2):\n• Why Policies? Not all traffic should be encrypted (e.g., IKE port 500 or HTTPS port 443 already using TLS should BYPASS to avoid double encryption; suspicious DMZ traffic should DISCARD; corporate intranet should PROTECT).\n• Security Policy Database (SPD): Matches packet selectors (Local/Remote IP, Protocol, Ports, User ID) to first matching action: DISCARD, BYPASS, or PROTECT.\n• Security Association Database (SAD): Stores active unidirectional SA parameters (SPI, mode, keys, IVs, sequence counter, anti-replay window, SA lifetime).\n• Outbound Flow: Packet → Search SPD → DISCARD (drop) | BYPASS (send plain IP) | PROTECT → Search SAD (if no SA, invoke IKEv2) → Apply AH/ESP → Forward.\n• Inbound Flow: Packet → Check Protocol (IP vs AH/ESP): if plain IP → check SPD (only BYPASS allowed, else drop); if AH/ESP → lookup SAD by (SPI, Dest IP, Protocol) → decrypt/verify → deliver upward.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the VPN gateway tunnel diagram (Fig 20.1) for Applications & Benefits (P2 Q7a), and the Outbound/Inbound SPD→SAD flowchart (Fig 20.3–20.4) for Policy questions (P3 Q8a / P4 Q8b).",
      ],
    },
  },
  {
    id: "BAD703-M4-IPSEC-SA-SPI",
    module: 4,
    topic: "Security Associations (SA), Security Parameters Index (SPI) & Combining SAs",
    question:
      "Explain Security Associations (SAs) and Security Parameters Index (SPI) in IPsec, list the SAD entry parameters, and illustrate the four basic combinations of Security Associations (Transport Adjacency vs. Iterated Tunneling).",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(b)", "Q8(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q8(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q7(c)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q4.4. Covers SA 3-tuple, SPI role, SAD parameters, Transport Adjacency vs Iterated Tunneling, and the 4 basic SA combinations.",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "28–42",
      sectionLabel: "Sec 20.2 Security Associations & Sec 20.4 Combining Security Associations",
      figureLabel: "Fig. 20.10 Basic Combinations of Security Associations",
    },
    crashFormula: "SA = ⟨ Security Parameters Index (SPI, 32-bit),  IP Destination Address,  Security Protocol ID (AH or ESP) ⟩",
    crashBullets: [
      "Security Association (SA): A one-way (simplex) logical relationship between sender & receiver applying AH or ESP services; bidirectional communication requires TWO SAs.",
      "SA 3-Tuple Identifier: (1) SPI (32-bit unsigned local index in AH/ESP header), (2) Destination IP Address, (3) Security Protocol Identifier (AH=51 or ESP=50).",
      "Role of SPI (P3 Q7c): Fast 32-bit lookup key allowing the receiver to select the exact SAD entry (keys, mode, anti-replay counter) and decoupling AH/ESP from key management.",
      "Bundling SAs (2 Ways): (1) Transport Adjacency (apply AH & ESP sequentially to same IP packet without tunneling), (2) Iterated Tunneling (nested IP tunnels across gateways).",
      "4 Basic SA Combinations (P1 Q8c / P2 Q8b): Case 1 (End-to-End Host↔Host), Case 2 (Gateway↔Gateway VPN tunnel), Case 3 (Gateway Tunnel + End-to-End SAs), Case 4 (Remote Host ↔ Gateway Tunnel + Host SA).",
    ],
    fullAnswer: {
      definition:
        "A Security Association (SA) is a one-way logical connection between an IPsec sender and receiver that defines the exact cryptographic protocols, algorithms, keys, and modes protecting traffic; it is uniquely identified by the 3-tuple ⟨SPI, Destination IP, Protocol ID⟩.",
      workingSteps: [
        "1. Security Association (SA) & Security Parameters Index (SPI) (P1 Q8b / P3 Q7c, 6M):\n• One-Way Nature: SAs are unidirectional; full-duplex traffic requires one inbound and one outbound SA.\n• Unique 3-Tuple Identification:\n  (1) SPI (32-bit unsigned integer): Assigned by receiver, carried in AH/ESP headers; acts as an O(1) lookup key into the SAD.\n  (2) IP Destination Address: Endpoint (host, router, or firewall).\n  (3) Security Protocol ID: Indicates AH (51) or ESP (50) — an SA implements one protocol, never both.\n• Key SAD Entry Parameters: SPI, 32-bit Sequence Counter, Sequence Overflow Flag, Anti-Replay Window (default 64), AH/ESP crypto algorithms & keys, SA Lifetime (seconds/bytes), Mode (Transport/Tunnel/Wildcard), Path MTU.",
        "2. Combining Security Associations — SA Bundles (P1 Q8c, 8M / P2 Q8b, 10M · Sec 20.4):\n• Why Bundle? Since one SA implements either AH or ESP (or separate host vs. gateway protection is needed), multiple SAs are chained into an SA bundle.\n• Two Bundling Mechanisms:\n  – Transport Adjacency: Apply two protocols (e.g., inner ESP transport + outer AH transport) to the same IP packet without adding outer IP headers.\n  – Iterated Tunneling: Nest multiple tunnel-mode SAs across intermediate gateways (each adds a new outer IP header).\n• Authentication + Confidentiality Options: (a) ESP with auth option; (b) Transport adjacency (ESP inside AH authenticates original IP header too); (c) Transport–Tunnel bundle (inner AH transport + outer ESP tunnel encrypts the authentication tag).",
        "3. Four Basic SA Combinations (Stallings Fig 20.10):\n• Case 1 (End-to-End): Both hosts implement IPsec — AH transport, ESP transport, ESP+AH transport adjacency, or inside a host-to-host tunnel.\n• Case 2 (Gateway-to-Gateway VPN): Only security gateways implement IPsec — single ESP/AH tunnel SA across the Internet.\n• Case 3 (Gateway Tunnel + End-to-End): Combines Case 2 VPN tunnel between corporate gateways with Case 1 host-to-host SAs for sensitive applications.\n• Case 4 (Remote Host): Mobile user establishes a tunnel SA to corporate firewall over the Internet, plus an optional end-to-end SA to an internal server.",
      ],
      applicationsAndLimits: [
        "Exam Tip: For P1 Q8(c) / P2 Q8(b), always sketch the 4 cases of Stallings Fig 20.10 (Host*–Gateway* diagrams) and note Transport Adjacency vs Iterated Tunneling.",
      ],
    },
  },
  {
    id: "BAD703-M4-IPSEC-ESP",
    module: 4,
    topic: "Encapsulating Security Payload (ESP): Packet Format, Fields, Anti-Replay & Transport vs. Tunnel Mode",
    question:
      "Describe the Encapsulating Security Payload (ESP) protocol in IPsec, detailing all packet fields, padding purposes, anti-replay window, and Transport Mode vs. Tunnel Mode with neat diagrams.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q8(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q7(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(b)"], marks: 6 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q8(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — 6M in P1/P3, 10M in P2/P4.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q4.5. Must draw BOTH the 32-bit ESP packet format diagram and the Transport vs. Tunnel scope diagram!",
    diagramId: "esp-modes",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "32–39",
      sectionLabel: "Sec 20.3 Encapsulating Security Payload (ESP)",
      figureLabel: "Fig. 20.5 ESP Packet Format, Fig. 20.6 Anti-Replay Window & Fig. 20.8 Transport vs Tunnel",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-4-2-esp-modes.png",
      figureLabel: "Figure 4.2: IPsec Encapsulating Security Payload (ESP) Transport vs. Tunnel Mode",
      videoPage: "Page 16 (Q4.5)",
    },
    crashFormula: "Transport: [Orig IP Hdr | ESP Hdr | Encrypted(TCP+Data+Trailer) | ICV]   |   Tunnel: [New IP Hdr | ESP Hdr | Encrypted(Orig IP+TCP+Data+Trailer) | ICV]",
    crashBullets: [
      "ESP Services (RFC 4303, IP Protocol 50): Confidentiality (AES/3DES), Data Origin Authentication, Connectionless Integrity, Anti-Replay (32-bit Seq No), and Limited Traffic-Flow Confidentiality.",
      "ESP Packet Fields: SPI (32b) | Sequence Number (32b) | Optional IV | Payload Data (variable) | Optional TFC Padding | Padding (0–255B) | Pad Length (8b) | Next Header (8b) | ICV / Auth Data (variable).",
      "Encryption vs Auth Coverage: Payload + Padding + Pad Length + Next Header are Encrypted; SPI + Seq No + Encrypted block are Authenticated (ICV computed AFTER encryption for fast DoS rejection).",
      "3 Purposes of Padding: (1) Match cipher block size, (2) 32-bit word alignment of Pad Length & Next Header, (3) Hide true payload length (traffic-flow confidentiality).",
      "Transport vs Tunnel Mode: Transport encrypts only TCP/UDP payload (end-to-end hosts); Tunnel encrypts the ENTIRE original IP packet and prepends a New IP Header (gateway VPNs).",
    ],
    fullAnswer: {
      definition:
        "Encapsulating Security Payload (ESP, RFC 4303, IP Protocol 50) provides confidentiality, optional data origin authentication, connectionless integrity, anti-replay protection, and limited traffic-flow confidentiality for IP packets.",
      workingSteps: [
        "1. ESP Packet Format & Fields (P2 Q7b / P4 Q8a, 10M · Stallings Fig 20.5):\n• Security Parameters Index (SPI, 32 bits): Identifies the SA in the receiver's SAD.\n• Sequence Number (32 bits): Monotonically increasing counter (1..2³²−1) for anti-replay.\n• Initialization Vector (IV, optional): Sent unencrypted at start of Payload Data when needed (e.g., AES-CBC/GCM).\n• Payload Data (variable): Protected TCP/UDP segment (Transport) or entire inner IP packet (Tunnel).\n• Padding (0–255 bytes): Serves 3 purposes — (1) aligns plaintext to cipher block multiple, (2) aligns Pad Length & Next Header on a 32-bit word boundary, (3) masks packet size for partial traffic-flow confidentiality.\n• Pad Length (8 bits) & Next Header (8 bits): Number of pad bytes and encapsulated protocol (TCP=6, IPv4=4).\n• Integrity Check Value (ICV, variable multiple of 32 bits): Keyed MAC computed over ESP Header through ESP Trailer (AFTER encryption so forged/replayed packets are dropped before decryption).",
        "2. Anti-Replay Service (Fig 20.6):\n• Receiver maintains a sliding window of width W (default 64) ending at highest valid sequence N.\n• Packet < N−W → discarded; Packet inside [N−W+1, N] → checked against bitmask & MAC; Packet > N → verified via MAC, then window slides right.",
        "3. Transport Mode vs. Tunnel Mode ESP (Fig 20.8):\n• Transport Mode (Host-to-Host): Inserts ESP header between original IP header and TCP/UDP header; encrypts TCP/UDP + data + trailer, leaving original IP header readable by routers.\n• Tunnel Mode (Gateway-to-Gateway VPN): Encapsulates and encrypts the ENTIRE original IP packet (including original internal IP addresses!), then prepends a New Outer IP Header addressed between security gateways — preventing traffic analysis of internal hosts.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Explicitly mark which fields are ENCRYPTED (Payload + Padding + PadLen + NextHdr) and which are AUTHENTICATED (ESP Hdr + Encrypted block) on your diagram.",
      ],
    },
  },
  {
    id: "BAD703-M4-IKE-PROTOCOL",
    module: 4,
    topic: "Internet Key Exchange (IKE / IKEv2): Importance, Key Determination Features & Phases",
    question:
      "Discuss the importance and key determination features of the Internet Key Exchange (IKE) protocol (cookies, DH groups, nonces, authentication), and illustrate the phases/exchanges of IKEv2.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q7(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q8(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q8(c)"], marks: 6 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q7(b)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — Importance in P1, Features in P2, Phases in P3 & P4.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q4.6. Know both IKE's 5 key-determination features (P2 Q8a) and IKEv2's 4 exchanges / Phase 1–2 (P3 Q8c / P4 Q7b)!",
    textbookSource: {
      pdfName: "BAD703-module-4-textbook (2).pdf",
      pdfPage: "43–51",
      sectionLabel: "Sec 20.5 Internet Key Exchange (IKEv2)",
      figureLabel: "Fig. 20.11 IKEv2 Exchanges & Fig. 20.12 IKE Header",
    },
    crashFormula: "UDP Port 500   |   IKEv2: IKE_SA_INIT (DH + Nonces) → IKE_AUTH (Auth + 1st Child SA) → CREATE_CHILD_SA → INFORMATIONAL",
    crashBullets: [
      "Role & Importance (P1 Q7c): Automates on-demand SA negotiation and session key distribution (typically 4 keys per pair) over UDP port 500 — manual keying cannot scale.",
      "5 Features of IKE Key Determination (P2 Q8a): (1) Cookies to defeat DoS clogging attacks (stateless hash of IPs + ports + local secret), (2) Negotiable DH/ECDH groups, (3) Nonces against replay, (4) Ephemeral DH public exchange, (5) Mutual Authentication (Signatures, Public-Key Enc, or PSK) to stop MITM.",
      "IKEv2 Four Exchanges (P3 Q8c / P4 Q7b): (1) IKE_SA_INIT (negotiates cipher suite, DH keys, nonces → builds encrypted IKE SA), (2) IKE_AUTH (authenticates peers + creates 1st IPsec Child SA in 4 messages total), (3) CREATE_CHILD_SA (adds/rekeys IPsec SAs), (4) INFORMATIONAL (Delete/Notify).",
      "Classic Phase 1 / Phase 2 View: Phase 1 establishes secure bidirectional IKE SA (Main Mode 6 msgs hiding IDs, or Aggressive Mode 3 msgs); Phase 2 (Quick Mode) negotiates unidirectional IPsec AH/ESP SAs + SPIs inside the Phase 1 tunnel.",
    ],
    fullAnswer: {
      definition:
        "Internet Key Exchange (IKE / IKEv2, RFC 7296; formerly ISAKMP/Oakley) is IPsec's automated key-management protocol operating over UDP port 500 to mutually authenticate peers, establish shared keys via Diffie–Hellman, and create/rekey/delete IPsec Security Associations.",
      workingSteps: [
        "1. Importance of IKE (P1 Q7c, 8M):\n• Dynamic IPsec deployments need four keys per application pair (inbound/outbound encryption + integrity) plus periodic SA rekeying; manual key entry only works for tiny static setups.\n• IKE automates SA creation, parameter negotiation, and key refresh on demand.",
        "2. Five Features of IKE Key Determination (P2 Q8a, 10M · Stallings Sec 20.5):\n• Basic DH lacks identity auth (MITM risk) and is CPU-heavy (clogging DoS risk). IKE fixes this with:\n  (1) Cookies Against Clogging Attacks: Responder returns a fast stateless cookie = Hash(SrcIP, DstIP, Ports, LocalSecret); only peers receiving replies repeat it before expensive DH modular exponentiation runs.\n  (2) DH Group Negotiation: Supports 768/1024/1536-bit MODP groups or Elliptic Curve groups (2¹⁵⁵, 2¹⁸⁵).\n  (3) Nonces Against Replay: Fresh pseudorandom values N_i, N_r bound into key derivation.\n  (4) Diffie–Hellman Key Exchange: Ephemeral KE_i, KE_r payloads establish forward-secure shared secret.\n  (5) Mutual Authentication Against MITM: Digital signatures, public-key encryption of IDs/nonces, or Pre-Shared Keys (PSK).",
        "3. IKE Phases & IKEv2 Exchanges (P3 Q8c, 6M / P4 Q7b, 10M · Fig 20.11):\n• Classic Two-Phase Model: Phase 1 builds an encrypted, authenticated bidirectional IKE SA (Main Mode = 6 msgs with ID privacy; Aggressive Mode = 3 msgs); Phase 2 (Quick Mode) runs inside that tunnel to negotiate unidirectional AH/ESP Child SAs, SPIs, and fresh session keys (optional PFS).\n• IKEv2 Four Pairwise Exchanges:\n  – (1) IKE_SA_INIT: HDR, SA_i1, KE_i, N_i ↔ HDR, SA_r1, KE_r, N_r, [CERTREQ] → sets up encrypted/authenticated IKE SA.\n  – (2) IKE_AUTH: Encrypted SK{ID, AUTH, SA_i2, TS_i, TS_r} ↔ SK{ID_r, AUTH, SA_r2, TS_i, TS_r} → authenticates peers and establishes the FIRST IPsec Child SA in 4 messages.\n  – (3) CREATE_CHILD_SA: Creates additional IPsec SAs or rekeys existing IKE/Child SAs.\n  – (4) INFORMATIONAL: Carries Delete, Notify (error/cookie), and Configuration payloads.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Mention BOTH the 2-Phase summary (Phase 1 IKE SA + Phase 2 Child SA) AND the 4 IKEv2 message exchanges (IKE_SA_INIT, IKE_AUTH, CREATE_CHILD_SA, INFORMATIONAL) so any marking key is satisfied.",
      ],
    },
  },
  {
    id: "BAD703-M5-TEXT-DATA-HIDING",
    module: 5,
    topic: "Data Hiding Steps, Features, Applications & Techniques in Text",
    question:
      "Explain the main steps involved in Data Hiding and Extraction with a neat diagram, list its basic features and applications, and discuss various Data Hiding techniques in text (Spacing, Syntactic, Semantic).",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q9(a)", "Q10(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q9(c)", "Q10(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (6 sub-questions across P1–P4)! Covers general data hiding steps, features, apps & text hiding.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q5.1. Salomon Ch. 10.1–10.6 core foundation of Module 5.",
    diagramId: "stego-pipeline",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "1–17",
      sectionLabel: "Sec 10.1 Basic Features & Sec 10.6 Data Hiding in Text",
      figureLabel: "Fig. 10.1 Main Steps of Data Hiding & Extracting",
    },
    crashFormula: "Text Hiding Capacity is lowest: Modifying Spaces (TeX / Line-Shift) · Syntactic (Punctuation) · Semantic (Synonyms)",
    crashBullets: [
      "5 Pipeline Steps (Salomon Fig 10.1): Secret Data + Cover + (Stego-Key) → Embedding Algorithm (uses redundant 'holes' without inflating size) → Stego Cover → Extraction Algorithm + Key → Secret Data (or Yes/No watermark check).",
      "Core Features (P4 Q9c): Embedding Capacity (bpb), Invisibility (perceptual), Undetectability (statistical), Robustness (survives compression/cropping), Tamper Resistance.",
      "7 Applications (P2 Q10b): Covert communication, Copyright Watermarking, Fingerprinting / Traitor Tracing, Tamper-Proofing & Sealing, Privacy under encryption bans, Audio broadcast monitoring, Feature tagging.",
      "3 Text Data Hiding Techniques (P1 Q9a / P3 Q9a / P4 Q10a): (1) Modifying Spaces (end-of-sentence, end-of-line, interword spaces '1-word-2' = 0 vs '2-word-1' = 1; TeX 1/65536 pt precision), (2) Syntactic (ambiguous Oxford comma, clause reordering), (3) Semantic (thesaurus synonym index e.g. 'child'=2=10 in {bud,chick,child,kid,minor}; sentence ASCII parity).",
    ],
    fullAnswer: {
      definition:
        "Data hiding (steganography) embeds secret payloads or ownership marks inside redundant 'holes' of a digital cover (text, image, audio) without increasing cover size or raising perceptual/statistical suspicion.",
      workingSteps: [
        "1. Main Steps of Data Hiding & Extraction (P2 Q9a, 10M · Salomon Fig 10.1):\n• Inputs: Secret data (ideally compressed & encrypted first), Cover object, optional Stego-key.\n• Embedding: Encoder inserts secret bits into redundant holes of cover without inflating file size, yielding Stego-cover (stegotext / stegoimage).\n• Extraction: Decoder uses matching stego-key to extract secret bits (or outputs Yes/No in blind watermark verification).\n• Classes: Naive (no key), Secret-key, Public-key steganography.",
        "2. Basic Features & Applications (P2 Q10b, 10M / P4 Q9c, 4M):\n• Features: Embedding Capacity (bpb), Invisibility (perceptual transparency), Undetectability (preserves cover statistics), Robustness (survives JPEG/cropping/D-A), Tamper Resistance (50–70 yr copyright life), Cover Escrow vs. Blind.\n• Applications: (1) Covert messaging (posting stegotext/stegoimage publicly under pseudonym); (2) Copyright Watermarking; (3) Fingerprinting / Traitor Tracing (unique spacing per leaked copy); (4) Tamper-proofing / Sealing; (5) Privacy where strong crypto is restricted; (6) Audio caller-ID / ad monitoring; (7) Medical/satellite lossless annotations.",
        "3. Data Hiding Techniques in Text (P1 Q9a / P3 Q9a / P4 Q10a · Salomon Sec 10.6):\n• Why Hard? Text lacks high-entropy visual noise; changing one character is obvious.\n• (a) Modifying Spaces:\n  – End-of-sentence (1 space=0, 2 spaces=1) or End-of-line trailing spaces (stripped by whitespace trimmers).\n  – Interword spaces immune to right-justification: 'single–word–double' = bit 0, 'double–word–single' = bit 1, equal spacing = no bit. TeX controls spaces down to 1 scaled point (1/65,536 pt).\n• (b) Syntactic Methods:\n  – Ambiguous punctuation ('a common, boring, but...' vs 'a common, boring but...') or clause rearrangement ('when you finish this, you can go' ↔ 'you can go when you finish this').\n• (c) Semantic Methods:\n  – Shared Thesaurus Synonym Index: e.g., {bud(00), chick(01), child(10), kid(11)} hides 2 bits per word choice.\n  – Sentence Parity: Word processor enforces ASCII parity of each sentence = next secret bit.\n• (d) Artificial Text Generation: Innocuous text (Nicetext) & CFG Mimic Functions.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Notice the 3 classic text hiding pillars — Modifying Spaces (give the single-word-double rule!), Syntactic (comma/clause swap), and Semantic (synonym index + parity).",
      ],
    },
  },
  {
    id: "BAD703-M5-WATERMARKING",
    module: 5,
    topic: "Watermarking: Properties, Intuitive & Digital Methods, Spatial vs. Frequency & Comparison with Steganography",
    question:
      "What is Watermarking? Discuss intuitive and digital watermarking methods (Spatial vs. Frequency domain), fingerprinting, and list differences between Watermarking and Steganography.",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(b)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q10(c)"], marks: 4 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q5.2. Covers Salomon Sec 10.3–10.5 (Watermarking, Fingerprinting, 12 Intuitive Methods, Digital Spatial/DCT/DWT & Stego vs Watermark table).",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "7–12",
      sectionLabel: "Sec 10.3 Watermarking, Sec 10.4 Intuitive Methods & Sec 10.5 Simple Digital Methods",
    },
    crashFormula: "Steganography: Secret payload valuable, Capacity high   |   Watermarking: Cover valuable, Robustness high",
    crashBullets: [
      "Watermarking: Embeds ownership/copyright ID into valuable digital creations (images, maps, audio, video) without inflating size; must survive cropping, filtering & JPEG compression.",
      "Fingerprinting: Embeds a unique buyer serial number in each distributed copy so pirated copies trace back to the leaker.",
      "Intuitive Methods (Salomon Sec 10.4): Wax tablets, invisible ink, 2nd-letter acrostics ('Accepted you over Neil...'), Bacon's 5-bit biliteral cipher (case/italics), keyword grid, musical notes, microdots.",
      "Digital Methods (Sec 10.5): Disguised files (.DLL), Camouflage (append scrambled file), Spatial-domain LSB / Patchwork redundancy, Frequency-domain mid-band DCT/DWT embedding (robust against JPEG).",
      "Steganography vs Watermarking (P4 Q10c): Stego values the hidden payload (high capacity, fragile); Watermarking values the cover media (low capacity, high robustness).",
    ],
    fullAnswer: {
      definition:
        "Watermarking is the embedding of an ownership, copyright, or buyer-identification mark inside valuable digital media (image, audio, video, or text) so that unauthorized copying, theft, or tampering can be proven.",
      workingSteps: [
        "1. Watermarking & Fingerprinting Concepts (Salomon Sec 10.3):\n• Visible vs. Invisible: Visible overlays deter casual theft; invisible watermarks persist silently for forensic proof.\n• Fragile vs. Robust: Fragile marks break on any pixel edit (proving tamper); Robust marks survive lossy JPEG compression, cropping, filtering, and printing.\n• Fingerprinting: Embeds a distinct serial number per buyer copy to trace piracy/leaks.",
        "2. Intuitive (Historical/Manual) Methods (P1 Q9b / P3 Q10a · Sec 10.4):\n• (1) Wax tablets / hollow-heel hiding; (2) Histiaeus's shaved-head tattoo; (3) Invisible ink (milk/lemon + heat); (4) Acrostic / 2nd-letter text ('Accepted you over Neil...' → 'cover blown'); (5) Microdots shrunk to full-stop size; (6) Bacon's biliteral 5-bit cipher (lowercase vs uppercase/italics); (7) Keyword grid columns ('blah' → cols 2, 12, 1, 8); (8) Musical note encoding.",
        "3. Simple Digital Methods & Spatial vs. Frequency Domain (Sec 10.5):\n• File-system tricks: Disguised DLL files, Camouflage (scrambled payload appended to EXE/JPG), Free disk cluster hiding.\n• Spatial-Domain Watermarking: Modifies pixel LSBs or brightness pairs directly (high capacity, fragile to JPEG).\n• Frequency-Domain Watermarking: Embeds watermark bits in mid-frequency DCT (Discrete Cosine Transform) or DWT (Wavelet) coefficients — highly robust against compression & noise.",
      ],
      comparisonTable: {
        headers: ["Criterion", "Steganography", "Watermarking"],
        rows: [
          ["What Is Valuable?", "The hidden secret message (cover is disposable)", "The cover medium itself (watermark is just an ID)"],
          ["Primary Goal", "Undetectable secret communication", "Prove ownership / copyright / tamper detection"],
          ["Capacity vs. Robustness", "High capacity needed; often fragile to compression", "Low capacity enough; must be robust to JPEG/cropping"],
          ["Decoder Output", "Extracts exact hidden payload", "May simply output Yes/No ('is my mark present?')"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: For P1 Q9(b) (6M) & P3 Q10(a) (10M), define watermarking + fingerprinting, list 5+ intuitive methods with examples (Bacon, microdots, 2nd-letter), and contrast Spatial vs Frequency digital watermarking.",
      ],
    },
  },
  {
    id: "BAD703-M5-INNOCUOUS-MIMIC",
    module: 5,
    topic: "Innocuous Text (NICETEXT) & Mimic Functions (CFG Worked Bit-Hiding)",
    question:
      "Illustrate data hiding in text using Innocuous Text (NICETEXT / Steganosaurus) and Mimic Functions (Context-Free Grammar), with worked encoding/decoding examples and applications.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q9(c)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q10(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q9(b)", "Q10(b)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    withinPaperNotes: "3/4 papers! P3 Q10(b) & P4 Q9(b) ask Innocuous Text; P1 Q9(c) & P4 Q10(b) ask Mimic Functions.",
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q5.3. Know BOTH 'a man longed this brush' (NICETEXT) and 'The large ladder was waiting' (Mimic CFG 0100110)!",
    diagramId: "mimic-cfg",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "14–23",
      sectionLabel: "Sec 10.7 Innocuous Text & Sec 10.8 Mimic Functions",
      figureLabel: "Fig. 10.3–10.6 NICETEXT & Mimic Function CFG",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-5-1-mimic.png",
      figureLabel: "Figure 5.1: Mimic Function Encoding Secret Bits into Statistically Natural Cover Text",
      videoPage: "Page 18 (Q5.3)",
    },
    crashFormula: "NICETEXT: Bits → Dictionary Index + Style Rule ('a man longed this brush')  |  Mimic: Bits → CFG Production ('The large ladder was waiting')",
    crashBullets: [
      "Why Artificial Text? Automated scanners flag random bytes (encrypted), odd letter frequencies, or banned keywords. Generating valid dictionary words with natural syntax passes every automated check.",
      "Innocuous Text (NICETEXT / Steganosaurus): Uses a Type Dictionary (each category has 2^n words → n bits index a word) + Style Source (syntax templates). Prefix bit-length to handle leftover bits.",
      "NICETEXT Example (16 bits 01 0111 0100 10 1010): Rule [Article Noun Verb Article Noun] → 01('a') 0111('man') 0100('longed') 10('this') 1010('brush') → 'a man longed this brush.' Decoder needs ONLY the dictionary!",
      "Mimic Functions (Peter Wayner): Uses an Unambiguous Context-Free Grammar (CFG) in reverse — secret bits pick production branches (2^n options/rule) matching natural letter/word frequencies.",
      "Mimic Worked Example (bits 0100110): 0('the size') → 10('large') → 01('ladder') → 1('was') → 0('waiting') ⇒ 'The large ladder was waiting.'",
    ],
    fullAnswer: {
      definition:
        "Innocuous Text generators (NICETEXT) and Mimic Functions (Peter Wayner) synthesize syntactically valid, statistically natural English sentences directly from secret bits—evading automated entropy, frequency, and keyword surveillance scanners.",
      workingSteps: [
        "1. Innocuous Text — NICETEXT & Steganosaurus (P3 Q10b, 10M / P4 Q9b, 6M · Salomon Sec 10.7):\n• Mechanism: Instead of hiding bits in existing text, bits select words from a shared Type Dictionary (Articles=4 [2b], Nouns=16 [4b], Verbs=16 [4b], Adj=8 [3b], Prep=4 [2b]) guided by a random Style Source rule.\n• Worked Encoding Example (16 bits: 01 0111 0100 10 1010):\n  Rule = Article Noun Verb Article Noun → 01→Article[1]='a', 0111→Noun[7]='man', 0100→Verb[4]='longed', 10→Article[2]='this', 1010→Noun[10]='brush' ⇒ 'a man longed this brush.'\n• Decoding: Decoder ignores punctuation/style rules and looks up each word's index in the dictionary (words in two types like 'spring' share identical positions). Prefix total bit-length as a fixed header.\n• Data Expansion Fix: ~4× expansion solved by Compress → Encrypt → Nicetext → Compress (~20% net growth).",
        "2. Mimic Functions — CFG Text Synthesis (P1 Q9c, 8M / P4 Q10b, 6M · Salomon Sec 10.8):\n• Definition: Uses an Unambiguous Context-Free Grammar (CFG = Terminals, Nonterminals, Productions L→R, Start) in reverse: secret bits select among 2^n right-hand production choices.\n• Worked Example — Hide 0100110:\n  Start → adjective noun tense verb\n  adjective → the size (0) | a size (1)   [1b]\n  size → tiny (00) | small (01) | large (10) | big (11)   [2b]\n  noun → saw (00) | ladder (01) | truth (10) | boy (11)   [2b]\n  tense → is (0) | was (1)   [1b];   verb → waiting (0) | standing (1)   [1b]\n  Bits 0 | 10 | 01 | 1 | 0 ⇒ 'The large ladder was waiting.' Decoding simply parses the sentence back through the CFG!\n• Grammar Rules: Must be Unambiguous (unique parse tree) and preferably Greibach Normal Form (GNF) for easy parsing.\n• Applications: Evading automated intelligence scanners, domain-styled mimicry (baseball commentary), reversible binary-to-text encoding.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Clearly distinguish Innocuous Text (dictionary lookup + style templates; decoder needs only dictionary) from Mimic Functions (CFG grammar rules matching natural statistical distributions).",
      ],
    },
  },
  {
    id: "BAD703-M5-LSB-ENCODING",
    module: 5,
    topic: "LSB (Least Significant Bit) Encoding for Image Steganography (+ Worked Binary Example)",
    question:
      "Explain the Least Significant Bit (LSB) encoding technique for hiding data in images with a worked binary example, capacity vs. imperceptibility trade-off, key-based variants, and steganalysis.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q9(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q9(a)"], marks: 10 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — 6M in P1 and 10M in P2, P3, and P4!",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q5.4. THE #1 guaranteed Module 5 question — always include an 8-byte binary worked table!",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "24–34",
      sectionLabel: "Sec 11.1 LSB Encoding & Sec 11.1.1 Color Lookup Table",
      figureLabel: "Fig. 11.1 Bitplane Degradation & PSNR Trade-off",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-5-2-lsb-psnr.png",
      figureLabel: "Figure 5.2: LSB Steganography Capacity vs. Visual Imperceptibility (PSNR) Trade-off",
      videoPage: "Page 19 (Q5.4/Q5.5)",
    },
    crashFormula: "1-LSB Capacity = 1/8 = 12.5% (3 bits per 24-bit RGB pixel)   |   Pixel change ≤ ±1 (PSNR > 50 dB)",
    crashBullets: [
      "Principle (Romana Machado): Replaces the rightmost bit (b₀, weight 2⁰=1) of each RGB pixel byte with secret bits. Statistically ~50% of LSBs already match; changed bytes shift by only ±1 out of 256 (imperceptible, PSNR > 50 dB).",
      "Worked Binary Example (Hide 'M' = 77 = 01001101): 8 cover bytes [149, 13, 201, 150, 143, 22, 227, 166] → stego bytes [148, 13, 200, 150, 143, 23, 226, 167]. Extraction reads LSBs → 01001101 = 'M'.",
      "Capacity & Cover Precautions: 12.5% of image size (128 KB/MB); blue-channel-only = 4.17%. Use busy images, destroy original cover, never use lossy JPEG compression (destroys LSBs).",
      "Key-Based Security Variants: Key pattern (1011 skip bytes), PRNG pixel spacing, Region-parity LSB, Peano/Hilbert space-filling curves, Aura hash-based addressing.",
      "Steganalysis & Palette Images: Laplace filter P[x,y] = P[x−1,y]+P[x+1,y]+P[x,y−1]+P[x,y+1]−4P[x,y] detects unnatural LSB noise; GIF/BMP hides in 256×3 LUT LSBs.",
    ],
    fullAnswer: {
      definition:
        "Least Significant Bit (LSB) encoding is a spatial-domain image steganography method that embeds secret bits into the lowest-order bit (bit 0) of each pixel byte, altering intensity by at most ±1 so changes are invisible to the human eye.",
      workingSteps: [
        "1. Principle & Worked Binary Example — Hide 'M' (ASCII 77 = 01001101):\n• Take 8 consecutive color channel bytes (e.g., R,G,B of 2.67 pixels) and replace bit b₀ with the 8 secret bits:\n  1. 10010101 (149) + bit 0 → 10010100 (148) [changed]\n  2. 00001101 (13)  + bit 1 → 00001101 (13)  [unchanged]\n  3. 11001001 (201) + bit 0 → 11001000 (200) [changed]\n  4. 10010110 (150) + bit 0 → 10010110 (150) [unchanged]\n  5. 10001111 (143) + bit 1 → 10001111 (143) [unchanged]\n  6. 00010110 (22)  + bit 1 → 00010111 (23)  [changed]\n  7. 11100011 (227) + bit 0 → 11100010 (226) [changed]\n  8. 10100110 (166) + bit 1 → 10100111 (167) [changed]\n• Extraction: Receiver reads bit 0 of bytes 1..8 → 01001101 = 77 = 'M'. (Video also shows 'A' = 65 = 01000001 on 8 bytes.)",
        "2. Capacity, Imperceptibility & Precautions (Salomon Sec 11.1):\n• 1-LSB gives 1 bit/byte = 12.5% capacity with PSNR > 50 dB (imperceptible threshold ≈ 40 dB); using 3–4 LSBs boosts capacity to 37.5–50% but drops PSNR below 40 dB.\n• Hiding only in Blue (human eye least sensitive) yields 4.17% capacity.\n• Precautions: Choose busy textures (skip uniform/sharp-edge regions), destroy original cover, never reuse covers, and compress only losslessly (PNG/BMP — JPEG wipes LSBs).",
        "3. Key-Based Variants & Steganalysis (Sec 11.1.1):\n• Variants: Bit-mask skipping (key 1011), PRNG-spaced pixel indices, Region-parity embedding, Peano/Hilbert curves, and Hash-addressed pixels (Aura).\n• Palette (GIF/BMP): Hide in LSBs of 256×3 color lookup table or sort palette by luminance before modifying indices.\n• Detection: Discrete Laplace operator magnifies pixel-prediction roughness, exposing naive LSB embedding.",
      ],
      mathOrCode: `# 8-byte LSB embedding for 'M' (01001101)
cover = [149, 13, 201, 150, 143, 22, 227, 166]
bits  = [0, 1, 0, 0, 1, 1, 0, 1]
stego = [(c & ~1) | b for c, b in zip(cover, bits)]
# stego = [148, 13, 200, 150, 143, 23, 226, 167]
extracted = [s & 1 for s in stego]  # [0, 1, 0, 0, 1, 1, 0, 1] == 'M'`,
      applicationsAndLimits: [
        "Exam Tip: Always write out the 8-byte table showing Original Binary → LSB → Secret Bit → Stego Byte → Changed? — it immediately anchors a 10-mark answer.",
      ],
    },
  },
  {
    id: "BAD703-M5-BPCS",
    module: 5,
    topic: "BPCS (Bit-Plane Complexity Segmentation) Steganography",
    question:
      "What is BPCS (Bit-Plane Complexity Segmentation) Steganography? Explain Gray-code bitplane decomposition, complexity measure α, conjugation map, and how BPCS enhances security and capacity over LSB.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(b)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q10(a)"], marks: 10 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q5.5. Achieve 50–70% hidden capacity vs LSB's 12.5% while preserving visual shape!",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "35–39",
      sectionLabel: "Sec 11.2 BPCS Steganography",
      figureLabel: "Fig. 11.6–11.7 Bitplanes & 4×4/8×8 Complexity Measure",
    },
    crashFormula: "α = (B–W Border Transitions) / (2·n·(n−1)) ∈ [0,1]   |   Threshold α ≥ 0.3   |   Conjugation: B* = B ⊕ W_checkerboard (α → 1 − α)",
    crashBullets: [
      "Motivation (Eiji Kawaguchi, 1997): Standard 1-LSB caps at ~12.5% capacity and higher LSBs ruin smooth areas. BPCS achieves 50–70% cover capacity by replacing ONLY noise-like 8×8 blocks across ALL bitplanes.",
      "Gray Code Conversion: Converts pixel values from pure binary to Canonical Gray Code so single-intensity steps don't flip multiple upper bitplanes (Hamming-cliff distortion).",
      "Complexity Measure α: Partition each bitplane into 8×8 blocks; α = (horizontal + vertical bit transitions) / 112 (24 for 4×4; max α = 1 for checkerboard). Blocks with α ≥ 0.3 are noise-like (informative blocks left intact).",
      "Conjugation Map: If a 64-bit secret block has α < 0.3 (too simple), XOR it with an 8×8 checkerboard (conjugation) so α becomes 1 − α > 0.7; store conjugation flags using 1 indicator bit per 63-bit map block.",
      "Security Advantage (P1 Q10b): Leaves visible image shapes untouched, compresses/encrypts secret blocks to look random, needs no location table (decoder re-runs α ≥ 0.3 test), and never increases cover size.",
    ],
    fullAnswer: {
      definition:
        "Bit-Plane Complexity Segmentation (BPCS), introduced by Eiji Kawaguchi (1997), decomposes an image into Gray-coded bitplanes and replaces only complex, noise-like 8×8 blocks (complexity α ≥ 0.3) across all bitplanes with secret data—achieving 50–70% payload capacity without visual distortion.",
      workingSteps: [
        "1. Bitplanes & Gray Coding (Salomon Sec 11.2):\n• An 8-bit grayscale image has 8 bitplanes (24 for RGB). Upper bitplanes carry recognizable shapes, yet also contain complex noise-like patches.\n• Converting pixel intensities to Gray Code (consecutive numbers differ by 1 bit) distributes noise uniformly across bitplanes and eliminates Hamming-cliff artifacts.",
        "2. Complexity Measure α & Embedding Steps:\n• Partition each bitplane into 8×8 blocks (64 bits). Compute complexity α = (total vertical + horizontal differing adjacent bit pairs) ÷ (2·n·(n−1)) [denominator = 112 for 8×8, 24 for 4×4].\n• Worked 4×4 Example (Textbook Fig 11.7c): 11 vertical + 11 horizontal transitions → α = 22/24 = 0.917 ≥ 0.3 (complex!).\n• Step 1: Compress (& optionally encrypt) secret data into 64-bit blocks.\n• Step 2: If a secret block has α < 0.3, conjugate it (XOR with 8×8 checkerboard W) so α_new = 1 − α ≥ 0.7.\n• Step 3: Replace every cover block having α ≥ 0.3 with a secret block; store the Conjugation Map in remaining complex blocks (63 info bits + 1 conjugation indicator bit per map block).",
        "3. How BPCS Enhances Security (P1 Q10b, 6M):\n• Shape-informative smooth regions (α < 0.3) are completely untouched → high visual invisibility.\n• Compressed/encrypted data blocks match natural noise statistics (α ≥ 0.3).\n• Decoder locates embedded blocks automatically using the exact α ≥ 0.3 test — no secret location list exists for an attacker to discover.\n• Cover file size never changes.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Contrast BPCS (50–70% capacity, Gray code, α ≥ 0.3 across all bitplanes) directly with 1-LSB (12.5% capacity, LSB plane only) for easy full marks.",
      ],
    },
  },
  {
    id: "BAD703-M5-LOSSLESS-HIDING",
    module: 5,
    topic: "Lossless (Reversible) Data Hiding in Images & Applications",
    question:
      "Discuss Lossless (Reversible) Data Hiding techniques in images (General Compression-Append flow, RS Embedding, Pixel-Value Pair, JPEG DCT & GIF Palette methods) and their critical applications.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q10(c)"], marks: 8 },
    ],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant:
      "Asked for 8M in Dec 2024/Jan 2025 Q10(c) + Video Q5.6. Crucial for medical X-rays, spy satellites, and fine art.",
    textbookSource: {
      pdfName: "BAD703-module-5-textbook (1).pdf",
      pdfPage: "40–48",
      sectionLabel: "Sec 11.3 Lossless Data Hiding (RS, Pixel-Pair, JPEG, GIF)",
    },
    crashFormula: "Reversible Flow: Compress Cover Feature → Append Secret Payload → Embed → Extract & Restore Exact Original Cover",
    crashBullets: [
      "Definition: Unlike LSB/BPCS (which permanently overwrite bits), Lossless / Reversible Data Hiding allows exact bit-for-bit reconstruction of the original cover image after secret extraction.",
      "General 4-Step Recipe (Fridrich): (1) Identify modifiable cover part, (2) Losslessly compress it, (3) Append secret payload, (4) Embed combined bitstream.",
      "RS Lossless Embedding: Groups n adjacent pixels; smoothness f(G) + LSB flip F classifies Regular (R), Singular (S), Unusable (U). Compresses sparse RS bitstring (since N_R > N_S) and encodes bits via R↔1, S↔0 (~0.019–0.12 bpp).",
      "Video Techniques (Difference Expansion & Histogram Shifting): Tian's DE pairs (x,y) → average l=⌊(x+y)/2⌋, diff h=x−y, embeds bit b in h'=2h+b; Ni's Histogram Shifting shifts bins between peak P and zero Z.",
      "JPEG / GIF & 3 Applications: JPEG compresses medium-freq DCT LSBs (or halves Q_ij); GIF duplicates common color d in unused palette slot. Used in Medical X-rays, Military/Satellite imagery, and Online Art.",
    ],
    fullAnswer: {
      definition:
        "Lossless (reversible, invertible, distortion-free) data hiding embeds secret information or watermarks into a cover image in such a way that the decoder can both extract the payload and mathematically restore the exact original cover bit-for-bit.",
      workingSteps: [
        "1. General Lossless Principle (Salomon Sec 11.3):\n• (1) Select cover components to modify; (2) Losslessly compress those components; (3) Concatenate Compressed Cover Data + Secret Payload; (4) Embed into the cover. Decoding reverses the steps to restore every original pixel.",
        "2. Key Reversible Techniques:\n• RS Lossless Embedding (Fridrich): Partitions image into n-pixel groups G; uses smoothness function f(G) = Σ|p_(i+1)−p_i| and LSB-flipping permutation F (0↔1, 2↔3…) to classify groups as Regular (f(F(G)) > f(G)), Singular (f(F(G)) < f(G)), or Unusable. Because natural images satisfy N_R > N_S, the RS bitstring is sparse and compresses tightly — freeing space to embed secret bits by flipping groups to match R=1, S=0 (capacity 0.019–0.12 bpp).\n• Pixel-Value Pair Method: Picks two close pixel values (x, y) with skewed frequencies, compresses their binary occurrence map, and toggles x↔y to embed bits.\n• Difference Expansion (Tian, Video Q5.6) & Histogram Shifting (Ni): DE expands pixel-pair difference h'=2h+b (reversible via b=h' mod 2, h=⌊h'/2⌋); Histogram Shifting shifts histogram bins between peak P and zero Z to free P+1.\n• Lossless JPEG & GIF: JPEG compresses mid-frequency quantized DCT LSBs (or halves quantization step Q_ij); GIF (<256 colors) clones frequent color d into an unused palette slot (pointer i=0, j=1).",
        "3. Three Critical Applications:\n• (1) Medical Imaging (X-rays / MRI / CT): Embedding patient/hospital watermarks where even a 1-bit pixel error could alter diagnosis.\n• (2) Military & Spy-Satellite Imagery: Inspected at extreme zoom where zero distortion is mandatory.\n• (3) High-Value Digital Art Sales: Proving ownership while guaranteeing pixel-exact originals to buyers.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Mention Fridrich's RS method + JPEG/GIF lossless hiding (from textbook) AND Difference Expansion / Histogram Shifting (from Video Q5.6) + all 3 applications (Medical, Satellite, Fine Art).",
      ],
    },
  },
];
