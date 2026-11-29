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
      summaryBadge: '3 Marks — Justification (4 Points) + Evaluation Metrics (5 Measurements)',
      sections: [
        {
          heading: 'Need for Data Compression',
          bullets: [
            '**Bandwidth Savings:** Enables streaming video, VoIP, and rich web media over constrained channels.',
            '**Storage Economy:** Maximizes capacity of disks, SSDs, cloud backups, and medical/satellite archives.',
            '**Faster Transmission & Lower Energy:** Shorter bitstreams cut download latency and wireless battery drain.',
          ],
        },
        {
          heading: 'Measurements of Compression Algorithms',
          bullets: [
            '**Compression Ratio ($CR$):** $\\text{Original Size} / \\text{Compressed Size}$.',
            '**Space Saving (%):** $(1 - \\text{Compressed}/\\text{Original}) \\times 100\\%$.',
            '**Average Code Length / Bit Rate:** Bits per symbol (or bits per pixel, bpp).',
            '**Execution Speed & Memory Footprint:** Encoding/decoding complexity.',
            '**Distortion Metrics (Lossy only):** $MSE$, $SNR$, and $PSNR$.',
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
      summaryBadge: '4 Marks — How They Interact + Comparison Table',
      sections: [
        {
          heading: 'Relationship Between Modeling and Coding',
          paragraphs: [
            'Compression separates into two sequential stages: **Modeling** analyzes source structure to estimate symbol probabilities (or prediction residuals), and **Coding** converts those probabilities into the shortest binary bitstream. The **model sets the entropy limit**, while the **coder approaches that limit**.',
          ],
          table: {
            headers: ['Aspect', 'Modeling', 'Coding'],
            rows: [
              ['Function', 'Extracts redundancy & estimates $P(x_i \\mid \\text{context})$', 'Maps symbols + probabilities to compact binary bits'],
              ['Domain Specificity', 'Highly data-dependent (text vs. image vs. audio)', 'General-purpose mathematical engine'],
              ['Role in Efficiency', 'Better models actively lower effective entropy $H$', 'Better coders approach $H$ with minimal redundancy'],
              ['Examples', 'Markov models, PPM context tables, GAP/MED predictors', 'Huffman, Adaptive Huffman, Arithmetic, Golomb–Rice'],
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
      summaryBadge: '7 Marks — Full Entropy Calculation + Minimum Variance Huffman Tree + Expected Length',
      sections: [
        {
          heading: '(a) Entropy of the Source',
          latexLines: [
            'H(S) = -\\sum_{i=1}^{6} p_i \\log_2 p_i',
            '= -(0.35\\log_2 0.35 + 0.20\\log_2 0.20 + 0.15\\log_2 0.15 + 0.15\\log_2 0.15 + 0.10\\log_2 0.10 + 0.05\\log_2 0.05)',
            '= 0.5301 + 0.4644 + 0.4105 + 0.4105 + 0.3322 + 0.2161 = \\mathbf{2.3639\\text{ bits/symbol}}',
          ],
        },
        {
          heading: '(b) Huffman Code Construction (Minimum Variance Tie-Breaking)',
          bullets: [
            'Step 1: Merge smallest $a_5(0.10)$ & $a_6(0.05) \\to N_1(0.15)$.',
            'Step 2 (Tie at $0.15$): Place $N_1(0.15)$ **highest**; merge $a_3(0.15)$ & $a_4(0.15) \\to N_2(0.30)$.',
            'Step 3: Merge smallest $N_1(0.15)$ & $a_2(0.20) \\to N_3(0.35)$.',
            'Step 4 (Tie at $0.35$): Place $N_3(0.35)$ **above** $a_1(0.35)$, leaving $[N_3(0.35),\\ a_1(0.35),\\ N_2(0.30)]$. Merge the bottom two: $a_1(0.35)$ & $N_2(0.30) \\to N_4(0.65)$.',
            'Step 5: Merge $N_4(0.65)$ (branch `0`) & $N_3(0.35)$ (branch `1`) $\\to \\text{Root}(1.00)$, producing lengths $[2,2,3,3,3,3]$!',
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
            'Efficiency $\\eta = \\frac{2.3639}{2.45} \\times 100\\% = 96.48\\%$ (Note: any valid Huffman tie-break yields the exact same optimal $\\bar{L} = 2.45$ bits/symbol, while Minimum Variance keeps all lengths in $\\{2, 3\\}$ with $\\sigma^2 = 0.2475$).',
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
      summaryBadge: '3 Marks — Parameter Setup + Complete Table for n = 0..9',
      sections: [
        {
          heading: 'Golomb Parameters ($m = 7$)',
          paragraphs: [
            '$c = \\lceil \\log_2 7 \\rceil = 3$, threshold $t = 2^3 - 7 = 1$. Thus $r = 0$ uses **2-bit** `00`, and $r \\in \\{1..6\\}$ use **3-bit** `bin(r + 1)` (`010` to `111`). Quotient $q = \\lfloor n/7 \\rfloor$ uses unary ($q$ `1`s + `0`).',
          ],
          table: {
            headers: ['$n$', '$q$', 'Unary', '$r$', 'Truncated Binary', 'Golomb Code'],
            rows: [
              ['0', '0', '`0`', '0', '`00`', '`000`'],
              ['1', '0', '`0`', '1', '`010`', '`0010`'],
              ['2', '0', '`0`', '2', '`011`', '`0011`'],
              ['3', '0', '`0`', '3', '`100`', '`0100`'],
              ['4', '0', '`0`', '4', '`101`', '`0101`'],
              ['5', '0', '`0`', '5', '`110`', '`0110`'],
              ['6', '0', '`0`', '6', '`111`', '`0111`'],
              ['7', '1', '`10`', '0', '`00`', '`1000`'],
              ['8', '1', '`10`', '1', '`010`', '`10010`'],
              ['9', '1', '`10`', '2', '`011`', '`10011`'],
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
      summaryBadge: '4 Marks — Prefix & Sardinas–Patterson Proof for All 4 Codes',
      sections: [
        {
          heading: 'Uniquely Decodable Verification (Sardinas–Patterson)',
          table: {
            headers: ['Code', 'Prefix?', 'Uniquely Decodable?', 'Verification / Ambiguous Sequence'],
            rows: [
              ['(a) `{0, 01, 11, 111}`', 'No', '**NO**', '`0` is prefix of `01`, `11` of `111` $\\implies S_1=\\{1\\} \\to S_2=\\{1,11\\}$ overlaps! Proof: `01 + 11 = 0 + 111 = 0111`.'],
              ['(b) `{0, 01, 110, 111}`', 'No', '**NO**', '$S_1 = \\{1\\} \\to S_2 = \\{10, 11\\} \\to S_3 = \\{1, 0\\}$ contains codeword **`0`**! Proof: `0 + 111 + 0 = 01 + 110 = 01110`.'],
              ['(c) `{0, 10, 110, 111}`', 'Yes', '**YES**', 'No codeword is a prefix of any other ($S_1 = \\emptyset$). Instantaneous Prefix Code $\\implies$ Uniquely Decodable!'],
              ['(d) `{1, 10, 110, 111}`', 'No', '**NO**', '`1` is prefix of `10, 110, 111` ($S_1 = \\{0, 10, 11\\}$ contains codeword **`10`**!). Proof: `1 + 10 = 110`.'],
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
      summaryBadge: '7 Marks — FGK Encoding & Update Algorithm + Dynamic Trace Example ("abca")',
      sections: [
        {
          heading: '1. Adaptive Huffman (FGK) Encoding & Update Procedure',
          bullets: [
            '**Initialization:** Begin with a single `NYT` (Not Yet Transmitted) root node (weight $0$, max number $2m-1$).',
            '**Encoding Step:** If symbol $x$ is already in the tree, emit the binary path from root to leaf $x$. If $x$ is NEW, emit the path to `NYT` followed by the fixed-length initial binary code of $x$.',
            '**Tree Update (New Symbol):** Split `NYT` into left child `new NYT` ($w=0$, num $-2$) and right child `leaf(x)` ($w=1$, num $-1$); old `NYT` gets weight $1$ and move pointer to its parent.',
            '**Sibling Property Block Swaps:** Moving up toward the root, if any node (other than parent) has the **same weight and a higher node number**, swap the subtrees (keeping node numbers fixed in place), then increment weight by $1$.',
          ],
        },
        {
          heading: '2. Worked Example: Encoding `"a b c a"` ($m=4$: `a=00, b=01, c=10, d=11`, Root = `7`)',
          table: {
            headers: ['Step / Symbol', 'Condition', 'Output Bits', 'Tree State After Update (Root = 7)'],
            rows: [
              ['1. `a`', 'New', '`00` (NYT at root = empty + `a`)', '`7:1 [L=NYT(5:0), R=a(6:1)]`'],
              ['2. `b`', 'New', '`0` + `01`', '`NYT(5)` spawns `NYT(3:0), b(4:1)`. Ancestors: `5:1` (stays below `a(6:1)`, no swap needed), Root `7:2`.'],
              ['3. `c`', 'New', '`00` + `10`', '`NYT(3)` spawns `NYT(1:0), c(2:1)`. Node `5:1` swaps with `a(6:1)` ($w=1$) $\\implies$ `a(5:1)` left, `6:2 [NYT(3:1), b(4:1)]` right, Root `7:3`.'],
              ['4. `a`', 'Existing!', '`0` (just 1 bit!)', 'Increment `a(5:2)`, Root `7:4`.'],
            ],
          },
          paragraphs: [
            '**Result:** Every new symbol adapts the tree dynamically, and repeated symbols immediately drop to shorter variable-length paths without pre-scanning!',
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
      summaryBadge: '7 Marks — Detailed Pipelines for Audio, Text & Lossless Image Compression',
      sections: [
        {
          heading: '1. Huffman Coding in Text Compression',
          bullets: [
            '**Skewed Character Frequencies:** Spaces, vowels, and common letters (`e, t, a`) occur vastly more often than `q, x, z`, cutting 8-bit ASCII down to ~4.5 bits/char.',
            '**Real Tools:** UNIX `pack` (two-pass static Huffman) and `compact` (Adaptive Huffman).',
            '**Hybrid Pipelines:** **DEFLATE** (`ZIP`, `gzip`) pairs LZ77 match lengths/distances with canonical Huffman trees; **bzip2** runs BWT + MTF + RLE followed by multiple Huffman tables.',
          ],
        },
        {
          heading: '2. Huffman Coding in Lossless Image Compression',
          bullets: [
            '**Why Not Raw Pixels:** Adjacent pixels correlate strongly, so encoders first subtract a spatial **prediction** $\\hat{X}$ from neighbors (`N, W, NW`) to produce zero-centered **prediction residuals** $e = X - \\hat{X}$ following a sharp Laplacian peak at `0`.',
            '**Old JPEG Lossless:** Categorizes residual magnitude $S$ (`SSSS`), assigns short **Huffman codes** to small categories (`0, 1, 2`), and appends raw sign/value bits.',
            '**PNG & Fax:** **PNG** filters pixel rows then runs DEFLATE (LZ77 + Huffman); **CCITT Group 3/4 Fax** uses Modified Huffman codes for black/white run lengths.',
          ],
        },
        {
          heading: '3. Huffman Coding in Audio Compression',
          bullets: [
            '**Perceptual Coding (MP3 & AAC):** Audio frames undergo MDCT frequency transformation, psychoacoustic masking, and non-uniform quantization.',
            '**Spectral Huffman Codebooks:** Quantized MDCT coefficients contain many small integers and long runs of zeros at high frequencies. MP3 uses **32 specialized Huffman tables** (and AAC uses **12 tables**) coding 2-tuple or 4-tuple groups jointly to achieve $<1$ bit per coefficient!',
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
      summaryBadge: '3 Marks — Definition ($m=2^k$), Split-Sample Rule & Worked Example',
      sections: [
        {
          heading: 'Rice Coding Technique',
          paragraphs: [
            '**Rice Coding** is a fast special case of Golomb coding where $m = 2^k$. Instead of integer division, each non-negative integer $y$ is split directly into two parts:',
          ],
          bullets: [
            '**Suffix:** The **$k$ least-significant bits** of $y$ sent directly in binary.',
            '**Prefix (Quotient):** The upper bits $q = \\lfloor y / 2^k \\rfloor$ coded in **unary** ($q$ ones + `0`).',
            '**Example ($y = 11$ = `1011`, $k = 2$):** Lower 2 bits = `11`; upper bits `10` ($q=2$) in unary = `110`. Final Rice code = **`11011`**.',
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
      summaryBadge: '4 Marks — Algorithm, Escape Symbol, Context Length & Exclusion Principle',
      sections: [
        {
          heading: 'Prediction with Partial Match (PPM)',
          paragraphs: [
            '**PPM** is an adaptive statistical text compressor that estimates the probability of the next symbol using the longest matching trailing context (up to order $O_{\\max}$, typically 4–5) and feeds that probability to an **Arithmetic Coder**.',
          ],
          bullets: [
            '**Escape Mechanism (`Esc`):** If the target symbol has never appeared in the current order-$k$ context, PPM emits **`Esc`** and drops to shorter context order $k-1$ (down to order $0$ and uniform order $-1$).',
            '**Exclusion Principle:** Symbols already observed in skipped higher-order contexts are excluded at lower orders, shrinking the denominator and giving the true symbol higher probability.',
            '**Trade-off:** Longer contexts sharpen predictions up to $O_{\\max} \\approx 5$; beyond that, context dilution increases escape overhead.',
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
      summaryBadge: '7 Marks — CDF Setup + Complete 6-Step Tag Decoding Table ("AACBAC")',
      sections: [
        {
          heading: '1. Cumulative Probability Subintervals',
          paragraphs: [
            'Base subintervals on $[0, 1)$: **$A: [0.0, 0.4)$**, **$B: [0.4, 0.7)$**, **$C: [0.7, 0.9)$**, **$D: [0.9, 1.0)$**.',
          ],
        },
        {
          heading: '2. Step-by-Step Decoding of $T = 0.128192$ ($6$ Characters)',
          table: {
            headers: ['Step', 'Current $[l, u)$', 'Range $r$', 'Scaled $T^* = (T - l)/r$', 'Matched Symbol', 'Updated $[l, u)$'],
            rows: [
              ['1', '$[0.0, 1.0)$', '1.0', '$0.128192 \\in [0, 0.4)$', '**A**', '$[0.0,\\ 0.4)$'],
              ['2', '$[0.0, 0.4)$', '0.4', '$0.128192 / 0.4 = 0.32048 \\in [0, 0.4)$', '**A**', '$[0.0,\\ 0.16)$'],
              ['3', '$[0.0, 0.16)$', '0.16', '$0.128192 / 0.16 = 0.8012 \\in [0.7, 0.9)$', '**C**', '$[0.112,\\ 0.144)$'],
              ['4', '$[0.112, 0.144)$', '0.032', '$(0.128192-0.112)/0.032 = 0.506 \\in [0.4, 0.7)$', '**B**', '$[0.1248,\\ 0.1344)$'],
              ['5', '$[0.1248, 0.1344)$', '0.0096', '$(0.128192-0.1248)/0.0096 = 0.35333 \\in [0, 0.4)$', '**A**', '$[0.1248,\\ 0.12864)$'],
              ['6', '$[0.1248, 0.12864)$', '0.00384', '$(0.128192-0.1248)/0.00384 = 0.88333 \\in [0.7, 0.9)$', '**C**', '$[0.127488,\\ 0.128256)$'],
            ],
          },
          paragraphs: [
            '**Decoded 6-Character Sequence:** **`AACBAC`** (and notice $0.128192 \\in [0.127488, 0.128256)$!).',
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
      summaryBadge: '3 Marks — Variable-to-Fixed Principle + Concise Example',
      sections: [
        {
          heading: 'Tunstall Coding Technique',
          paragraphs: [
            '**Tunstall Coding** is an optimal **variable-to-fixed** coding algorithm: it parses variable-length source phrases and maps every phrase to a **fixed $n$-bit** binary codeword (max $2^n$ codebook entries), preventing bit-slip error propagation.',
          ],
          bullets: [
            '**Rule:** Start with all $N$ single symbols as leaves, and repeatedly expand the **highest-probability leaf** into $N$ child branches as long as leaf count $+ (N-1) \\le 2^n$.',
            '**Example (`{A:0.8, B:0.2}`, $N=2$, $n=2 \\implies 4$ codes):** Expand `A(0.8)` $\\to$ `AA(0.64), AB(0.16)` (3 leaves); expand `AA(0.64)` $\\to$ `AAA(0.512), AAB(0.128)` (4 leaves). Assign 2-bit fixed codes `00:B, 01:AB, 10:AAA, 11:AAB`.',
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
      summaryBadge: '4 Marks — Purpose, Forward/Inverse Steps & Short Example',
      sections: [
        {
          heading: 'Burrows–Wheeler Transform (BWT)',
          paragraphs: [
            '**BWT** is a completely reversible block-sorting preprocessing transform that permutes an $N$-character block so identical characters cluster into runs, dramatically boosting MTF + RLE + Huffman compression (`bzip2`).',
          ],
          bullets: [
            '**Forward:** Form all $N$ cyclic shifts of block $S$, sort rows lexicographically, output last column $L$ and primary index $I$ of $S$.',
            '**Inverse:** Sort $L$ to get $F$, trace the **LF mapping** (matching $k$-th occurrences of each symbol between $L$ and $F$) starting from row $I$.',
            '**Mini Example (`"CAR"`):** Rotations `CAR, ARC, RCA` $\\to$ Sorted: `0:ARC, 1:CAR (I=1), 2:RCA` $\\to L = \\text{`CRA`}, I = 1$.',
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
      summaryBadge: '7 Marks — CDF Setup + Complete 6-Step Encoding Table + Final Tag Value',
      sections: [
        {
          heading: '1. Cumulative Subintervals',
          paragraphs: [
            'Base cumulative ranges: **$A: [0.0, 0.4)$**, **$B: [0.4, 0.7)$**, **$C: [0.7, 0.9)$**, **$D: [0.9, 1.0)$**.',
          ],
        },
        {
          heading: '2. Step-by-Step Encoding of `"ABCABD"`',
          table: {
            headers: ['Step', 'Symbol', 'Range $r = u - l$', 'New Lower $l$', 'New Upper $u$', 'Interval $[l, u)$'],
            rows: [
              ['0', 'Init', '1.0', '0.0', '1.0', '$[0.0,\\ 1.0)$'],
              ['1', '`A` $[0.0, 0.4)$', '1.0', '$0.0$', '$0.4$', '$[0.0,\\ 0.4)$'],
              ['2', '`B` $[0.4, 0.7)$', '0.4', '$0 + 0.4(0.4) = 0.16$', '$0 + 0.4(0.7) = 0.28$', '$[0.16,\\ 0.28)$'],
              ['3', '`C` $[0.7, 0.9)$', '0.12', '$0.16 + 0.12(0.7) = 0.244$', '$0.16 + 0.12(0.9) = 0.268$', '$[0.244,\\ 0.268)$'],
              ['4', '`A` $[0.0, 0.4)$', '0.024', '$0.244$', '$0.244 + 0.024(0.4) = 0.2536$', '$[0.244,\\ 0.2536)$'],
              ['5', '`B` $[0.4, 0.7)$', '0.0096', '$0.244 + 0.0096(0.4) = 0.24784$', '$0.244 + 0.0096(0.7) = 0.25072$', '$[0.24784,\\ 0.25072)$'],
              ['6', '`D` $[0.9, 1.0)$', '0.00288', '$0.24784 + 0.00288(0.9) = 0.250432$', '$0.24784 + 0.00288(1.0) = 0.250720$', '$[0.250432,\\ 0.250720)$'],
            ],
          },
          paragraphs: [
            '**Final Interval:** $[0.250432,\\ 0.250720)$. **Generated Tag Value (Midpoint):** $T = \\frac{0.250432 + 0.250720}{2} = \\mathbf{0.250576}$.',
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
      summaryBadge: '3 Marks — Clear Distinction Between Time/Space Sampling & Amplitude Quantization',
      sections: [
        {
          heading: 'Sampling vs. Quantization',
          bullets: [
            '**Sampling (Time / Space Discretization):** Converts a continuous analog signal $x(t)$ into discrete time samples $x[n] = x(nT_s)$ taken every $T_s$ seconds. Must obey the Nyquist Theorem ($f_s \\ge 2f_{\\max}$) to avoid aliasing; reversible for bandlimited signals.',
            '**Quantization (Amplitude Discretization):** Converts each continuous sample amplitude $x[n]$ into a finite set of discrete levels $y_i$ (representable in $R$ bits). Quantization is **irreversible (lossy)** and introduces quantization noise.',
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
      summaryBadge: '4 Marks — Structured 6-Row Comparison Table + Use Cases',
      sections: [
        {
          heading: 'Static vs. Dynamic (Adaptive) Dictionary',
          table: {
            headers: ['Parameter', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
            rows: [
              ['Creation', 'Pre-defined offline before encoding begins', 'Constructed and updated dynamically during encoding'],
              ['Adaptability', 'Fixed; poor compression on unexpected data', 'Adapts automatically to local file content'],
              ['Dictionary Overhead', 'Zero if hardcoded; high if sent in header', 'No dictionary sent (decoder builds matching table)'],
              ['Memory Growth', 'Constant fixed table', 'Needs windowing or reset/freeze policy'],
              ['Typical Speed', 'Fast lookup only', 'Slightly higher overhead for insertions/searching'],
              ['Examples', 'Diagram (Digram) coding', 'LZ77, LZ78, LZW'],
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
      summaryBadge: '7 Marks — LZ78 Encoding + Decoding Procedures + Worked Trace ("ABBCBCABABCA")',
      sections: [
        {
          heading: '1. LZ78 Encoding Procedure',
          bullets: [
            'Initialize dictionary with `Dict[0] = ""` (empty prefix) and `next = 1`.',
            'Scan input to find the **longest prefix `w`** already present in `Dict`.',
            'Read the next unmatched character `c`, output the pair **`(index(w), c)`**, and add **`Dict[next++] = w + c`** to the dictionary.',
          ],
        },
        {
          heading: '2. LZ78 Decoding Procedure',
          bullets: [
            'Initialize identical `Dict[0] = ""` and `next = 1`.',
            'For each incoming token `(idx, c)`: reconstruct **`phrase = Dict[idx] + c`**, output `phrase`, and insert **`Dict[next++] = phrase`**. (Zero special edge cases!).',
          ],
        },
        {
          heading: '3. Worked Example: Encode & Decode `"ABBCBCABAB"`',
          table: {
            headers: ['Step', 'Longest `w`', 'Output `(idx, c)`', 'Dict Added', 'Decoder Reconstruction'],
            rows: [
              ['1', '`""`', '`(0, A)`', '`1: A`', '`Dict[0] + A = "A"`'],
              ['2', '`""`', '`(0, B)`', '`2: B`', '`Dict[0] + B = "B"`'],
              ['3', '`B` (2)', '`(2, C)`', '`3: BC`', '`Dict[2] + C = "BC"`'],
              ['4', '`BC` (3)', '`(3, A)`', '`4: BCA`', '`Dict[3] + A = "BCA"`'],
              ['5', '`B` (2)', '`(2, A)`', '`5: BA`', '`Dict[2] + A = "BA"`'],
              ['6', '`B` (2)', '`(2, EOF)`', '—', '`Dict[2] = "B"`'],
            ],
          },
          paragraphs: [
            'Concatenating the decoder outputs yields `A + B + BC + BCA + BA + B` = **`ABBCBCABAB`**—an exact lossless recovery.',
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
      summaryBadge: '3 Marks — 4 Concise Key Advantages',
      sections: [
        {
          heading: 'Advantages of Vector Quantization (VQ) Over Scalar Quantization',
          bullets: [
            '**Exploits Correlation:** Groups dependent samples into vectors and concentrates codevectors on real data clusters instead of wasting levels on empty grid corners.',
            '**Space-Filling Advantage:** Polygonal Voronoi cells pack $k$-dimensional space with lower MSE than rigid rectangular scalar cells.',
            '**Fractional Bit Rates:** Achieves $(\\log_2 N)/k < 1$ bit/sample easily (impossible in fixed-rate scalar quantization).',
            '**Fast Table-Lookup Decoding:** Reconstructs entire blocks in $O(1)$ time via codebook indexing.',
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
      summaryBadge: '4 Marks — Concept, Encode/Decode Rules & Complete Example',
      sections: [
        {
          heading: 'Move-to-Front (MTF) Coding',
          paragraphs: [
            '**MTF Coding** maintains an ordered list $L$ of alphabet symbols. For each incoming symbol, it outputs the symbol’s **current 0-based index** in $L$ and moves that symbol to the **front (index `0`)**.',
          ],
          bullets: [
            '**Why Used:** Immediately converts consecutive repeats (like BWT outputs) into runs of `0`s and tiny numbers ideal for RLE + Huffman.',
            '**Example (`L = [a, b, n]`, encode `"banana"`):** `b` $\\to$ **1** (`[b,a,n]`), `a` $\\to$ **1** (`[a,b,n]`), `n` $\\to$ **2** (`[n,a,b]`), `a` $\\to$ **1** (`[a,n,b]`), `n` $\\to$ **1** (`[n,a,b]`), `a` $\\to$ **1** (`[a,n,b]`). (If followed by `aa`, outputs `0, 0`!).',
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
      summaryBadge: '7 Marks — Sliding Window Buffers + Encode/Decode Steps + Worked Example',
      sections: [
        {
          heading: '1. LZ77 Architecture',
          paragraphs: [
            '**LZ77** maintains a sliding window divided into a **Search Buffer** (already-coded history) and a **Lookahead Buffer** (upcoming symbols to code), emitting fixed triples $\\langle o, l, c \\rangle$.',
          ],
        },
        {
          heading: '2. Encoding & Decoding Procedure',
          bullets: [
            '**Encode:** Find the longest match starting in the Search Buffer at backward offset $o$ matching $l$ characters of the Lookahead Buffer (self-overlap into Lookahead allowed). Emit $\\langle o, l, c \\rangle$ where $c$ is the next unmatched character, then shift the window right by $l + 1$.',
            '**Decode:** For each $\\langle o, l, c \\rangle$: if $o = 0$, emit $c$; else copy $l$ characters one by one starting from `cursor - o` (preserving self-overlap!) and append $c$.',
          ],
        },
        {
          heading: '3. Worked Example: Encode & Decode `"ababcbabab"` ($S=6, L=4$)',
          table: {
            headers: ['Step', 'Search Buffer', 'Lookahead', 'Triple $\\langle o, l, c \\rangle$', 'Decoded Output'],
            rows: [
              ['1', '`""`', '`abab`', '$\\langle 0, 0, \\text{a}\\rangle$', '`a`'],
              ['2', '`a`', '`babc`', '$\\langle 0, 0, \\text{b}\\rangle$', '`b`'],
              ['3', '`ab`', '`abcb`', '$\\langle 2, 2, \\text{c}\\rangle$', 'Copy 2 from $o=2$ (`ab`) + `c` = `abc`'],
              ['4', '`ababc`', '`baba`', '$\\langle 4, 3, \\text{a}\\rangle$', 'Copy 3 from $o=4$ (`bab`) + `a` = `baba`'],
              ['5', '`ababcbaba`', '`b`', '$\\langle 2, 1, \\text{EOF}\\rangle$', '`b`'],
            ],
          },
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
      summaryBadge: '3 Marks — Concept + Forward vs. Backward Adaptive Summary',
      sections: [
        {
          heading: 'Adaptive Quantization',
          paragraphs: [
            '**Adaptive Quantization** dynamically adjusts the quantizer step size $\\Delta$ to track changing amplitude levels in non-stationary signals (speech, music), preventing overload clipping during loud bursts and granular noise during quiet passages.',
          ],
          bullets: [
            '**Forward Adaptive (AQ-F):** Computes $\\Delta$ from a buffered block of future input samples and transmits $\\Delta$ as **side information** (higher accuracy, buffering delay).',
            '**Backward Adaptive (AQ-B):** Estimates $\\Delta_n$ strictly from **past quantized outputs** at both encoder and decoder (zero side info, zero delay, sensitive to bit errors).',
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
      summaryBadge: '4 Marks — Two-Stage Architecture + Lloyd-Max & Uniform Insight',
      sections: [
        {
          heading: 'Entropy Coded Quantization (ECQ)',
          paragraphs: [
            '**Entropy Coded Quantization** pairs a scalar quantizer $Q$ with a lossless **entropy coder** (Huffman or Arithmetic) so frequently occurring middle quantization bins receive short variable-length bit codes while rare outer tail bins receive longer codes.',
          ],
          bullets: [
            '**Bit-Rate Reduction:** Drops average rate from fixed $\\log_2 M$ bits/sample down toward output entropy $H(Y) = -\\sum P(i)\\log_2 P(i)$ with zero extra distortion.',
            '**Interaction with Lloyd–Max:** A **Lloyd–Max quantizer** minimizes MSE for a fixed level count $M$, whereas under an entropy constraint $H(Y)$ at high rates, a simple **Uniform Quantizer + Entropy Coder** outperforms Lloyd–Max + Entropy Coding (Gish–Pierce theorem)!',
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
      summaryBadge: '7 Marks — Architecture, Causal Stencil, All 8 Predictors, Coding & Limitations',
      sections: [
        {
          heading: '1. Introduction to Old JPEG Lossless Standard',
          paragraphs: [
            'The **Old JPEG Lossless Standard** (ISO/IEC 10918-1 lossless mode) guarantees exact bit-for-bit image reconstruction using **spatial differential prediction (DPCM)** rather than lossy DCT transform coding.',
          ],
        },
        {
          heading: '2. Causal Neighborhood & 8 Prediction Modes',
          paragraphs: [
            'Each target pixel $X$ is predicted from three previously decoded causal neighbors: $A = W$ (left), $B = N$ (above), and $C = NW$ (top-left diagonal). Mode `0` disables prediction; Modes `1–7` compute:',
          ],
          bullets: [
            'Mode 1: $\\hat{X} = A$ | Mode 2: $\\hat{X} = B$ | Mode 3: $\\hat{X} = C$',
            'Mode 4: $\\hat{X} = A + B - C$ | Mode 5: $\\hat{X} = A + (B - C)/2$',
            'Mode 6: $\\hat{X} = B + (A - C)/2$ | Mode 7: $\\hat{X} = (A + B)/2$',
          ],
        },
        {
          heading: '3. Prediction Error Entropy Coding & Limitations',
          bullets: [
            '**Residual Coding:** Computes $e = X - \\hat{X}$, maps $|e|$ to bit-length category `SSSS` (`0..16`), Huffman-codes `SSSS`, and appends the $S$ exact sign/offset bits.',
            '**Limitations:** Uses a single fixed linear predictor across the entire image and lacks adaptive edge context conditioning—motivating CALIC and JPEG-LS.',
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
      summaryBadge: '3 Marks — Concept + Two Design Approaches (Lloyd-Max & Companding)',
      sections: [
        {
          heading: 'Non-Uniform Quantization',
          paragraphs: [
            '**Non-Uniform Quantization** uses **unequal quantization step sizes $\\Delta_i$**—narrow, finely spaced levels where input amplitudes occur frequently (e.g., quiet speech near zero) and wide, coarse levels at rare large amplitudes—achieving higher overall SNR.',
          ],
          bullets: [
            '**1. pdf-Optimized (Lloyd–Max) Quantizer:** Optimizes decision boundaries and centroids iteratively to minimize MSE for a known input PDF.',
            '**2. Companded Quantization:** Passes input through a non-linear **Compressor** ($\\mu$-law or A-law) $\\to$ **Uniform Quantizer** $\\to$ **Expander** at the receiver.',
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
      summaryBadge: '4 Marks — Purpose, Splitting + Iterative Nearest-Neighbor & Centroid Rules',
      sections: [
        {
          heading: 'Linde–Buzo–Gray (LBG) Algorithm',
          paragraphs: [
            'The **LBG Algorithm** (note: printed `LBZ` in paper) iteratively trains an optimal Vector Quantization codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ from training vectors without requiring an analytical source PDF:',
          ],
          bullets: [
            '**1. Splitting Initialization:** Start with $1$ global centroid $\\mathbf{Y}_1$; repeatedly split each codevector into $\\mathbf{Y}_i(1+\\epsilon)$ and $\\mathbf{Y}_i(1-\\epsilon)$ until size $N$ is reached.',
            '**2. Nearest-Neighbor Assignment:** Partition training vectors into Voronoi sets $V_i$ closest to each $\\mathbf{Y}_i$.',
            '**3. Centroid Update:** Recompute each $\\mathbf{Y}_i$ as the arithmetic mean of vectors in $V_i$.',
            '**4. Stop Condition:** Repeat Steps 2–3 until relative distortion decrease $(D^{(t-1)}-D^{(t)})/D^{(t)} < \\varepsilon$.',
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
      summaryBadge: '7 Marks — Binary vs. Continuous Modes, 7-Neighbor GAP, Bias Feedback & Coding',
      sections: [
        {
          heading: '1. Overview & Operating Modes',
          paragraphs: [
            '**CALIC (Context-Based Adaptive Lossless Image Coding)** adapts prediction and error modeling locally using two modes: **Binary Mode** (active when $\\le 2$ distinct intensities appear locally) and **Continuous-Tone Mode** (4 stages).',
          ],
        },
        {
          heading: '2. Four Stages of Continuous-Tone CALIC',
          bullets: [
            '**Stage 1 — Gradient-Adjusted Predictor (GAP):** Computes $d_h = |W-WW|+|N-NW|+|NE-N|$ and $d_v = |W-NW|+|N-NN|+|NE-NNE|$ from 7 causal neighbors. Compares $d_v - d_h$ against thresholds $\\pm 80, \\pm 32, \\pm 8$ to select $W$, $N$, or edge-weighted blends around $(W+N)/2 + (NE-NW)/4$.',
            '**Stage 2 — Context Formation & Bias Cancellation:** Combines 8-bit neighborhood texture patterns with quantized error energy $\\Delta$ to select context $C$, refining prediction via average context bias $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
            '**Stage 3 — Residual & Sign Flipping:** Computes prediction residual $e = I - \\tilde{I}$ and flips sign when expected bias is negative.',
            '**Stage 4 — Arithmetic Coding:** Encodes $e$ across 8 energy-quantized conditional contexts for high lossless compression.',
          ],
        },
      ],
      inlineVisualId: 'vis-calic',
    },
  },
];
