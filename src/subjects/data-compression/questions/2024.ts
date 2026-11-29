import type { PYQQuestion } from '../../../types';

export const QUESTIONS_2024: PYQQuestion[] = [
  {
    id: '2024-q1a',
    year: 2024,
    questionNumber: 'Q.1',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Define Data Compression. Discuss the role of data compression in communication.',
    chapterId: 'ch-1',
    topicIds: ['t1-1'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Formal Definition + Role in Communication Systems',
      sections: [
        {
          heading: '1. Definition of Data Compression',
          paragraphs: [
            '**Data Compression** is the process of encoding digital information using fewer bits than its original representation. Lossless compression achieves this by removing statistical or structural redundancy so the original data is recovered exactly, whereas lossy compression achieves higher reduction by also discarding perceptually insignificant details.',
          ],
        },
        {
          heading: '2. Role of Data Compression in Communication',
          bullets: [
            'Bandwidth Optimization: Compressing multimedia signals enables high-volume content such as streaming video, audio calls, and rich web pages to travel smoothly across capacity-limited wired and wireless channels.',
            'Reduced Transmission Latency: Sending fewer bits over a fixed-bit-rate communication link directly shortens file transfer and page-loading times.',
            'Lower Network Congestion and Cost: Smaller payloads reduce packet load on routers and decrease mobile data and cloud bandwidth expenses.',
            'Energy Efficiency: In battery-powered wireless and IoT devices, shorter compressed transmissions keep radio transmitters active for less time, conserving energy.',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q1b',
    year: 2024,
    questionNumber: 'Q.1',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Describe Entropy. Calculate the first order entropy of the message - “1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10”.',
    chapterId: 'ch-1',
    topicIds: ['t1-3'],
    tags: ['calculation', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Entropy Definition + Step-by-Step Numerical Calculation (3.25 bits/sym)',
      sections: [
        {
          heading: '1. Description of Entropy',
          paragraphs: [
            '**Shannon Entropy** $H(S)$ is a measure of the average uncertainty or information content associated with a discrete random source. In data compression, first-order entropy gives the theoretical minimum average number of bits per symbol needed to encode independent source symbols without losing information:',
          ],
          latexLines: ['H(S) = -\\sum_{i=1}^{M} p_i \\log_2 p_i \\text{ bits/symbol}'],
        },
        {
          heading: '2. Step-by-Step Entropy Calculation',
          paragraphs: [
            '**Given:** Message sequence `"1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10"`, containing $N = 16$ total symbols across $M = 10$ distinct values.',
          ],
          table: {
            headers: ['Symbol $a_i$', 'Frequency', 'Probability $p_i$', '$-\\log_2 p_i$ (bits)', 'Contribution $-p_i \\log_2 p_i$'],
            rows: [
              ['`1, 6, 7, 10` (4 symbols)', '$1$ each', '$1/16$', '$\\log_2(16) = 4$', '$4 \\times (1/16) \\times 4 = 1.00$'],
              ['`2, 3, 4, 5, 8, 9` (6 symbols)', '$2$ each', '$2/16 = 1/8$', '$\\log_2(8) = 3$', '$6 \\times (1/8) \\times 3 = 18/8 = 2.25$'],
            ],
          },
        },
        {
          heading: '3. Substitution & Final Answer',
          paragraphs: [
            '**Substitution & Calculation:** $H(S) = 1.00 + 2.25 = 3.25$.',
            '**Final Answer:** The first-order entropy of the message is $3.25$ bits/symbol (meaning at least $16 \\times 3.25 = 52$ bits are needed for lossless representation under a memoryless model).',
          ],
        },
      ],
      inlineVisualId: 'vis-entropy-calc',
    },
  },
  {
    id: '2024-q1c',
    year: 2024,
    questionNumber: 'Q.1',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'What is Data Modeling? Explain different types of Models used for data compression.',
    chapterId: 'ch-1',
    topicIds: ['t1-4'],
    tags: ['theory', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition + 4 Model Types + Comparison Table + Binary Image Example',
      sections: [
        {
          heading: '1. What is Data Modeling?',
          paragraphs: [
            '**Data Modeling** is the first stage of a two-stage compression architecture. Its job is to analyze the source data in order to uncover structural patterns, sequential correlations, or underlying statistical distributions, and express them as symbol probabilities $P(x_i \\mid \\text{context})$ or prediction residuals. The Coding stage then uses those probabilities to emit an optimal binary bitstream. Because a coder cannot compress below the entropy defined by its model, building an accurate model is essential for high compression.',
          ],
        },
        {
          heading: '2. Types of Models Used for Data Compression',
          bullets: [
            '1. Physical Models: Built from knowledge of the physical process generating the data—for example, modeling vocal-tract resonances in human speech synthesis or sensor mechanics in optical scanning. Physical models work well when domain physics is known and are often paired with statistical residual coders.',
            '2. Probability Models (Zero-Order / Memoryless Models): The simplest statistical model, assuming every symbol is generated independently of past symbols. It characterizes the source purely through individual symbol probabilities $P(a_i) = \\text{count}(a_i)/N$ and yields first-order entropy $H_0 = -\\sum p_i \\log_2 p_i$. While easy to build, it ignores inter-symbol correlation.',
            '3. Markov Models ($k$-th Order): Capture sequential dependencies by conditioning the probability of the next symbol on the $k$ immediately preceding symbols (the state): $P(x_n \\mid x_{n-1}, \\dots, x_1) = P(x_n \\mid x_{n-1}, \\dots, x_{n-k})$. In first-order Markov models ($k=1$), transition probabilities $P(a_j \\mid S_i)$ significantly lower conditional entropy on correlated text and fax images.',
            '4. Composite Source Models: Represent complex sources whose statistical behavior shifts across regions—such as a scanned document mixing text paragraphs, white margins, and photographs—by switching among several distinct sub-source models.',
          ],
          table: {
            headers: ['Model Type', 'Core Assumption', 'Typical Use Case'],
            rows: [
              ['Physical Model', 'Driven by physical generation laws', 'Speech coding (LPC), physical telemetry'],
              ['Probability Model', 'Independent symbols (i.i.d.)', 'Static Huffman coding'],
              ['Markov Model', 'Depends on previous $k$ symbols', 'Text (PPM), binary fax images'],
              ['Composite Model', 'Switches across sub-models', 'Mixed text/image documents'],
            ],
          },
        },
        {
          heading: '3. Worked Example & Conclusion',
          paragraphs: [
            'Consider a binary black-and-white fax page where $P(W)=0.8, P(B)=0.2$, and runs satisfy $P(W\\mid W)=0.95, P(B\\mid B)=0.80$ (as shown in the Markov state diagram below). A zero-order Probability Model ignores spatial runs and gives entropy $H_0 = 0.7219\\text{ bpp}$. By capturing pixel transitions, a first-order Markov Model drops entropy to $H_{\\text{Markov}} = 0.8(0.2864) + 0.2(0.7219) = 0.3735\\text{ bpp}$—nearly halving the required bit rate.',
          ],
        },
      ],
      inlineVisualId: 'vis-markov-model',
    },
  },
  {
    id: '2024-q2a',
    year: 2024,
    questionNumber: 'Q.2',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'What are the application areas of Huffman code?',
    chapterId: 'ch-2',
    topicIds: ['t2-6'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Application Areas Across Text, Image, Fax & Audio',
      sections: [
        {
          heading: 'Application Areas of Huffman Coding',
          paragraphs: [
            'Huffman coding is widely used as the lossless entropy-coding stage in practical compression standards across four major media domains:',
          ],
          bullets: [
            'Text and General File Archives: Used in DEFLATE (`ZIP`, `gzip`), UNIX `pack` and `compact`, and `bzip2` (following BWT and MTF transforms).',
            'Lossless Image and Document Standards: Used in PNG (via DEFLATE), Old JPEG Lossless mode (for spatial prediction residuals), and CCITT Group 3/4 facsimile (Modified Huffman codes for black/white run lengths).',
            'Lossy Image Compression: Baseline JPEG compresses quantized DC differences and AC `(run-length, size)` pairs using Huffman tables.',
            'Digital Audio Compression: MP3 and AAC use specialized multi-table Huffman codebooks to encode quantized MDCT spectral coefficients efficiently.',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q2b',
    year: 2024,
    questionNumber: 'Q.2',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Write short note on Golomb Code.',
    chapterId: 'ch-2',
    topicIds: ['t2-3'],
    tags: ['theory', 'calculation', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, Truncated Binary Rules, Rice Special Case & Example',
      sections: [
        {
          heading: '1. Definition and Purpose',
          paragraphs: [
            '**Golomb Coding** (Solomon Golomb, 1966) is a parameterized, prefix-free variable-length code optimal for encoding non-negative integers ($n \\ge 0$) drawn from a geometric probability distribution—such as run lengths or mapped image prediction residuals. Using a positive integer parameter $m$, it generates codewords mathematically on the fly without storing any code tree.',
          ],
        },
        {
          heading: '2. Encoding Mechanism and Special Case',
          bullets: [
            'Quotient ($q$): Compute $q = \\lfloor n / m \\rfloor$ and encode it in unary ($q$ ones followed by a terminating `0` in Sayood’s convention).',
            'Remainder ($r$): Compute $r = n \\bmod m$, $c = \\lceil \\log_2 m \\rceil$, and threshold $t = 2^c - m$. If $r < t$, emit $(c-1)$-bit binary `bin(r)`; otherwise emit $c$-bit binary `bin(r + t)`.',
            'Rice Code Special Case: When $m = 2^k$ (a power of two), $t = 0$, so every remainder simply uses the $k$ least-significant bits of $n$, eliminating division.',
          ],
        },
        {
          heading: '3. Worked Example ($m = 5$, $n = 7$)',
          paragraphs: [
            'For $m = 5$: $c = \\lceil \\log_2 5 \\rceil = 3$ and $t = 2^3 - 5 = 3$. To encode $n = 7$: quotient $q = \\lfloor 7/5 \\rfloor = 1$ (unary `10`), and remainder $r = 7 \\bmod 5 = 2$. Since $r = 2 < t = 3$, encode $2$ in $(c-1) = 2$ bits (`10`). Combining quotient and remainder gives Golomb codeword `1010`.',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q2c',
    year: 2024,
    questionNumber: 'Q.2',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Describe UDC and Prefix Code. Check whether the following codes are UDC or Prefix or Both.\n(1) {0,10,101,111}, (2) {0,01,001,00011}, (3) {1,01,001,0001}, (4) {11,010,101,0110}, (5) {0,11,101,1110}',
    chapterId: 'ch-1',
    topicIds: ['t1-5'],
    tags: ['calculation', 'tree', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definitions + Full Sardinas–Patterson Derivations for All 5 Codes',
      sections: [
        {
          heading: '1. Definitions of UDC and Prefix Code',
          paragraphs: [
            'A **Uniquely Decodable Code (UDC)** is a variable-length code in which every finite concatenated sequence of codewords corresponds to at most one unique sequence of source symbols, preventing decoding ambiguity.',
            'A **Prefix Code (Instantaneous Code)** is a code in which no codeword is a prefix (initial substring) of any other codeword. Every prefix code lies strictly at the leaves of a binary code tree and is automatically UDC with zero decoding delay. However, a code that violates the prefix property may still be UDC and must be tested using the **Sardinas–Patterson algorithm**.',
          ],
        },
        {
          heading: '2. Step-by-Step Verification of All Five Code Sets',
          bullets: [
            'Code (1) `{0, 10, 101, 111}`: Not Prefix because `10` is a prefix of `101`. Dangling suffix sets: $S_1 = \\{1\\}$ (`101 = 10 + 1`); comparing `1` with `10, 101, 111` gives $S_2 = \\{0, 01, 11\\}$. Since codeword `0` $\\in S_2 \\cap C$, **Not UDC (Neither)**. Ambiguous witness: `101 + 0 = 10 + 10 = 1010`.',
            'Code (2) `{0, 01, 001, 00011}`: Not Prefix because `0` is a prefix of `01, 001, 00011`. Dangling suffix sets: $S_1 = \\{1, 01, 0011\\}$. Since codeword `01` $\\in S_1 \\cap C$, **Not UDC (Neither)**. Ambiguous witness: `0 + 01 = 001`.',
            'Code (3) `{1, 01, 001, 0001}`: Each codeword ends with a single terminating `1` preceded only by `0`s (a comma code). No codeword starts another, so $S_1 = \\emptyset$. Therefore it is **Both Prefix and UDC**.',
            'Code (4) `{11, 010, 101, 0110}`: Checking pairs shows no codeword is a prefix of any other (`11`, `010`, `101`, `0110`), so $S_1 = \\emptyset$. Therefore it is **Both Prefix and UDC**.',
            'Code (5) `{0, 11, 101, 1110}`: Not Prefix because `11` is a prefix of `1110`. Dangling suffix sets: $S_1 = \\{10\\}$ (`1110 = 11 + 10`) $\\to S_2 = \\{1\\}$ (`101 = 10 + 1`) $\\to S_3 = \\{1, 01, 110\\}$ (from `11, 101, 1110`) $\\to S_4 = \\{0, 1, 01, 110\\}$ (since `01` vs `0` gives `1` and `110` vs `11` gives `0`). Since `0` $\\in S_4 \\cap C$, **Not UDC (Neither)**. Ambiguous witness: `11 + 101 + 11 + 0 = 1110 + 1110 = 11101110`.',
          ],
          table: {
            headers: ['Code Set', 'Prefix?', 'UDC?', 'Classification'],
            rows: [
              ['(1) `{0, 10, 101, 111}`', 'No', 'No', 'Neither Prefix nor UDC'],
              ['(2) `{0, 01, 001, 00011}`', 'No', 'No', 'Neither Prefix nor UDC'],
              ['(3) `{1, 01, 001, 0001}`', 'Yes', 'Yes', 'Both Prefix and UDC'],
              ['(4) `{11, 010, 101, 0110}`', 'Yes', 'Yes', 'Both Prefix and UDC'],
              ['(5) `{0, 11, 101, 1110}`', 'No', 'No', 'Neither Prefix nor UDC'],
            ],
          },
        },
      ],
      inlineVisualId: 'vis-udc-prefix',
    },
  },
  {
    id: '2024-q2c-or',
    year: 2024,
    questionNumber: 'Q.2',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Discuss the significance of Adaptive Huffman Algorithm. Apply Adaptive Huffman on the input string “a a r d v a r k” and show the updated huffman tree for each input character.',
    chapterId: 'ch-2',
    topicIds: ['t2-2'],
    tags: ['tree', 'algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Significance + Complete 8-Step FGK Tree Trace on "aardvark"',
      sections: [
        {
          heading: '1. Significance of Adaptive Huffman (FGK) Algorithm',
          paragraphs: [
            'Static Huffman coding requires two passes over the data and must transmit the Huffman tree header ahead of the compressed bitstream. **Adaptive Huffman Coding** overcomes these limitations by dynamically building and updating the tree identically at both encoder and decoder as symbols arrive:',
          ],
          bullets: [
            'Single-Pass Real-Time Compression: Works on live streaming data or unknown files without pre-scanning the entire input.',
            'Zero Header Overhead: Saves bandwidth on short and medium messages since no probability table needs to be transmitted.',
            'Local Adaptability: Adjusts codewords continuously when symbol probabilities shift across sections of a file.',
          ],
        },
        {
          heading: '2. Initial NYT Coding Setup ($m = 26$ lowercase letters)',
          paragraphs: [
            'Writing $m = 26 = 2^4 + 10$ gives $e = 4, r = 10$. For alphabet position $k \\in \\{1..26\\}$: if $k \\le 20$, unseen symbols use $5$-bit `bin(k-1)` (`a=00000`, `d=00011`, `k=01010`, `r=10001`); if $k > 20$, they use $4$-bit `bin(k-11)` (`v=1011`). The initial root `NYT` has number $2m - 1 = 51$ and weight $0$.',
          ],
        },
        {
          heading: '3. Step-by-Step FGK Trace & Tree State for `"a a r d v a r k"`',
          table: {
            headers: ['Step / Char', 'Status', 'Emitted Bits', 'Tree Updates, Block Swaps & Node State (Left=`0`, Right=`1`)'],
            rows: [
              ['1. `a` ($k=1$)', 'NEW', '`00000`', '`NYT(51)` spawns `NYT(49:0)` (L) and `a(50:1)` (R). Tree: `51:1 [49:NYT(0), 50:a(1)]`.'],
              ['2. `a`', 'Seen', '`1`', 'Path to `a(50)` is `1`. Increment `a(50:2)` and `51:2`. Tree: `51:2 [49:NYT(0), 50:a(2)]`.'],
              ['3. `r` ($k=18$)', 'NEW', '`0` + `10001`', '`NYT(49)` spawns `NYT(47:0)` and `r(48:1)`. Weights become `49:1`, `51:3`. Tree: `51:3 [49:1 [47:NYT(0), 48:r(1)], 50:a(2)]`.'],
              ['4. `d` ($k=4$)', 'NEW', '`00` + `00011`', '`NYT(47)` spawns `NYT(45:0)` and `d(46:1)`. Weights: `47:1`, `49:2`, `51:4`. No swaps needed.'],
              ['5. `v` ($k=22$)', 'NEW', '`000` + `1011`', '`NYT(45)` spawns `NYT(43:0)` and `v(44:1)`; `45:1`. Climbing to `47(w=1)`: swaps with `r(48, w=1)`, then `47` (now `#48`) increments to `2`. Climbing to `49(w=2)`: swaps with `a(50, w=2)`. Now `a(49:2)` sits on left of `51:5`, and subtree `50:3 [r(47:1), 48:2 [45:1 [43:NYT(0), 44:v(1)], 46:d(1)]]` sits on right!'],
              ['6. `a`', 'Seen', '`0`', '`a(49)` increments to `3`, Root `51` becomes `6`. (Notice `a` dropped to 1 bit!)'],
              ['7. `r`', 'Seen', '`10`', '`r(47)` increments to `2`, `50` becomes `4`, Root `51` becomes `7`.'],
              ['8. `k` ($k=11$)', 'NEW', '`1100` + `01010`', '`NYT(43)` spawns `NYT(41:0)` and `k(42:1)`; `43:1`. Climbing to `45(w=1)`: swaps with `d(46, w=1)`, giving `d(45:1)` (L) and `46:2 [43:1 [41:NYT(0), 42:k(1)], 44:v(1)]` (R); `48:3, 50:5, 51:8`.'],
            ],
          },
          paragraphs: [
            '**Final Encoded Bitstream:** `00000 1 010001 0000011 0001011 0 10 110001010` ($39$ bits total compared to $64$ bits for 8-bit ASCII). Use the interactive FGK Tree Animator below to step visually through every swap!',
          ],
        },
      ],
      inlineVisualId: 'vis-adaptive-huffman',
    },
  },
  {
    id: '2024-q3a',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Explain “Compression ratio” with example.',
    chapterId: 'ch-1',
    topicIds: ['t1-1'],
    tags: ['calculation', 'example'],
    modelAnswer: {
      summaryBadge: '3 Marks — Definition, Formulas & Worked Example',
      sections: [
        {
          heading: '1. Definition and Formula',
          paragraphs: [
            '**Compression Ratio** ($CR$) is a standard performance metric used to evaluate how effectively a compression algorithm reduces data size. It is defined as the ratio of the uncompressed original file size to the compressed output size (note that some references call its reciprocal the compression factor; always state the formula used). A ratio greater than $1$ confirms positive size reduction.',
          ],
          latexLines: [
            'CR = \\frac{\\text{Original Uncompressed Size}}{\\text{Compressed Size}}, \\qquad \\text{Space Saving (\\%)} = \\left(1 - \\frac{\\text{Compressed Size}}{\\text{Original Size}}\\right) \\times 100\\%',
          ],
        },
        {
          heading: '2. Worked Example',
          paragraphs: [
            '**Given:** An uncompressed text file of size $1000\\text{ KB}$ is compressed using `gzip` to $250\\text{ KB}$.',
            '**Calculation:** $CR = 1000 / 250 = 4$ (expressed as $4:1$), and Space Saving $= (1 - 250/1000) \\times 100\\% = 75\\%$. Thus the compressed representation occupies one-quarter of the original space.',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q3b',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Compare and contrast Lossy and Lossless Compression techniques.',
    chapterId: 'ch-1',
    topicIds: ['t1-1'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '4 Marks — Common Goal + 6-Parameter Contrast Table',
      sections: [
        {
          heading: 'Similarity and Fundamental Difference',
          paragraphs: [
            'Both **Lossless** and **Lossy** compression techniques share the same core goal: reducing the number of bits needed to store or transmit digital data. However, they differ fundamentally in whether exact bit-level recovery is preserved. Lossless compression removes only statistical or structural redundancy so decompression is $100\\%$ reversible ($X = \\hat{X}$), whereas lossy compression also discards perceptually irrelevant signal components to attain much higher compression ratios ($\\hat{X} \\approx X$).',
          ],
        },
        {
          heading: 'Comparison Table: Lossless vs. Lossy Compression',
          table: {
            headers: ['Feature', 'Lossless Compression', 'Lossy Compression'],
            rows: [
              ['Reconstruction Fidelity', 'Exact bit-for-bit copy of original ($X = \\hat{X}$)', 'Close approximation ($\\hat{X} \\approx X$); minor distortion'],
              ['Information Removed', 'Statistical and structural redundancy only', 'Redundancy plus human perceptual irrelevancy'],
              ['Compression Ratio', 'Moderate ($1.5:1$ to $4:1$)', 'High to very high ($10:1$ to $100:1$+)'],
              ['Repeated Re-encoding', 'Zero degradation across multiple generations', 'Accumulates generation loss on repeated edits'],
              ['Representative Methods', 'Huffman, Arithmetic, LZ77, LZ78, LZW, BWT, JPEG-LS', 'Scalar/Vector Quantization, DCT JPEG, MP3, AAC, MPEG'],
              ['Primary Applications', 'Text, source code, executables, medical DICOM, archives', 'Digital photos, streaming music, YouTube video, VoIP'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2024-q3c',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'What is Arithmetic Coding? Compare it with Huffman coding. Also discuss the significance of each.',
    chapterId: 'ch-2',
    topicIds: ['t2-8'],
    tags: ['comparison', 'theory'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition, 7-Row Comparison Table, Skewed-Source Proof & Significance',
      sections: [
        {
          heading: '1. What is Arithmetic Coding?',
          paragraphs: [
            '**Arithmetic Coding** is a statistical lossless entropy coding method that maps an entire sequence of source symbols into a single real-number fraction (called a **Tag**) inside a progressively narrowed subinterval $[l, u) \\subset [0, 1)$. Rather than emitting a separate integer-length binary codeword for each individual symbol, it shrinks the interval width proportionally to each symbol’s probability, achieving an average bit rate arbitrarily close to Shannon entropy $H(S)$.',
          ],
        },
        {
          heading: '2. Comparison Between Huffman Coding and Arithmetic Coding',
          table: {
            headers: ['Parameter', 'Huffman Coding', 'Arithmetic Coding'],
            rows: [
              ['Coding Unit', 'One integer-length codeword per individual symbol', 'One interval / tag representing the whole sequence'],
              ['Minimum Bits per Symbol', 'At least $1$ bit/symbol (unless blocking symbols)', 'Allocates fractional bits ($< 1$ bit/symbol directly)'],
              ['Entropy Bound', '$H(S) \\le \\bar{L} < H(S) + p_{\\max} + 0.086$', '$H(S) \\le \\bar{L} < H(S) + 2/N$ (vanishing overhead)'],
              ['Model and Coder Separation', 'Tightly coupled to static or updated tree structure', 'Cleanly separated; supports dynamic per-symbol probabilities'],
              ['Speed and Complexity', 'Very fast table-lookup decoding', 'Higher CPU cost (multiplications or bit scaling)'],
              ['Error Tolerance', 'Better local resynchronization', 'High sensitivity; single bit error corrupts remaining stream'],
              ['Termination', 'Self-delimiting per codeword', 'Requires explicit sequence length $N$ or `EOF` symbol'],
            ],
          },
        },
        {
          heading: '3. Efficiency on Skewed Sources (Why Fractional Bits Matter)',
          paragraphs: [
            'Consider a skewed binary alphabet with $P(0) = 0.95$ and $P(1) = 0.05$, whose entropy is $H = 0.286$ bits/symbol. Single-symbol Huffman coding must assign at least $1$ bit to each symbol (`0` and `1`), spending $1.0$ bit/symbol ($3.5\\times$ higher than entropy). While Huffman could reduce this by grouping blocks of $k$ symbols, table size grows exponentially ($2^k$). Arithmetic coding achieves $\\approx 0.29$ bits/symbol directly without blocking.',
          ],
        },
        {
          heading: '4. Significance of Each Technique',
          bullets: [
            'Significance of Huffman Coding: Simple, patent-free, and extremely fast in software and hardware; ideal when table lookup speed and low latency matter, powering `ZIP`/`DEFLATE`, `PNG`, Baseline `JPEG`, `MP3`, and `AAC`.',
            'Significance of Arithmetic Coding: Breaks the 1-bit-per-symbol ceiling on skewed sources and decouples modeling from coding cleanly, powering high-efficiency adaptive compressors such as `PPM`, `CALIC`, `JPEG2000` (MQ-coder), `JBIG`, and `H.264/HEVC CABAC`.',
          ],
        },
      ],
      inlineVisualId: 'vis-huffman-vs-arithmetic',
    },
  },
  {
    id: '2024-q3a-or',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Describe procedure for decoding the tag generated by Arithmetic encoding.',
    chapterId: 'ch-2',
    topicIds: ['t2-7'],
    tags: ['algorithm'],
    modelAnswer: {
      summaryBadge: '3 Marks — Setup Requirements + 5-Step Tag Deciphering Procedure',
      sections: [
        {
          heading: 'Procedure for Decoding an Arithmetic Coding Tag ($T$)',
          paragraphs: [
            'To decipher an arithmetic tag $T \\in [0, 1)$, the decoder must share the exact cumulative probability intervals $[F_X(k-1), F_X(k))$ used by the encoder along with either the message length $N$ or an `EOF` stopping symbol:',
          ],
          bullets: [
            'Step 1 (Initialize): Set the working interval to $[l, u) = [0.0, 1.0)$.',
            'Step 2 (Normalize Tag): Compute current range $r = u - l$ and rescale the tag position inside $[0, 1)$ via $T^* = (T - l) / r$.',
            'Step 3 (Identify Symbol): Find the unique symbol $a_k$ satisfying $F_X(k-1) \\le T^* < F_X(k)$ and emit $a_k$.',
            'Step 4 (Update Interval): Narrow the working interval identically to the encoder: $u_{\\text{new}} = l + r \\cdot F_X(k)$ and $l_{\\text{new}} = l + r \\cdot F_X(k-1)$.',
            'Step 5 (Repeat): Repeat Steps 2–4 until all $N$ symbols are decoded (or the `EOF` symbol is emitted).',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q3b-or',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'What is dictionary in dictionary based compression techniques? Differentiate the static and adaptive dictionary schemes.',
    chapterId: 'ch-3',
    topicIds: ['t3-1'],
    tags: ['comparison', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Dictionary Concept + Static vs. Adaptive Comparison Table',
      sections: [
        {
          heading: '1. What Is a Dictionary in Dictionary-Based Compression?',
          paragraphs: [
            'In dictionary-based compression, a **dictionary** is an indexed lookup collection of commonly recurring character substrings (phrases). Rather than coding every character separately, the encoder scans the input for stored phrases and outputs their shorter dictionary index numbers, achieving compression whenever phrases appear repeatedly.',
          ],
        },
        {
          heading: '2. Difference Between Static and Adaptive Dictionary Schemes',
          table: {
            headers: ['Criterion', 'Static Dictionary Scheme', 'Adaptive (Dynamic) Dictionary Scheme'],
            rows: [
              ['Construction', 'Built offline prior to compression from domain knowledge', 'Constructed incrementally on the fly during encoding'],
              ['Adaptability', 'Fixed; compresses poorly if input deviates from expectations', 'Automatically adapts to patterns inside any file type'],
              ['Transmission Overhead', 'Zero if hardcoded; high overhead if sent per file', 'Zero dictionary sent (decoder builds matching entries)'],
              ['Memory Management', 'Constant fixed table size', 'Needs sliding window eviction or reset/freeze policy'],
              ['Speed', 'Very fast read-only lookup', 'Slightly more computation for dynamic updates'],
              ['Examples', 'Diagram (Digram) coding', 'LZ77, LZ78, LZW, DEFLATE'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2024-q3c-or',
    year: 2024,
    questionNumber: 'Q.3',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain Sliding Window Compression with the help of suitable example.',
    chapterId: 'ch-3',
    topicIds: ['t3-2'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — LZ77 Architecture, Encode/Decode Steps, Worked Trace & Window Analysis',
      sections: [
        {
          heading: '1. Concept of Sliding Window Compression (LZ77)',
          paragraphs: [
            '**Sliding Window Compression (LZ77)** (Lempel & Ziv, 1977) is an adaptive dictionary technique that eliminates explicit phrase tables by using a moving window $W = S + L$ over the input stream. The window has two parts: the **Search Buffer** ($S$ most recent already-encoded symbols acting as the implicit dictionary) and the **Lookahead Buffer** ($L$ upcoming symbols waiting to be encoded).',
          ],
        },
        {
          heading: '2. Encoding and Decoding Procedures',
          bullets: [
            '1. Search backward in the Search Buffer for the longest substring matching the prefix of the Lookahead Buffer (allowing self-overlap into the Lookahead Buffer for repeating runs).',
            '2. Output a triple $\\langle o, l, c \\rangle$, where $o$ is the backward offset from the buffer boundary, $l$ is the matched length, and $c$ is the next unmatched symbol immediately after the match (or $\\langle 0, 0, c \\rangle$ if no match exists).',
            '3. Slide the entire window right by $l + 1$ positions and repeat until all symbols are encoded.',
            '4. Decoding: For each received triple $\\langle o, l, c \\rangle$, if $o > 0$, copy $l$ symbols sequentially starting from `cursor - o` in the decoded output, then append $c$.',
          ],
        },
        {
          heading: '3. Worked Example: Encode and Decode `"abracadabra"` ($S = 7, L = 5$)',
          table: {
            headers: ['Step', 'Search Buffer', 'Lookahead', 'Match Explanation', 'Emitted Triple $\\langle o, l, c \\rangle$'],
            rows: [
              ['1', '`""`', '`abrac`', 'No prior history', '$\\langle 0, 0, \\text{a}\\rangle$'],
              ['2', '`a`', '`braca`', '`b` not in Search Buffer', '$\\langle 0, 0, \\text{b}\\rangle$'],
              ['3', '`ab`', '`racad`', '`r` not in Search Buffer', '$\\langle 0, 0, \\text{r}\\rangle$'],
              ['4', '`abr`', '`acada`', '`a` matches at $o=3$, $l=1$, next `c`', '$\\langle 3, 1, \\text{c}\\rangle$'],
              ['5', '`abrac`', '`adabr`', '`a` matches at $o=2$, $l=1$, next `d`', '$\\langle 2, 1, \\text{d}\\rangle$'],
              ['6', '`abracad`', '`abra`', '`abr` matches at $o=7$, $l=3$, next `a`', '$\\langle 7, 3, \\text{a}\\rangle$'],
            ],
          },
          paragraphs: [
            '**Decoding Verification:** `a` $\\to$ `ab` $\\to$ `abr` $\\to$ copy 1 from $o=3$ (`a`)+`c` = `abrac` $\\to$ copy 1 from $o=2$ (`a`)+`d` = `abracad` $\\to$ copy 3 from $o=7$ (`abr`)+`a` = `abracadabra`, matching the interactive LZ77 visualizer below.',
            '**Practical Significance:** LZ77 requires bounded constant memory, needs no dictionary header, and forms the core engine of `ZIP`, `gzip`, and `PNG` (DEFLATE).',
          ],
        },
      ],
      inlineVisualId: 'vis-lz77',
    },
  },
  {
    id: '2024-q4a',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Encode the string “SATATASACITASA” using LZ78 technique.',
    chapterId: 'ch-3',
    topicIds: ['t3-3'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '3 Marks — Rule + Complete 9-Step LZ78 Encoding Table',
      sections: [
        {
          heading: 'LZ78 Encoding of `"SATATASACITASA"`',
          paragraphs: [
            'Initialize the dictionary with `0: ""` (empty string) and `next = 1`. At each step, match the longest phrase `w` already in the dictionary, read the next symbol `c`, emit `(index(w), c)`, and store `w + c` at the next dictionary index:',
          ],
          table: {
            headers: ['Step', 'Longest Match `w`', 'Index(`w`)', 'Next `c`', 'Output `(idx, c)`', 'New Dict Entry'],
            rows: [
              ['1', '`""`', '0', '`S`', '`(0, S)`', '`1: S`'],
              ['2', '`""`', '0', '`A`', '`(0, A)`', '`2: A`'],
              ['3', '`""`', '0', '`T`', '`(0, T)`', '`3: T`'],
              ['4', '`A`', '2', '`T`', '`(2, T)`', '`4: AT`'],
              ['5', '`A`', '2', '`S`', '`(2, S)`', '`5: AS`'],
              ['6', '`A`', '2', '`C`', '`(2, C)`', '`6: AC`'],
              ['7', '`""`', '0', '`I`', '`(0, I)`', '`7: I`'],
              ['8', '`T`', '3', '`A`', '`(3, A)`', '`8: TA`'],
              ['9', '`S`', '1', '`A`', '`(1, A)`', '`9: SA`'],
            ],
          },
        },
        {
          heading: 'Final Encoded Output',
          paragraphs: [
            '**Final Encoded Output:** `(0,S), (0,A), (0,T), (2,T), (2,S), (2,C), (0,I), (3,A), (1,A)`.',
          ],
        },
      ],
      inlineVisualId: 'vis-lz78-lzw',
    },
  },
  {
    id: '2024-q4b',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain Tunstall Code with example.',
    chapterId: 'ch-2',
    topicIds: ['t2-5'],
    tags: ['tree', 'algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, Algorithm & 3-Bit Tunstall Codebook Example',
      sections: [
        {
          heading: '1. Definition and Principle',
          paragraphs: [
            '**Tunstall Coding** (Brian P. Tunstall, 1967) is an optimal **variable-to-fixed** length source coding algorithm. Unlike Huffman coding (which maps single symbols to variable-length bits), Tunstall coding parses variable-length phrases from the source into fixed-width $n$-bit binary codewords (up to $2^n$ codebook entries). Because output blocks have uniform width, single-bit errors never propagate framing loss across the bitstream, and skewed sources compress cleanly below $1$ bit/symbol.',
          ],
        },
        {
          heading: '2. Construction Rules & Worked Example',
          paragraphs: [
            'Start with $N$ leaves for each single symbol. Repeatedly select and expand the **highest-probability leaf** into $N$ child branches (adding $N - 1$ net leaves each step) while total leaves $+ (N - 1) \\le 2^n$.',
            '**Example:** Given alphabet $\\{A:0.70,\\ B:0.20,\\ C:0.10\\}$ ($N = 3$) and fixed width $n = 3$ bits ($2^3 = 8$ max leaves):',
          ],
          bullets: [
            'Start ($3$ leaves): `A(0.70), B(0.20), C(0.10)`.',
            'Iteration 1 ($3 + 2 = 5 \\le 8$): Expand highest leaf `A(0.70)` into `AA(0.49), AB(0.14), AC(0.07)`. Leaves ($5$): `AA(0.49), B(0.20), AB(0.14), C(0.10), AC(0.07)`.',
            'Iteration 2 ($5 + 2 = 7 \\le 8$): Expand highest leaf `AA(0.49)` into `AAA(0.343), AAB(0.098), AAC(0.049)`. Stop since $7 + 2 = 9 > 8$.',
            'Assign $3$-bit codes `000`..`110` to `{AAA, B, AB, C, AAB, AC, AAC}`. Average phrase length $= 2.19$ symbols/codeword, giving $3 / 2.19 = 1.37$ bits/symbol.',
          ],
        },
      ],
      inlineVisualId: 'vis-tunstall-tree',
    },
  },
  {
    id: '2024-q4c',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Discuss Burrows-Wheeler Transform with example.',
    chapterId: 'ch-4',
    topicIds: ['t4-2'],
    tags: ['algorithm', 'example', 'diagram'],
    modelAnswer: {
      summaryBadge: '7 Marks — Theory, Forward & Inverse LF Mapping + Complete "BANANA" Trace',
      sections: [
        {
          heading: '1. Overview and Role in Compression',
          paragraphs: [
            'The **Burrows–Wheeler Transform (BWT)** is a completely reversible block-sorting preprocessing algorithm (used inside `bzip2`) that permutes a string block of length $N$ so identical characters cluster into long contiguous runs. Although BWT itself neither adds nor removes bits, feeding its output into Move-to-Front (MTF) coding, Run-Length Encoding (RLE), and Huffman or Arithmetic coding achieves high lossless compression.',
          ],
        },
        {
          heading: '2. Forward and Inverse BWT Procedures',
          bullets: [
            'Forward Transform: (1) Generate all $N$ cyclic left-rotations of input block $S$; (2) Sort all $N$ rows lexicographically; (3) Output $(L, I)$, where $L$ is the last column and $I$ is the row index of the original string $S$.',
            'Inverse Transform (LF Mapping): Sort $L$ alphabetically to obtain the first column $F$. Because the $k$-th occurrence of any symbol in $L$ matches the $k$-th occurrence of that same symbol in $F$, and `L[r]` immediately precedes `F[r]` in the original cyclic text, tracing $N$ steps from row $I$ recovers $S$ uniquely.',
          ],
        },
        {
          heading: '3. Worked Example: Forward BWT on `"BANANA"` ($N = 6$, 0-based)',
          table: {
            headers: ['Index', 'Unsorted Cyclic Shifts', 'Lexicographically Sorted Shifts', '`F`', '`L`'],
            rows: [
              ['0', '`BANANA`', '`ABANAN`', '`A`', '`N`'],
              ['1', '`ANANAB`', '`ANABAN`', '`A`', '`N`'],
              ['2', '`NANABA`', '`ANANAB`', '`A`', '`B`'],
              ['3', '`ANABAN`', '`BANANA` (Original $S \\implies I = 3$)', '`B`', '`A`'],
              ['4', '`NABANA`', '`NABANA`', '`N`', '`A`'],
              ['5', '`ABANAN`', '`NANABA`', '`N`', '`A`'],
            ],
          },
          paragraphs: [
            '**Forward BWT Output:** `("NNBAAA", I = 3)`. Notice how `N`s and `A`s group cleanly together.',
          ],
        },
        {
          heading: '4. Step-by-Step Inverse BWT Trace',
          paragraphs: [
            'Sort $L =$ `NNBAAA` to form $F =$ `AAABNN`. Match $k$-th occurrences (`L` $\\to$ `F`): `L[0]=N1->F[4]`, `L[1]=N2->F[5]`, `L[2]=B1->F[3]`, `L[3]=A1->F[0]`, `L[4]=A2->F[1]`, `L[5]=A3->F[2]`. Starting at $r = I = 3$: `L[3]=A` (row `0`) $\\to$ `L[0]=N` (row `4`) $\\to$ `L[4]=A` (row `1`) $\\to$ `L[1]=N` (row `5`) $\\to$ `L[5]=A` (row `2`) $\\to$ `L[2]=B`. Reversing `[A, N, A, N, A, B]` recovers `BANANA` exactly.',
          ],
        },
      ],
      inlineVisualId: 'vis-bwt',
    },
  },
  {
    id: '2024-q4a-or',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Define the terms: (i) SNR, (ii) Conditional Entropy',
    chapterId: 'ch-6',
    topicIds: ['t6-1', 't1-3'],
    isMultiTopic: true,
    reviewNote: 'Multi-topic question: (i) SNR belongs to Chapter 6 (Lossy Distortion Criteria) and (ii) Conditional Entropy belongs to Chapter 1 (Mathematical Preliminaries for Lossless Compression).',
    tags: ['theory', 'calculation'],
    modelAnswer: {
      summaryBadge: '3 Marks — Exact Definitions & Formulas for SNR and Conditional Entropy',
      sections: [
        {
          heading: '(i) Signal-to-Noise Ratio (SNR)',
          paragraphs: [
            '**Signal-to-Noise Ratio (SNR)** is a standard objective distortion metric in lossy compression that measures the ratio of the average squared original signal power (variance $\\sigma_x^2$) to the average squared quantization or reconstruction error power ($MSE = \\sigma_q^2$). Commonly expressed in decibels (dB), higher SNR indicates closer reconstruction fidelity and lower relative distortion:',
          ],
          latexLines: [
            '\\text{SNR} = \\frac{\\sigma_x^2}{\\sigma_q^2}, \\qquad \\text{SNR}_{\\text{dB}} = 10 \\log_{10} \\left(\\frac{\\sigma_x^2}{MSE}\\right)',
          ],
        },
        {
          heading: '(ii) Conditional Entropy ($H(Y|X)$)',
          paragraphs: [
            '**Conditional Entropy** measures the average remaining uncertainty (in bits per symbol) about a random symbol $Y$ given that a related or preceding context symbol $X$ is already known. Whenever statistical correlation exists between $X$ and $Y$, conditioning strictly reduces uncertainty so that $H(Y \\mid X) \\le H(Y)$:',
          ],
          latexLines: [
            'H(Y \\mid X) = -\\sum_{x \\in \\mathcal{X}} \\sum_{y \\in \\mathcal{Y}} P(x, y) \\log_2 P(y \\mid x)',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q4b-or',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Write a short note on Rice Code.',
    chapterId: 'ch-2',
    topicIds: ['t2-4'],
    tags: ['theory', 'algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition (m = 2ᵏ), Split-Sample Rule, CCSDS Block Adaptivity & Example',
      sections: [
        {
          heading: '1. Definition and Principle',
          paragraphs: [
            '**Rice Coding** (developed by Robert F. Rice at NASA/JPL) is a fast, hardware-friendly adaptive entropy coding method equivalent to Golomb coding restricted to powers of two ($m = 2^k$). Choosing $m = 2^k$ replaces integer division and modulo arithmetic with trivial bit-shifting and bit-masking, making Rice coding ideal for space telemetry (CCSDS), FLAC lossless audio, and JPEG-LS.',
          ],
        },
        {
          heading: '2. Working Mechanism & Worked Example',
          bullets: [
            'Signed-to-Unsigned Mapping: Signed prediction residuals $d$ are interleaved into non-negative integers $y$ via $y = 2d$ ($d \\ge 0$) and $y = 2|d| - 1$ ($d < 0$).',
            'Split-Sample ($k$-split) Coding: Emit the upper bits ($q = \\lfloor y / 2^k \\rfloor$) in unary (Fundamental Sequence) followed directly by the $k$ least-significant bits of $y$ as the binary remainder.',
            'Block-Adaptive Selection (CCSDS): A block of $J$ samples is tested across multiple options in parallel (Zero-Block, $k = 0, 1, 2, \\dots$, and uncoded Backup), selecting whichever option yields the shortest block.',
            'Worked Example ($d = -7$, $k = 2$): Map $d = -7 \\implies y = 2|-7| - 1 = 13$ (`01101` in binary). Lower $k = 2$ bits = `01`; upper bits `011` ($q = 3$) in unary = `1110`. Final Rice codeword = `111001`.',
          ],
        },
      ],
      inlineVisualId: 'vis-golomb-rice',
    },
  },
  {
    id: '2024-q4c-or',
    year: 2024,
    questionNumber: 'Q.4',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Decode the following sequence generated using LZW encoder: 6 3 4 5 2 3 1 6 2 9 11 16 12 14 4 20 10 8 23 13\nInitial dictionary: {1: a, 2: $, 3: h, 4: i, 5: s, 6: t}',
    chapterId: 'ch-3',
    topicIds: ['t3-3'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — LZW Decoding Rules + Complete 20-Step Trace ("this$hat$is$his$hat$it$is$his$hat")',
      sections: [
        {
          heading: '1. LZW Decoding Rule',
          paragraphs: [
            'Initialize the dictionary identically to the encoder (`1:a, 2:$, 3:h, 4:i, 5:s, 6:t`, `next = 7`). Read the first code $k_1$ and output `prev = Dict[k1]`. For each subsequent code $k$: if $k$ exists in `Dict`, set `entry = Dict[k]`; otherwise (`k == next`, the `KwKwK` special case), set `entry = prev + prev[0]`. Output `entry`, insert `Dict[next++] = prev + entry[0]`, and update `prev = entry`.',
          ],
        },
        {
          heading: '2. Step-by-Step Decoding Trace (20 Codes)',
          table: {
            headers: ['Step', 'Code `k`', 'Previous `prev`', 'Output `entry`', 'New Dict Entry (`next++`)'],
            rows: [
              ['1', '6', '—', '`t`', '— (`prev = "t"`)'],
              ['2', '3', '`t`', '`h`', '`7: th`'],
              ['3', '4', '`h`', '`i`', '`8: hi`'],
              ['4', '5', '`i`', '`s`', '`9: is`'],
              ['5', '2', '`s`', '`$`', '`10: s$`'],
              ['6', '3', '`$`', '`h`', '`11: $h`'],
              ['7', '1', '`h`', '`a`', '`12: ha`'],
              ['8', '6', '`a`', '`t`', '`13: at`'],
              ['9', '2', '`t`', '`$`', '`14: t$`'],
              ['10', '9', '`$`', '`is`', '`15: $i`'],
              ['11', '11', '`is`', '`$h`', '`16: is$`'],
              ['12', '16', '`$h`', '`is$`', '`17: $hi`'],
              ['13', '12', '`is$`', '`ha`', '`18: is$h`'],
              ['14', '14', '`ha`', '`t$`', '`19: hat`'],
              ['15', '4', '`t$`', '`i`', '`20: t$i`'],
              ['16', '20', '`i`', '`t$i`', '`21: it`'],
              ['17', '10', '`t$i`', '`s$`', '`22: t$is`'],
              ['18', '8', '`s$`', '`hi`', '`23: s$h`'],
              ['19', '23', '`hi`', '`s$h`', '`24: his`'],
              ['20', '13', '`s$h`', '`at`', '`25: s$ha`'],
            ],
          },
          paragraphs: [
            '**Final Answer:** Concatenating all emitted `entry` strings yields the exact $33$-character decoded message: `this$hat$is$his$hat$it$is$his$hat`.',
          ],
        },
      ],
      inlineVisualId: 'vis-lz78-lzw',
    },
  },
  {
    id: '2024-q5a',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Define RLE. Explain its characteristics.',
    chapterId: 'ch-5',
    topicIds: ['t5-4'],
    needsManualReview: true,
    reviewNote: 'Implicit syllabus topic: RLE is not explicitly named as a bullet in syallbus.pdf, though tested in 2024 Q.5(a) under the lossless image compression section.',
    tags: ['theory', 'example'],
    modelAnswer: {
      summaryBadge: '3 Marks — Definition, Example & Core Characteristics',
      sections: [
        {
          heading: '1. Definition of RLE',
          paragraphs: [
            '**Run-Length Encoding (RLE)** is a simple lossless data compression method in which contiguous repetitions of the exact same data symbol (called a **run**) are replaced by a single `(count, symbol)` pair. For example, `"AAAAABBCCCC"` encodes as `(5,A)(2,B)(4,C)`, and decompression repeats each symbol `count` times to restore the exact original data.',
          ],
        },
        {
          heading: '2. Key Characteristics of RLE',
          bullets: [
            'Lossless and Reversible: Guarantees exact bit-for-bit reconstruction with zero information loss.',
            'Ultra-Low Time and Memory Complexity: Operates in linear $O(n)$ time and constant $O(1)$ memory without requiring probability tables or dictionaries.',
            'Data-Dependent Compression vs. Expansion: Achieves high compression on long runs (fax scans, flat graphic regions, post-BWT zero runs), but causes up to $2\\times$ data expansion on alternating data with no repeats (e.g., `ABAB` $\\to$ `1A1B1A1B`).',
            'Practical Applications: Used in CCITT Group 3/4 fax, BMP/PCX/TGA image formats, Baseline JPEG quantized AC zero-runs, and `bzip2`.',
          ],
        },
      ],
      inlineVisualId: 'vis-rle',
    },
  },
  {
    id: '2024-q5b',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Write a short note on CALIC.',
    chapterId: 'ch-5',
    topicIds: ['t5-2'],
    tags: ['algorithm', 'diagram'],
    modelAnswer: {
      summaryBadge: '4 Marks — Modes, 7-Neighbor GAP Predictor, Bias Feedback & Entropy Coding',
      sections: [
        {
          heading: '1. Overview and Operating Modes',
          paragraphs: [
            '**CALIC (Context-Based Adaptive Lossless Image Coding)** (Wu & Memon, 1997) is a high-efficiency lossless image compression scheme that adapts both spatial prediction and probability estimation to local edges and textures. It switches dynamically between **Binary Mode** (when $\\le 2$ distinct pixel intensities exist locally, coding binary patterns directly) and **Continuous-Tone Mode** (when $> 2$ intensities exist).',
          ],
        },
        {
          heading: '2. Four Stages of Continuous-Tone CALIC',
          bullets: [
            '1. Gradient-Adjusted Predictor (GAP): Uses seven already-decoded causal neighbors (`W, WW, N, NN, NW, NE, NNE`) to compute horizontal gradient $d_h = |W-WW| + |N-NW| + |NE-N|$ and vertical gradient $d_v = |W-NW| + |N-NN| + |NE-NNE|$. Comparing $d_v - d_h$ against thresholds $\\pm 80, \\pm 32, \\pm 8$ selects $W$, $N$, or weighted blends around $(W+N)/2 + (NE-NW)/4$.',
            '2. Context Formation & Error Feedback: Combines an $8$-bit neighborhood texture pattern with quantized error energy $\\Delta = d_h + d_v + 2|e_w|$ to look up running bias $\\bar{e}(C)$, refining the prediction to $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
            '3. Residual Sign Flipping: Computes $e = I - \\tilde{I}$ and flips sign when expected bias is negative to keep distributions symmetric.',
            '4. Arithmetic Coding: Encodes $e$ across $8$ quantized error-energy contexts for superior lossless compression.',
          ],
        },
      ],
      inlineVisualId: 'vis-calic',
    },
  },
  {
    id: '2024-q5c',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'What is image compression? How JPEG compression is used for image compression?',
    chapterId: 'ch-5',
    topicIds: ['t5-1'],
    needsManualReview: true,
    reviewNote: 'General JPEG question in Unit 5 slot: answers both standard Baseline DCT JPEG pipeline (how JPEG compresses images) and Old JPEG Lossless mode (from syllabus Unit 5).',
    tags: ['diagram', 'theory', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — Image Compression Definition, Baseline DCT JPEG Pipeline & Old JPEG Lossless',
      sections: [
        {
          heading: '1. What is Image Compression?',
          paragraphs: [
            '**Image Compression** is the process of reducing the number of bits required to store or transmit digital images while maintaining acceptable or exact visual fidelity. Digital images contain three exploitable redundancies: **spatial redundancy** (neighboring pixels share nearly identical values), **coding redundancy** (symbol histograms are non-uniform), and **psychovisual redundancy** (human eyes are insensitive to very high spatial frequencies and fine color differences).',
          ],
        },
        {
          heading: '2. How Standard Baseline JPEG Compresses Images (Lossy Mode)',
          paragraphs: [
            'For photographs and web images, the widely used **Baseline DCT JPEG** standard executes a four-stage compression pipeline:',
          ],
          bullets: [
            'Step 1 — Color Space Transform and Chroma Subsampling: Converts RGB pixels into Luminance ($Y$) and Chrominance ($Cb, Cr$) components. Because the Human Visual System is far less sensitive to color detail than brightness, $Cb$ and $Cr$ are subsampled (`4:2:0`), immediately reducing data volume by $50\\%$.',
            'Step 2 — $8 \\times 8$ Blocking and 2-D DCT: Divides each component into $8 \\times 8$ pixel blocks and applies the Forward 2-D Discrete Cosine Transform (DCT), packing most signal energy into the top-left DC and low-frequency AC coefficients.',
            'Step 3 — Quantization (Main Lossy Step): Divides each DCT coefficient $F(u, v)$ by a perceptual quantization table value $Q(u, v)$ and rounds to the nearest integer, zeroing out most high-frequency coefficients according to the chosen quality factor.',
            'Step 4 — Zig-Zag Scanning, RLE, and Huffman Coding: Scans each $8 \\times 8$ quantized block in zig-zag order to group trailing zeros together, applies DPCM to DC coefficients and Run-Length Encoding (`(run, size)`) to AC coefficients, and finishes with Huffman coding.',
          ],
        },
        {
          heading: '3. Old JPEG Lossless Mode (Syllabus Unit 5 Reference)',
          paragraphs: [
            'When exact bit-for-bit reconstruction is required (such as in archival or medical scans), **Old JPEG Lossless Mode** bypasses DCT and quantization altogether. Instead, it predicts each pixel $X$ from causal neighbors $A=W, B=N, C=NW$ using one of seven spatial DPCM predictors (e.g., Mode 4: $A + B - C$ or Mode 7: $(A+B)/2$) and encodes the exact integer prediction residual $e = X - \\hat{X}$ using Huffman or Arithmetic coding.',
          ],
        },
      ],
      inlineVisualId: 'vis-old-jpeg',
    },
  },
  {
    id: '2024-q5a-or',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Describe Diagram Coding with example.',
    chapterId: 'ch-3',
    topicIds: ['t3-1'],
    tags: ['theory', 'example'],
    modelAnswer: {
      summaryBadge: '3 Marks — Definition, Parsing Rule & Compact Worked Example',
      sections: [
        {
          heading: '1. Definition and Parsing Rule',
          paragraphs: [
            '**Diagram Coding** (spelled *Digram Coding* in Sayood’s textbook) is a static dictionary compression method in which a fixed table stores every single character of the source alphabet plus the most frequent two-character pairs (**digrams**), all indexed by $k$-bit codes. While scanning input, if the next two characters form a stored digram, the encoder emits that digram’s $k$-bit code and advances $2$ positions; otherwise it emits the $k$-bit code for the first character and advances $1$ position.',
          ],
        },
        {
          heading: '2. Worked Example',
          paragraphs: [
            'Using a $3$-bit dictionary `{000:a, 001:b, 010:c, 011:d, 100:r, 101:ab, 110:ac, 111:ad}`, the $11$-character string `"abracadabra"` ($33$ bits uncoded) parses as `ab(101), r(100), ac(110), ad(111), ab(101), r(100), a(000)`—requiring only $7 \\times 3 = 21$ bits ($36.4\\%$ saving).',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q5b-or',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'What is Vector Quantization? Write advantages of Vector Quantization over Scalar Quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-5'],
    tags: ['comparison', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition + 4 Key Advantages Over Scalar Quantization',
      sections: [
        {
          heading: '1. What is Vector Quantization (VQ)?',
          paragraphs: [
            '**Vector Quantization (VQ)** is a lossy compression mapping that groups $k$ consecutive source samples into a $k$-dimensional vector $\\mathbf{X} \\in \\mathbb{R}^k$, finds the closest matching template **codevector** $\\mathbf{Y}_i$ inside a shared **codebook** $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$, and transmits only its $\\lceil \\log_2 N \\rceil$-bit index $i$.',
          ],
        },
        {
          heading: '2. Advantages of VQ Over Scalar Quantization',
          bullets: [
            '1. Exploits Intra-Vector Correlation: Correlated samples (such as neighboring image pixels or speech samples) cluster in $k$-D space; VQ places codevectors along high-density clusters rather than wasting levels on empty corners of a rectangular scalar grid.',
            '2. Space-Filling Advantage (Voronoi Geometry): Even for independent samples, VQ creates flexible convex Voronoi cells rather than rigid hyper-rectangles, yielding lower MSE distortion per bit.',
            '3. Fractional Bit Rates: VQ easily achieves bit rates below $1$ bit per sample via $R = (\\log_2 N) / k$, which is impossible in fixed-rate scalar quantization.',
            '4. Ultra-Fast Table-Lookup Decoding: Decoding requires only a single $O(1)$ array fetch `Codebook[index]`, ideal for broadcast and embedded receivers.',
          ],
        },
      ],
    },
  },
  {
    id: '2024-q5c-or',
    year: 2024,
    questionNumber: 'Q.5',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain ppm (prediction with partial match) with example.',
    chapterId: 'ch-4',
    topicIds: ['t4-1'],
    tags: ['algorithm', 'example', 'diagram'],
    modelAnswer: {
      summaryBadge: '7 Marks — Core Concept, Syllabus Pillars, PPMC Formulas & Verified Trace Example',
      sections: [
        {
          heading: '1. Introduction and Basic Algorithm',
          paragraphs: [
            '**Prediction with Partial Match (PPM)** (Cleary & Witten, 1984) is an adaptive statistical text compression algorithm that estimates the probability of the next incoming symbol from the longest matching preceding context (up to maximum order $O_{\\max}$) and passes those probabilities to an **Arithmetic Coder**. Both encoder and decoder maintain identical context frequency tables on the fly without prior transmission.',
          ],
        },
        {
          heading: '2. Key Elements of PPM',
          bullets: [
            'Length of Context ($O_{\\max}$): Tracks context tables of lengths $k = O_{\\max}, O_{\\max}-1, \\dots, 0$, backed by a static uniform Order $-1$ alphabet table. Orders $4$–$5$ work best for English text; higher orders suffer from sparse counts (context dilution) and high memory cost.',
            'Escape Symbol (`Esc`): Whenever the target symbol has never been observed in the active order-$k$ context table, PPM arithmetically encodes a special `Esc` symbol and falls back to order $k - 1$ (skipping unseen empty contexts at 0 cost). In PPMC, `Esc` gets weight $d_k$ equal to the number of distinct symbols seen in that context.',
            'Exclusion Principle: After escaping from order $k$ to order $k - 1$, any symbols already present in the rejected order-$k$ table cannot be the target symbol, so they are excluded from the order-$(k-1)$ table—shrinking the denominator and raising the true symbol’s probability.',
          ],
          latexLines: [
            'P_k(x) = \\frac{c_k(x)}{T_k + d_k}, \\qquad P_k(\\text{Esc}) = \\frac{d_k}{T_k + d_k}',
          ],
        },
        {
          heading: '3. Worked PPMC Example (`"proboscis"` after `"probo"`, $O_{\\max} = 2$)',
          paragraphs: [
            'Assume `"p r o b o"` has already been encoded over a $26$-letter alphabet. Current tables hold: Order-0 `{p:1, r:1, o:2, b:1}` ($T_0=5, d_0=4, \\text{Esc}=4$); Order-1 `"o"` holds `{b:1, \\text{Esc}:1}$; Order-2 `"bo"` has never occurred.',
          ],
          bullets: [
            '1. Encode `"s"` (context `"bo"`): Order-2 `"bo"` is unseen, so skip without emitting `Esc`.',
            '2. Check Order-1 `"o"`: `"s"` is absent, so emit `Esc` with $P_1(\\text{Esc}) = 1/(1+1) = 1/2$, and add `{b}` to `Excluded`.',
            '3. Check Order-0: Applying Exclusion removes `{b}` ($T_0\' = 4$). Since `"s"` is absent, emit `Esc` with $P_0(\\text{Esc}) = 4/(4+4) = 1/2$ (versus $4/9$ without exclusion), and add `{p, r, o}` to `Excluded`.',
            '4. Order $-1$: $4$ letters (`p, r, o, b`) are excluded from $26$, so `"s"` is encoded uniformly with probability $1/(26-4) = 1/22$ (saving bits compared to $1/26$).',
            '5. After encoding `"c"` and `"i"`, when the final `"s"` arrives, Order-0 now contains `s:1`, hitting directly without falling back to Order $-1$.',
          ],
        },
      ],
      inlineVisualId: 'vis-ppm',
    },
  },
];
