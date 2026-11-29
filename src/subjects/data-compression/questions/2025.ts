import type { PYQQuestion } from '../../../types';

export const QUESTIONS_2025: PYQQuestion[] = [
  {
    id: '2025-q1a',
    year: 2025,
    questionNumber: 'Q.1',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Justify the need of data compression. List different measurements to measure compression algorithm.',
    chapterId: 'ch-1',
    topicIds: ['t1-1'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Justification of Compression Need + 5 Evaluation Measurements',
      sections: [
        {
          heading: '1. Need for Data Compression',
          paragraphs: [
            'Uncompressed multimedia files, high-resolution images, audio streams, and massive logs rapidly exceed disk capacity and network bandwidth. Data compression reduces bit volume before storage and transmission, providing three major practical benefits:',
          ],
          bullets: [
            'Bandwidth Utilization: Enables real-time video streaming, VoIP, and mobile web delivery over capacity-constrained networks.',
            'Storage Economy: Allows significantly more archives, databases, and medical scans to fit on disks and cloud storage at lower cost.',
            'Faster Transmission and Lower Power: Shorter bitstreams cut download latency and reduce wireless radio transmission energy.',
          ],
        },
        {
          heading: '2. Measurements to Evaluate Compression Algorithms',
          bullets: [
            'Compression Ratio ($CR$): Defined as $\\text{Original Size} / \\text{Compressed Size}$ (values $> 1$ denote compression).',
            'Space Saving (%): Calculated as $(1 - \\text{Compressed Size} / \\text{Original Size}) \\times 100\\%$.',
            'Average Codeword Length / Bit Rate: Average bits spent per symbol ($\\bar{L} = \\sum p_i l_i$) or bits per pixel (bpp).',
            'Computational Speed and Memory Overhead: Encoding/decoding execution time and RAM usage.',
            'Distortion Measures (Lossy Only): Objective fidelity error metrics including $MSE$, $SNR$, and $PSNR$.',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q1b',
    year: 2025,
    questionNumber: 'Q.1',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Compare and contrast the relationship between modeling and coding in compression.',
    displayNote: 'Original paper prints "netween" (typo for "between").',
    chapterId: 'ch-1',
    topicIds: ['t1-2'],
    tags: ['comparison', 'diagram'],
    modelAnswer: {
      summaryBadge: '4 Marks — Two-Stage Interaction + Comparison Table',
      sections: [
        {
          heading: '1. Relationship Between Modeling and Coding',
          paragraphs: [
            'Almost every lossless compression algorithm separates the task into two sequential stages: **Modeling** and **Coding**. The Modeling stage inspects source data to uncover patterns, correlations, and context dependencies, producing probability estimates $P(x_i \\mid \\text{context})$ or small prediction residuals $e_i = x_i - \\hat{x}_i$. The Coding stage then maps those probabilities or residuals into the shortest possible binary bitstream.',
            'Their mathematical relationship is complementary: **the model sets the theoretical entropy limit**, while **the coder approaches that limit**. Even the finest entropy coder cannot beat the entropy implied by a weak model, whereas decoupling the two stages lets engineers pair domain-specific models (for text, images, or speech) with universal coders such as Arithmetic or Huffman coding.',
          ],
        },
        {
          heading: '2. Comparison Between Modeling and Coding',
          table: {
            headers: ['Aspect', 'Modeling Stage', 'Coding Stage'],
            rows: [
              ['Primary Role', 'Extracts data structure and estimates probabilities', 'Generates optimal binary codewords or tags from probabilities'],
              ['Input and Output', 'Raw data $\\rightarrow$ probabilities / prediction residuals', 'Symbols + probabilities $\\rightarrow$ compressed bitstream'],
              ['Domain Dependence', 'Highly domain-specific (text vs. image vs. audio)', 'Domain-independent mathematical algorithm'],
              ['Effect on Compression', 'Actively lowers source entropy $H_{\\text{model}}$', 'Minimizes excess redundancy above $H_{\\text{model}}$'],
              ['Examples', 'Markov models, PPM context tries, CALIC/JPEG-LS predictors', 'Huffman, Adaptive Huffman, Arithmetic, Golomb–Rice'],
            ],
          },
        },
      ],
      inlineVisualId: 'vis-modeling-coding',
    },
  },
  {
    id: '2025-q1c',
    year: 2025,
    questionNumber: 'Q.1',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Consider a source with a six-symbol alphabet, a1, a2, a3, a4, a5, a6, with probabilities p1 = 0.35, p2 = 0.20, p3 = 0.15, p4 = 0.15, p5 = 0.10, p6 = 0.05.\na) Find the entropy of this source.\nb) Find a Huffman code for this source.\nc) Compute the expected code length of this Huffman code.',
    chapterId: 'ch-2',
    topicIds: ['t2-1'],
    tags: ['calculation', 'tree'],
    modelAnswer: {
      summaryBadge: '7 Marks — Complete Entropy, Minimum-Variance Huffman Tree & Expected Length Calculation',
      sections: [
        {
          heading: '(a) Entropy of the Source',
          paragraphs: [
            '**Given:** Six symbols with probabilities $p_1 = 0.35$, $p_2 = 0.20$, $p_3 = 0.15$, $p_4 = 0.15$, $p_5 = 0.10$, $p_6 = 0.05$ (sum $= 1.00$).',
            '**Formula:** $H(S) = -\\sum_{i=1}^{6} p_i \\log_2 p_i$ bits/symbol.',
          ],
          latexLines: [
            'H(S) = -(0.35\\log_2 0.35 + 0.20\\log_2 0.20 + 0.15\\log_2 0.15 + 0.15\\log_2 0.15 + 0.10\\log_2 0.10 + 0.05\\log_2 0.05)',
            'H(S) = 0.5301 + 0.4644 + 0.4105 + 0.4105 + 0.3322 + 0.2161 = \\mathbf{2.3639\\text{ bits/symbol}}',
          ],
        },
        {
          heading: '(b) Huffman Code Construction (Minimum Variance Tie-Breaking)',
          paragraphs: [
            'Sort symbols in descending order: $[a_1(0.35),\\ a_2(0.20),\\ a_3(0.15),\\ a_4(0.15),\\ a_5(0.10),\\ a_6(0.05)]$. Using the Minimum Variance rule (placing each newly merged node as high as possible on ties, labeling upper/left branch `0` and lower/right branch `1`):',
          ],
          bullets: [
            'Step 1: Merge the two smallest nodes $a_5(0.10)$ and $a_6(0.05)$ $\\to N_1(0.15)$ ($a_5 \\to$ `0`, $a_6 \\to$ `1`).',
            'Step 2 (Tie at $0.15$): Place $N_1(0.15)$ above $a_3(0.15)$ and $a_4(0.15)$, leaving $[a_1(0.35), a_2(0.20), N_1(0.15), a_3(0.15), a_4(0.15)]$. Merge the bottom two: $a_4(0.15)$ (`0`) and $a_3(0.15)$ (`1`) $\\to N_2(0.30)$.',
            'Step 3: Remaining list is $[a_1(0.35), N_2(0.30), a_2(0.20), N_1(0.15)]$. Merge the bottom two: $a_2(0.20)$ (`0`) and $N_1(0.15)$ (`1`) $\\to N_3(0.35)$.',
            'Step 4 (Tie at $0.35$): Place $N_3(0.35)$ above $a_1(0.35)$, giving $[N_3(0.35), a_1(0.35), N_2(0.30)]$. Merge the bottom two: $a_1(0.35)$ (`0`) and $N_2(0.30)$ (`1`) $\\to N_4(0.65)$.',
            'Step 5: Merge $N_4(0.65)$ (`0`) and $N_3(0.35)$ (`1`) $\\to \\text{Root}(1.00)$. Tracing bits from the root yields the minimum-variance Huffman codes below:',
          ],
          table: {
            headers: ['Symbol', 'Probability $p_i$', 'Huffman Codeword', 'Length $l_i$', '$p_i \\cdot l_i$'],
            rows: [
              ['$a_1$', '0.35', '`00`', '2', '0.70'],
              ['$a_2$', '0.20', '`10`', '2', '0.40'],
              ['$a_3$', '0.15', '`011`', '3', '0.45'],
              ['$a_4$', '0.15', '`010`', '3', '0.45'],
              ['$a_5$', '0.10', '`110`', '3', '0.30'],
              ['$a_6$', '0.05', '`111`', '3', '0.15'],
            ],
          },
        },
        {
          heading: '(c) Expected Code Length & Efficiency',
          latexLines: [
            '\\bar{L} = \\sum_{i=1}^{6} p_i l_i = 0.70 + 0.40 + 0.45 + 0.45 + 0.30 + 0.15 = \\mathbf{2.45\\text{ bits/symbol}}',
          ],
          paragraphs: [
            '**Final Answers:** (a) Entropy $H(S) = 2.3639$ bits/symbol; (b) Minimum-variance codewords given in the table above; (c) Expected code length $\\bar{L} = 2.45$ bits/symbol, achieving coding efficiency $\\eta = (2.3639 / 2.45) \\times 100\\% = 96.48\\%$ and minimum length variance $\\sigma^2 = 0.2475$ (versus $\\sigma^2 = 1.2475$ for non-minimum-variance lengths $[1, 3, 3, 3, 4, 4]$).',
          ],
        },
      ],
      inlineVisualId: 'vis-huffman-tree',
    },
  },
  {
    id: '2025-q2a',
    year: 2025,
    questionNumber: 'Q.2',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Design a Golomb code for m = 7 for numbers 0 to 9.',
    chapterId: 'ch-2',
    topicIds: ['t2-3'],
    tags: ['calculation'],
    modelAnswer: {
      summaryBadge: '3 Marks — Parameter Calculation + Complete Table for n = 0..9',
      sections: [
        {
          heading: '1. Given & Golomb Parameter Calculation ($m = 7$)',
          paragraphs: [
            '**Given:** Parameter $m = 7$, integers $n = 0, 1, \\dots, 9$.',
            '**Formulas & Substitution:** Quotient $q = \\lfloor n / 7 \\rfloor$ (coded in unary as $q$ ones + `0`, Sayood convention), remainder $r = n \\bmod 7$. Compute $c = \\lceil \\log_2 7 \\rceil = 3$ and cutoff threshold $t = 2^c - m = 2^3 - 7 = 8 - 7 = 1$. Hence only $r = 0$ ($r < 1$) uses $(c-1) = 2$-bit binary (`00`), while $r \\in \\{1..6\\}$ ($r \\ge 1$) use $3$-bit binary of $(r + 1)$ (`010` to `111`).',
          ],
        },
        {
          heading: '2. Golomb Code Table ($m = 7$, $n = 0 \\dots 9$)',
          table: {
            headers: ['$n$', '$q = \\lfloor n/7 \\rfloor$', 'Unary ($q$ `1`s + `0`)', '$r = n \\bmod 7$', 'Truncated Binary Remainder', 'Golomb Code'],
            rows: [
              ['0', '0', '`0`', '0', '2-bit `bin(0)` = `00`', '`000`'],
              ['1', '0', '`0`', '1', '3-bit `bin(1+1=2)` = `010`', '`0010`'],
              ['2', '0', '`0`', '2', '3-bit `bin(2+1=3)` = `011`', '`0011`'],
              ['3', '0', '`0`', '3', '3-bit `bin(3+1=4)` = `100`', '`0100`'],
              ['4', '0', '`0`', '4', '3-bit `bin(4+1=5)` = `101`', '`0101`'],
              ['5', '0', '`0`', '5', '3-bit `bin(5+1=6)` = `110`', '`0110`'],
              ['6', '0', '`0`', '6', '3-bit `bin(6+1=7)` = `111`', '`0111`'],
              ['7', '1', '`10`', '0', '2-bit `bin(0)` = `00`', '`1000`'],
              ['8', '1', '`10`', '1', '3-bit `bin(1+1=2)` = `010`', '`10010`'],
              ['9', '1', '`10`', '2', '3-bit `bin(2+1=3)` = `011`', '`10011`'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2025-q2b',
    year: 2025,
    questionNumber: 'Q.2',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Determine whether the following codes are uniquely decodable:\n(a) {0, 01, 11, 111}\n(b) {0, 01, 110, 111}\n(c) {0, 10, 110, 111}\n(d) {1, 10, 110, 111}',
    chapterId: 'ch-1',
    topicIds: ['t1-5'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '4 Marks — Step-by-Step Sardinas–Patterson Proof for All 4 Codes',
      sections: [
        {
          heading: '1. Sardinas–Patterson Verification',
          paragraphs: [
            'A code is uniquely decodable (UDC) if no two distinct sequences of codewords concatenate to the exact same binary string. Every prefix code ($S_1 = \\emptyset$) is UDC; otherwise we generate dangling suffixes $S_1, S_2, \\dots$ and check whether $S_k \\cap C \\ne \\emptyset$:',
          ],
          bullets: [
            '(a) `{0, 01, 11, 111}`: `0` is a prefix of `01` and `11` of `111` $\\implies S_1 = \\{1\\}$. Comparing `1` against `11, 111` yields $S_2 = \\{1, 11\\}$. Because codeword `11` $\\in S_2 \\cap C$, **NOT Uniquely Decodable**. Ambiguous sequence: `01 + 11 = 0 + 111 = 0111`.',
            '(b) `{0, 01, 110, 111}`: `0` is a prefix of `01` $\\implies S_1 = \\{1\\}$. Comparing `1` with `110, 111` gives $S_2 = \\{10, 11\\}$. Comparing `10` with `110, 111` yields nothing, while comparing `11` with `110, 111` yields $S_3 = \\{0, 1\\}$. Because codeword `0` $\\in S_3 \\cap C$, **NOT Uniquely Decodable**. Ambiguous sequence: `0 + 111 + 0 = 01 + 110 = 01110`.',
            '(c) `{0, 10, 110, 111}`: No codeword is a prefix of any other ($S_1 = \\emptyset$). Because it is an instantaneous Prefix Code, it is **Uniquely Decodable**.',
            '(d) `{1, 10, 110, 111}`: `1` is a prefix of `10, 110, 111` $\\implies S_1 = \\{0, 10, 11\\}$. Because codeword `10` $\\in S_1 \\cap C$, **NOT Uniquely Decodable**. Ambiguous sequence: `1 + 10 = 110`.',
          ],
          table: {
            headers: ['Code', 'Prefix?', 'Uniquely Decodable?', 'Conclusion'],
            rows: [
              ['(a) `{0, 01, 11, 111}`', 'No', 'No', 'Not UDC (`0111` ambiguous)'],
              ['(b) `{0, 01, 110, 111}`', 'No', 'No', 'Not UDC (`01110` ambiguous)'],
              ['(c) `{0, 10, 110, 111}`', 'Yes', 'Yes', 'UDC (Instantaneous Prefix Code)'],
              ['(d) `{1, 10, 110, 111}`', 'No', 'No', 'Not UDC (`110` ambiguous)'],
            ],
          },
        },
      ],
      inlineVisualId: 'vis-udc-prefix',
    },
  },
  {
    id: '2025-q2c',
    year: 2025,
    questionNumber: 'Q.2',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Describe the encoding procedure in adaptive huffman coding. Provide an example where a string of symbols is encoded dynamically as new symbols are introduced.',
    chapterId: 'ch-2',
    topicIds: ['t2-2'],
    tags: ['algorithm', 'tree', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — NYT Setup, FGK Encoding & Update Algorithm + Dynamic "abca" Trace',
      sections: [
        {
          heading: '1. Overview and Initial Tree Setup',
          paragraphs: [
            '**Adaptive Huffman Coding (FGK Algorithm)** encodes an incoming data stream in a single pass without transmitting a frequency table ahead of the message. Both encoder and decoder initialize their tree with a single root node labeled `NYT` (Not Yet Transmitted) of weight $0$ and maximum node number $2m - 1$, where $m$ is the alphabet size ($m = 2^e + r$ with $0 \\le r < 2^e$ determines the fixed initial binary codes for unseen symbols).',
          ],
        },
        {
          heading: '2. Encoding and Dynamic Update Procedure',
          bullets: [
            'Step 1 (Check Symbol Status): When symbol $x$ arrives, check if leaf $x$ is already in the tree. If yes, emit the binary path from the root to leaf $x$ (`0` for left, `1` for right). If $x$ is new, emit the root-to-`NYT` path followed by the fixed-length initial binary code for $x$.',
            'Step 2 (Spawn Children for New Symbol): If $x$ was new, split the current `NYT` node into two children—a new left `NYT` child (number $-2$, weight $0$) and a right leaf child for $x$ (number $-1$, weight $1$). Set the old `NYT` node’s weight to $1$ and move the update pointer to its parent (if any). If $x$ already existed, point directly to leaf $x$.',
            'Step 3 (Sibling-Property Block Swaps): While the current node pointer is not null, check if there is another node (other than its parent) having the exact same weight and a higher node number. If found, swap those two subtrees while keeping all node numbers fixed in place.',
            'Step 4 (Increment and Ascend): Increment the current node’s weight by $1$, move the pointer to its parent, and repeat Step 3 until the root node is incremented.',
          ],
        },
        {
          heading: '3. Worked Example: Encoding `"a b c a"` ($m = 4$: `a=00, b=01, c=10, d=11`, Root = `#7`)',
          table: {
            headers: ['Step / Char', 'Status', 'Emitted Bits', 'Tree State and Swaps After Update (Left=`0`, Right=`1`)'],
            rows: [
              ['1. `a`', 'NEW', '`00` (`NYT` at root = empty + `a`)', '`NYT(7)` splits into `NYT(5:0)` and `a(6:1)`. Tree: `7:1 [NYT(5:0), a(6:1)]`.'],
              ['2. `b`', 'NEW', '`0` (`NYT` path) + `01`', '`NYT(5)` splits into `NYT(3:0)` and `b(4:1)`; `5` becomes `1`, `7` becomes `2`. No swap (`5 < 6`). Tree: `7:2 [5:1 [NYT(3:0), b(4:1)], a(6:1)]`.'],
              ['3. `c`', 'NEW', '`00` (`NYT` path) + `10`', '`NYT(3)` splits into `NYT(1:0)` and `c(2:1)`; `3` becomes `1`. Climbing to `5(w=1)`: swaps with `a(6, w=1)`, placing `a(5:1)` on left and `6:2 [3:1 [NYT(1:0), c(2:1)], b(4:1)]` on right; Root `7` becomes `3`.'],
              ['4. `a`', 'Seen!', '`0` (short 1-bit code!)', 'Increment `a(5)` to `2` and Root `7` to `4`. Tree: `7:4 [a(5:2), 6:2 [3:1 [NYT(1:0), c(2:1)], b(4:1)]]`.'],
            ],
          },
          paragraphs: [
            '**Final Encoded Output:** `00 001 0010 0` ($10$ bits total). Notice how `a` dynamically shortened from $2$ bits (`00`) to $1$ bit (`0`) on its second appearance as the tree adapted!',
          ],
        },
      ],
      inlineVisualId: 'vis-adaptive-huffman',
    },
  },
  {
    id: '2025-q2c-or',
    year: 2025,
    questionNumber: 'Q.2',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain in detail the application of huffman coding in audio, text and lossless image compression.',
    chapterId: 'ch-2',
    topicIds: ['t2-6'],
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '7 Marks — Detailed Compression Pipelines Across Text, Lossless Image & Audio',
      sections: [
        {
          heading: '1. Role of Huffman Coding Across Media Standards',
          paragraphs: [
            'In modern multimedia and archiving systems, Huffman coding acts as the fast lossless entropy-coding backend. While text exposes character skewness directly, lossless image and perceptual audio codecs first apply spatial predictors or frequency transforms so the resulting values cluster sharply around zero, allowing Huffman trees to pack them efficiently.',
          ],
        },
        {
          heading: '2. Application in Text Compression',
          paragraphs: [
            'Natural language text and source code stored in $8$-bit ASCII exhibit highly skewed symbol frequencies: spaces and vowels (`e, t, a, o`) occur vastly more often than `q, x, z`. Static or adaptive Huffman coding directly reduces ASCII text from $8$ bits/char to roughly $4.5$–$5.0$ bits/char.',
          ],
          bullets: [
            'Classic Utilities: UNIX `pack` uses two-pass static Huffman coding, whereas `compact` uses single-pass Adaptive Huffman coding.',
            'DEFLATE (`ZIP`, `gzip`, `7-Zip`): Combines LZ77 sliding-window phrase matching with canonical Huffman trees that encode literal bytes, match lengths, and distance offsets.',
            'bzip2 Pipeline: Applies the Burrows–Wheeler Transform (BWT), Move-to-Front (MTF), and zero-run RLE, finishing with multiple Huffman tables.',
          ],
        },
        {
          heading: '3. Application in Lossless Image Compression',
          paragraphs: [
            'Raw image pixels (`0..255`) typically have broad histograms, so coding raw intensities directly with Huffman achieves minimal savings. However, adjacent pixels are strongly correlated. Lossless image codecs first predict each pixel $\\hat{X}$ from already-decoded neighbors (`W, N, NW`) and compute the **prediction residual** $e = X - \\hat{X}$. Because predictions are accurate in smooth areas, residuals follow a sharp Laplacian distribution centered at `0`, making Huffman coding highly effective.',
          ],
          bullets: [
            'Old JPEG Lossless Mode: Predicts pixels using Modes `1–7`, classifies $|e|$ into bit-length category `SSSS`, encodes `SSSS` with a Huffman codeword, and appends the $S$ exact sign/offset bits.',
            'PNG (Portable Network Graphics): Filters pixel rows (`Sub, Up, Average, Paeth`) to produce near-zero residuals, then compresses them with DEFLATE (LZ77 + Huffman).',
            'CCITT Group 3/4 Facsimile: Encodes black and white pixel run lengths on scanned documents using Modified Huffman codebooks.',
          ],
        },
        {
          heading: '4. Application in Audio Compression (MP3 & AAC)',
          paragraphs: [
            'Perceptual audio codecs such as **MP3** (MPEG-1 Layer III) and **AAC** compress digital PCM audio by mapping time-domain audio frames into frequency sub-bands via a Modified Discrete Cosine Transform (MDCT) and applying a psychoacoustic masking model during non-uniform quantization.',
          ],
          bullets: [
            'Sparse Quantized Spectra: After psychoacoustic quantization, high-frequency bands contain long runs of zeros while active sub-bands contain clustered small integers (`0, ±1, ±2`).',
            'Multi-Table and Tuple Huffman Coding: MP3 selects from $32$ static Huffman codebooks (and AAC from $12$ codebooks) matched to each spectral region’s range, grouping $2$-tuples or $4$-tuples of small coefficients into single Huffman symbols to beat the $1$-bit-per-sample ceiling.',
          ],
        },
      ],
      inlineVisualId: 'vis-huffman-apps',
    },
  },
  {
    id: '2025-q3a',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Explain rice coding technique with example',
    chapterId: 'ch-2',
    topicIds: ['t2-4'],
    tags: ['theory', 'calculation', 'example'],
    modelAnswer: {
      summaryBadge: '3 Marks — Definition (m = 2ᵏ), Split-Sample Rule & Worked Example',
      sections: [
        {
          heading: '1. Rice Coding Technique',
          paragraphs: [
            '**Rice Coding** (Robert F. Rice, NASA/JPL) is a fast, hardware-friendly special case of Golomb coding restricted to powers of two ($m = 2^k$). Choosing $m = 2^k$ avoids integer division and modulo operations: any signed residual $d$ is first interleaved to a non-negative integer $y$ ($y = 2d$ if $d \\ge 0$; $y = 2|d|-1$ if $d < 0$), and $y$ is split directly in binary into two parts:',
          ],
          bullets: [
            'Prefix (Quotient $q$): The upper bits $q = \\lfloor y / 2^k \\rfloor$ encoded in unary ($q$ ones followed by `0`).',
            'Suffix (Remainder $r$): The $k$ least-significant bits of $y$ copied verbatim in binary.',
          ],
        },
        {
          heading: '2. Worked Example ($y = 11$, split parameter $k = 2$)',
          paragraphs: [
            'In binary, $y = 11_{10} = 1011_2$. With $k = 2$ ($m = 4$): the lower $2$ bits give remainder `11`, and the upper bits `10` ($q = 2$) encode in unary as `110`. Concatenating prefix and suffix yields Rice codeword `11011` ($5$ bits).',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q3b',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain prediction with partial match (PPM)',
    chapterId: 'ch-4',
    topicIds: ['t4-1'],
    tags: ['algorithm', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Adaptive Context Algorithm, Escape Symbol, Length & Exclusion Principle',
      sections: [
        {
          heading: '1. Overview of Prediction with Partial Match (PPM)',
          paragraphs: [
            '**Prediction with Partial Match (PPM)** (Cleary & Witten, 1984) is an adaptive statistical lossless compression technique that predicts the probability of each upcoming symbol using the longest matching sequence of preceding characters (up to a maximum context length $O_{\\max}$) and passes those probabilities to an **Arithmetic Coder**.',
          ],
        },
        {
          heading: '2. Core Working Mechanisms',
          bullets: [
            'Context Length ($O_{\\max}$): Maintains adaptive frequency tables for contexts of order $k = O_{\\max}, O_{\\max}-1, \\dots, 0$, backed by a static uniform Order $-1$ alphabet table. Orders $4$–$5$ work best for English text before sparse statistics (context dilution) degrade efficiency.',
            'Escape Symbol (`Esc`): If the target symbol has never occurred in the current order-$k$ context, PPM emits a special `Esc` symbol (weighted $d_k$ in PPMC, where $d_k$ is the number of distinct seen symbols) and falls back to order $k - 1$ (down to Order $-1$ if completely unseen).',
            'Exclusion Principle: When escaping from order $k$ to order $k - 1$, symbols already listed in the failed higher-order context are excluded from the lower-order table, reducing its denominator and giving the true symbol a higher probability.',
          ],
        },
      ],
      inlineVisualId: 'vis-ppm',
    },
  },
  {
    id: '2025-q3c',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Consider a source with a symbol alphabet {A, B, C, D} with probabilities p(A) = 0.4, p(B) = 0.3, p(C) = 0.2. p(D) = 0.1. Decode the tag = 0.128192 for first 6 characters in sequence using arithmetic coding technique.',
    chapterId: 'ch-2',
    topicIds: ['t2-7'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — Given, CDF Subintervals, Formulas & 6-Step Tag Decoding ("AACBAC")',
      sections: [
        {
          heading: '1. Given Values, Cumulative Subintervals & Decoding Formulas',
          paragraphs: [
            '**Given:** Alphabet $\\{A, B, C, D\\}$ with $P(A)=0.4, P(B)=0.3, P(C)=0.2, P(D)=0.1$; Arithmetic Tag $T = 0.128192$; target message length $N = 6$ characters.',
            '**Cumulative Subintervals** on $[0, 1)$: $A: [0.0,\\ 0.4)$, $B: [0.4,\\ 0.7)$, $C: [0.7,\\ 0.9)$, and $D: [0.9,\\ 1.0)$.',
            '**Formulas:** Starting from $[l^{(0)}, u^{(0)}) = [0.0,\\ 1.0)$, at each step compute $r = u - l$ and scaled tag $T^* = (T - l) / r$. Identify symbol $a_k$ satisfying $F_X(k-1) \\le T^* < F_X(k)$, then update $l_{\\text{new}} = l + r \\cdot F_X(k-1)$ and $u_{\\text{new}} = l + r \\cdot F_X(k)$.',
          ],
        },
        {
          heading: '2. Step-by-Step Decoding Calculation ($T = 0.128192$)',
          table: {
            headers: ['Step', 'Current $[l, u)$', 'Range $r$', 'Scaled Tag $T^* = (T - l)/r$', 'Matched Symbol', 'Updated $[l, u)$'],
            rows: [
              ['1', '$[0.0,\\ 1.0)$', '1.0', '$(0.128192 - 0)/1.0 = 0.128192 \\in [0.0, 0.4)$', 'A', '$[0.0,\\ 0.4)$'],
              ['2', '$[0.0,\\ 0.4)$', '0.4', '$(0.128192 - 0)/0.4 = 0.32048 \\in [0.0, 0.4)$', 'A', '$[0.0,\\ 0.16)$'],
              ['3', '$[0.0,\\ 0.16)$', '0.16', '$(0.128192 - 0)/0.16 = 0.8012 \\in [0.7, 0.9)$', 'C', '$[0.112,\\ 0.144)$'],
              ['4', '$[0.112,\\ 0.144)$', '0.032', '$(0.128192 - 0.112)/0.032 = 0.506 \\in [0.4, 0.7)$', 'B', '$[0.1248,\\ 0.1344)$'],
              ['5', '$[0.1248,\\ 0.1344)$', '0.0096', '$(0.128192 - 0.1248)/0.0096 = 0.35333 \\in [0.0, 0.4)$', 'A', '$[0.1248,\\ 0.12864)$'],
              ['6', '$[0.1248,\\ 0.12864)$', '0.00384', '$(0.128192 - 0.1248)/0.00384 = 0.88333 \\in [0.7, 0.9)$', 'C', '$[0.127488,\\ 0.128256)$'],
            ],
          },
          paragraphs: [
            '**Verification:** Notice that the given tag $0.128192$ lies strictly inside the final subinterval $[0.127488,\\ 0.128256)$.',
            '**Final Answer:** The decoded $6$-character sequence is `AACBAC`.',
          ],
        },
      ],
      inlineVisualId: 'vis-arithmetic-coding',
    },
  },
  {
    id: '2025-q3a-or',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Explain tunstall coding technique with example.',
    chapterId: 'ch-2',
    topicIds: ['t2-5'],
    tags: ['theory', 'tree', 'example'],
    modelAnswer: {
      summaryBadge: '3 Marks — Variable-to-Fixed Principle + Verified 2-Bit Example',
      sections: [
        {
          heading: '1. Tunstall Coding Technique',
          paragraphs: [
            '**Tunstall Coding** is an optimal **variable-to-fixed** length coding algorithm that parses variable-length input symbol phrases and maps every phrase to a fixed-width $n$-bit binary codeword (up to $2^n$ codebook leaves). Because all codewords have identical bit length, bit flips remain isolated without causing synchronization loss, and skewed alphabets can compress below $1$ bit per symbol.',
          ],
          bullets: [
            'Construction Rule: Begin with $N$ single-symbol leaves. Repeatedly expand the highest-probability leaf into $N$ child leaves as long as current leaf count $+ (N - 1) \\le 2^n$, then assign fixed $n$-bit binary codes to all final leaves.',
          ],
        },
        {
          heading: '2. Worked Example ($N = 2$: `{A: 0.8, B: 0.2}`, fixed $n = 2$ bits $\\implies 4$ codes)',
          paragraphs: [
            'Start with `A(0.80), B(0.20)`. Expansion 1 ($2+1=3 \\le 4$): split `A` into `AA(0.64), AB(0.16)`. Expansion 2 ($3+1=4 \\le 4$): split `AA` into `AAA(0.512), AAB(0.128)`. Assign $2$-bit fixed codes: `00: B`, `01: AB`, `10: AAA`, `11: AAB`. Expected phrase length $= 2.44$ symbols/codeword, giving $2 / 2.44 = 0.820$ bits/symbol.',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q3b-or',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Explain the Burrows-Wheeler Transform (BWT)',
    chapterId: 'ch-4',
    topicIds: ['t4-2'],
    tags: ['algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Purpose, Forward & Inverse LF Steps + Mini Example',
      sections: [
        {
          heading: '1. Concept and Purpose',
          paragraphs: [
            'The **Burrows–Wheeler Transform (BWT)** is a completely reversible block-sorting preprocessing transform that rearranges an $N$-character block so identical characters cluster into contiguous runs. While BWT itself preserves block length, feeding its output into Move-to-Front (MTF), RLE, and Huffman coding (as in `bzip2`) achieves strong lossless compression.',
          ],
        },
        {
          heading: '2. Forward & Inverse Procedure and Example',
          bullets: [
            'Forward Transform: (1) Generate all $N$ cyclic left-rotations of $S$; (2) Sort all rows lexicographically; (3) Output last column $L$ and primary index $I$ of the original string $S$.',
            'Inverse Transform (LF Mapping): Sort $L$ alphabetically to obtain first column $F$. Because the $k$-th occurrence of any character in $L$ matches the $k$-th occurrence in $F$ and `L[r]` precedes `F[r]`, tracing $N$ steps from row $I$ restores $S$.',
            'Example (`S = "CAR"`, 0-based): Rotations are `CAR, ARC, RCA`. Sorted matrix is `0: ARC`, `1: CAR` ($I=1$), `2: RCA`. Output is `L = "CRA"` and $I = 1$. Sorting $L$ gives $F =$ `ACR`, and tracing LF links from row $1$ recovers `"CAR"`.',
          ],
        },
      ],
      inlineVisualId: 'vis-bwt',
    },
  },
  {
    id: '2025-q3c-or',
    year: 2025,
    questionNumber: 'Q.3',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Consider a source with a symbol alphabet {A, B, C, D} with probabilities p(A) = 0.4, p(B) = 0.3, p(C) = 0.2. p(D) = 0.1 Generate the tag value for string ABCABD using arithmetic coding procedure.',
    chapterId: 'ch-2',
    topicIds: ['t2-7'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — Given, CDF Subintervals, Formulas & 6-Step Encoding Table (T = 0.250576)',
      sections: [
        {
          heading: '1. Given Values, Cumulative Intervals & Encoding Formulas',
          paragraphs: [
            '**Given:** Alphabet $\\{A, B, C, D\\}$ with $P(A)=0.4, P(B)=0.3, P(C)=0.2, P(D)=0.1$, and message string `"ABCABD"`.',
            '**Cumulative Subintervals** on $[0, 1)$: $A: [0.0,\\ 0.4)$, $B: [0.4,\\ 0.7)$, $C: [0.7,\\ 0.9)$, and $D: [0.9,\\ 1.0)$.',
            '**Formulas:** Starting from $[l^{(0)}, u^{(0)}) = [0.0,\\ 1.0)$, for each symbol $x_i = a_k$ compute range $r = u - l$, lower bound $l_{\\text{new}} = l + r \\cdot F_X(k-1)$, and upper bound $u_{\\text{new}} = l + r \\cdot F_X(k)$.',
          ],
        },
        {
          heading: '2. Step-by-Step Arithmetic Encoding of `"ABCABD"`',
          table: {
            headers: ['Step', 'Symbol', 'Range $r = u - l$', 'New Lower $l$', 'New Upper $u$', 'Interval $[l, u)$'],
            rows: [
              ['0', 'Init', '1.0', '0.0', '1.0', '$[0.0,\\ 1.0)$'],
              ['1', '`A` $[0.0, 0.4)$', '1.0', '$0 + 1.0(0.0) = 0.0$', '$0 + 1.0(0.4) = 0.4$', '$[0.0,\\ 0.4)$'],
              ['2', '`B` $[0.4, 0.7)$', '0.4', '$0 + 0.4(0.4) = 0.16$', '$0 + 0.4(0.7) = 0.28$', '$[0.16,\\ 0.28)$'],
              ['3', '`C` $[0.7, 0.9)$', '0.12', '$0.16 + 0.12(0.7) = 0.244$', '$0.16 + 0.12(0.9) = 0.268$', '$[0.244,\\ 0.268)$'],
              ['4', '`A` $[0.0, 0.4)$', '0.024', '$0.244 + 0.024(0.0) = 0.244$', '$0.244 + 0.024(0.4) = 0.2536$', '$[0.244,\\ 0.2536)$'],
              ['5', '`B` $[0.4, 0.7)$', '0.0096', '$0.244 + 0.0096(0.4) = 0.24784$', '$0.244 + 0.0096(0.7) = 0.25072$', '$[0.24784,\\ 0.25072)$'],
              ['6', '`D` $[0.9, 1.0)$', '0.00288', '$0.24784 + 0.00288(0.9) = 0.250432$', '$0.24784 + 0.00288(1.0) = 0.250720$', '$[0.250432,\\ 0.250720)$'],
            ],
          },
          paragraphs: [
            '**Tag Calculation:** Using the midpoint of the final interval $[0.250432,\\ 0.250720)$:',
          ],
          latexLines: [
            'T = \\frac{0.250432 + 0.250720}{2} = \\mathbf{0.250576}',
          ],
        },
        {
          heading: '3. Final Answer',
          paragraphs: [
            '**Final Answer:** The final subinterval for `"ABCABD"` is $[0.250432,\\ 0.250720)$, and the generated Arithmetic Tag value is $T = 0.250576$.',
          ],
        },
      ],
      inlineVisualId: 'vis-arithmetic-coding',
    },
  },
  {
    id: '2025-q4a',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Explain sampling and quantization in brief.',
    chapterId: 'ch-6',
    topicIds: ['t6-2'],
    needsManualReview: true,
    reviewNote: 'Sampling is the digitization prerequisite preceding Scalar Quantization (Unit 6) in lossy compression.',
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '3 Marks — Clear Definitions and Contrast of Sampling vs. Quantization',
      sections: [
        {
          heading: 'Sampling and Quantization in Brief',
          paragraphs: [
            'Converting continuous analog signals (audio, video, sensor waveforms) into digital representation requires two sequential discretization operations:',
          ],
          bullets: [
            'Sampling (Time / Space Discretization): Measures the amplitude of a continuous signal $x(t)$ at regular intervals $T_s$ to produce discrete-time samples $x[n] = x(nT_s)$. Provided the sampling rate obeys the Nyquist criterion ($f_s \\ge 2f_{\\max}$), sampling is completely reversible with no aliasing loss.',
            'Quantization (Amplitude Discretization): Rounds each continuous sample amplitude $x[n]$ onto one of $M = 2^R$ discrete reconstruction levels so each sample fits in $R$ bits. Unlike sampling, quantization is a many-to-one **irreversible (lossy)** step that introduces quantization noise while enabling high compression.',
          ],
        },
      ],
      inlineVisualId: 'vis-scalar-quantizer',
    },
  },
  {
    id: '2025-q4b',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Differentiate static dictionary and dynamic dictionary in compression.',
    chapterId: 'ch-3',
    topicIds: ['t3-1'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '4 Marks — Brief Context + 6-Row Static vs. Dynamic Dictionary Table',
      sections: [
        {
          heading: 'Static vs. Dynamic Dictionary in Data Compression',
          paragraphs: [
            'Dictionary-based compression replaces repeated substrings with compact numerical indices stored in a lookup table. Depending on whether that table stays fixed or adapts to the input stream, dictionaries are divided into static and dynamic schemes:',
          ],
          table: {
            headers: ['Parameter', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
            rows: [
              ['Creation Time', 'Pre-constructed offline prior to encoding', 'Built incrementally on the fly during encoding'],
              ['Adaptability', 'Fixed; compresses poorly on unfamiliar input', 'Adapts automatically to local patterns in any file'],
              ['Header Overhead', 'Zero if hardcoded; high if transmitted per file', 'None required (decoder reconstructs identical entries)'],
              ['Memory Footprint', 'Constant fixed table size', 'Grows dynamically; needs sliding window or reset policy'],
              ['Processing Speed', 'Very fast read-only lookup', 'Slightly more computation for dynamic insertions'],
              ['Examples', 'Diagram (Digram) coding', 'LZ77, LZ78, LZW, DEFLATE'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2025-q4c',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Explain the procedure of encoding and decoding using LZ78 approach with an example.',
    chapterId: 'ch-3',
    topicIds: ['t3-3'],
    tags: ['algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — LZ78 Encoding & Decoding Procedures + Verified Trace ("ABBCBCABAC")',
      sections: [
        {
          heading: '1. LZ78 Encoding Procedure',
          paragraphs: [
            'LZ78 builds an explicit phrase dictionary dynamically without relying on a finite sliding window:',
          ],
          bullets: [
            '1. Initialize the dictionary with empty string `Dict[0] = ""` and set `next = 1`.',
            '2. Starting at the current input position, scan forward to locate the longest prefix `w` already present in `Dict`.',
            '3. Read the next unmatched character `c` immediately following `w`, emit the pair `(index(w), c)`, and insert the extended phrase `Dict[next++] = w + c`.',
            '4. Advance past `w + c` and repeat Steps 2–3 until the entire input string is processed.',
          ],
        },
        {
          heading: '2. LZ78 Decoding Procedure',
          paragraphs: [
            'The decoder reconstructs the exact same dictionary synchronously with zero special edge cases:',
          ],
          bullets: [
            '1. Initialize `Dict[0] = ""` and `next = 1`.',
            '2. For each incoming pair `(idx, c)`, retrieve `Dict[idx]`, form `phrase = Dict[idx] + c`, and output `phrase`.',
            '3. Store `Dict[next++] = phrase` and repeat until all pairs are decoded.',
          ],
        },
        {
          heading: '3. Worked Example: Encode and Decode `"ABBCBCABAC"`',
          table: {
            headers: ['Step', 'Longest `w`', 'Index(`w`)', 'Next `c`', 'Encoded `(idx, c)`', 'Dict Entry Added', 'Decoder Output (`Dict[idx] + c`)'],
            rows: [
              ['1', '`""`', '0', '`A`', '`(0, A)`', '`1: A`', '`"" + A = "A"`'],
              ['2', '`""`', '0', '`B`', '`(0, B)`', '`2: B`', '`"" + B = "B"`'],
              ['3', '`B`', '2', '`C`', '`(2, C)`', '`3: BC`', '`Dict[2] + C = "BC"`'],
              ['4', '`BC`', '3', '`A`', '`(3, A)`', '`4: BCA`', '`Dict[3] + A = "BCA"`'],
              ['5', '`B`', '2', '`A`', '`(2, A)`', '`5: BA`', '`Dict[2] + A = "BA"`'],
              ['6', '`""`', '0', '`C`', '`(0, C)`', '`6: C`', '`"" + C = "C"`'],
            ],
          },
          paragraphs: [
            '**Final Result:** Encoded pairs are `(0,A), (0,B), (2,C), (3,A), (2,A), (0,C)`. Concatenating the decoded phrases `A + B + BC + BCA + BA + C` recovers `ABBCBCABAC` identically.',
          ],
        },
      ],
      inlineVisualId: 'vis-lz78-lzw',
    },
  },
  {
    id: '2025-q4a-or',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Explain the advantages of vector quantization over scalar quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-5'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '3 Marks — Four Fundamental Advantages of VQ Over SQ',
      sections: [
        {
          heading: 'Advantages of Vector Quantization (VQ) Over Scalar Quantization (SQ)',
          paragraphs: [
            'Quantizing $k$-dimensional blocks jointly via Vector Quantization outperforms scalar sample-by-sample quantization for four key reasons:',
          ],
          bullets: [
            '1. Exploits Intra-Vector Correlation: Groups dependent samples into vectors and concentrates codevectors on high-density data clusters instead of wasting grid cells on empty corners.',
            '2. Space-Filling Voronoi Geometry: Forms flexible polygonal Voronoi cells (closer to optimal spheres) rather than rigid hyper-rectangles, achieving lower distortion even for independent samples.',
            '3. Fractional Bit Rates: Achieves bit rates below $1$ bit/sample naturally via $R = (\\log_2 N) / k$, which is impossible in fixed-rate scalar quantization.',
            '4. Ultra-Fast Table-Lookup Decoding: Decoding requires only a single $O(1)$ array lookup `Codebook[index]`, ideal for asymmetric broadcast and embedded playback.',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q4b-or',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Explain move-to-front coding with example.',
    chapterId: 'ch-4',
    topicIds: ['t4-3'],
    tags: ['algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, Encode/Decode Steps & Full Worked Example ("bananaaa")',
      sections: [
        {
          heading: '1. Definition and Principle',
          paragraphs: [
            '**Move-to-Front (MTF) Coding** is an adaptive list-based transform that maintains an ordered list $L$ of all alphabet symbols. For each incoming symbol, MTF outputs the symbol’s **current 0-based position index** in $L$ and immediately moves that symbol to index `0` (front of the list). Although MTF does not compress data alone, it turns consecutive character repeats (such as BWT runs) into strings of `0`s and tiny numbers ideal for RLE and Huffman/Arithmetic coding.',
          ],
        },
        {
          heading: '2. Worked Example (`L = [a, b, n]`, encode `"bananaaa"`)',
          bullets: [
            '1. `b` $\\to$ index **1**, move `b` to front $\\implies$ `L = [b, a, n]`.',
            '2. `a` $\\to$ index **1**, move `a` to front $\\implies$ `L = [a, b, n]`.',
            '3. `n` $\\to$ index **2**, move `n` to front $\\implies$ `L = [n, a, b]`.',
            '4. `a` $\\to$ index **1**, move `a` to front $\\implies$ `L = [a, n, b]`.',
            '5. `n` $\\to$ index **1**, move `n` to front $\\implies$ `L = [n, a, b]`.',
            '6. `a` $\\to$ index **1**, move `a` to front $\\implies$ `L = [a, n, b]`.',
            '7–8. `a`, `a` $\\to$ already at front (`0`), emitting `0, 0`.',
          ],
          paragraphs: [
            '**Encoded Output:** `[1, 1, 2, 1, 1, 1, 0, 0]`. Using the same initial list `[a, b, n]`, the decoder looks up `L[i]` and moves it to front to recover `"bananaaa"` exactly.',
          ],
        },
      ],
      inlineVisualId: 'vis-mtf',
    },
  },
  {
    id: '2025-q4c-or',
    year: 2025,
    questionNumber: 'Q.4',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain the procedure of encoding and decoding using LZ77 approach with an example.',
    chapterId: 'ch-3',
    topicIds: ['t3-2'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Sliding Window Buffers + Encode/Decode Procedures + Verified Trace',
      sections: [
        {
          heading: '1. LZ77 Architecture',
          paragraphs: [
            '**LZ77** (Sliding Window Compression) replaces an explicit dictionary with a moving window $W = S + L$ partitioned into two buffers: the **Search Buffer** (size $S$, holding recently encoded symbols acting as the implicit dictionary) and the **Lookahead Buffer** (size $L$, holding upcoming symbols to be encoded).',
          ],
        },
        {
          heading: '2. Encoding & Decoding Procedures',
          bullets: [
            'Encoding Procedure: (1) Scan backward in the Search Buffer for the longest prefix match of the Lookahead Buffer (allowing self-overlap into the Lookahead Buffer for periodic runs). (2) Emit the triple $\\langle o, l, c \\rangle$, where $o$ is the backward offset, $l$ is the matched length, and $c$ is the next unmatched symbol (or $\\langle 0, 0, c \\rangle$ if no match). (3) Slide the window right by $l + 1$ positions and repeat.',
            'Decoding Procedure: For each received triple $\\langle o, l, c \\rangle$, if $o = 0$, emit $c$ directly. If $o > 0$, copy $l$ characters sequentially one by one starting from position `cursor - o` in the output buffer (which naturally handles self-overlapping runs where $l > o$), then append $c$.',
          ],
        },
        {
          heading: '3. Worked Example: Encode & Decode `"cabracadabrarrarrad"` ($S = 7, L = 6$)',
          table: {
            headers: ['Step', 'Search Buffer ($S \\le 7$)', 'Lookahead ($L \\le 6$)', 'Emitted Triple $\\langle o, l, c \\rangle$', 'Decoded Output Appended'],
            rows: [
              ['1', '`""`', '`cabrac`', '$\\langle 0, 0, \\text{c}\\rangle$', '`c`'],
              ['2', '`c`', '`abraca`', '$\\langle 0, 0, \\text{a}\\rangle$', '`a`'],
              ['3', '`ca`', '`bracad`', '$\\langle 0, 0, \\text{b}\\rangle$', '`b`'],
              ['4', '`cab`', '`racada`', '$\\langle 0, 0, \\text{r}\\rangle$', '`r`'],
              ['5', '`cabr`', '`acadab`', '$\\langle 3, 1, \\text{c}\\rangle$', 'Copy 1 from $o=3$ (`a`) + `c` = `ac`'],
              ['6', '`cabrac`', '`adabra`', '$\\langle 2, 1, \\text{d}\\rangle$', 'Copy 1 from $o=2$ (`a`) + `d` = `ad`'],
              ['7', '`abracad`', '`abrarr`', '$\\langle 7, 4, \\text{r}\\rangle$', 'Copy 4 from $o=7$ (`abra`) + `r` = `abrar`'],
              ['8', '`adabrar`', '`rarrad`', '$\\langle 3, 5, \\text{d}\\rangle$', 'Self-overlap copy 5 from $o=3$ (`rarra`) + `d` = `rarrad`'],
            ],
          },
          paragraphs: [
            '**Final Result:** Concatenating all decoded chunks yields `cabracadabrarrarrad` exactly (also verifiable in the `"Sayood Overlap Demo"` preset of the interactive LZ77 visualizer below).',
          ],
        },
      ],
      inlineVisualId: 'vis-lz77',
    },
  },
  {
    id: '2025-q5a',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Explain adaptive quantization in brief.',
    chapterId: 'ch-6',
    topicIds: ['t6-3'],
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '3 Marks — Concept + Forward vs. Backward Adaptive Modes',
      sections: [
        {
          heading: 'Adaptive Quantization in Brief',
          paragraphs: [
            '**Adaptive Quantization** dynamically adjusts the quantizer step size $\\Delta_n$ over time to match the changing amplitude variance of non-stationary signals such as speech and music—expanding $\\Delta_n$ during loud bursts to avoid overload clipping and shrinking $\\Delta_n$ during quiet passages to suppress granular noise. It operates in two forms:',
          ],
          bullets: [
            'Forward Adaptive Quantization (AQ-F): Buffers a block of upcoming input samples, estimates the block variance to compute $\\Delta$, quantizes the samples, and sends $\\Delta$ explicitly as side information (high accuracy, but introduces buffering delay and side-info overhead).',
            'Backward Adaptive Quantization (AQ-B): Updates $\\Delta_n$ solely from previously quantized output indices (e.g., via Jayant multipliers) identically at encoder and decoder (zero side information and zero delay, though sensitive to channel bit errors).',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q5b',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain entropy coded quantization in brief.',
    chapterId: 'ch-6',
    topicIds: ['t6-4'],
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '4 Marks — Two-Stage Architecture + Lloyd-Max & Uniform Quantizer Insight',
      sections: [
        {
          heading: '1. Concept and Two-Stage Architecture',
          paragraphs: [
            '**Entropy Coded Quantization (ECQ)** combines a scalar quantizer $Q$ with a lossless **entropy coder** (such as Huffman or Arithmetic coding) at the quantizer output. When input signals follow peaked distributions (Gaussian or Laplacian speech or image residuals), center quantization intervals near zero occur far more frequently than outer tail intervals. Replacing fixed $\\log_2 M$-bit labels with variable-length entropy codes drops the average bit rate down toward the output entropy $R = H(Y) = -\\sum_{i=1}^M P(i)\\log_2 P(i)$ without introducing any additional distortion.',
          ],
        },
        {
          heading: '2. Interaction with Lloyd–Max and Uniform Quantizers',
          bullets: [
            'Lloyd–Max Quantizer: Minimizes Mean Squared Error for a fixed number of levels $M$ by placing boundaries midway between reconstruction levels and setting levels to interval centroids—optimal when output codes have fixed length.',
            'Gish–Pierce Result (Uniform + Entropy Coding): Once followed by an ideal entropy coder at moderate-to-high rates, the constraint becomes fixed output entropy $H(Y)$ rather than level count $M$, making a simple **Uniform Quantizer + Entropy Coder** both simpler and strictly better than a Lloyd–Max quantizer + Entropy Coder.',
          ],
        },
      ],
      inlineVisualId: 'vis-entropy-quantizer',
    },
  },
  {
    id: '2025-q5c',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Explain old JPEG standard in detail.',
    chapterId: 'ch-5',
    topicIds: ['t5-1'],
    tags: ['diagram', 'algorithm', 'theory'],
    modelAnswer: {
      summaryBadge: '7 Marks — Predictive Architecture, Causal Grid, All 8 Modes, Residual Coding & Example',
      sections: [
        {
          heading: '1. Introduction to the Old JPEG Lossless Standard',
          paragraphs: [
            'The **Old JPEG Lossless Standard** (lossless mode of ISO/IEC 10918-1, 1992) guarantees exact bit-for-bit image reconstruction ($X = \\hat{X}$). Unlike standard lossy JPEG, it avoids DCT and quantization altogether and instead compresses images via **spatial Differential Pulse Code Modulation (DPCM)** followed by Huffman or Arithmetic coding of the prediction errors.',
          ],
        },
        {
          heading: '2. Causal Pixel Neighborhood and the 8 Prediction Modes',
          paragraphs: [
            'Scanning the image left-to-right and top-to-bottom, each target pixel $X$ is predicted from three previously decoded causal neighbors arranged in a $2 \\times 2$ stencil: $A = W$ (immediately left), $B = N$ (immediately above), and $C = NW$ (top-left diagonal). The encoder specifies one prediction mode (`0`–`7`) in the header:',
          ],
          table: {
            headers: ['Mode', 'Predictor Formula $\\hat{X}$', 'Description'],
            rows: [
              ['0', 'No prediction', 'Differential coding mode (hierarchical JPEG only)'],
              ['1', '$\\hat{X} = A$', '1-D horizontal predictor (West pixel)'],
              ['2', '$\\hat{X} = B$', '1-D vertical predictor (North pixel)'],
              ['3', '$\\hat{X} = C$', '1-D diagonal predictor (North-West pixel)'],
              ['4', '$\\hat{X} = A + B - C$', '2-D planar predictor'],
              ['5', '$\\hat{X} = A + (B - C)/2$', 'Horizontal-biased 2-D predictor'],
              ['6', '$\\hat{X} = B + (A - C)/2$', 'Vertical-biased 2-D predictor'],
              ['7', '$\\hat{X} = (A + B)/2$', 'Average of West and North neighbors'],
            ],
          },
        },
        {
          heading: '3. Prediction Error Coding & Numerical Example',
          paragraphs: [
            'At every pixel, the encoder computes the residual $e = X - \\hat{X}$. Because natural images vary smoothly, residuals cluster sharply around zero. Instead of assigning separate codes to all $511$ possible errors ($-255 \\dots +255$), Old JPEG maps $|e|$ to a bit-length category `SSSS` (`0..16`), Huffman-codes `SSSS`, and appends $S$ raw bits specifying the exact sign and offset. At the receiver, the decoder computes the identical $\\hat{X}$ and adds $e$ back to recover $X = \\hat{X} + e$ losslessly.',
            '**Example:** Using neighbors $A=120, B=100, C=90$ and actual pixel $X=132$ with Mode `4`: $\\hat{X} = 120 + 100 - 90 = 130$, giving tiny residual $e = 132 - 130 = +2$ (category `SSSS = 2`), far smaller than storing $132$ directly.',
          ],
        },
        {
          heading: '4. Limitations of Old JPEG',
          paragraphs: [
            'Because a single fixed linear predictor must be chosen for the entire image and no context conditioning is performed on local edge direction or variance, Old JPEG typically achieves only ~2:1 compression—motivating modern adaptive codecs such as CALIC and JPEG-LS.',
          ],
        },
      ],
      inlineVisualId: 'vis-old-jpeg',
    },
  },
  {
    id: '2025-q5a-or',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Explain non-uniform quantization in brief.',
    chapterId: 'ch-6',
    topicIds: ['t6-2'],
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '3 Marks — Concept, Why Needed & Two Design Methods (Lloyd-Max & Companding)',
      sections: [
        {
          heading: 'Non-Uniform Quantization in Brief',
          paragraphs: [
            '**Non-Uniform Quantization** is a scalar quantization scheme in which quantization step sizes $\\Delta_i$ vary across the amplitude range—placing narrow, finely spaced intervals where signal values occur frequently (such as quiet speech samples near zero) and wider, coarser intervals at rare peak amplitudes. This keeps quantization SNR nearly uniform across both quiet and loud signals.',
          ],
          bullets: [
            '1. pdf-Optimized (Lloyd–Max) Quantization: Iteratively chooses decision boundaries (midpoints) and reconstruction levels (interval centroids) using the input probability density $f_X(x)$ to minimize Mean Squared Error.',
            '2. Companded Quantization: Compresses input amplitudes through a non-linear logarithmic Compressor ($\\mu$-law or A-law), applies a simple Uniform Quantizer, and restores dynamic range using an inverse Expander at the receiver.',
          ],
        },
      ],
    },
  },
  {
    id: '2025-q5b-or',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Explain the Linde-Buzo-Gray algorithm in brief (LBZ).',
    displayNote: 'Original paper prints "(LBZ)" (typo for "LBG").',
    chapterId: 'ch-6',
    topicIds: ['t6-6'],
    tags: ['algorithm', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Purpose, Optimality Conditions, Splitting & Iterative Convergence',
      sections: [
        {
          heading: '1. Purpose and Optimality Conditions',
          paragraphs: [
            'The **Linde–Buzo–Gray (LBG) Algorithm** (printed `LBZ` in the 2025 question paper) is an iterative clustering method for designing an optimal $N$-vector codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ from training data without requiring an analytical PDF. It alternates between enforcing the **Nearest-Neighbor Condition** (assigning training vectors to closest codevectors) and the **Centroid Condition** (updating each codevector to its cluster mean).',
          ],
        },
        {
          heading: '2. Algorithm Steps (with Splitting Initialization)',
          bullets: [
            '1. Initialize ($N_{\\text{cur}} = 1$): Set $\\mathbf{Y}_1$ to the global mean of all training vectors.',
            '2. Codebook Splitting: Double codebook size by replacing each $\\mathbf{Y}_i$ with $\\mathbf{Y}_i(1 - \\epsilon)$ and $\\mathbf{Y}_i(1 + \\epsilon)$.',
            '3. Voronoi Partition: Assign every training vector $\\mathbf{X}_m$ to the closest codevector minimizing $\\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2$.',
            '4. Centroid Update & Convergence: Compute distortion $D^{(t)}$ and update each $\\mathbf{Y}_i$ to the centroid of its assigned vectors until $(D^{(t-1)} - D^{(t)})/D^{(t)} < \\varepsilon$; repeat splitting until size $N$ is reached.',
          ],
        },
      ],
      inlineVisualId: 'vis-lbg',
    },
  },
  {
    id: '2025-q5c-or',
    year: 2025,
    questionNumber: 'Q.5',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain CALIC technique in detail.',
    chapterId: 'ch-5',
    topicIds: ['t5-2'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Modes, 7-Neighbor GAP Rules, Context Feedback, Arithmetic Coding & Example',
      sections: [
        {
          heading: '1. Introduction and Two Operating Modes',
          paragraphs: [
            '**CALIC (Context-Based Adaptive Lossless Image Coding)** (Wu & Memon, 1997) is an adaptive lossless image compression technique that adapts both spatial prediction and error probability modeling to local edges and textures. Before coding pixel $X$, CALIC inspects its causal neighborhood and selects between two modes:',
          ],
          bullets: [
            'Binary Mode: Activated whenever $\\le 2$ distinct pixel intensities exist in the local causal neighborhood (ideal for scanned text, line art, and graphics), encoding states directly.',
            'Continuous-Tone Mode: Activated when $> 2$ distinct gray values appear nearby, executing four stages: GAP Prediction, Context Bias Cancellation, Residual Sign Flipping, and Arithmetic Coding.',
          ],
        },
        {
          heading: '2. Stage 1 — Gradient-Adjusted Predictor (GAP) & 7-Neighbor Stencil',
          paragraphs: [
            'GAP examines seven previously decoded causal neighbors (`W, WW, N, NN, NW, NE, NNE` — displayed in the interactive stencil below) and computes horizontal and vertical intensity variations:',
          ],
          latexLines: [
            'd_h = |W - WW| + |N - NW| + |NE - N|, \\qquad d_v = |W - NW| + |N - NN| + |NE - NNE|',
          ],
          bullets: [
            'Sharp Edge Selection: If $d_v - d_h > 80$ (sharp horizontal edge), predict $\\hat{I}_{\\text{GAP}} = W$; if $d_v - d_h < -80$ (sharp vertical edge), predict $\\hat{I}_{\\text{GAP}} = N$.',
            'Smooth & Moderate Edge Blending: Otherwise start with $\\hat{x} = (W + N)/2 + (NE - NW)/4$, refine with $(\\hat{x}+W)/2$ or $(\\hat{x}+N)/2$ when $32 < |d_v - d_h| \\le 80$, refine with $(3\\hat{x}+W)/4$ or $(3\\hat{x}+N)/4$ when $8 < |d_v - d_h| \\le 32$, and keep $\\hat{x}$ when $|d_v - d_h| \\le 8$.',
          ],
        },
        {
          heading: '3. Stages 2–4 — Context Modeling, Bias Feedback & Entropy Coding',
          bullets: [
            'Context Formation & Bias Feedback: Combines an $8$-bit binary texture vector comparing local pixels against $\\hat{I}_{\\text{GAP}}$ with quantized error energy $\\Delta = d_h + d_v + 2|e_w|$ to determine context $C$, refining prediction via $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
            'Residual Sign Flipping & Arithmetic Coding: Computes $e = I - \\tilde{I}$, flips sign when expected bias is negative, and encodes $e$ using an Arithmetic coder across $8$ error-energy contexts.',
          ],
        },
        {
          heading: '4. Worked Numerical Example',
          paragraphs: [
            'Given causal neighbors `W=120, WW=118, N=20, NN=22, NW=21, NE=20, NNE=21`: $d_h = |120-118| + |20-21| + |20-20| = 3$, and $d_v = |120-21| + |20-22| + |20-21| = 102$. Since $d_v - d_h = 99 > 80$, GAP selects $\\hat{I}_{\\text{GAP}} = W = 120$, cleanly following the horizontal edge without blurring across the dark upper row.',
          ],
        },
      ],
      inlineVisualId: 'vis-calic',
    },
  },
];
