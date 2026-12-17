import { QuestionItem } from "@/types/study";

export const BAD703_M1_M2_QUESTIONS: QuestionItem[] = [
  {
    id: "BAD703-M1-NETSEC-MODEL",
    module: 1,
    topic: "Model for Network Security, Symmetric Cipher Model & Cryptographic Dimensions",
    question:
      "Explain the general Model for Network Security and the Simplified Symmetric Cipher Model with neat diagrams. List the four basic design tasks and three independent dimensions of cryptographic systems.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q1(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(a)"], marks: 10 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU papers + Video Q1.1. Foundational Module 1 opener combining Stallings Ch. 1.8 (Network Security & Access Security Models) and Ch. 3.1 (Symmetric Cipher Model).",
    diagramId: "netsec-model",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "1–6",
      sectionLabel: "Sec 1.8 A Model for Network Security & Sec 3.1 Symmetric Cipher Model",
      figureLabel: "Fig. 1.5 Model for Network Security & Fig. 3.1 Symmetric Cipher Model",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-1-1-netsec.png",
      figureLabel: "Figure 1.1: General Model for Network Security (Sender, TTP, Opponent, Recipient)",
      videoPage: "Page 1 (Q1.1)",
    },
    crashFormula: "Y = E(K, X)   |   X = D(K, Y)   (Kerckhoffs' Principle: secrecy in key K only)",
    crashBullets: [
      "Network Security Model Components: (1) Security-related transformation on message X (encryption or authentication code), and (2) Secret information (key K) shared by principals, unknown to opponent.",
      "Trusted 3rd Party (TTP): Distributes secret keys securely or arbitrates authenticity disputes across an untrusted information channel.",
      "4 Basic Design Tasks: (1) Design security transformation algorithm, (2) Generate secret information, (3) Distribute/share secret info, (4) Specify protocol (e.g., TLS, IPsec).",
      "Symmetric Cipher 5 Ingredients: Plaintext X, Encryption Algo E, Secret Key K, Ciphertext Y = E(K, X), Decryption Algo D recovering X = D(K, Y).",
      "3 Cryptographic Dimensions: Type of Operations (Substitution vs. Transposition), Number of Keys (Symmetric vs. Asymmetric), Plaintext Processing (Block vs. Stream).",
    ],
    fullAnswer: {
      definition:
        "A Model for Network Security (Stallings Fig. 1.5) captures how a message X is transferred from a sender to a recipient across an untrusted Internet information channel monitored by a passive or active opponent, using a security-related transformation and shared secret information.",
      workingSteps: [
        "1. General Model for Network Security (Stallings Sec 1.8, Fig 1.5):\n• Two Principals (Sender & Recipient) cooperate over a logical information channel (routed via TCP/IP).\n• Component 1 — Security-Related Transformation: Scrambles the message (encryption) so an opponent cannot read it, or attaches a message-dependent code to verify sender authenticity.\n• Component 2 — Secret Information (Key K): Shared by the two principals and kept hidden from the opponent.\n• Trusted Third Party (TTP): Optional arbiter or Key Distribution Center (KDC) that securely distributes secret keys to principals or resolves authenticity disputes.\n• Opponent: Threatens confidentiality (passive eavesdropping) or integrity/authenticity (active tampering).",
        "2. Four Basic Tasks in Designing a Security Service:\n• Task 1: Design an algorithm for the security-related transformation such that an opponent cannot defeat its purpose.\n• Task 2: Generate the secret information (keys) to be used with the algorithm.\n• Task 3: Develop methods for secure distribution and sharing of the secret information.\n• Task 4: Specify a protocol to be used by both principals that combines the algorithm and secret info to achieve the security service (e.g., TLS, IPsec).",
        "3. Network Access Security Model (Stallings Fig 1.6 — Bonus for 10M):\n• Protects computing systems against unwanted access from human intruders (hackers) and malicious software (viruses, worms) causing information access threats or service threats.\n• Two mechanisms: (i) Gatekeeper function (password login, firewall/screening logic) and (ii) Internal security controls (auditing, intrusion detection).",
        "4. Simplified Symmetric Cipher Model — Five Ingredients (Stallings Sec 3.1, Fig 3.1):\n• (1) Plaintext (X): Original intelligible message fed into the cipher.\n• (2) Encryption Algorithm (E): Performs substitutions and permutations/transformations on X.\n• (3) Secret Key (K): Independent input to E and D; determines exact transformations.\n• (4) Ciphertext (Y): Scrambled output Y = E(K, X) transmitted over the channel.\n• (5) Decryption Algorithm (D): Runs E in reverse using the same key K to recover X = D(K, Y).\n• Two Security Requirements: (a) Strong encryption algorithm (knowing E and ciphertext/plaintext pairs must not reveal K); (b) Secure key distribution & storage (algorithm itself need not be secret — Kerckhoffs' principle).",
        "5. Three Independent Dimensions of Cryptographic Systems:\n• Type of Operations: Substitution (each plaintext element mapped to another) vs. Transposition (elements rearranged without losing data); product ciphers combine both.\n• Number of Keys Used: Symmetric / single-key (conventional) vs. Asymmetric / two-key (public-key).\n• Way Plaintext is Processed: Block cipher (one block of b bits at a time, e.g., DES 64b, AES 128b) vs. Stream cipher (one bit/byte continuously).",
      ],
      comparisonTable: {
        headers: ["Dimension", "Option A", "Option B", "Examples"],
        rows: [
          ["Operations", "Substitution (replace elements)", "Transposition (permute positions)", "Caesar / Playfair vs. Rail Fence; DES combines both"],
          ["Number of Keys", "Symmetric (1 shared secret key K)", "Asymmetric (PU + PR key pair)", "DES, AES vs. RSA, ECC"],
          ["Processing Mode", "Block Cipher (fixed 64/128-bit blocks)", "Stream Cipher (1 bit/byte at a time)", "DES, AES vs. RC4, Vernam / OTP"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip (10M): Draw both the Network Security Model diagram and the 5-ingredient Symmetric Cipher flow, then list all 4 design tasks + 2 requirements + 3 dimensions.",
        "For Dec 2024 Q1(a) (6M), focus on Classical Encryption principles (Substitution vs Transposition) + the 5-ingredient Symmetric Cipher model.",
      ],
    },
  },
  {
    id: "BAD703-M1-SUBSTITUTION-CIPHERS",
    module: 1,
    topic: "Classical Substitution Ciphers: Caesar, Monoalphabetic, Polyalphabetic (Vigenère) & One-Time Pad",
    question:
      "Explain classical substitution techniques—Caesar Cipher, Monoalphabetic Cipher, Polyalphabetic (Vigenère) Cipher, and One-Time Pad (Vernam)—with formulas, worked examples (including Caesar on 'MEET ME AFTER THE TOGA PARTY', k=3), and compare Monoalphabetic vs. Polyalphabetic ciphers.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q2(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q1(b)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q1(c)", "Q2(b)", "Q2(c)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (and 3 separate sub-questions in June/July 2026: Q1c OTP, Q2b Polyalphabetic, Q2c Caesar & Monoalphabetic)!",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q1.2. Covers every single substitution cipher except Playfair and Hill (which have dedicated cards).",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "10–24",
      sectionLabel: "Sec 3.2 Substitution Techniques (Caesar, Monoalphabetic, Vigenère, Vernam, OTP)",
      figureLabel: "Fig. 3.3–3.7 Classical Substitution & Vernam Cipher",
    },
    crashFormula: "Caesar: C = (p + k) mod 26   |   Vigenère: Cᵢ = (pᵢ + k_(i mod m)) mod 26   |   OTP: cᵢ = pᵢ ⊕ kᵢ",
    crashBullets: [
      "Caesar Cipher: Shift each letter by k (default k=3): C = (p+k) mod 26, p = (C−k) mod 26. Only 25 keys → trivially broken by brute force.",
      "Caesar Numerical (P2 Q1b, k=3): 'MEET ME AFTER THE TOGA PARTY' → 'PHHW PH DIWHU WKH WRJD SDUWB' (if paper typo TDGA → WGJD).",
      "Monoalphabetic Cipher: Arbitrary permutation of 26 letters (26! > 4×10²⁶ keys), yet broken easily via English letter frequency analysis ('e'=12.7%, 't'=9.06%, digram 'th').",
      "Polyalphabetic (Vigenère): Uses a repeating keyword across 26 Caesar shifts; flattens single-letter frequency so one plaintext letter maps to multiple cipher letters (e.g., key 'deceptive').",
      "One-Time Pad (Mauborgne / Vernam): Truly random key as long as plaintext, used once and discarded (cᵢ = pᵢ ⊕ kᵢ). Unconditionally secure (Perfect Secrecy), but key generation/distribution is impractical.",
    ],
    fullAnswer: {
      definition:
        "A substitution technique replaces each plaintext letter, symbol, or bit pattern with another letter, symbol, or bit pattern. Mapping a=0, b=1, …, z=25 turns classical letter substitutions into modular arithmetic.",
      workingSteps: [
        "1. Caesar Cipher (Shift Cipher):\n• Formula: Encryption C = E(k, p) = (p + k) mod 26; Decryption p = D(k, C) = (C − k) mod 26 (k ∈ 1…25).\n• Worked Numerical (June/July 2025 Q1b, k = 3):\n  Plaintext: M(12) E(4) E(4) T(19) | M(12) E(4) | A(0) F(5) T(19) E(4) R(17) | T(19) H(7) E(4) | T(19) O(14) G(6) A(0) | P(15) A(0) R(17) T(19) Y(24)\n  Add 3 mod 26: 15(P) 7(H) 7(H) 22(W) | 15(P) 7(H) | 3(D) 8(I) 22(W) 7(H) 20(U) | 22(W) 10(K) 7(H) | 22(W) 17(R) 9(J) 3(D) | 18(S) 3(D) 20(U) 22(W) 1(B)\n  Ciphertext = PHHW PH DIWHU WKH WRJD SDUWB (Note: P2 printed 'TDGA'; D(3)+3=6=G → WGJD; mention textbook phrase is 'TOGA').\n• Weakness: Only 25 possible keys + recognizable language → brute-forced in seconds.",
        "2. Monoalphabetic Cipher:\n• Uses any arbitrary permutation of the 26 letters as a single fixed cipher alphabet (key space = 26! ≈ 4 × 10²⁶).\n• Example: plain a..z → QWERTYUIOPASDFGHJKLZXCVBNM; 'attack' → QZZQEA.\n• Weakness: Preserves statistical letter frequencies of English (e ≈ 12.7%, t ≈ 9.06%, digram 'th', trigram 'the'). Homophones (multiple symbols per letter) mask single-letter frequencies but digram patterns remain.",
        "3. Polyalphabetic Cipher (Vigenère & Autokey):\n• Uses a set of 26 Caesar cipher rules; a repeating keyword K = k₀…k_(m−1) selects which shift applies at position i:\n  Cᵢ = (pᵢ + k_(i mod m)) mod 26   |   pᵢ = (Cᵢ − k_(i mod m)) mod 26\n• Worked Example (Key = 'deceptive', Plaintext = 'wearediscoveredsaveyourself'):\n  Key stream: d(3) e(4) c(2) e(4) p(15) t(19) i(8) v(21) e(4) ... repeated.\n  Plaintext 'e' (4) encrypts to I (with e), T (with p), G (with c), Z (with v) — flattening frequency peaks!\n  Resulting Ciphertext: ZICVTWQNGRZGVTWAVZHCQYGLMGJ.\n• Weakness: Repeating keyword creates identical ciphertext segments when plaintext repeats at a multiple of key length m (e.g., 'red' → VTW twice, 9 chars apart), letting Kasiski/IC tests find m. Autokey (key = keyword + plaintext) removes periodicity.",
        "4. Vernam Cipher & One-Time Pad (OTP):\n• Vernam (1918) operates on bits: cᵢ = pᵢ ⊕ kᵢ, decryption pᵢ = cᵢ ⊕ kᵢ (originally a long looping key tape).\n• One-Time Pad (Joseph Mauborgne): Uses a truly random key at least as long as the message, used ONCE and immediately discarded.\n• Why Unbreakable (Perfect Secrecy): Ciphertext carries zero statistical information about plaintext. Any equal-length plaintext is equally probable under some key (e.g., ANKYODKYU... decrypts to two completely different valid English sentences under two different keys).\n• Practical Drawbacks: Generating vast quantities of truly random bits and securely distributing/destroying keys as long as every message.",
      ],
      mathOrCode: `# Quick Python verification for Caesar (k=3) & Vigenère:
def caesar_encrypt(text, k=3):
    return "".join(
        chr((ord(c) - 65 + k) % 26 + 65) if c.isalpha() else c
        for c in text.upper()
    )
# caesar_encrypt("MEET ME AFTER THE TOGA PARTY", 3) -> "PHHW PH DIWHU WKH WRJD SDUWB"`,
      comparisonTable: {
        headers: ["Aspect", "Monoalphabetic Cipher", "Polyalphabetic Cipher (Vigenère)"],
        rows: [
          ["Cipher Alphabets", "Single fixed mapping for entire message", "26 related Caesar shifts chosen per position by key"],
          ["Letter Mapping", "One-to-one (every 'e' maps to same symbol)", "One-to-many ('e' maps to I, T, G, Z, …)"],
          ["Key Space", "26! ≈ 4×10²⁶ (Caesar: 25)", "26^m for keyword length m (infinite for OTP)"],
          ["Frequency Profile", "Preserved — broken by letter/digram counts", "Flattened/obscured — must find key period m first"],
          ["Examples", "Caesar, Random Permutation, Homophonic", "Vigenère, Autokey, Vernam, One-Time Pad"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Notice how 4 separate PYQ questions map here — pick the exact section needed (e.g., Mono vs Poly table for P1 Q2a, Caesar numerical for P2 Q1b, all 8 techniques table for P3 Q2b, or OTP + Vigenère + Mono for P4).",
      ],
    },
  },
  {
    id: "BAD703-M1-PLAYFAIR",
    module: 1,
    topic: "Playfair Cipher: 5×5 Key Matrix, Encryption/Decryption Rules & Worked Numericals",
    question:
      "Explain the Playfair Cipher encryption and decryption rules using a 5×5 key matrix, and work through examples (Keyword 'MONARCHY' on 'INSTRUMENTS', and Keyword 'COMPUTER' on 'PARROT').",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(b)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q2(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q1(a)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q1.3. Classic 8–10 mark numerical where exact 5×5 grid layout and digram rule execution guarantee full marks.",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "14–16",
      sectionLabel: "Sec 3.2.3 Playfair Cipher",
    },
    crashFormula: "5×5 Matrix (I/J merged) · Same Row → Right (←) · Same Col → Down (↑) · Rectangle → Own Row, Other Col",
    crashBullets: [
      "Key Matrix: Fill unique keyword letters left-to-right, top-to-bottom in a 5×5 grid, then remaining alphabet letters (I and J share one cell).",
      "Digram Splitting: Group plaintext into 2-letter pairs; insert filler 'X' between identical consecutive letters (e.g., PARROT → PA RX RO TX) and pad odd length with 'X'.",
      "Encryption Rules: (1) Same Row → shift 1 right (wrap); (2) Same Column → shift 1 down (wrap); (3) Rectangle → own row + other letter's column.",
      "Decryption Rules: Reverse Row (shift 1 left) and Column (shift 1 up); keep Rectangle rule identical; strip filler 'X's.",
      "P4 Q1(a) Answer: Keyword 'COMPUTER', Plaintext 'PARROT' → digrams PA RX RO TX → Ciphertext 'AHGMEMRV' (check decrypts back to PARXROTX).",
    ],
    fullAnswer: {
      definition:
        "Invented by Sir Charles Wheatstone (1854) and popularized by Baron Playfair, the Playfair cipher is a multiple-letter substitution cipher that treats digrams (pairs of plaintext letters) as single units via a 5×5 key matrix.",
      workingSteps: [
        "1. Constructing the 5×5 Key Matrix:\n• Write the letters of the keyword (dropping duplicates) left-to-right, top-to-bottom.\n• Fill remaining cells with unused letters of the alphabet in alphabetical order, treating I and J as a single cell (I/J).",
        "2. Digram Preparation & Encryption Rules:\n• Step A — Split plaintext into pairs; if both letters in a pair match, separate with filler 'X' (e.g., 'balloon' → ba lx lo on). If total length is odd, append 'X' at the end.\n• Step B — Same Row: Replace each letter with the letter immediately to its right (wrapping around).\n• Step C — Same Column: Replace each letter with the letter immediately below it (wrapping around).\n• Step D — Rectangle: Replace each letter with the letter in its own row and the column of the other letter.",
        "3. Decryption Rules (Inverse):\n• Same Row → shift 1 cell LEFT (circularly).\n• Same Column → shift 1 cell UP (circularly).\n• Rectangle → exact same rule (own row, other letter's column).\n• Finally remove filler 'X's to recover original plaintext.",
        "4. Worked Numerical A — Keyword 'COMPUTER', Plaintext 'PARROT' (June/July 2026 Q1a, 8M):\n• 5×5 Matrix:\n  Row 1: C  O  M  P  U\n  Row 2: T  E  R  A  B\n  Row 3: D  F  G  H  I/J\n  Row 4: K  L  N  Q  S\n  Row 5: V  W  X  Y  Z\n• Digrams: P A R R O T → 'RR' splits with X → PA  RX  RO  TX.\n• Encryption:\n  – PA: P(1,4), A(2,4) [Same Col] → P→A, A→H ⇒ AH\n  – RX: R(2,3), X(5,3) [Same Col] → R→G, X→M (wrap) ⇒ GM\n  – RO: R(2,3), O(1,2) [Rectangle] → R(2,2)=E, O(1,3)=M ⇒ EM\n  – TX: T(2,1), X(5,3) [Rectangle] → T(2,3)=R, X(5,1)=V ⇒ RV\n  Ciphertext = AHGMEMRV. (Decrypt check: AH→PA, GM→RX, EM→RO, RV→TX → PARXROTX → PARROT ✓).",
        "5. Worked Numerical B — Keyword 'MONARCHY', Plaintext 'INSTRUMENTS' (Video Q1.3):\n• Matrix: [M O N A R] / [C H Y B D] / [E F G I/J K] / [L P Q S T] / [U V W X Z].\n• Digrams: IN  ST  RU  ME  NT  SZ (padded with Z/X).\n• IN(Rect)→GA, ST(Row)→TL, RU(Rect)→MZ, ME(Col)→CL, NT(Rect)→RQ, SZ(Rect)→XA ⇒ Ciphertext = GATLMZCLRQXA.",
      ],
      mathOrCode: `Keyword "COMPUTER" 5x5 Grid:
  C   O   M   P   U
  T   E   R   A   B
  D   F   G   H  I/J
  K   L   N   Q   S
  V   W   X   Y   Z
Digrams: PA -> AH | RX -> GM | RO -> EM | TX -> RV  =>  Ciphertext: AHGMEMRV`,
      applicationsAndLimits: [
        "Strength: With 26×26 = 676 digrams, single-letter frequency analysis fails and digram distributions are much flatter (used by British & Allied forces in WWI/WWII).",
        "Limitation: Still retains considerable plaintext structure; a few hundred letters of ciphertext suffice to break it via digram frequency analysis.",
      ],
    },
  },
  {
    id: "BAD703-M1-HILL-CIPHER",
    module: 1,
    topic: "Hill Cipher: Polygraphic Matrix Encryption, Modular Inverse & Worked Numericals",
    question:
      "Explain the Hill Cipher algorithm with encryption and decryption equations, modular matrix inversion, and encrypt the plaintext 'Hi' using key matrix K = [[3, 2], [5, 7]] (also show decryption).",
    marksRange: "8–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q2(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q2(a)"], marks: 8 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q1.4. Standard 8–10 mark matrix-algebra numerical; must show det(K)⁻¹, adjugate, K⁻¹, and decryption verification.",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "17–20",
      sectionLabel: "Sec 3.2.4 Hill Cipher",
    },
    crashFormula: "C = P·K mod 26 (or K·P)   |   P = C·K⁻¹ mod 26   |   K⁻¹ = (det K)⁻¹ · adj(K) mod 26 (gcd(det K, 26) = 1)",
    crashBullets: [
      "Polygraphic Substitution (Lester Hill, 1929): Replaces m successive plaintext letters with m ciphertext letters via linear algebra mod 26.",
      "Validity Condition: Matrix K is invertible mod 26 iff gcd(det(K), 26) = 1 (det ≠ 0 and not divisible by 2 or 13).",
      "P4 Q2(a) 'Hi' with K = [[3,2],[5,7]]: H=7, I=8. Stallings row-vector (7,8)·K mod 26 = (61,70) mod 26 = (9,18) = 'JS'; Video column-vector K·[7,8]^T = [37,91]^T mod 26 = [11,13]^T = 'LN'.",
      "Inverse K⁻¹: det(K) = 3(7)−2(5) = 11; 11⁻¹ mod 26 = 19 (11×19 = 209 ≡ 1). Adjugate = [[7, 24], [21, 3]]. K⁻¹ = 19·adj(K) mod 26 = [[3, 14], [9, 5]].",
      "Strength/Weakness: Hides single-letter (and m-letter) frequencies completely against ciphertext-only attacks, but trivially broken by Known-Plaintext Attack (K = X⁻¹Y).",
    ],
    fullAnswer: {
      definition:
        "Developed by mathematician Lester Hill (1929), the Hill cipher is a multi-letter (polygraphic) substitution cipher that maps m consecutive plaintext letters to m ciphertext letters using an invertible m×m key matrix modulo 26.",
      workingSteps: [
        "1. Encryption & Decryption Equations (a = 0, …, z = 25):\n• Stallings Textbook (Row-Vector) Convention: C = E(K, P) = P·K mod 26; Decryption P = D(K, C) = C·K⁻¹ mod 26.\n• Column-Vector Convention (also common in lectures): C = K·P mod 26; P = K⁻¹·C mod 26.\n• Key Validity: K⁻¹ exists modulo 26 if and only if gcd(det(K), 26) = 1.",
        "2. Modular Matrix Inversion (2×2 Case):\n• For K = [[a, b], [c, d]], det(K) = (a·d − b·c) mod 26.\n• Find modular inverse d_inv = (det K)⁻¹ mod 26 such that (det K) · d_inv ≡ 1 (mod 26).\n• Adjugate matrix: adj(K) = [[d, −b], [−c, a]] mod 26.\n• Inverse matrix: K⁻¹ = d_inv · adj(K) mod 26.",
        "3. Worked Numerical — Encrypt 'Hi' with K = [[3, 2], [5, 7]] (June/July 2026 Q2a, 8M):\n• Step 1 (Map letters): H = 7, I = 8 → vector (7, 8).\n• Step 2 (Encrypt):\n  – Textbook row-vector C = P·K mod 26:\n    c₁ = (7×3 + 8×5) mod 26 = 61 mod 26 = 9 (J)\n    c₂ = (7×2 + 8×7) mod 26 = 70 mod 26 = 18 (S) ⇒ Ciphertext = 'JS'.\n  – Column-vector convention C = K·P mod 26 (Video Q1.4):\n    c₁ = (3×7 + 2×8) mod 26 = 37 mod 26 = 11 (L)\n    c₂ = (5×7 + 7×8) mod 26 = 91 mod 26 = 13 (N) ⇒ Ciphertext = 'LN'.\n  (State whichever convention you follow explicitly; Stallings uses row vectors.)\n• Step 3 (Compute K⁻¹):\n  det(K) = 3×7 − 2×5 = 21 − 10 = 11. Since gcd(11, 26) = 1, 11⁻¹ mod 26 = 19 (11×19 = 209 = 8×26 + 1).\n  adj(K) = [[7, −2], [−5, 3]] ≡ [[7, 24], [21, 3]] (mod 26).\n  K⁻¹ = 19 × [[7, 24], [21, 3]] = [[133, 456], [399, 57]] mod 26 = [[3, 14], [9, 5]].\n  Check: K · K⁻¹ mod 26 = [[27, 52], [78, 105]] mod 26 = [[1, 0], [0, 1]] ✓.\n• Step 4 (Decrypt check):\n  Row-vector: (9, 18) · [[3, 14], [9, 5]] = (189, 216) mod 26 = (7, 8) = 'HI' ✓.\n  Column-vector: [[3, 14], [9, 5]] · [11, 13]^T = [215, 164]^T mod 26 = [7, 8]^T = 'HI' ✓.",
        "4. Textbook 3×3 Example (for 10M P2 Q2b):\n• Plaintext 'paymoremoney', K = [[17,17,5],[21,18,21],[2,2,19]]: 'pay' = (15,0,24) → (303,303,531) mod 26 = (17,17,11) = 'RRL' → full ciphertext 'RRLMWBKASPDH'.",
      ],
      mathOrCode: `# Hill Cipher 2x2 verification
K = [[3, 2], [5, 7]]
K_inv = [[3, 14], [9, 5]]   # 11^-1 mod 26 = 19
# Row-vector: (7, 8) * K mod 26 = (9, 18) -> "JS"
# Col-vector: K * [7, 8]^T mod 26 = [11, 13]^T -> "LN"`,
      applicationsAndLimits: [
        "Strength: Completely conceals single-letter frequencies (and m-letter frequencies for an m×m matrix), resisting ciphertext-only attacks.",
        "Weakness: Vulnerable to Known-Plaintext Attack (KPA): given m linearly independent plaintext–ciphertext block pairs forming matrices X and Y = XK, an attacker directly computes K = X⁻¹Y mod 26.",
      ],
    },
  },
  {
    id: "BAD703-M1-STEGANOGRAPHY",
    module: 1,
    topic: "Steganography: Concept, Classical & Digital Methods, Drawbacks & Comparison with Cryptography",
    question:
      "What is Steganography? Describe different classical and digital steganographic methods with examples, list its advantages/drawbacks, and compare Steganography with Cryptography.",
    marksRange: "8–10",
    appearances: [
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q1(b)"], marks: 10 },
    ],
    crossPaperCount: 1,
    totalPapersInDataset: 4,
    priority: "1-of-4",
    whyImportant:
      "Asked for 10M in Dec 2025/Jan 2026 Q1(b) + Video Q1.5. Bridges Module 1 (Stallings Sec 3.5) and Module 5 (Data Hiding).",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "25–26",
      sectionLabel: "Sec 3.5 Steganography",
    },
    crashFormula: "Cryptography = hide meaning (scrambling)   |   Steganography = hide existence (covert cover)",
    crashBullets: [
      "Definition: Steganography ('covered writing') conceals the very existence of a secret message inside an ordinary innocuous cover object (text, image, audio).",
      "6 Textbook Methods (Stallings Sec 3.5): (1) Word/Letter arrangement (acrostics/null ciphers), (2) Character marking (pencil over printed letters), (3) Invisible ink (heat/chemical reveal), (4) Pin punctures, (5) Typewriter correction ribbon, (6) Digital LSB Substitution (e.g., Kodak Photo CD 130 KB payload).",
      "Advantage: Even the fact of secret communication is hidden (cryptography flags suspicious traffic).",
      "Drawbacks: High overhead for few bits; once the hiding scheme is discovered, it becomes worthless unless a stego-key is used.",
      "Best Practice: Encrypt the message first, then hide the ciphertext via steganography.",
    ],
    fullAnswer: {
      definition:
        "Steganography is the art and science of concealing the existence of a secret message inside an ordinary, innocuous-looking cover medium (text, image, audio, or video), whereas cryptography transforms a message into unreadable ciphertext without hiding the fact that secret communication is occurring.",
      workingSteps: [
        "1. Six Classical & Modern Steganographic Methods (Stallings Sec 3.5):\n• Arrangement of Words / Letters (Null Ciphers): Selected letters (e.g., 1st letter of each word or subset in 'Puzzle for Inspector Morse') spell the secret message. Simple but tedious to craft.\n• Character Marking: Overwriting selected printed/typewritten letters in pencil; invisible unless paper is held at an angle to bright light.\n• Invisible Ink: Writing between normal lines with milk, vinegar, or chemical substances that remain invisible until heated or treated chemically.\n• Pin Punctures: Tiny pinholes over selected letters, visible only when held up to a light source.\n• Typewriter Correction Ribbon: Typing hidden letters between regular lines using a correction ribbon; visible only under strong illumination.\n• Modern Digital Method — Least Significant Bit (LSB) Substitution: Hides message bits in the LSBs of 24-bit RGB pixels or audio samples. Example: A 3096×6144 Kodak Photo CD image can hide ~130 KB invisibly.",
        "2. Workflow:\n• Sender embeds secret message (+ optional stego-key) into cover object → produces innocent-looking stego-object → transmitted over channel → Receiver extracts using matching algorithm & key.",
        "3. Advantages & Drawbacks:\n• Advantage: Protects parties who have something to lose if the mere existence of secret communication is detected (where encrypted traffic triggers suspicion or censorship).\n• Drawbacks: Requires large cover overhead to embed relatively few bits; fragile against lossy compression or reformatting; once the method is discovered it fails unless parameterized by a secret stego-key.",
      ],
      comparisonTable: {
        headers: ["Feature", "Cryptography", "Steganography"],
        rows: [
          ["Core Objective", "Make message unreadable (Confidentiality)", "Hide the existence of communication"],
          ["Visibility", "Ciphertext is visibly scrambled & suspicious", "Stego-cover appears completely normal"],
          ["Failure Condition", "Broken if attacker decrypts ciphertext", "Broken as soon as existence is detected"],
          ["Overhead", "Low (ciphertext ≈ plaintext length)", "High (large cover needed for small payload)"],
          ["Best Practice", "Combine both: encrypt secret first, then embed via steganography", "Encrypt + key-driven LSB/BPCS"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: For 10M in Dec 25/Jan 26 Q1(b), write all 6 Stallings methods with examples, draw the comparison table against cryptography, and state the advantage + 2 drawbacks.",
      ],
    },
  },
  {
    id: "BAD703-M1-FEISTEL-DES",
    module: 1,
    topic: "Block Cipher Design Principles, Feistel Structure, DES Algorithm, Avalanche & Strength",
    question:
      "Explain block cipher design principles (Confusion, Diffusion, Rounds, F-function, Key Schedule) and the Data Encryption Standard (DES) algorithm with a neat diagram, Avalanche Effect, and its strengths and limitations.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q1(c)", "Q2(b)", "Q2(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q2(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q1(b)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked 3 times in Dec 24/Jan 25 alone (Q1c Design Principles, Q2b DES, Q2c DES Strength & Limits) + P2 Q2a + P4 Q1b!",
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency (5 sub-questions!) + Video Q1.6. Covers Feistel Cipher, Shannon's Confusion/Diffusion, full DES pipeline, Avalanche effect, and 2⁵⁶ brute-force limits.",
    diagramId: "feistel-des",
    textbookSource: {
      pdfName: "BAD703-module-1-textbook.pdf",
      pdfPage: "27–44",
      sectionLabel: "Sec 4.1 Feistel Structure, Sec 4.2 DES, Sec 4.4 Strength & Sec 4.5 Design Principles",
      figureLabel: "Fig. 4.5 General Depiction of DES & Fig. 4.3 Feistel Network",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-1-2-feistel-des.png",
      figureLabel: "Figure 1.2: Feistel Network Round Structure and Internal DES F-Function Pipeline",
      videoPage: "Page 5 (Q1.6)",
    },
    crashFormula: "Lᵢ = R_(i−1)   |   Rᵢ = L_(i−1) ⊕ F(R_(i−1), Kᵢ)   |   DES: 64b block, 56b effective key, 16 rounds",
    crashBullets: [
      "Shannon's Principles: Diffusion (dissipates plaintext redundancy across ciphertext via permutations E/P) & Confusion (complex non-linear key–ciphertext relation via 8 S-boxes).",
      "3 Critical Block Cipher Design Principles: (1) Number of rounds (DES 16 rounds makes differential cryptanalysis 2⁵⁵·¹ > brute force 2⁵⁵), (2) Design of F (non-linearity, avalanche, SAC, BIC), (3) Key schedule.",
      "DES Parameters: 64-bit plaintext block, 56-bit effective key (from 64b with 8 parity bits), Initial Permutation IP → 16 Feistel rounds → 32-bit swap → IP⁻¹.",
      "DES F-Function: Expansion E (32→48b) ⊕ 48-bit subkey Kᵢ → 8 S-Boxes (48→32b, Confusion) → Permutation P (32b, Diffusion). Decryption uses exact same hardware with K₁₆…K₁.",
      "Strength vs Limitations: Strong 16-round design & ~50% (32/64 bit) Avalanche Effect by Round 5, but 56-bit key (2⁵⁶ ≈ 7.2×10¹⁶) is brute-forced in ~1 hour at 10¹³/s → replaced by 3DES & AES.",
    ],
    fullAnswer: {
      definition:
        "Issued by NIST (FIPS PUB 46, 1977), the Data Encryption Standard (DES) is a 16-round Feistel block cipher encrypting 64-bit plaintext blocks under a 56-bit effective key using alternating permutations (diffusion) and S-box substitutions (confusion).",
      workingSteps: [
        "1. Shannon's Confusion, Diffusion & Block Cipher Design Principles (P1 Q1c / P4 Q1b):\n• Diffusion: Dissipates statistical structure of plaintext into long-range ciphertext statistics (each plaintext bit affects many ciphertext bits — achieved by E-box & P-box permutations).\n• Confusion: Makes the relationship between ciphertext statistics and key as complex/non-linear as possible (achieved by 8 S-boxes).\n• Principle 1 — Number of Rounds: More rounds thwart cryptanalysis even with a simpler F; DES uses 16 rounds so differential cryptanalysis requires 2⁵⁵·¹ operations vs. 2⁵⁵ for brute force (at ≤15 rounds, cryptanalysis beats brute force).\n• Principle 2 — Design of Function F: Must be non-linear, satisfy Strict Avalanche Criterion (SAC: flipping any input bit flips each output bit with prob ½) and Bit Independence Criterion (BIC).\n• Principle 3 — Key Schedule: Generates 16 round subkeys K₁…K₁₆ so deducing one subkey or the master key is infeasible.",
        "2. Feistel Cipher Equations & DES Three-Phase Pipeline (P1 Q2b / P2 Q2a):\n• Phase 1 — Initial Permutation (IP): Rearranges 64 plaintext bits into L₀ (32b) and R₀ (32b).\n• Phase 2 — 16 Identical Feistel Rounds (i = 1…16):\n  Lᵢ = R_(i−1)   |   Rᵢ = L_(i−1) ⊕ F(R_(i−1), Kᵢ)\n  Inside F: (a) Expansion E expands 32-bit R_(i−1) to 48 bits; (b) XOR with 48-bit subkey Kᵢ; (c) 8 S-boxes compress 48→32 bits (6-to-4 bits each); (d) 32-bit Permutation P.\n• Key Processing: 64-bit key → Permuted Choice 1 (PC-1, strips 8 parity bits → 56b) → split into two 28-bit halves → Left Circular Shift (1 or 2 bits per round) → PC-2 selects 48-bit Kᵢ.\n• Phase 3 — 32-bit Swap + Inverse Initial Permutation (IP⁻¹) produces 64-bit ciphertext.\n• Decryption: Runs the identical circuit with subkeys applied in reverse order (K₁₆ down to K₁).",
        "3. Avalanche Effect:\n• Flipping just 1 bit of plaintext (e.g., 02468aceeca86420 → 12468aceeca86420) or key flips ~32 out of 64 ciphertext bits (~50% diffusion) within ~5 rounds.",
        "4. Strengths & Limitations of DES (P1 Q2c, 8M):\n• Strengths: (1) 16-round Feistel structure defeats differential cryptanalysis (2⁵⁵·¹ > 2⁵⁵); (2) Strong avalanche (~32/64 bits); (3) S-boxes resisted decades of public cryptanalysis without fatal flaws; (4) Identical encryption/decryption engine; (5) Forms the core of Triple DES (3DES).\n• Limitations: (1) 56-bit keyspace (2⁵⁶ ≈ 7.2×10¹⁶) is vulnerable to brute force (~10 hrs on EFF DES Cracker, ~1 hr at 10¹³/s); (2) Secret NSA S-box design criteria raised suspicion; (3) Small 64-bit block size (birthday bound); (4) Potential timing/power side-channel leaks → superseded by AES (128/192/256-bit).",
      ],
      comparisonTable: {
        headers: ["Cipher", "Key Size", "Keyspace", "Time at 10⁹ keys/s", "Time at 10¹³ keys/s"],
        rows: [
          ["DES", "56 bits", "2⁵⁶ ≈ 7.2 × 10¹⁶", "1.125 years", "1 hour (Broken)"],
          ["AES-128", "128 bits", "2¹²⁸ ≈ 3.4 × 10³⁸", "5.3 × 10²¹ years", "5.3 × 10¹⁷ years"],
          ["Triple DES", "168 bits", "2¹⁶⁸ ≈ 3.7 × 10⁵⁰", "5.8 × 10³³ years", "5.8 × 10²⁹ years"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Keep the Feistel equation Lᵢ = R_(i−1), Rᵢ = L_(i−1) ⊕ F(R_(i−1), Kᵢ) and the 3-step DES pipeline (IP → 16 rounds → Swap + IP⁻¹) front and center.",
      ],
    },
  },
  {
    id: "BAD703-M2-PRNG-LCG-BBS",
    module: 2,
    topic: "Pseudorandom Number Generators (PRNGs), Role in Cryptography, LCG & Blum Blum Shub (BBS)",
    question:
      "Explain the role of Pseudorandom Number Generators (PRNGs) in cryptography, and describe the Linear Congruential Generator (LCG) and Blum Blum Shub (BBS) CSPRBG with equations, examples, and security analysis.",
    marksRange: "4–10",
    appearances: [
      { exam: "June / July 2025", questionNumbers: ["Q3(a)"], marks: 10 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(c)"], marks: 4 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q3(b)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q2.1. Note: Module 2 is the SHORTEST textbook PDF (38 pages) — easiest guaranteed 20 marks in BAD703!",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "1–4",
      sectionLabel: "Sec 8.2 Pseudorandom Number Generators (LCG & BBS) & Sec 8.3 Block Cipher PRNG",
      figureLabel: "Fig. 8.3 Blum Blum Shub Generator & Table 8.1",
    },
    crashFormula: "LCG: X_(n+1) = (a·Xₙ + c) mod m   |   BBS: Xᵢ = (X_(i−1))² mod n, Bᵢ = Xᵢ mod 2 (n = pq, p≡q≡3 mod 4)",
    crashBullets: [
      "Cryptographic Roles of PRNGs: (1) Key & prime generation (RSA p/q, DH X_A, ECC k), (2) Stream-cipher keystreams, (3) Nonces, IVs, salts & OAEP padding.",
      "LCG (Lehmer): X_(n+1) = (a·Xₙ + c) mod m with modulus m>0, multiplier 0<a<m, increment 0≤c<m, seed 0≤X₀<m (e.g., Park–Miller a=7⁵=16807, c=0, m=2³¹−1).",
      "LCG Cryptographic Weakness: Completely predictable! Observing 4 consecutive outputs X₀..X₃ lets an attacker solve linear equations for (a, c, m) and predict all future values.",
      "Blum Blum Shub (BBS): Choose two large primes p ≡ q ≡ 3 (mod 4), n = p×q, seed s coprime to n, X₀ = s² mod n, Xᵢ = (X_(i−1))² mod n, output LSB Bᵢ = Xᵢ mod 2.",
      "BBS Security: Cryptographically Secure PRBG (CSPRBG) — passes the Next-Bit Test; breaking it is as hard as factoring n.",
    ],
    fullAnswer: {
      definition:
        "A Pseudorandom Number Generator (PRNG) uses a deterministic algorithm to expand a short secret seed into a long sequence of numbers that appears statistically random; for cryptographic security, it must also be unpredictable (CSPRBG).",
      workingSteps: [
        "1. Role of PRNGs in Cryptography (P3 Q4c, 4M):\n• Symmetric Key, Nonce & IV Generation: Generates unpredictable session keys, Initialization Vectors (IVs), cryptographic salts, and nonces against replay attacks.\n• Asymmetric Parameter Generation: Generates random odd candidates for RSA primes (p, q), Diffie–Hellman private exponents (X_A, X_B), and ECC private scalars (k).\n• Stream Ciphers & Padding: Generates shared keystreams from a seed and supplies random padding bits (e.g., OAEP) to defeat probable-message attacks.\n• Core Requirement: Must satisfy Uniformity, Independence, and Unpredictability (forward/backward secrecy).",
        "2. Linear Congruential Generator — LCG (P2 Q3a, 10M / P4 Q3b, 6M):\n• Formula: X_(n+1) = (a·Xₙ + c) mod m, where m > 0 (modulus), 0 < a < m (multiplier), 0 ≤ c < m (increment), 0 ≤ X₀ < m (seed).\n• Parameter Choice Examples:\n  – Bad: a = 7, c = 0, m = 32, X₀ = 1 → {7, 17, 23, 1, 7, …} (period only 4 out of 32).\n  – Good (Park & Miller T1–T3 tests: full-period, random-looking, 32-bit efficient): m = 2³¹ − 1, c = 0, a = 7⁵ = 16807 gives period m − 1.\n  – Simple numerical (Video Q2.1): a = 5, c = 3, m = 16, X₀ = 7 → X₁ = (35+3) mod 16 = 6; X₂ = (30+3) mod 16 = 1; X₃ = 8.\n• Cryptographic Weakness: Deterministic after X₀. Given (a, c, m) and one output, all future outputs follow; even with unknown parameters, knowing X₀, X₁, X₂, X₃ lets an attacker solve X₁≡aX₀+c, X₂≡aX₁+c, X₃≡aX₂+c (mod m). Remedy: reseed periodically with system clock or use block-cipher CTR/OFB modes (NIST SP 800-90A).",
        "3. Blum Blum Shub (BBS) Generator (P4 Q3b, 6M):\n• Step 1: Select two large primes p and q such that p ≡ q ≡ 3 (mod 4) (Blum integers).\n• Step 2: Compute n = p × q; choose random seed s relatively prime to n (gcd(s, n) = 1).\n• Step 3: Initialize X₀ = s² mod n; for i = 1, 2, … compute Xᵢ = (X_(i−1))² mod n and extract the least significant bit Bᵢ = Xᵢ mod 2.\n• Worked Examples:\n  – Small (Video Q2.1): p = 7, q = 11 → n = 77, s = 3 → X₀ = 9, X₁ = 81 mod 77 = 4 (B₁=0), X₂ = 16 (B₂=0), X₃ = 256 mod 77 = 25 (B₃=1).\n  – Textbook (Table 8.1): p = 383, q = 503 → n = 192649, s = 101355 → X₀ = 20749 → X₁ = 143135 (B₁=1), X₂ = 177671 (B₂=1), X₃ = 97048 (B₃=0), X₄ = 89992 (B₄=0).\n• Security: Passes the Next-Bit Test (no polynomial-time algorithm predicting B_(k+1) from B₁…Bₖ with probability > ½ + ε) assuming integer factorization of n is infeasible.",
      ],
      mathOrCode: `# LCG vs BBS Python Check:
# BBS: p=7, q=11 (both = 3 mod 4), n=77, s=3
x = (3 * 3) % 77  # X0 = 9
bits = []
for _ in range(5):
    x = (x * x) % 77
    bits.append(x % 2)
# x sequence: 4, 16, 25, 9, 4 -> bits: [0, 0, 1, 1, 0]`,
      applicationsAndLimits: [
        "Exam Tip: Contrast LCG (fast, statistically good for Monte Carlo simulations, NOT cryptographically secure) with BBS (provably CSPRBG via factoring hardness, slower).",
      ],
    },
  },
  {
    id: "BAD703-M2-PUBKEY-PRINCIPLES",
    module: 2,
    topic: "Principles of Public-Key Cryptosystems, Requirements, Trap-Door Functions & Cryptanalysis",
    question:
      "Explain the principles of Public-Key Cryptosystems (Confidentiality vs. Authentication modes), the six requirements (trap-door one-way function), and Public-Key Cryptanalysis.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q4(a)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(a)", "Q3(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q4(b)"], marks: 6 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers! (Principles in P1 & P3, Requirements in P2, Cryptanalysis in P3 & P4).",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q2.2. Must draw both Secrecy (PU_b/PR_b) and Authentication (PR_a/PU_a) diagrams!",
    diagramId: "pubkey-modes",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "5–13",
      sectionLabel: "Sec 9.1 Principles of Public-Key Cryptosystems",
      figureLabel: "Fig. 9.2 Secrecy, Fig. 9.3 Authentication & Fig. 9.4 Combined",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-2-1-pubkey-modes.png",
      figureLabel: "Figure 2.1: Public-Key Cryptosystem Operating Modes for Secrecy vs. Authentication",
      videoPage: "Page 7 (Q2.2)",
    },
    crashFormula: "Secrecy: Y = E(PU_b, X) → D(PR_b, Y)   |   Auth: Y = E(PR_a, X) → D(PU_a, Y)   |   Both: E(PU_b, E(PR_a, X))",
    crashBullets: [
      "Motivation (Diffie & Hellman, 1976): Solves symmetric encryption's 2 hard problems — (1) key distribution without a KDC, and (2) digital signatures.",
      "6 Ingredients: Plaintext, Encryption Algorithm, Public Key (PU), Private Key (PR), Ciphertext, Decryption Algorithm.",
      "2 Operating Modes: Confidentiality encrypts with receiver's PU_b & decrypts with PR_b; Authentication/Signature encrypts with sender's PR_a & verifies with PU_a. Combining both: Z = E(PU_b, E(PR_a, X)).",
      "6 Requirements (Trap-Door One-Way Function): Easy keygen, easy encrypt with PU, easy decrypt with PR, infeasible to deduce PR from PU, infeasible to recover M from (PU, C), optional reversibility.",
      "3 Cryptanalysis Attacks: (1) Brute-force (needs large keys → slow, hence used for key exchange/signatures), (2) Deduce PR from PU (factoring/discrete log), (3) Probable-message attack (defeated by random padding/OAEP).",
    ],
    fullAnswer: {
      definition:
        "Asymmetric (Public-Key) Cryptography uses a mathematically related pair of keys—a publicly distributed Public Key (PU) and a secret Private Key (PR)—built on a trap-door one-way function such that knowing one key and the ciphertext makes recovering the other key or plaintext computationally infeasible.",
      workingSteps: [
        "1. Operating Modes & Six Ingredients (P1 Q3a / P3 Q3a):\n• Six Ingredients: Plaintext (X), Encryption Algo (E), Public Key (PU), Private Key (PR), Ciphertext (Y), Decryption Algo (D).\n• Mode 1 — Confidentiality (Secrecy): Sender A encrypts with receiver B's public key Y = E(PU_b, X); only B can decrypt with X = D(PR_b, Y).\n• Mode 2 — Authentication & Digital Signature: Sender A encrypts (signs) with own private key Y = E(PR_a, X); anyone verifies with X = D(PU_a, Y), proving A authored X (non-repudiation).\n• Combined Secrecy + Authentication: Z = E(PU_b, E(PR_a, X)); B recovers X = D(PU_a, D(PR_b, Z)) (4 public-key ops).\n• Three Application Categories: Encryption/Decryption (RSA, ECC), Digital Signatures (RSA, ECC, DSS), Key Exchange (RSA, ECC, Diffie–Hellman).",
        "2. Six Requirements & Trap-Door One-Way Function (P2 Q4a, 8M):\n• Req 1: Computationally easy for party B to generate key pair (PU_b, PR_b).\n• Req 2: Computationally easy for sender A, knowing PU_b and M, to compute C = E(PU_b, M).\n• Req 3: Computationally easy for receiver B to decrypt using PR_b: M = D(PR_b, C).\n• Req 4: Computationally infeasible for adversary knowing PU_b to determine PR_b.\n• Req 5: Computationally infeasible for adversary knowing PU_b and C to recover M.\n• Req 6 (Useful): Keys applicable in either order: D[PU_b, E(PR_b, M)] = D[PR_b, E(PU_b, M)] = M.\n• Trap-Door One-Way Function f_k: Y = f_k(X) easy; X = f_k⁻¹(Y) easy if trap-door k (PR) is known, but infeasible (super-polynomial) if only Y is known.",
        "3. Public-Key Cryptanalysis & Security Analysis (P3 Q3b / P4 Q4b, 6M):\n• (1) Brute-Force Attack: Try all private keys. Countermeasure: large key sizes — but complexity grows faster than linearly, making bulk data encryption too slow (hence public-key is used for key transport and signatures).\n• (2) Mathematical Attack (Compute PR from PU): Exploits algebraic structure — e.g., integer factorization for RSA (GNFS; RSA-768 factored in 2009), discrete log for DH, Pollard rho for ECC. Security benchmarks determine recommended key sizes (e.g., NIST 3072-bit RSA ≈ 256-bit ECC ≈ 128-bit symmetric).\n• (3) Probable-Message Attack: If M is small/predictable (e.g., a 56-bit DES key), attacker encrypts every candidate under public key PU_b and matches against C. Countermeasure: append random bits / OAEP padding.",
      ],
      comparisonTable: {
        headers: ["Algorithm", "Encryption / Decryption", "Digital Signature", "Key Exchange"],
        rows: [
          ["RSA", "Yes", "Yes", "Yes"],
          ["Elliptic Curve (ECC)", "Yes", "Yes", "Yes"],
          ["Diffie–Hellman", "No", "No", "Yes"],
          ["DSS (Digital Signature Std)", "No", "Yes", "No"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Always draw the two side-by-side Secrecy vs Authentication block diagrams (Figure 2.1) for P1 Q3a and P3 Q3a.",
      ],
    },
  },
  {
    id: "BAD703-M2-RSA",
    module: 2,
    topic: "RSA Algorithm: Key Gen, Encryption/Decryption, Computational Aspects, Security & Worked Numericals",
    question:
      "Explain the RSA algorithm, its computational challenges (CRT & fast exponentiation), security features/attacks, and solve: (a) p=17, q=11, e=7, M=88; (b) M=63, e=13, n=77.",
    marksRange: "6–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q3(b)", "Q3(c)"], marks: 8 },
      { exam: "June / July 2025", questionNumbers: ["Q3(b)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q3(a)", "Q4(c)"], marks: 8 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    withinPaperNotes: "5 sub-questions across 3 papers! Both worked numericals (M=88 and M=63) are fully solved below.",
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q2.3. Highest-yield numerical + theory question of Module 2.",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "14–27",
      sectionLabel: "Sec 9.2 The RSA Algorithm (Key Gen, Computational Aspects, Security)",
      figureLabel: "Fig. 9.5–9.8 RSA Algorithm & Fast Modular Exponentiation",
    },
    crashFormula: "n = p·q  |  φ(n) = (p−1)(q−1)  |  e·d ≡ 1 mod φ(n)  |  C = M^e mod n  |  M = C^d mod n",
    crashBullets: [
      "RSA Steps: Pick primes p≠q → n = pq → φ(n) = (p−1)(q−1) → choose 1<e<φ(n) with gcd(e,φ(n))=1 → d = e⁻¹ mod φ(n). PU={e,n}, PR={d,n}.",
      "Worked Numerical 1 (P2 Q3b): p=17, q=11, e=7, M=88 → n=187, φ(n)=160, d=23 → C = 88⁷ mod 187 = 11 → M = 11²³ mod 187 = 88.",
      "Worked Numerical 2 (P4 Q3a): M=63, e=13, n=77 → 77=7×11, φ=60, d=37 → C = 63¹³ mod 77 = 28 → M = 28³⁷ mod 77 = 63.",
      "Computational Aspects: Square-and-Multiply (binary exponentiation), small public exponent e=65537 (avoid small e=3 without padding), Chinese Remainder Theorem (CRT, ~4× faster private-key ops), Miller–Rabin primality testing.",
      "5 Security Attacks & 2 Key Features: Brute-force, Factoring n (GNFS; use 2048–3072b), Timing attacks (counter: blinding), Hardware faults, Chosen-Ciphertext Attack (counter: OAEP). Supports both confidentiality and signatures.",
    ],
    fullAnswer: {
      definition:
        "Developed by Rivest, Shamir, and Adleman (1977), RSA is a public-key block cipher whose security rests on the computational difficulty of factoring the product n = p·q of two large prime numbers.",
      workingSteps: [
        "1. RSA Algorithm (Stallings Fig 9.5):\n• Key Generation: (1) Choose two large primes p ≠ q; (2) Compute n = p × q; (3) Compute Euler's totient φ(n) = (p−1)(q−1); (4) Choose public exponent e such that 1 < e < φ(n) and gcd(φ(n), e) = 1; (5) Compute private exponent d ≡ e⁻¹ (mod φ(n)) via Extended Euclidean Algorithm. Public Key PU = {e, n}, Private Key PR = {d, n}.\n• Encryption (for M < n): C = M^e mod n.\n• Decryption: M = C^d mod n.",
        "2. Worked Numerical A — p = 17, q = 11, e = 7, M = 88 (June/July 2025 Q3b, 10M & Video Q2.3):\n• n = 17 × 11 = 187; φ(n) = 16 × 10 = 160; gcd(160, 7) = 1 ✓.\n• d × 7 ≡ 1 (mod 160) ⇒ d = 23 (since 23 × 7 = 161 = 1×160 + 1).\n• PU = {7, 187}, PR = {23, 187}.\n• Encryption C = 88⁷ mod 187 (7 = 4 + 2 + 1):\n  88¹ ≡ 88, 88² = 7744 ≡ 77, 88⁴ = 77² = 5929 ≡ 132 (mod 187).\n  C = (88 × 77 × 132) mod 187 = 894432 mod 187 = 11.\n• Decryption M = 11²³ mod 187 (23 = 16 + 4 + 2 + 1):\n  11¹ ≡ 11, 11² ≡ 121, 11⁴ ≡ 55, 11⁸ ≡ 33, 11¹⁶ = 33² = 1089 ≡ 154 (mod 187).\n  M = (154 × 55 × 121 × 11) mod 187 = 88 ✓.",
        "3. Worked Numerical B — M = 63, e = 13, n = 77 (June/July 2026 Q3a, 8M):\n• Factor n = 77 = 7 × 11 ⇒ p = 7, q = 11; φ(77) = 6 × 10 = 60.\n• d = 13⁻¹ mod 60 ⇒ 13 × 37 = 481 = 8×60 + 1 ⇒ d = 37.\n• Encryption C = 63¹³ mod 77 (13 = 8 + 4 + 1):\n  63¹ ≡ 63, 63² = 3969 ≡ 42, 63⁴ = 42² = 1764 ≡ 70, 63⁸ = 70² = 4900 ≡ 49 (mod 77).\n  C = (49 × 70 × 63) mod 77 = (42 × 63) mod 77 = 2646 mod 77 = 28.\n• Decryption check: 28³⁷ mod 77 (37 = 32 + 4 + 1): 28²≡14, 28⁴≡42, 28⁸≡70, 28¹⁶≡49, 28³²≡14 ⇒ (14×42×28) mod 77 = 63 ✓.",
        "4. Computational Challenges & Solutions (P1 Q3c):\n• Modular Exponentiation: Use Square-and-Multiply on binary exponent, reducing mod n at every step.\n• Public Key Efficiency: Pick e = 65537 (2¹⁶ + 1, only two 1-bits). Avoid bare e = 3 (vulnerable to CRT cube-root broadcast attack without random padding).\n• Private Key Efficiency: Small d is vulnerable to Wiener's attack (d < n^(1/4)). Instead use Chinese Remainder Theorem (CRT): compute V_p = C^d mod (p−1) mod p and V_q = C^d mod (q−1) mod q → ~4× speedup.\n• Key Generation: Find large primes via probabilistic Miller–Rabin primality test (~ln(N)/2 trials).",
        "5. Security Attacks & Two Key Security Features (P1 Q3c & P4 Q4c):\n• Five Attacks: (1) Brute-force on d, (2) Factoring n (GNFS; use ≥2048–3072 bits; ensure p, q similar length, p−1 & q−1 have large prime factors), (3) Timing attacks (Paul Kocher — mitigated by constant-time ops or blinding C' = C·r^e mod n), (4) Hardware fault attacks, (5) Chosen-Ciphertext Attack exploiting multiplicative homomorphic property E(M₁)E(M₂)=E(M₁M₂) (mitigated by OAEP padding).\n• Two Key Features (P4 Q4c): (1) Security anchored in hardness of factoring large integers (trap-door one-way function), and (2) Dual capability — keys work in either order for both Confidentiality and Digital Signatures.",
      ],
      mathOrCode: `# Verify both VTU RSA numericals in Python:
assert pow(88, 7, 187) == 11 and pow(11, 23, 187) == 88   # P2 Q3b
assert pow(63, 13, 77) == 28 and pow(28, 37, 77) == 63    # P4 Q3a`,
      applicationsAndLimits: [
        "Exam Tip: Always verify your encrypted ciphertext C by computing M = C^d mod n — step-by-step fast modular exponentiation earns full marks.",
      ],
    },
  },
  {
    id: "BAD703-M2-DIFFIE-HELLMAN",
    module: 2,
    topic: "Diffie–Hellman Key Exchange Algorithm & Worked Numericals",
    question:
      "Explain the Diffie–Hellman Key Exchange algorithm with a neat diagram and proof of shared key equality, and solve the VTU numericals (q=353, g=3, X_A=97, X_B=233; and q=11, α=2, Y_A=9, Y_B=3).",
    marksRange: "6–12",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(a)"], marks: 6 },
      { exam: "June / July 2025", questionNumbers: ["Q4(b)"], marks: 12 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(a)"], marks: 10 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q4(a)"], marks: 8 },
    ],
    crossPaperCount: 4,
    totalPapersInDataset: 4,
    withinPaperNotes: "Asked in ALL 4 papers (100% guarantee!) — 6M, 12M, 10M, 8M.",
    priority: "4-of-4",
    whyImportant:
      "4/4 VTU frequency + Video Q2.4. Guaranteed Module 2 question with exact textbook numericals (q=353 and q=11).",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "29–32",
      sectionLabel: "Sec 10.1 Diffie–Hellman Key Exchange",
      figureLabel: "Fig. 10.1 The Diffie–Hellman Key Exchange Algorithm",
    },
    crashFormula: "Y_A = α^(X_A) mod q  |  Y_B = α^(X_B) mod q  |  K = (Y_B)^(X_A) mod q = (Y_A)^(X_B) mod q = α^(X_A·X_B) mod q",
    crashBullets: [
      "Purpose: Allows two users to establish a shared symmetric secret key over an insecure channel; security rests on the Discrete Logarithm Problem (DLP).",
      "Primitive Root α of prime q: Powers α¹, α², …, α^(q−1) mod q are distinct and permute {1, …, q−1}.",
      "Protocol Steps: Public (q, α) → A picks X_A < q, sends Y_A = α^(X_A) mod q; B picks X_B < q, sends Y_B = α^(X_B) mod q → Shared K = (Y_B)^(X_A) mod q = (Y_A)^(X_B) mod q.",
      "P4 Q4(a) Numerical (q=353, α=3, X_A=97, X_B=233): Y_A = 3⁹⁷ mod 353 = 40; Y_B = 3²³³ mod 353 = 248; Shared Secret K = 248⁹⁷ mod 353 = 40²³³ mod 353 = 160.",
      "P2 Q4(b) Numerical (q=11, α=2): Powers 2¹..2¹⁰ mod 11 = {2,4,8,5,10,9,7,3,6,1} (primitive root!); Y_A=9 ⇒ X_A=6; Y_B=3 ⇒ K = 3⁶ mod 11 = 3.",
    ],
    fullAnswer: {
      definition:
        "Published by Whitfield Diffie and Martin Hellman (1976), Diffie–Hellman Key Exchange enables two parties with no prior shared secret to agree on a common symmetric key over an open channel, relying on the intractability of computing Discrete Logarithms modulo a large prime.",
      workingSteps: [
        "1. Primitive Root & Protocol Steps (Stallings Fig 10.1):\n• Primitive Root: Integer α is a primitive root of prime q if α¹, α², …, α^(q−1) mod q produce all distinct integers 1 through q−1. For any b, its discrete logarithm is dlog_(α,q)(b).\n• Step 1 (Global Public Elements): Agree on large prime q and primitive root α < q.\n• Step 2 (Key Generation): Alice picks secret X_A < q, computes Y_A = α^(X_A) mod q. Bob picks secret X_B < q, computes Y_B = α^(X_B) mod q.\n• Step 3 (Exchange): Alice and Bob exchange Y_A and Y_B in plaintext.\n• Step 4 (Shared Secret): Alice computes K = (Y_B)^(X_A) mod q; Bob computes K = (Y_A)^(X_B) mod q.\n• Proof of Equality: K = (α^(X_B))^(X_A) mod q = α^(X_A·X_B) mod q = (α^(X_A))^(X_B) mod q.",
        "2. Worked Numerical A — q = 353, α = 3, X_A = 97, X_B = 233 (June/July 2026 Q4a, 8M):\n• Powers of 3 mod 353: 3¹=3, 3²=9, 3⁴=81, 3⁸=207, 3¹⁶=136, 3³²=140, 3⁶⁴=185, 3¹²⁸=337.\n• Y_A = 3⁹⁷ mod 353 (97 = 64+32+1) = (185 × 140 × 3) mod 353 = 40.\n• Y_B = 3²³³ mod 353 (233 = 128+64+32+8+1) = (337 × 185 × 140 × 207 × 3) mod 353 = 248.\n• Shared Key K = 248⁹⁷ mod 353 = 40²³³ mod 353 = 160.",
        "3. Worked Numerical B — q = 11, α = 2 (June/July 2025 Q4b, 12M):\n• (i) Show 2 is a primitive root of 11:\n  i:        1  2  3  4   5  6  7  8  9  10\n  2^i mod11: 2  4  8  5  10  9  7  3  6   1\n  Since all 10 values 1..10 appear distinctly, 2 is a primitive root of 11 ✓.\n• (ii) If Y_A = 9, find X_A: From table, 2⁶ mod 11 = 64 mod 11 = 9 ⇒ X_A = 6.\n• (iii) If Y_B = 3, find K: K = (Y_B)^(X_A) mod 11 = 3⁶ mod 11 = 729 mod 11 = 3. (Check: X_B = 8 since 2⁸ mod 11 = 3; 9⁸ mod 11 = 3 ✓.)",
        "4. Worked Numerical C (Video Q2.4 — q=23, α=5, X_A=6, X_B=15):\n• Y_A = 5⁶ mod 23 = 8; Y_B = 5¹⁵ mod 23 = 19; Shared Key K = 19⁶ mod 23 = 8¹⁵ mod 23 = 2.",
      ],
      mathOrCode: `# Verify all 3 Diffie-Hellman numericals:
assert pow(3, 97, 353) == 40 and pow(3, 233, 353) == 248 and pow(248, 97, 353) == 160
assert pow(2, 6, 11) == 9 and pow(3, 6, 11) == 3
assert pow(5, 6, 23) == 8 and pow(5, 15, 23) == 19 and pow(19, 6, 23) == 2`,
      applicationsAndLimits: [
        "Security: An eavesdropper sees (q, α, Y_A, Y_B) and must solve the Discrete Logarithm Problem X_B = dlog_(α,q)(Y_B), which is infeasible for ≥2048-bit primes.",
        "Limitation: Unauthenticated DH alone is vulnerable to Man-in-the-Middle attacks — always combine with Digital Signatures or Certificates (TLS, IKE).",
      ],
    },
  },
  {
    id: "BAD703-M2-DH-MITM",
    module: 2,
    topic: "Man-in-the-Middle (MITM) Attack on Diffie–Hellman & Countermeasures",
    question:
      "Describe how a Man-in-the-Middle (MITM) attack compromises unauthenticated Diffie–Hellman key exchange with a neat sequence diagram, and suggest effective countermeasures.",
    marksRange: "6–8",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(c)"], marks: 8 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q4(b)"], marks: 6 },
    ],
    crossPaperCount: 2,
    totalPapersInDataset: 4,
    priority: "2-of-4",
    whyImportant:
      "2/4 VTU frequency + Video Q2.5. Short, clean 6–8 mark diagram + 7-step attack trace.",
    diagramId: "dh-mitm",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "31–32",
      sectionLabel: "Sec 10.1.3 Key Exchange Protocols & Man-in-the-Middle Attack",
      figureLabel: "Fig. 10.2 Man-in-the-Middle Attack",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-2-2-mitm-dh.png",
      figureLabel: "Figure 2.2: Man-in-the-Middle Attack Sequence Against Unauthenticated Diffie–Hellman",
      videoPage: "Page 8 (Q2.5)",
    },
    crashFormula: "K2 = (Y_A)^(X_D2) = (Y_D2)^(X_A) (Alice–Darth)   |   K1 = (Y_B)^(X_D1) = (Y_D1)^(X_B) (Darth–Bob)",
    crashBullets: [
      "Root Cause: Basic Diffie–Hellman exchanges Y_A and Y_B in plaintext without authenticating who sent them.",
      "Setup: Active attacker Darth generates TWO private/public key pairs: (X_D1, Y_D1) and (X_D2, Y_D2).",
      "Interception: Darth intercepts Alice's Y_A and forwards Y_D1 to Bob; intercepts Bob's Y_B and forwards Y_D2 to Alice.",
      "Split Keys: Alice & Darth share K2 = (Y_D2)^(X_A) mod q; Bob & Darth share K1 = (Y_D1)^(X_B) mod q. Darth decrypts E(K2, M), reads/alters M → M', and re-encrypts E(K1, M') undetected.",
      "Countermeasures: Authenticate DH public values using Digital Signatures & X.509 Public-Key Certificates (used in TLS Ephemeral DH) or IKE signatures/pre-shared keys + nonces.",
    ],
    fullAnswer: {
      definition:
        "Because basic Diffie–Hellman key exchange provides no mechanism to authenticate participants, an active adversary (Darth) positioned between Alice and Bob can intercept and substitute public values to establish two separate shared keys—decrypting, reading, and modifying all traffic transparently.",
      workingSteps: [
        "1. Seven-Step MITM Attack Sequence (Stallings Fig 10.2):\n• Step 1: Adversary Darth generates two random private keys X_D1, X_D2 and computes public values Y_D1 = α^(X_D1) mod q and Y_D2 = α^(X_D2) mod q.\n• Step 2: Alice transmits Y_A = α^(X_A) mod q intended for Bob.\n• Step 3: Darth intercepts Y_A, sends Y_D1 to Bob instead, and computes K2 = (Y_A)^(X_D2) mod q.\n• Step 4: Bob receives Y_D1 (thinking it came from Alice) and computes K1 = (Y_D1)^(X_B) mod q.\n• Step 5: Bob transmits Y_B = α^(X_B) mod q intended for Alice.\n• Step 6: Darth intercepts Y_B, sends Y_D2 to Alice instead, and computes K1 = (Y_B)^(X_D1) mod q.\n• Step 7: Alice receives Y_D2 (thinking it came from Bob) and computes K2 = (Y_D2)^(X_A) mod q.",
        "2. Impact on Communication:\n• Alice & Darth now share K2; Darth & Bob share K1.\n• When Alice sends E(K2, M), Darth decrypts with K2 to read M, optionally tampers M → M', and forwards E(K1, M') to Bob without either victim noticing.",
        "3. Countermeasures:\n• Digital Signatures & X.509 Certificates: Sign DH public values (Y_A, Y_B) with the sender's private signing key so any substituted Y_D fails signature verification.\n• Ephemeral Diffie–Hellman in TLS (DHE/ECDHE): Server signs DH parameters + client/server randoms using its certified RSA/ECDSA private key.\n• IKE in IPsec: Authenticates the DH exchange via digital signatures, public-key encryption, or pre-shared keys, plus random nonces to defeat replay.",
      ],
      applicationsAndLimits: [
        "Exam Tip: Draw the 3-column Alice — Darth — Bob sequence diagram showing Y_A/Y_D1, Y_B/Y_D2, K2 (Alice↔Darth) and K1 (Darth↔Bob), and explicitly list TLS & IKE as real-world mitigations.",
      ],
    },
  },
  {
    id: "BAD703-M2-ECC",
    module: 2,
    topic: "Elliptic Curve Cryptography (ECC): ECDH, Encryption, Security Advantages & Applications",
    question:
      "What is Elliptic Curve Cryptography (ECC)? Explain ECDH key exchange, ECC encryption/decryption, its security advantages over RSA (with NIST key sizes), and real-world applications.",
    marksRange: "4–10",
    appearances: [
      { exam: "Dec 2024 / Jan 2025", questionNumbers: ["Q4(b)"], marks: 6 },
      { exam: "Dec 2025 / Jan 2026", questionNumbers: ["Q3(c)"], marks: 4 },
      { exam: "June / July 2026 (Makeup)", questionNumbers: ["Q3(c)"], marks: 6 },
    ],
    crossPaperCount: 3,
    totalPapersInDataset: 4,
    priority: "3-of-4",
    whyImportant:
      "3/4 VTU frequency + Video Q2.6. High-yield short-to-medium answer highlighting ECDLP hardness and NIST equivalent key lengths.",
    textbookSource: {
      pdfName: "BAD703-module-2-textbook.pdf",
      pdfPage: "34–38",
      sectionLabel: "Sec 10.4 Elliptic Curve Cryptography",
      figureLabel: "NIST Equivalent Key Lengths Table (RSA vs ECC)",
    },
    videoDiagram: {
      imagePath: "/video-diagrams-bad703/fig-2-3-nist-keylen.png",
      figureLabel: "Figure 2.3: NIST Equivalent Key Lengths — ECC Achieves RSA-Grade Security with Smaller Keys",
      videoPage: "Page 9 (Q2.6)",
    },
    crashFormula: "E_p(a,b): y² ≡ x³ + ax + b (mod p)  (4a³ + 27b² ≠ 0)   |   K = n_A·P_B = n_B·P_A   |   256b ECC ≈ 3072b RSA",
    crashBullets: [
      "Hard Problem (ECDLP): Given base point G and Q = kG (via point addition & doubling), computing k is intractable; fastest attack is Pollard rho (O(√n), far slower than RSA's GNFS).",
      "ECDH Key Exchange: Public (E_q(a,b), G). Alice sends P_A = n_A·G; Bob sends P_B = n_B·G; Shared key K = n_A·P_B = n_B·P_A.",
      "ECC Encryption (ElGamal analog): Encode message as point P_m; pick random k; C_m = {kG, P_m + kP_B}. Decrypt: P_m + kP_B − n_B(kG) = P_m.",
      "Key-Size Advantage (NIST): 256-bit ECC matches 3072-bit RSA (128-bit security) — smaller keys, lower CPU, bandwidth & battery (ideal for IoT/mobile).",
      "2 Real-World Applications (P4 Q3c): (1) TLS 1.3 ECDHE key exchange for HTTPS handshakes; (2) IPsec IKE VPN key determination (and mobile/IoT digital signatures ECDSA).",
    ],
    fullAnswer: {
      definition:
        "Elliptic Curve Cryptography (ECC) is a public-key system built over the algebraic group of points on an elliptic curve E_p(a, b): y² mod p = (x³ + ax + b) mod p (with 4a³ + 27b² ≢ 0 mod p), whose security relies on the Elliptic Curve Discrete Logarithm Problem (ECDLP).",
      workingSteps: [
        "1. Elliptic Curve Hard Problem (ECDLP):\n• Point addition in ECC mirrors modular multiplication in RSA, and repeated scalar multiplication Q = kP mirrors modular exponentiation.\n• Computing Q from k and P is fast (double-and-add), whereas recovering k from Q and P is computationally infeasible (fastest known attack: Pollard rho).\n• Small Example: On E₂₃(9, 17) with P=(16,5), Q=(4,5): computing P, 2P, …, 9P=(4,5) finds k = 9; with 256-bit primes, exhaustive search is impossible.",
        "2. ECDH Key Exchange & ECC Encryption/Decryption:\n• ECDH: Fix curve E_q(a,b) and base point G of large order n. Alice picks n_A < n → sends P_A = n_A·G; Bob picks n_B < n → sends P_B = n_B·G. Both obtain K = n_A·P_B = n_B·P_A = n_A·n_B·G.\n• Encryption/Decryption: Encode message as point P_m. Pick random k; ciphertext C_m = {kG, P_m + kP_B}. Bob decrypts by subtracting n_B(kG) from the second point: (P_m + k(n_B·G)) − n_B(kG) = P_m.",
        "3. Security Features & Advantages (P1 Q4b / P3 Q3c):\n• Stronger per Bit: No sub-exponential factoring-style (GNFS) attack exists for ECDLP.\n• Dramatically Smaller Keys: 256-bit ECC equals 3072-bit RSA (128-bit security); 512-bit ECC equals 15,360-bit RSA.\n• Efficiency: Faster handshakes, lower memory, lower power & bandwidth — ideal for smartphones, smart cards, and IoT sensors.\n• Randomized Encryption: Random k masks P_m against chosen-plaintext patterns.",
        "4. Real-World Applications (P4 Q3c, 6M):\n• (1) Web Security (TLS 1.3 ECDHE): Negotiates fresh ephemeral session keys in every HTTPS handshake with minimal latency.\n• (2) IPsec VPNs (IKE): Uses elliptic curve groups (over 2¹⁵⁵ and 2¹⁸⁵ / P-256) for fast VPN key establishment.\n• (3) Digital Signatures & Blockchain/IoT (ECDSA / EdDSA): Compact signatures for constrained embedded devices and cryptocurrencies.",
      ],
      comparisonTable: {
        headers: ["Target Security Level", "Symmetric (AES)", "ECC Key Size", "RSA / Diffie–Hellman Key Size"],
        rows: [
          ["80-bit", "80 bits", "160–223 bits", "1024 bits"],
          ["112-bit", "112 bits", "224–255 bits", "2048 bits"],
          ["128-bit (Standard)", "128 bits", "256–383 bits", "3072 bits"],
          ["192-bit", "192 bits", "384–511 bits", "7680 bits"],
          ["256-bit (Top Secret)", "256 bits", "512+ bits", "15,360 bits"],
        ],
      },
      applicationsAndLimits: [
        "Exam Tip: Reproducing the 3–5 row NIST key-length comparison table instantly wins full marks on ECC security advantage questions.",
      ],
    },
  },
];
