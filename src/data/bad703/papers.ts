import { ExamPaper } from "@/types/study";

export const BAD703_PAPERS: ExamPaper[] = [
  {
    id: "bad703-dec-2024-jan-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2024 / Jan. 2025",
    scheme: "CBCS Scheme",
    dateLabel: "Dec 2024 / Jan 2025",
    sourceNote: "Verified from VTU BAD703 PYQ P1 (Dec 2024/Jan 2025) & Module 1–5 5HR Answer Keys",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the classical encryption techniques and discuss the symmetric cipher model.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-NETSEC-MODEL" },
          { part: "b", prompt: "Describe the Playfair Cipher with a suitable example.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-PLAYFAIR" },
          { part: "c", prompt: "What are the design principles of block ciphers? Discuss with an example.", marks: 8, bloom: "L1", co: "CO1", linkedQuestionId: "BAD703-M1-FEISTEL-DES" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Differentiate between Monoalphabetic and Polyalphabetic Ciphers with examples.", marks: 6, bloom: "L3", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
          { part: "b", prompt: "Explain the Data Encryption Standard (DES) algorithm with a neat diagram.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-FEISTEL-DES" },
          { part: "c", prompt: "Discuss the strength and limitations of DES.", marks: 8, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-FEISTEL-DES" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the principles of Public Key Cryptosystems.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PUBKEY-PRINCIPLES" },
          { part: "b", prompt: "Describe the RSA algorithm with an example.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-RSA" },
          { part: "c", prompt: "Discuss the security aspects and computational challenges of RSA.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-RSA" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the Diffie–Hellman key exchange algorithm with an example.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-DIFFIE-HELLMAN" },
          { part: "b", prompt: "What is Elliptic Curve Cryptography? Discuss its security advantages.", marks: 6, bloom: "L1", co: "CO2", linkedQuestionId: "BAD703-M2-ECC" },
          { part: "c", prompt: "Describe the Man-in-the-Middle attack in the Diffie–Hellman key exchange and suggest countermeasures.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-DH-MITM" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain key management fundamentals and their significance in cryptography.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-MGMT-LIFECYCLE" },
          { part: "b", prompt: "Describe different key storage mechanisms and their security considerations.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-STORAGE-RISKS" },
          { part: "c", prompt: "Discuss the process of key establishment and its challenges.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-HIERARCHIES" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the role of public-key certification in cryptographic key management.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-X509-CERTIFICATES" },
          { part: "b", prompt: "Discuss the life cycle of a digital certificate and its management.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-X509-CERTIFICATES" },
          { part: "c", prompt: "Compare centralized and decentralized public-key management models.", marks: 8, bloom: "L3", co: "CO3", linkedQuestionId: "BAD703-M3-PKI-MODELS" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain Web Security considerations and the importance of Transport Layer Security (TLS).", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-WEB-SECURITY-SSL-TLS" },
          { part: "b", prompt: "What is IP Security (IPsec)? Explain its key components.", marks: 6, bloom: "L1", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-OVERVIEW-POLICY" },
          { part: "c", prompt: "Discuss the Internet Key Exchange (IKE) process and its importance.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IKE-PROTOCOL" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Describe the Encapsulating Security Payload (ESP) in IPsec.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-ESP" },
          { part: "b", prompt: "What are Security Association in IPsec? Explain their role.", marks: 6, bloom: "L1", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-SA-SPI" },
          { part: "c", prompt: "Discuss the combination of security association in IPsec for enhanced protection.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-SA-SPI" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the concept of Data Hiding in Text and its applications.", marks: 6, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
          { part: "b", prompt: "What is Watermarking? Discuss intuitive and digital methods.", marks: 6, bloom: "L1", co: "CO5", linkedQuestionId: "BAD703-M5-WATERMARKING" },
          { part: "c", prompt: "Discuss Mimic Functions and their role in Data Hiding.", marks: 8, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-INNOCUOUS-MIMIC" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the LSB Encoding technique used for data hiding in images.", marks: 6, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-LSB-ENCODING" },
          { part: "b", prompt: "What is BPCS Steganography? How does it enhance security?", marks: 6, bloom: "L1", co: "CO5", linkedQuestionId: "BAD703-M5-BPCS" },
          { part: "c", prompt: "Discuss Lossless Data Hiding techniques and their applications.", marks: 8, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-LOSSLESS-HIDING" },
        ],
      },
    ],
  },
  {
    id: "bad703-jun-jul-2025",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2025",
    scheme: "CBCS Scheme",
    dateLabel: "June / July 2025",
    sourceNote: "Verified from VTU BAD703 PYQ P2 (June/July 2025) & Module 1–5 5HR Answer Keys",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Outline the Model for Network Security with diagram.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-NETSEC-MODEL" },
          { part: "b", prompt: "What is Caesar Cipher? Apply the Caesar Cipher and find the ciphertext for the plaintext letters \"MEET ME AFTER THE TDGA PARTY\" by using key = 3.", marks: 10, bloom: "L3", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Discuss the General Depiction of DES Encryption Algorithm with diagram.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-FEISTEL-DES" },
          { part: "b", prompt: "Explain the Hill Cipher Algorithm with example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-HILL-CIPHER" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the Linear Congruential Generators in Pseudorandom Number Generators.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PRNG-LCG-BBS" },
          { part: "b", prompt: "Summarize the RSA Algorithm and Find the Cipher text of M = 88 by using p = 17 and q = 11 for a chosen encryption key e = 7.", marks: 10, bloom: "L3", co: "CO2", linkedQuestionId: "BAD703-M2-RSA" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "What are the requirements for Public Key Cryptography? Explain.", marks: 8, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PUBKEY-PRINCIPLES" },
          { part: "b", prompt: "Illustrate the Diffie–Hellman key exchange algorithm. Consider q = 11 and primitive root α = 2: i) Show that 2 is primitive root of 11; ii) If Y_A = 9, what is X_A?; iii) If Y_B = 3, what is shared key K?", marks: 12, bloom: "L3", co: "CO2", linkedQuestionId: "BAD703-M2-DIFFIE-HELLMAN" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain main phase of the key life cycle with diagram.", marks: 8, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-MGMT-LIFECYCLE" },
          { part: "b", prompt: "Why cryptographic keys have finite lifetimes? Give Reasons.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-LENGTHS-LIFETIMES" },
          { part: "c", prompt: "Discuss the key storage risk zones.", marks: 6, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-STORAGE-RISKS" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the Three Level key hierarchies in detail.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-HIERARCHIES" },
          { part: "b", prompt: "Describe the key storage in Software and Hardware.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-STORAGE-RISKS" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Discuss the Applications and Benefits of the IP security with diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-OVERVIEW-POLICY" },
          { part: "b", prompt: "Outline the fields used in Encapsulating Security Payload with necessary parameters.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-ESP" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Describe the Features of Internet Key Exchange (IKE) key Determination Protocol.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M4-IKE-PROTOCOL" },
          { part: "b", prompt: "Explain the Basic combination of Security Associations.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M4-IPSEC-SA-SPI" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the main steps involved in Data Hiding and extraction with diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
          { part: "b", prompt: "What is LSB Encoding? Explain in detail.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M5-LSB-ENCODING" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain the BPCS steganography.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M5-BPCS" },
          { part: "b", prompt: "Explain the Applications of data hiding.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
        ],
      },
    ],
  },
  {
    id: "bad703-dec-2025-jan-2026",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — Dec. 2025 / Jan. 2026",
    scheme: "CBCS Scheme",
    dateLabel: "Dec 2025 / Jan 2026",
    sourceNote: "Verified from VTU BAD703 PYQ P3 (Dec 2025/Jan 2026) & Module 1–5 5HR Answer Keys",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the model for network security with a neat diagram.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-NETSEC-MODEL" },
          { part: "b", prompt: "What is Steganography? Describe different methods with examples.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-STEGANOGRAPHY" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Explain the play fair cipher encryption and decryption process with an example.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-PLAYFAIR" },
          { part: "b", prompt: "Discuss various substitution techniques used in classical encryption.", marks: 10, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the principles of public-key cryptosystem with a neat diagram.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PUBKEY-PRINCIPLES" },
          { part: "b", prompt: "Write a short note on public key cryptanalysis.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PUBKEY-PRINCIPLES" },
          { part: "c", prompt: "Illustrate the security features of ECC with examples.", marks: 4, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-ECC" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Explain the Diffie-Hellman key exchange algorithm with an example and diagram.", marks: 10, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-DIFFIE-HELLMAN" },
          { part: "b", prompt: "How does the Man-in-the Middle attack affect Diffie-Hellman? Explain.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-DH-MITM" },
          { part: "c", prompt: "What is the role of a Pseudo Random Number Generator (PRNG) in cryptography?", marks: 4, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PRNG-LCG-BBS" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Describe key management fundamentals with neat diagram.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-MGMT-LIFECYCLE" },
          { part: "b", prompt: "Explain the governing aspects of key management.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-USAGE-GOVERNANCE" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Discuss the key generation, establishment and storage methods.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-GEN-EST-STORAGE" },
          { part: "b", prompt: "Explain the importance of key usage and storage in cryptosystems.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-USAGE-GOVERNANCE" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain web security considerations.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-WEB-SECURITY-SSL-TLS" },
          { part: "b", prompt: "Illustrate the working of Transport Layer Security (TLS).", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-TLS-PROTOCOL" },
          { part: "c", prompt: "What is a Security Parameters Index (SPI) in IP security?", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-SA-SPI" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Describe the IP security overview and the need for IP security policies.", marks: 8, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-OVERVIEW-POLICY" },
          { part: "b", prompt: "What is Encapsulating Security Payload (ESP)? Explain its purpose.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-ESP" },
          { part: "c", prompt: "Illustrate the role and phases of Internet Key Exchange (IKE) protocol.", marks: 6, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IKE-PROTOCOL" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Discuss various data hiding techniques in text.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
          { part: "b", prompt: "Explain the LSB (Least Significant Bit) encoding technique with a suitable example.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-LSB-ENCODING" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Explain watermarking and its intuitive and digital methods.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-WATERMARKING" },
          { part: "b", prompt: "Illustrate the process of data hiding in text using innocuous text techniques.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-INNOCUOUS-MIMIC" },
        ],
      },
    ],
  },
  {
    id: "bad703-jun-jul-2026-makeup",
    title: "Seventh Semester B.E./B.Tech. Degree Examination — June / July 2026 (Summer / Makeup)",
    scheme: "CBCS Scheme - Summer / Makeup",
    dateLabel: "June / July 2026 (Makeup)",
    sourceNote: "Verified from VTU BAD703 PYQ P4 (June/July 2026 Summer/Makeup) & Module 1–5 5HR Answer Keys",
    questions: [
      {
        qNo: "Q.1",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Illustrate the playfair cipher encryption technique and its rules for Keyword: \"Computer\", Plaintext: \"Parrot\".", marks: 8, bloom: "L3", co: "CO1", linkedQuestionId: "BAD703-M1-PLAYFAIR" },
          { part: "b", prompt: "List and explain any two block cipher design principles.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-FEISTEL-DES" },
          { part: "c", prompt: "Describe the working of the one-time pad technique and mention its advantages.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
        ],
      },
      {
        qNo: "Q.2",
        module: 1,
        subQuestions: [
          { part: "a", prompt: "Demonstrate the encryption of the message \"Hi\" using Hill cipher and the key matrix K = [[3, 2], [5, 7]].", marks: 8, bloom: "L3", co: "CO1", linkedQuestionId: "BAD703-M1-HILL-CIPHER" },
          { part: "b", prompt: "Explain Poly-alphabetic Ciphers with an example.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
          { part: "c", prompt: "Describe the working of Caesar Cipher and Mono-alphabetic Cipher with suitable examples.", marks: 6, bloom: "L2", co: "CO1", linkedQuestionId: "BAD703-M1-SUBSTITUTION-CIPHERS" },
        ],
      },
      {
        qNo: "Q.3",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Using RSA algorithm, compute the ciphertext for plaintext 63, public key exponent is 13 and modulus is 77.", marks: 8, bloom: "L3", co: "CO2", linkedQuestionId: "BAD703-M2-RSA" },
          { part: "b", prompt: "Explain the working of Linear Congruential Generator (LCG) and Blum Blum Shub (BBS) Generator with suitable example.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PRNG-LCG-BBS" },
          { part: "c", prompt: "List and explain any two applications of ECC in real-world systems.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-ECC" },
        ],
      },
      {
        qNo: "Q.4",
        module: 2,
        subQuestions: [
          { part: "a", prompt: "Apply the Diffie-Hellman key exchange algorithm to compute public keys Y_A, Y_B and shared secret key using q = 353, g = 3, X_A = 97, X_B = 233.", marks: 8, bloom: "L3", co: "CO2", linkedQuestionId: "BAD703-M2-DIFFIE-HELLMAN" },
          { part: "b", prompt: "What is Public Key Cryptanalysis? Describe how it is used to analyze the security of public key cryptosystems.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-PUBKEY-PRINCIPLES" },
          { part: "c", prompt: "Mention and explain two important security features of the RSA cryptosystems.", marks: 6, bloom: "L2", co: "CO2", linkedQuestionId: "BAD703-M2-RSA" },
        ],
      },
      {
        qNo: "Q.5",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the certification of public keys and the certificate lifecycle.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-X509-CERTIFICATES" },
          { part: "b", prompt: "Discuss the importance of key usage and secure key storage in cryptosystem.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-USAGE-GOVERNANCE" },
        ],
      },
      {
        qNo: "Q.6",
        module: 3,
        subQuestions: [
          { part: "a", prompt: "Explain the fundamentals of key management with a neat diagram.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-MGMT-LIFECYCLE" },
          { part: "b", prompt: "Illustrate and explain the methods of Key generation, Key establishment and Key-storage used in Cryptographic system.", marks: 10, bloom: "L2", co: "CO3", linkedQuestionId: "BAD703-M3-KEY-GEN-EST-STORAGE" },
        ],
      },
      {
        qNo: "Q.7",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "Explain the working of Transport Layer Security (TLS).", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-TLS-PROTOCOL" },
          { part: "b", prompt: "Describe the phases involved in the IKE (Internet Key Exchange) Process.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IKE-PROTOCOL" },
        ],
      },
      {
        qNo: "Q.8",
        module: 4,
        subQuestions: [
          { part: "a", prompt: "What is Encapsulating Security Payload? Explain its fields with a neat diagram.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-ESP" },
          { part: "b", prompt: "Explain the IP Security Overview and IP Security Policy.", marks: 10, bloom: "L2", co: "CO4", linkedQuestionId: "BAD703-M4-IPSEC-OVERVIEW-POLICY" },
        ],
      },
      {
        qNo: "Q.9",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Illustrate the LSB (Least Significant Bit) encoding technique with a suitable example.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-LSB-ENCODING" },
          { part: "b", prompt: "Write a note on Innocuous Text and its role in data hiding.", marks: 6, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-INNOCUOUS-MIMIC" },
          { part: "c", prompt: "State any two important features or applications of data hiding.", marks: 4, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
        ],
      },
      {
        qNo: "Q.10",
        module: 5,
        subQuestions: [
          { part: "a", prompt: "Describe various data hiding techniques in text.", marks: 10, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-TEXT-DATA-HIDING" },
          { part: "b", prompt: "Define Mimic functions and describe their applications.", marks: 6, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-INNOCUOUS-MIMIC" },
          { part: "c", prompt: "Mention any two differences between Watermarking and Steganography.", marks: 4, bloom: "L2", co: "CO5", linkedQuestionId: "BAD703-M5-WATERMARKING" },
        ],
      },
    ],
  },
];
