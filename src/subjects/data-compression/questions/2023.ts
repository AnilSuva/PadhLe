import type { PYQQuestion } from '../../../types';

export const QUESTIONS_2023: PYQQuestion[] = [
  {
    id: '2023-q1a',
    year: 2023,
    questionNumber: 'Q.1',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Distinguish Lossy and Lossless compression.',
    chapterId: 'ch-1',
    topicIds: ['t1-1'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '3 Marks — Clear Definitions + 5-Point Comparison Table',
      sections: [
        {
          heading: 'Definitions',
          paragraphs: [
            '**Lossless Compression** is a reversible data compression technique that reduces file size solely by removing statistical or structural redundancy. After decompression, the reconstructed data is bit-for-bit identical to the original input ($X = \\hat{X}$).',
            '**Lossy Compression** is an irreversible compression technique that achieves higher compression ratios by permanently discarding details that lie below human perceptual sensitivity. The decompressed output is a close approximation of the original ($\\hat{X} \\approx X$).',
          ],
        },
        {
          heading: 'Key Differences Between Lossless and Lossy Compression',
          table: {
            headers: ['Parameter', 'Lossless Compression', 'Lossy Compression'],
            rows: [
              ['Information Loss', 'Zero information loss; completely reversible', 'Permanent loss of minor details; irreversible'],
              ['Compression Ratio', 'Moderate (typically $1.5:1$ to $4:1$)', 'High to very high ($10:1$ to $100:1$ or more)'],
              ['Reconstruction Quality', 'Exact bit-for-bit copy ($X = \\hat{X}$)', 'Approximate output evaluated using $MSE$, $SNR$, $PSNR$'],
              ['Standard Algorithms', 'Huffman, Arithmetic, LZ77, LZ78, LZW, BWT, JPEG-LS', 'Scalar/Vector Quantization, DCT JPEG, MP3, AAC, MPEG'],
              ['Typical Applications', 'Text, source code, executables, banking & medical DICOM', 'Digital photographs, streaming audio, movies, video calls'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2023-q1b',
    year: 2023,
    questionNumber: 'Q.1',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain Markov Models in brief.',
    chapterId: 'ch-1',
    topicIds: ['t1-4'],
    tags: ['theory', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, k-th Order Formula, Working & Binary Image Example',
      sections: [
        {
          heading: '1. Definition and Mathematical Formulation',
          paragraphs: [
            'A **Markov Model** is a state-based statistical source model used in data compression where the probability of the next generated symbol depends only on a finite window of $k$ immediately preceding symbols (known as the current state or context), rather than the entire earlier history.',
          ],
          latexLines: [
            'P(x_n \\mid x_{n-1}, x_{n-2}, \\dots, x_1) = P(x_n \\mid x_{n-1}, \\dots, x_{n-k})',
          ],
        },
        {
          heading: '2. Working Principle and Characteristics',
          paragraphs: [
            'Real-world files rarely consist of independent symbols; adjacent characters in text or neighboring pixels in an image are strongly correlated. In a **first-order Markov model** ($k = 1$) over an alphabet of size $M$, each distinct previous symbol defines a state $S_i$, and transition probabilities $P(a_j \\mid S_i)$ guide the entropy coder.',
          ],
          bullets: [
            'Entropy Reduction: Conditioning on context satisfies $H_{\\text{Markov}} = \\sum_i P(S_i) H(X \\mid S_i) \\le H_0$, allowing tighter Huffman or Arithmetic coding per state.',
            'Higher-Order Models: A $k$-th order Markov model captures longer dependencies (such as `"qu"` predicting `"i"` or `"e"` in English), though state count grows exponentially as $M^k$.',
            'Interactive Diagram Note: The two-state Markov diagram below illustrates transitions between White ($W$) and Black ($B$) pixel states along with stationary probabilities $\\pi_W, \\pi_B$.',
          ],
        },
        {
          heading: '3. Worked Example (Binary Facsimile Document)',
          paragraphs: [
            'Consider a black-and-white scanned document with $P(W) = 0.8$ and $P(B) = 0.2$. Because pixels appear in long horizontal runs, transition probabilities are heavily skewed: $P(W \\mid W) = 0.95, P(B \\mid W) = 0.05$ and $P(B \\mid B) = 0.80, P(W \\mid B) = 0.20$. Treating pixels as independent gives zero-order entropy $H_0 = 0.7219\\text{ bpp}$, whereas the first-order Markov model reduces entropy to $H_{\\text{Markov}} = 0.8(0.2864) + 0.2(0.7219) = 0.3735\\text{ bpp}$—nearly $48\\%$ lower.',
          ],
        },
      ],
      inlineVisualId: 'vis-markov-model',
    },
  },
  {
    id: '2023-q1c',
    year: 2023,
    questionNumber: 'Q.1',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Explain Huffman Coding in detail with example. Define Minimum variance Huffman codes.',
    chapterId: 'ch-2',
    topicIds: ['t2-1'],
    tags: ['tree', 'algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition, Algorithm, Min-Variance Definition & Complete Worked Example',
      sections: [
        {
          heading: '1. Introduction and Definition of Huffman Coding',
          paragraphs: [
            '**Huffman Coding** (developed by David A. Huffman in 1952) is an optimal, greedy, variable-length **prefix-free** entropy coding algorithm. It assigns shorter binary codewords to frequently occurring symbols and longer codewords to rarer symbols, guaranteeing that no codeword is a prefix of any other so that encoded bitstreams decode instantaneously.',
            'For any discrete memoryless source with entropy $H(S)$, Huffman coding produces the minimum expected codeword length $\\bar{L}$ achievable by any symbol-by-symbol prefix code, satisfying $H(S) \\le \\bar{L} < H(S) + 1$.',
          ],
        },
        {
          heading: '2. Huffman Tree Construction Algorithm',
          bullets: [
            '1. List all $M$ source symbols as leaf nodes sorted in descending order of occurrence probability.',
            '2. Identify the two nodes having the smallest probabilities and merge them into a new composite parent node whose probability equals their sum.',
            '3. Assign bit `0` to one branch (for instance, the upper/left child) and bit `1` to the other branch (the lower/right child).',
            '4. Insert the merged composite node back into the sorted probability list.',
            '5. Repeat Steps 2–4 until only a single root node with probability $1.0$ remains. Finally, read each symbol’s codeword by tracing branch bits from the root down to its leaf.',
          ],
        },
        {
          heading: '3. Definition of Minimum Variance Huffman Codes',
          paragraphs: [
            'A **Minimum Variance Huffman Code** is a valid Huffman code constructed when probability ties arise during merging, obtained by consistently placing each newly combined composite node **as high as possible** above existing single symbols of equal probability in the ordered list. Although all valid tie-breaking choices yield the exact same minimum expected length $\\bar{L}$, placing merged nodes highest prevents deep subtrees and minimizes codeword length variance ($\\sigma^2 = \\sum p_i (l_i - \\bar{L})^2$), stabilizing output bit rates for fixed-rate transmission buffers.',
          ],
        },
        {
          heading: '4. Worked Example (Minimum Variance Construction)',
          paragraphs: [
            'Consider source $S = \\{a_1, a_2, a_3, a_4, a_5\\}$ with probabilities $P = \\{0.40, 0.20, 0.20, 0.10, 0.10\\}$:',
          ],
          bullets: [
            'Step 1: Combine the two smallest symbols $a_4(0.10)$ and $a_5(0.10)$ into $N_1(0.20)$ (assigning $a_4 \\to$ `0`, $a_5 \\to$ `1` below $N_1$).',
            'Step 2 (Minimum-Variance Tie-Break at $0.20$): List becomes $[a_1(0.40), N_1(0.20), a_2(0.20), a_3(0.20)]$. Because $N_1$ is placed highest in the $0.20$ tie, merge $a_2(0.20)$ and $a_3(0.20)$ into $N_2(0.40)$ ($a_2 \\to$ `0`, $a_3 \\to$ `1`).',
            'Step 3 (Tie-Break at $0.40$): List becomes $[N_2(0.40), a_1(0.40), N_1(0.20)]$. Placing merged node $N_2$ above $a_1$, merge the two smallest remaining nodes $a_1(0.40)$ and $N_1(0.20)$ into $N_3(0.60)$ ($a_1 \\to$ `0`, $N_1 \\to$ `1`).',
            'Step 4: Merge $N_2(0.40)$ (branch `0`) and $N_3(0.60)$ (branch `1`) to form Root($1.00$).',
          ],
          table: {
            headers: ['Symbol', 'Probability $p_i$', 'Min-Variance Codeword', 'Length $l_i$', '$p_i \\cdot l_i$'],
            rows: [
              ['$a_1$', '0.40', '`10`', '2', '0.80'],
              ['$a_2$', '0.20', '`00`', '2', '0.40'],
              ['$a_3$', '0.20', '`01`', '2', '0.40'],
              ['$a_4$', '0.10', '`110`', '3', '0.30'],
              ['$a_5$', '0.10', '`111`', '3', '0.30'],
            ],
          },
        },
        {
          heading: '5. Performance Verification & Conclusion',
          paragraphs: [
            '**Performance Verification:** Expected code length $\\bar{L} = 0.80 + 0.40 + 0.40 + 0.30 + 0.30 = 2.20$ bits/symbol, Source Entropy $H(S) = 2.1219$ bits/symbol, and Efficiency $\\eta = (2.1219 / 2.20) \\times 100\\% = 96.45\\%$. Codeword lengths are tightly clustered in $\\{2, 3\\}$ with variance $\\sigma^2 = 0.16$, whereas keeping merged nodes lowest yields lengths $[1, 2, 3, 4, 4]$ with the same $\\bar{L} = 2.20$ but much higher variance $\\sigma^2 = 1.36$. (Use the interactive tree builder below to toggle Minimum Variance on this exact preset.)',
            'Huffman coding guarantees optimal instantaneous symbol-by-symbol compression, while the Minimum Variance tie-breaking rule ensures smooth, predictable codeword lengths ideal for practical hardware and communication systems.',
          ],
        },
      ],
      inlineVisualId: 'vis-huffman-tree',
    },
  },
  {
    id: '2023-q2a',
    year: 2023,
    questionNumber: 'Q.2',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'List out applications of Huffman Coding.',
    chapterId: 'ch-2',
    topicIds: ['t2-6'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Categorized List Across Text, Image, Audio & Archives',
      sections: [
        {
          heading: 'Major Applications of Huffman Coding',
          paragraphs: [
            'Huffman coding serves as the fast lossless entropy-coding backend across numerous text, image, and audio compression standards:',
          ],
          bullets: [
            'Text and General File Archivers: Used in DEFLATE (`ZIP`, `gzip`, `7-Zip`), classic UNIX `pack` and `compact` utilities, and `bzip2` (final stage after BWT and MTF).',
            'Lossless Image and Document Compression: Used in PNG (via DEFLATE), the Old JPEG Lossless standard (for encoding spatial prediction residuals), and CCITT Group 3/4 facsimile machines (Modified Huffman run-length tables).',
            'Lossy Image Compression: Baseline DCT JPEG uses Huffman tables to encode quantized DC differences and AC `(run-length, size)` pairs.',
            'Perceptual Audio Compression: MP3 (MPEG-1 Layer III) and AAC use multiple specialized Huffman codebooks to compress quantized MDCT spectral coefficients.',
            'Web and Document Transport: Applied inside HTTP content compression (`gzip`) and PDF object streams (`FlateDecode`).',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q2b',
    year: 2023,
    questionNumber: 'Q.2',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Compare Huffman and Arithmetic coding.',
    chapterId: 'ch-2',
    topicIds: ['t2-8'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '4 Marks — Core Distinction + 7-Row Technical Comparison Table',
      sections: [
        {
          heading: 'Overview',
          paragraphs: [
            'Both Huffman coding and Arithmetic coding are lossless statistical entropy coders, but they differ fundamentally in their unit of encoding: Huffman assigns an integer-length binary codeword to each individual symbol, whereas Arithmetic coding maps an entire sequence of symbols into a single fractional subinterval of $[0, 1)$.',
          ],
        },
        {
          heading: 'Comparison Between Huffman Coding and Arithmetic Coding',
          table: {
            headers: ['Criterion', 'Huffman Coding', 'Arithmetic Coding'],
            rows: [
              ['Coding Approach', 'Assigns a distinct integer-length codeword per symbol', 'Maps the entire message to one real-number tag in $[0, 1)$'],
              ['Minimum Code Length', 'At least $1$ bit/symbol (unless grouping symbols into blocks)', 'Allocates fractional bits ($< 1$ bit/symbol directly)'],
              ['Entropy Bound', '$H(S) \\le \\bar{L} < H(S) + p_{\\max} + 0.086$', '$H(S) \\le \\bar{L} < H(S) + 2/N$ (approaches $H(S)$ closely)'],
              ['Skewed Sources ($P \\approx 0.95$)', 'High coding redundancy unless blocking is used', 'Near-optimal without exponential codebook growth'],
              ['Model–Coder Separation', 'Coupled; changing probabilities requires rebuilding the tree', 'Completely decoupled; adapts probabilities per symbol easily'],
              ['Speed and Complexity', 'Very fast decoding via lookup tables', 'Higher computational cost (interval scaling/multiplication)'],
              ['Termination & Uses', 'Self-delimiting codewords; used in ZIP, PNG, JPEG, MP3', 'Needs length $N$ or `EOF`; used in JPEG2000, CABAC, PPM'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2023-q2c',
    year: 2023,
    questionNumber: 'Q.2',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Define Arithmetic Coding. Encode and Decode “BACBA” with arithmetic coding. ( P(A) = 0.5, P(B) = 0.3, P(C) = 0.2)',
    chapterId: 'ch-2',
    topicIds: ['t2-7'],
    tags: ['calculation', 'algorithm', 'diagram'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition, Formulas, Step-by-Step Encoding & Tag Decoding of "BACBA"',
      sections: [
        {
          heading: '1. Definition of Arithmetic Coding',
          paragraphs: [
            '**Arithmetic Coding** is a statistical lossless entropy coding technique that represents an entire message sequence as a single real-number fraction (called a **Tag**) inside a progressively narrowed subinterval of $[0, 1)$. Unlike Huffman coding, it allocates fractional bits per symbol without requiring symbol blocking and achieves an average rate arbitrarily close to Shannon entropy.',
          ],
        },
        {
          heading: '2. Given Values, Cumulative Intervals & Formulas',
          paragraphs: [
            '**Given:** Alphabet $\\{A, B, C\\}$ with $P(A) = 0.5$, $P(B) = 0.3$, $P(C) = 0.2$, and input message `"BACBA"` ($N = 5$). Cumulative base subintervals on $[0, 1)$ are: $A: [0.0,\\ 0.5)$, $B: [0.5,\\ 0.8)$, and $C: [0.8,\\ 1.0)$.',
            '**Formulas:** Starting from $[l^{(0)}, u^{(0)}) = [0.0,\\ 1.0)$, each encoding step computes $r = u - l$, $l_{\\text{new}} = l + r \\cdot F_X(k-1)$, and $u_{\\text{new}} = l + r \\cdot F_X(k)$. Decoding computes $T^* = (T - l) / r$ and matches $F_X(k-1) \\le T^* < F_X(k)$.',
          ],
        },
        {
          heading: '3. Encoding "BACBA" (Step-by-Step Calculation)',
          table: {
            headers: ['Step', 'Symbol', 'Range $r = u - l$', 'New Lower $l$', 'New Upper $u$', 'Interval $[l, u)$'],
            rows: [
              ['0', 'Init', '1.0', '0.0', '1.0', '$[0.0,\\ 1.0)$'],
              ['1', '`B` $[0.5, 0.8)$', '1.0', '$0 + 1.0(0.5) = 0.5$', '$0 + 1.0(0.8) = 0.8$', '$[0.5,\\ 0.8)$'],
              ['2', '`A` $[0.0, 0.5)$', '0.3', '$0.5 + 0.3(0.0) = 0.5$', '$0.5 + 0.3(0.5) = 0.65$', '$[0.5,\\ 0.65)$'],
              ['3', '`C` $[0.8, 1.0)$', '0.15', '$0.5 + 0.15(0.8) = 0.62$', '$0.5 + 0.15(1.0) = 0.65$', '$[0.62,\\ 0.65)$'],
              ['4', '`B` $[0.5, 0.8)$', '0.03', '$0.62 + 0.03(0.5) = 0.635$', '$0.62 + 0.03(0.8) = 0.644$', '$[0.635,\\ 0.644)$'],
              ['5', '`A` $[0.0, 0.5)$', '0.009', '$0.635 + 0.009(0.0) = 0.635$', '$0.635 + 0.009(0.5) = 0.6395$', '$[0.635,\\ 0.6395)$'],
            ],
          },
          paragraphs: [
            '**Encoded Output:** Final interval $= [0.635,\\ 0.6395)$. Choosing the interval midpoint yields **Tag** $T = \\frac{0.635 + 0.6395}{2} = 0.63725$.',
          ],
        },
        {
          heading: '4. Decoding Tag $T = 0.63725$ ($N = 5$ Symbols)',
          table: {
            headers: ['Step', 'Current $[l, u)$', 'Scaled Tag $T^* = (T - l)/(u - l)$', 'Matched Interval', 'Decoded Symbol'],
            rows: [
              ['1', '$[0.0,\\ 1.0)$', '$(0.63725 - 0)/1.0 = 0.63725$', '$[0.5,\\ 0.8)$', '`B`'],
              ['2', '$[0.5,\\ 0.8)$', '$(0.63725 - 0.5)/0.3 = 0.4575$', '$[0.0,\\ 0.5)$', '`A`'],
              ['3', '$[0.5,\\ 0.65)$', '$(0.63725 - 0.5)/0.15 = 0.915$', '$[0.8,\\ 1.0)$', '`C`'],
              ['4', '$[0.62,\\ 0.65)$', '$(0.63725 - 0.62)/0.03 = 0.575$', '$[0.5,\\ 0.8)$', '`B`'],
              ['5', '$[0.635,\\ 0.644)$', '$(0.63725 - 0.635)/0.009 = 0.25$', '$[0.0,\\ 0.5)$', '`A`'],
            ],
          },
          paragraphs: [
            '**Final Answer:** Encoding `"BACBA"` produces interval $[0.635, 0.6395)$ and midpoint tag $T = 0.63725$, and decoding $T = 0.63725$ for $5$ steps recovers the exact string `BACBA`.',
          ],
        },
      ],
      inlineVisualId: 'vis-arithmetic-coding',
    },
  },
  {
    id: '2023-q2c-or',
    year: 2023,
    questionNumber: 'Q.2',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Define GOLOMB Code. Find Golomb code for n=8, 9…,13 and m=9.',
    chapterId: 'ch-2',
    topicIds: ['t2-3'],
    tags: ['calculation', 'algorithm'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition, Formulas, Calculation Table for m=9 (n=8..13) & Decode Check',
      sections: [
        {
          heading: '1. Definition and Theory of Golomb Coding',
          paragraphs: [
            'A **Golomb Code** (introduced by Solomon W. Golomb in 1966) is a parameterized variable-length prefix-free code specifically designed for non-negative integers ($n \\ge 0$) following a geometric distribution. Instead of storing a tree, it encodes each integer $n$ using a positive integer parameter $m$ by splitting $n$ into two parts:',
          ],
          bullets: [
            'Quotient ($q$): Computed as $q = \\lfloor n / m \\rfloor$ and encoded in unary ($q$ ones followed by a terminating `0`, following Sayood’s convention).',
            'Remainder ($r$): Computed as $r = n \\bmod m$ and encoded in truncated binary using $c = \\lceil \\log_2 m \\rceil$ and cutoff $t = 2^c - m$: if $r < t$, emit the $(c - 1)$-bit binary representation of $r$; if $r \\ge t$, emit the $c$-bit binary representation of $(r + t)$.',
          ],
        },
        {
          heading: '2. Given Values and Parameter Substitution ($m = 9$)',
          paragraphs: [
            '**Given:** Parameter $m = 9$, integers $n \\in \\{8, 9, 10, 11, 12, 13\\}$.',
            '**Parameter Calculation:** $c = \\lceil \\log_2 9 \\rceil = 4$, and $t = 2^c - m = 2^4 - 9 = 16 - 9 = 7$. Hence remainders $r \\in \\{0, 1, 2, 3, 4, 5, 6\\}$ ($r < 7$) are written in $3$-bit binary `bin(r)`, whereas remainders $r \\in \\{7, 8\\}$ ($r \\ge 7$) are written in $4$-bit binary `bin(r + 7)`.',
          ],
        },
        {
          heading: '3. Step-by-Step Calculation Table ($m = 9$, $n = 8 \\dots 13$)',
          table: {
            headers: ['$n$', '$q = \\lfloor n/9 \\rfloor$', 'Unary ($q$ `1`s + `0`)', '$r = n \\bmod 9$', 'Truncated Binary Rule', 'Remainder Bits', 'Golomb Code'],
            rows: [
              ['8', '0', '`0`', '8', '$8 \\ge 7 \\implies \\text{4-bit bin}(8 + 7 = 15)$', '`1111`', '`01111`'],
              ['9', '1', '`10`', '0', '$0 < 7 \\implies \\text{3-bit bin}(0)$', '`000`', '`10000`'],
              ['10', '1', '`10`', '1', '$1 < 7 \\implies \\text{3-bit bin}(1)$', '`001`', '`10001`'],
              ['11', '1', '`10`', '2', '$2 < 7 \\implies \\text{3-bit bin}(2)$', '`010`', '`10010`'],
              ['12', '1', '`10`', '3', '$3 < 7 \\implies \\text{3-bit bin}(3)$', '`011`', '`10011`'],
              ['13', '1', '`10`', '4', '$4 < 7 \\implies \\text{3-bit bin}(4)$', '`100`', '`10100`'],
            ],
          },
        },
        {
          heading: '4. Final Answer and Decoding Verification',
          paragraphs: [
            '**Final Answer:** The Golomb codes for $m = 9$ are: $n=8 \\to$ `01111`, $n=9 \\to$ `10000`, $n=10 \\to$ `10001`, $n=11 \\to$ `10010`, $n=12 \\to$ `10011`, and $n=13 \\to$ `10100`.',
            '**Quick Decoding Check** (`10100`): Leading unary `10` gives $q = 1$. Reading the next $c - 1 = 3$ bits (`100`) yields $4 < 7$, so $r = 4$ directly. Therefore $n = qm + r = 1(9) + 4 = 13$, confirming prefix-free unique decodability.',
          ],
        },
      ],
      inlineVisualId: 'vis-golomb-rice',
    },
  },
  {
    id: '2023-q3a',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'List out various application of dictionary coding.',
    chapterId: 'ch-3',
    topicIds: ['t3-4'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Six Key Application Domains of Dictionary Coding',
      sections: [
        {
          heading: 'Applications of Dictionary Coding',
          paragraphs: [
            'Dictionary compression techniques (LZ77, LZ78, LZW, and DEFLATE) are widely deployed across software and networking because they adapt automatically without requiring prior probability tables:',
          ],
          bullets: [
            'General File Archivers: `ZIP`, `gzip`, and `7-Zip` (based on LZ77/DEFLATE/LZMA) as well as classic UNIX `compress` (LZW).',
            'Lossless Raster Image Formats: GIF and TIFF use LZW dictionary coding, while PNG uses DEFLATE (LZ77 + Huffman).',
            'Document Formats: PDF files compress internal text and vector streams using `FlateDecode` (LZ77) and `LZWDecode`.',
            'Web and Network Transport: HTTP/HTTPS response compression (`gzip`, `Brotli`) and SSH/TLS compressed tunnels.',
            'Modem and Hardware Communication Links: ITU-T V.42bis uses adaptive LZW inside hardware modems to increase effective line speed.',
            'Software Distribution and Databases: Executable installers, firmware images, and backup archives where exact bit-level recovery is required.',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q3b',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain Diagram coding with example.',
    chapterId: 'ch-3',
    topicIds: ['t3-1'],
    tags: ['theory', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, Algorithm Steps & Worked Example ("abracadabra")',
      sections: [
        {
          heading: '1. Definition and Concept',
          paragraphs: [
            '**Diagram Coding** (spelled *Digram Coding* in Khalid Sayood’s textbook) is a static dictionary compression method in which a fixed dictionary stores all individual symbols of the source alphabet alongside the most frequent two-character pairs (**digrams**). All entries share a fixed codeword length $k = \\lceil \\log_2(\\text{dictionary size}) \\rceil$ bits.',
          ],
        },
        {
          heading: '2. Encoding Procedure',
          bullets: [
            '1. Read the next two characters $(x_i, x_{i+1})$ from the input stream.',
            '2. Search the static dictionary for the pair `x_i x_{i+1}`.',
            '3. If the pair is found, output its $k$-bit dictionary index and advance the input pointer by $2$ characters; otherwise, output the $k$-bit index of the single character $x_i$ and advance by $1$ character.',
          ],
        },
        {
          heading: '3. Worked Example',
          paragraphs: [
            'Suppose the alphabet is $\\{a, b, c, d, r\\}$ and the $3$-bit static dictionary ($8$ entries) is defined as: `000: a`, `001: b`, `010: c`, `011: d`, `100: r`, `101: ab`, `110: ac`, `111: ad`. Encoding `"abracadabra"` ($11$ characters, requiring $11 \\times 3 = 33$ bits uncoded):',
          ],
          bullets: [
            'Parse `ab` (match) $\\to$ `101`; `ra` (miss) $\\to$ `r` (`100`); `ac` (match) $\\to$ `110`; `ad` (match) $\\to$ `111`; `ab` (match) $\\to$ `101`; `ra` (miss) $\\to$ `r` (`100`); final `a` $\\to$ `000`.',
            'Final encoded bitstream (`7` codewords $\\times 3 = 21$ bits): `101 100 110 111 101 100 000`, saving $12$ bits ($36.4\\%$ reduction).',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q3c',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Discuss LZ77 algorithm and justify – the size of window affects the performance of LZ77 algorithm. List out advantage and disadvantage of LZ77.',
    chapterId: 'ch-3',
    topicIds: ['t3-2'],
    tags: ['algorithm', 'diagram', 'theory', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Architecture, Algorithm, Worked Trace, Window-Size Analysis & Pros/Cons',
      sections: [
        {
          heading: '1. Introduction and Sliding Window Architecture',
          paragraphs: [
            '**LZ77** (Lempel and Ziv, 1977) is an adaptive dictionary algorithm based on a **Sliding Window** of fixed length $W = S + L$ divided into two contiguous buffers: the **Search Buffer** (size $S$), holding the most recently encoded characters that serve as an implicit dynamic dictionary, and the **Lookahead Buffer** (size $L$), holding upcoming characters yet to be encoded.',
          ],
        },
        {
          heading: '2. LZ77 Encoding and Decoding Algorithm',
          bullets: [
            '1. Scan backward inside the Search Buffer for the longest substring matching the prefix of the Lookahead Buffer. Matching may overlap into the Lookahead Buffer to capture periodic runs ($l > o$).',
            '2. Record backward offset $o$ ($1 \\le o \\le S$, or $0$ if no match), match length $l$, and the next unmatched symbol $c$ immediately following the match.',
            '3. Emit the fixed-format triple $\\langle o, l, c \\rangle$ (or $\\langle 0, 0, c \\rangle$ if no match was found).',
            '4. Slide the window right by $l + 1$ positions and repeat until the stream ends.',
            '5. Decoding: For each triple $\\langle o, l, c \\rangle$, if $o > 0$, copy $l$ characters one by one from position `cursor - o` in the output buffer, then append $c$.',
          ],
        },
        {
          heading: '3. Quick Worked Example (`"abracadabra"`, $S=7, L=5$)',
          paragraphs: [
            'The first three characters `a, b, r` have no prior matches and emit $\\langle 0,0,\\text{a}\\rangle, \\langle 0,0,\\text{b}\\rangle, \\langle 0,0,\\text{r}\\rangle$. At `acada`, `a` matches at $o=3, l=1$ with next `c` $\\to \\langle 3,1,\\text{c}\\rangle$. At `adabr`, `a` matches at $o=2, l=1$ with next `d` $\\to \\langle 2,1,\\text{d}\\rangle$. Finally at `abra`, `abr` matches at $o=7, l=3$ with next `a` $\\to \\langle 7,3,\\text{a}\\rangle$.',
          ],
        },
        {
          heading: '4. Justification: How Window Size Affects LZ77 Performance',
          paragraphs: [
            'Every LZ77 triple requires $\\lceil \\log_2 S \\rceil$ bits for offset $o$, $\\lceil \\log_2 (S+L) \\rceil$ bits for length $l$, and $\\lceil \\log_2 |\\Sigma| \\rceil$ bits for literal $c$. Consequently, window size governs a critical balance between match quality, pointer bit cost, and encoding speed:',
          ],
          bullets: [
            'Too Small Search Buffer ($S$): Recurring phrases spaced farther apart than $S$ characters are evicted from the buffer before they can be matched, lowering compression ratio.',
            'Too Large Search Buffer ($S$): Captures slightly older matches, but dramatically slows down encoding (more history to search) and increases the offset field width $\\lceil \\log_2 S \\rceil$ on every single triple—which can actually worsen compression on short matches.',
            'Lookahead Buffer Size ($L$): Larger $L$ accommodates longer repeated runs, but enlarges the length field width $\\lceil \\log_2 L \\rceil$. Practical implementations such as DEFLATE use $S = 32\\text{ KB}$ as a balanced sweet spot.',
          ],
        },
        {
          heading: '5. Advantages and Disadvantages of LZ77',
          table: {
            headers: ['Advantages', 'Disadvantages'],
            rows: [
              ['Ultra-fast, lightweight decoding via linear array copying', 'Slower encoding due to longest-match search across $S$'],
              ['Fixed, bounded memory usage ($W = S + L$); never overflows', 'Cannot reference phrases older than $S$ characters'],
              ['Zero dictionary header overhead needed in compressed file', 'Strict $\\langle o, l, c \\rangle$ emits a literal $c$ even when unnecessary'],
              ['Self-overlapping matches compress long runs automatically', 'Fixed-width triples perform poorly without entropy coding'],
            ],
          },
        },
      ],
      inlineVisualId: 'vis-lz77',
    },
  },
  {
    id: '2023-q3a-or',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'List out application of Image Compression.',
    chapterId: 'ch-3',
    topicIds: ['t3-4'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Six Major Applications of Image Compression',
      sections: [
        {
          heading: 'Applications of Image Compression',
          paragraphs: [
            'Because raw digital images consume substantial memory and transmission bandwidth, image compression is essential across consumer, industrial, and scientific systems:',
          ],
          bullets: [
            'Web Graphics and Social Media: Formats like JPEG, PNG, GIF, and WebP drastically reduce webpage load times and server bandwidth.',
            'Medical Imaging (DICOM / PACS): Hospitals use lossless image compression (JPEG-LS, CALIC, lossless JPEG 2000) to store X-ray, CT, and MRI scans without diagnostic artifacts.',
            'Satellite and Space Remote Sensing: Spacecraft and Earth-observation satellites compress multispectral terrain photos (using CCSDS Rice or JPEG-LS) to maximize limited radio downlink capacity.',
            'Digital Photography and Mobile Devices: JPEG and HEIF allow smartphones and digital cameras to store thousands of high-resolution photos on flash memory.',
            'Document Archiving and Facsimile: Scanners and CCITT Group 3/4 fax systems use RLE/JBIG compression for invoices, banking checks, and legal records.',
            'Video Surveillance and Security: CCTV systems rely on intra-frame image compression to archive weeks of multi-camera footage efficiently.',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q3b-or',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Define ‘Dictionary’. Differentiate static and dynamic dictionary.',
    chapterId: 'ch-3',
    topicIds: ['t3-1'],
    tags: ['comparison', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Formal Definition + Static vs. Dynamic Comparison Table',
      sections: [
        {
          heading: '1. Definition of Dictionary',
          paragraphs: [
            'In dictionary-based data compression, a **Dictionary** is a structured table or collection of frequently occurring character strings (phrases) paired with compact numerical indices or codewords. Whenever a stored phrase appears in the input stream, the encoder replaces the entire substring with its shorter dictionary index, achieving compression without encoding each symbol separately.',
          ],
        },
        {
          heading: '2. Difference Between Static and Dynamic Dictionary',
          table: {
            headers: ['Property', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
            rows: [
              ['Creation Time', 'Built offline before compression begins', 'Built and updated dynamically during encoding/decoding'],
              ['Adaptability', 'Fixed; cannot learn new patterns in unfamiliar files', 'Adapts automatically to local patterns in any file'],
              ['Header Overhead', 'Zero if hardcoded; high overhead if transmitted per file', 'Zero transmission overhead (decoder builds identical table)'],
              ['Memory Growth', 'Fixed, constant table size', 'Grows dynamically; requires sliding window or reset policy'],
              ['Lookup Speed', 'Very fast read-only lookup', 'Slightly higher runtime cost for updating entries'],
              ['Examples', 'Diagram (Digram) coding, domain phrase tables', 'LZ77, LZ78, LZW, DEFLATE'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2023-q3c-or',
    year: 2023,
    questionNumber: 'Q.3',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain encoding and decoding technique use in LZ78. Use LZW to encode the following string: wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo',
    displayNote: 'In the 2023 PDF image, the slashed-b symbol (␢) denotes a blank/space character (from Khalid Sayood Example 5.4.2).',
    chapterId: 'ch-3',
    topicIds: ['t3-3'],
    tags: ['algorithm', 'calculation', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — LZ78 Encode/Decode Procedures + Complete 21-Step LZW Trace',
      sections: [
        {
          heading: '1. LZ78 Encoding Technique',
          paragraphs: [
            'LZ78 removes LZ77’s finite window limit by maintaining an explicit growing phrase dictionary initialized with entry `0 = ""` (empty string) and `next = 1`. Encoding proceeds as follows:',
          ],
          bullets: [
            '1. Starting at the current input position, scan forward to locate the longest prefix `w` already stored in the dictionary.',
            '2. Read the next unmatched symbol `c` immediately following `w`, emit the pair `(index(w), c)`, and insert the extended phrase `w + c` into the dictionary at `next++`.',
            '3. Advance past `w + c` and repeat until the input terminates.',
          ],
        },
        {
          heading: '2. LZ78 Decoding Technique',
          paragraphs: [
            'Because the decoder starts with the exact same empty dictionary (`0 = ""`, `next = 1`) and sees every `(idx, c)` pair in order, decoding is direct and has no edge cases:',
          ],
          bullets: [
            '1. Read the next transmitted pair `(idx, c)`.',
            '2. Look up `Dict[idx]`, concatenate `c` to form `phrase = Dict[idx] + c`, and output `phrase`.',
            '3. Insert `phrase` into the decoder’s dictionary at `next++` and continue until all pairs are decoded.',
          ],
        },
        {
          heading: '3. LZW Encoding of `wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo`',
          paragraphs: [
            'In LZW, the dictionary is preloaded with all individual alphabet symbols so only integer codes are emitted. Following Khalid Sayood’s initial dictionary (`␢` = blank space): `1: ␢`, `2: a`, `3: b`, `4: o`, `5: w`. At each step, when `w + c` is unseen, emit `Dict[w]`, insert `w + c` at `next++`, and reset `w = c`:',
          ],
          table: {
            headers: ['Step', 'Current `w`', 'Next `c`', 'Emitted Code', 'New Dict Entry'],
            rows: [
              ['1', '`w`', '`a`', '5 (`w`)', '`6: wa`'],
              ['2', '`a`', '`b`', '2 (`a`)', '`7: ab`'],
              ['3', '`b`', '`b`', '3 (`b`)', '`8: bb`'],
              ['4', '`b`', '`a`', '3 (`b`)', '`9: ba`'],
              ['5', '`a`', '`␢`', '2 (`a`)', '`10: a␢`'],
              ['6', '`␢`', '`w`', '1 (`␢`)', '`11: ␢w`'],
              ['7', '`wa`', '`b`', '6 (`wa`)', '`12: wab`'],
              ['8', '`bb`', '`a`', '8 (`bb`)', '`13: bba`'],
              ['9', '`a␢`', '`w`', '10 (`a␢`)', '`14: a␢w`'],
              ['10', '`wab`', '`b`', '12 (`wab`)', '`15: wabb`'],
              ['11', '`ba`', '`␢`', '9 (`ba`)', '`16: ba␢`'],
              ['12', '`␢w`', '`a`', '11 (`␢w`)', '`17: ␢wa`'],
              ['13', '`ab`', '`b`', '7 (`ab`)', '`18: abb`'],
              ['14', '`ba␢`', '`w`', '16 (`ba␢`)', '`19: ba␢w`'],
              ['15', '`w`', '`o`', '5 (`w`)', '`20: wo`'],
              ['16', '`o`', '`o`', '4 (`o`)', '`21: oo`'],
              ['17', '`o`', '`␢`', '4 (`o`)', '`22: o␢`'],
              ['18', '`␢w`', '`o`', '11 (`␢w`)', '`23: ␢wo`'],
              ['19', '`oo`', '`␢`', '21 (`oo`)', '`24: oo␢`'],
              ['20', '`␢wo`', '`o`', '23 (`␢wo`)', '`25: ␢woo`'],
              ['21', '`o`', 'EOF', '4 (`o`)', '—'],
            ],
          },
        },
        {
          heading: '4. Final Encoded Output',
          paragraphs: [
            '**Final Encoded Output** ($21$ codes for $35$ input characters): `5, 2, 3, 3, 2, 1, 6, 8, 10, 12, 9, 11, 7, 16, 5, 4, 4, 11, 21, 23, 4`.',
          ],
        },
      ],
      inlineVisualId: 'vis-lz78-lzw',
    },
  },
  {
    id: '2023-q4a',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Write short note on Old JPEG standard.',
    chapterId: 'ch-5',
    topicIds: ['t5-1'],
    tags: ['theory', 'diagram'],
    modelAnswer: {
      summaryBadge: '3 Marks — Predictive Principle, Causal Template, Modes 1–7 & Limitations',
      sections: [
        {
          heading: 'Old JPEG Lossless Standard',
          paragraphs: [
            'The **Old JPEG Lossless Standard** (ISO/IEC 10918-1 lossless mode) achieves exact bit-for-bit image reconstruction by replacing DCT and quantization with **spatial Differential Pulse Code Modulation (DPCM)** followed by entropy coding.',
          ],
          bullets: [
            'Prediction Modes: Each target pixel $X$ is predicted from three previously decoded causal neighbors—$A = W$ (left), $B = N$ (above), and $C = NW$ (top-left)—using one of seven active predictors (e.g., Mode 1: $A$, Mode 2: $B$, Mode 4: $A + B - C$, Mode 7: $(A + B) / 2$; Mode 0 is differential/no prediction).',
            'Residual Coding: The prediction residual $e = X - \\hat{X}$ is mapped to a magnitude bit-length category `SSSS`, Huffman-coded (or arithmetically coded), and followed by raw extra sign/value bits.',
            'Limitation: Because a single fixed linear predictor is chosen for the entire image without local edge adaptation, compression is modest (~2:1), motivating CALIC and JPEG-LS.',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q4b',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain working of JPEG-LS compression technique.',
    chapterId: 'ch-5',
    topicIds: ['t5-3'],
    tags: ['algorithm', 'diagram'],
    modelAnswer: {
      summaryBadge: '4 Marks — LOCO-I Architecture, MED Predictor, Contexts & Golomb–Rice Coding',
      sections: [
        {
          heading: '1. Overview and Causal Neighborhood',
          paragraphs: [
            '**JPEG-LS** (ISO/IEC 14495-1), built on HP’s **LOCO-I** algorithm, delivers lossless compression ratios nearly matching CALIC at very low computational complexity. For each target pixel $x$, it inspects four already-decoded causal neighbors: $a = W$ (left), $b = N$ (above), $c = NW$ (top-left), and $d = NE$ (top-right).',
          ],
        },
        {
          heading: '2. Four-Stage Working Procedure',
          bullets: [
            '1. Mode Selection (Run vs. Regular Mode): Computes local gradients $D_1 = d - b$, $D_2 = b - c$, and $D_3 = c - a$. If $D_1 = D_2 = D_3 = 0$ (flat constant patch), JPEG-LS enters Run Mode to run-length encode consecutive identical pixels; otherwise it runs Regular Mode.',
            '2. Median Edge Detection (MED) Predictor: Computes $\\hat{x} = \\min(a,b)$ if $c \\ge \\max(a,b)$, $\\max(a,b)$ if $c \\le \\min(a,b)$, and $a + b - c$ otherwise (equivalent to $\\text{median}(a, b, a+b-c)$), tracking edges automatically.',
            '3. Context Modeling & Bias Correction: Quantizes $(D_1, D_2, D_3)$ into $365$ symmetric contexts $Q$, adds adaptive context bias $C[Q]$ to refine $\\hat{x}$, and computes the prediction residual $\\varepsilon = x - \\hat{x}$.',
            '4. Adaptive Golomb–Rice Coding: Maps signed $\\varepsilon$ to non-negative integers and encodes them using division-free Golomb–Rice codes whose parameter $k$ adapts per context.',
          ],
        },
      ],
      inlineVisualId: 'vis-jpeg-ls',
    },
  },
  {
    id: '2023-q4c',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Explain Burrows-Wheeler Transform with example.',
    chapterId: 'ch-4',
    topicIds: ['t4-2'],
    tags: ['algorithm', 'example', 'diagram'],
    modelAnswer: {
      summaryBadge: '7 Marks — Theory, Forward & Inverse LF-Mapping Steps, Complete "BANANA" Trace',
      sections: [
        {
          heading: '1. Introduction and Purpose in Compression',
          paragraphs: [
            'The **Burrows–Wheeler Transform (BWT)** (Burrows & Wheeler, 1994) is a completely reversible block-sorting preprocessing transformation used in compressors such as `bzip2`. Although BWT does not compress data directly, it permutes a character block so identical characters gather into contiguous runs. Feeding BWT output into Move-to-Front (MTF) coding, Run-Length Encoding (RLE), and Huffman or Arithmetic coding achieves strong lossless compression.',
          ],
        },
        {
          heading: '2. Forward and Inverse BWT Procedures',
          bullets: [
            'Forward Step 1: Construct all $N$ cyclic left-rotations of the $N$-character input block $S$.',
            'Forward Step 2: Sort the $N$ rotation rows lexicographically (alphabetically).',
            'Forward Step 3: Output the pair $(L, I)$, where $L$ is the last column of the sorted matrix and $I$ is the row index of the original unrotated string $S$.',
            'Inverse Step 1: Sort the characters of $L$ alphabetically to reconstruct the first column $F$.',
            'Inverse Step 2 (LF Mapping): Pair the $k$-th occurrence of each character in $L$ with the $k$-th occurrence of that same character in $F$. Because `L[r]` immediately precedes `F[r]` in the original cyclic text, starting at row $r = I$ and stepping $N$ times reconstructs $S$ completely.',
          ],
        },
        {
          heading: '3. Worked Example: Forward BWT on `S = "BANANA"` ($N = 6$, 0-based)',
          table: {
            headers: ['Row Index', 'Cyclic Rotations', 'Lexicographically Sorted Rows', '`F` (First)', '`L` (Last)'],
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
            '**Forward BWT Output:** `L = "NNBAAA"`, Primary Index $I = 3$. Notice how identical characters (`NN` and `AAA`) are clustered consecutively!',
          ],
        },
        {
          heading: '4. Worked Inverse BWT Trace (Recovering `"BANANA"` from `("NNBAAA", I = 3)`)',
          paragraphs: [
            'Sort $L =$ `NNBAAA` alphabetically to recover $F =$ `AAABNN`. Match $k$-th occurrences (`L` $\\to$ `F`): `L[0]=N1` $\\to$ `F[4]=N1`, `L[1]=N2` $\\to$ `F[5]=N2`, `L[2]=B1` $\\to$ `F[3]=B1`, `L[3]=A1` $\\to$ `F[0]=A1`, `L[4]=A2` $\\to$ `F[1]=A2`, `L[5]=A3` $\\to$ `F[2]=A3`.',
            'Tracing backward $6$ steps starting at row $I = 3$: `L[3] = A` (jump to row `0`) $\\to$ `L[0] = N` (jump to row `4`) $\\to$ `L[4] = A` (jump to row `1`) $\\to$ `L[1] = N` (jump to row `5`) $\\to$ `L[5] = A` (jump to row `2`) $\\to$ `L[2] = B`. Reading the collected sequence `[A, N, A, N, A, B]` in reverse yields `BANANA` exactly.',
          ],
        },
      ],
      inlineVisualId: 'vis-bwt',
    },
  },
  {
    id: '2023-q4a-or',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Explain Prediction with Partial Match (PPM) algorithm with escape symbol.',
    chapterId: 'ch-4',
    topicIds: ['t4-1'],
    tags: ['algorithm', 'theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Context Prediction Mechanism + Role of Escape Symbol',
      sections: [
        {
          heading: 'PPM Algorithm and Escape Symbol',
          paragraphs: [
            '**Prediction with Partial Match (PPM)** is an adaptive statistical text compression algorithm that estimates the probability of the next incoming symbol using the longest matching context of up to $O_{\\max}$ preceding symbols and passes those probabilities to an Arithmetic coder.',
          ],
          bullets: [
            'Escape Symbol (`Esc`): Every active context table reserves probability mass for an `Esc` pseudo-symbol representing unseen transitions. Whenever the target symbol $x$ has not yet appeared in the current order-$k$ context, PPM arithmetically encodes `Esc` and drops down to the shorter order-$(k-1)$ context.',
            'Order $-1$ Guarantee: If $x$ is unseen down through order $0$, an escape reaches the static uniform order $-1$ alphabet table, ensuring every possible symbol can always be encoded.',
            'Exclusion Principle: Symbols already present in the failed higher-order context are excluded from lower-order denominators after an escape, boosting the probability of $x$.',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q4b-or',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Explain Move-To-Front Coding(MTF).',
    chapterId: 'ch-4',
    topicIds: ['t4-3'],
    tags: ['algorithm', 'example'],
    modelAnswer: {
      summaryBadge: '4 Marks — Definition, Encode/Decode Steps, Worked Example & Pipeline Role',
      sections: [
        {
          heading: '1. Definition and Purpose',
          paragraphs: [
            '**Move-to-Front (MTF) Coding** is an adaptive list-based transformation that maintains an ordered list $L$ of all alphabet symbols. For each incoming symbol, it outputs the symbol’s current 0-based position index in $L$ and immediately moves that symbol to index `0` (the front of the list). By converting consecutive symbol repeats into runs of `0`s and tiny integers, MTF makes locally bursty outputs—especially BWT blocks—highly compressible via RLE and Huffman or Arithmetic coding.',
          ],
        },
        {
          heading: '2. Encoding & Decoding Steps and Example',
          bullets: [
            'Encoding: Initialize ordered list $L$. For each input symbol $x$, emit its index $i$ in $L$, remove $x$, and insert it at index `0`.',
            'Decoding: Initialize the identical list $L$. For each received index $i$, output `x = L[i]` and move $x$ to index `0`.',
            'Worked Example (`L = [A, B, N]`, input `"NNBAAA"`): `N` $\\to$ `2` (`[N,A,B]`), `N` $\\to$ `0` (`[N,A,B]`), `B` $\\to$ `2` (`[B,N,A]`), `A` $\\to$ `2` (`[A,B,N]`), `A` $\\to$ `0`, `A` $\\to$ `0`. Output = `[2, 0, 2, 2, 0, 0]`.',
          ],
        },
      ],
      inlineVisualId: 'vis-mtf',
    },
  },
  {
    id: '2023-q4c-or',
    year: 2023,
    questionNumber: 'Q.4',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Describe CALIC with example.',
    chapterId: 'ch-5',
    topicIds: ['t5-2'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Modes, 7-Neighbor GAP Rules, Context Feedback & Worked Example',
      sections: [
        {
          heading: '1. Introduction and Operating Modes',
          paragraphs: [
            '**CALIC (Context-Based Adaptive Lossless Image Coding)** (Wu & Memon, 1997) is an adaptive lossless image codec that tunes both its spatial predictor and its error probability model to local edges and textures. It operates in two modes:',
          ],
          bullets: [
            'Binary Mode: Used automatically when the local causal neighborhood contains at most $2$ distinct gray intensities (typical in text, charts, or flat graphics). Pixels are coded directly conditioned on surrounding patterns.',
            'Continuous-Tone Mode: Used when $> 2$ distinct levels appear locally, executing four stages: GAP Prediction, Context Bias Cancellation, Residual Sign Flipping, and Adaptive Arithmetic Coding.',
          ],
        },
        {
          heading: '2. Stage 1 — Gradient-Adjusted Predictor (GAP) & 7-Neighbor Stencil',
          paragraphs: [
            'To predict target pixel $X$, GAP examines seven already-decoded causal neighbors (`W, WW, N, NN, NW, NE, NNE` — arranged as shown in the interactive stencil below) and computes horizontal and vertical intensity variations:',
          ],
          latexLines: [
            'd_h = |W - WW| + |N - NW| + |NE - N|, \\qquad d_v = |W - NW| + |N - NN| + |NE - NNE|',
          ],
          bullets: [
            'Sharp Edge Branches: If $d_v - d_h > 80$ (sharp horizontal edge), predict $\\hat{I}_{\\text{GAP}} = W$; if $d_v - d_h < -80$ (sharp vertical edge), predict $\\hat{I}_{\\text{GAP}} = N$.',
            'Baseline Smooth Estimate: Otherwise compute $\\hat{x} = (W + N)/2 + (NE - NW)/4$, and blend smoothly with $W$ or $N$ at moderate ($\\pm 32$: $(\\hat{x}+W)/2$ or $(\\hat{x}+N)/2$) and weak ($\\pm 8$: $(3\\hat{x}+W)/4$ or $(3\\hat{x}+N)/4$) thresholds; keep $\\hat{x}$ when $|d_v - d_h| \\le 8$.',
          ],
        },
        {
          heading: '3. Stages 2–4 — Context Feedback, Error Energy & Arithmetic Coding',
          bullets: [
            'Context Bias Refinement: Forms an 8-bit binary texture vector comparing local pixels against $\\hat{I}_{\\text{GAP}}$ paired with quantized error energy $\\Delta = d_h + d_v + 2|e_w|$ to select context $C$. Adding running context mean error $\\bar{e}(C)$ yields refined prediction $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
            'Residual Coding: Computes $e = I - \\tilde{I}$, applies conditional sign flipping when expected bias is negative, and encodes $e$ using an Arithmetic coder conditioned on $8$ error-energy contexts.',
          ],
        },
        {
          heading: '4. Worked Numerical Example',
          paragraphs: [
            '**Given:** Causal neighborhood `W = 120, WW = 118, N = 20, NN = 22, NW = 21, NE = 20, NNE = 21` (a bright row sitting directly below a dark upper region).',
            '**Calculation:** $d_h = |120 - 118| + |20 - 21| + |20 - 20| = 2 + 1 + 0 = 3$; $d_v = |120 - 21| + |20 - 22| + |20 - 21| = 99 + 2 + 1 = 102$. Thus $d_v - d_h = 102 - 3 = 99$.',
            '**Final Answer:** Since $99 > 80$, GAP detects a sharp horizontal edge and selects $\\hat{I}_{\\text{GAP}} = W = 120$, accurately tracking the horizontal boundary without blurring across the dark upper row.',
          ],
        },
      ],
      inlineVisualId: 'vis-calic',
    },
  },
  {
    id: '2023-q5a',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: '(a)',
    isOr: false,
    marks: 3,
    questionText: 'Describe need of Quantization. List out types of quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-2'],
    tags: ['theory'],
    modelAnswer: {
      summaryBadge: '3 Marks — Need for Quantization + Complete Classification',
      sections: [
        {
          heading: '1. Need for Quantization',
          paragraphs: [
            'Continuous analog signals (such as audio voltages, speech, and camera sensor intensities) can take infinitely many real values, whereas digital computers store only finite binary numbers. **Quantization** solves this by mapping continuous amplitudes onto a finite discrete set of reconstruction levels representable in $R$ bits per sample. At the same time, it serves as the primary lossy compression mechanism—achieving large bit-rate savings by discarding fine amplitude variations imperceptible to human eyes or ears.',
          ],
        },
        {
          heading: '2. Types of Quantization',
          bullets: [
            'Scalar Quantization (quantizes one sample at a time): (a) Uniform Quantization (Midtread & Midrise), (b) Non-Uniform Quantization (pdf-optimized Lloyd–Max & Companded $\\mu$-law/A-law), (c) Adaptive Quantization (Forward & Backward Adaptive), and (d) Entropy-Coded Quantization.',
            'Vector Quantization (VQ): Jointly maps $k$-dimensional blocks/vectors of samples to nearest codevectors in a trained codebook (including Tree-Structured and Structured VQ).',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q5b',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: '(b)',
    isOr: false,
    marks: 4,
    questionText: 'Explain Forward Adaptive and Backward Adaptive.',
    chapterId: 'ch-6',
    topicIds: ['t6-3'],
    tags: ['comparison', 'diagram'],
    modelAnswer: {
      summaryBadge: '4 Marks — Working Principles, Block Diagrams & Comparison Table',
      sections: [
        {
          heading: '1. Forward vs. Backward Adaptive Quantization',
          paragraphs: [
            'Because real speech and audio waveforms vary widely in amplitude over time, **Adaptive Quantization** dynamically scales step size $\\Delta_n$ to prevent overload clipping during loud bursts and granular noise during quiet passages. As illustrated in the block diagrams below, adaptation operates in two ways:',
          ],
          bullets: [
            'Forward Adaptive Quantization (AQ-F): The encoder buffers a block of upcoming unquantized input samples, estimates the block’s variance to select an optimal step size $\\Delta$, quantizes the block, and transmits $\\Delta$ explicitly as side information to the decoder.',
            'Backward Adaptive Quantization (AQ-B): Both encoder and decoder independently update $\\Delta_n$ strictly from previously quantized codeword indices (for instance via the Jayant rule $\\Delta_n = M(|l_{n-1}|) \\cdot \\Delta_{n-1}$), requiring zero side information and zero buffering delay.',
          ],
        },
        {
          heading: '2. Comparison Table',
          table: {
            headers: ['Parameter', 'Forward Adaptive (AQ-F)', 'Backward Adaptive (AQ-B)'],
            rows: [
              ['Adaptation Source', 'Unquantized future input block', 'Past quantized output indices'],
              ['Side Information', 'Required (transmits $\\Delta$ per block)', 'None required'],
              ['Delay / Latency', 'Block buffering delay', 'Zero delay (real-time sample-by-sample)'],
              ['Channel Error Impact', 'Isolated within each block', 'Sensitive (bit errors desynchronize $\\Delta_n$)'],
              ['Accuracy', 'Optimal variance fit per block', 'Slight lag during abrupt jumps'],
            ],
          },
        },
      ],
      inlineVisualId: 'vis-adaptive-quantizer',
    },
  },
  {
    id: '2023-q5c',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: '(c)',
    isOr: false,
    marks: 7,
    questionText: 'Explain Vector Quantization. Write down the procedure of Vector Quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-5'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Definition, Voronoi Theory, Step-by-Step Procedure & Rate Example',
      sections: [
        {
          heading: '1. Introduction and Definition',
          paragraphs: [
            '**Vector Quantization (VQ)** is a lossy compression technique that groups $k$ consecutive source samples (or image pixels) into a $k$-dimensional vector $\\mathbf{X} \\in \\mathbb{R}^k$ and maps $\\mathbf{X}$ to the closest matching representative **codevector** $\\mathbf{Y}_i$ inside a finite shared **codebook** $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$. Instead of sending $k$ individual sample values, the encoder transmits only the compact $\\lceil \\log_2 N \\rceil$-bit codebook index $i$.',
            'Each codevector $\\mathbf{Y}_i$ partitions vector space into a convex **Voronoi region** $V_i$ containing all input vectors closer to $\\mathbf{Y}_i$ than to any other entry, exploiting sample correlation and achieving lower distortion than scalar quantization.',
          ],
        },
        {
          heading: '2. Step-by-Step Procedure of Vector Quantization',
          bullets: [
            'Step 1 — Codebook Generation (Offline Training): Collect representative training vectors and apply a clustering algorithm such as Linde–Buzo–Gray (LBG) to construct an optimal $N$-entry codebook $\\mathcal{C}$. Store identical copies of $\\mathcal{C}$ at both encoder and decoder.',
            'Step 2 — Blocking / Vector Formation: Group consecutive samples from the input signal or image (such as $4 \\times 4$ pixel patches) into $k$-dimensional input vectors $\\mathbf{X} = (x_1, x_2, \\dots, x_k)$.',
            'Step 3 — Nearest-Neighbor Search (Encoder): Measure squared Euclidean distance $d(\\mathbf{X}, \\mathbf{Y}_i) = \\sum_{j=1}^k (x_j - y_{i,j})^2$ against codebook vectors and select the winning index $i^* = \\arg\\min_i d(\\mathbf{X}, \\mathbf{Y}_i)$.',
            'Step 4 — Transmission / Storage: Output only the $\\lceil \\log_2 N \\rceil$-bit binary index $i^*$ over the channel.',
            'Step 5 — Codebook Lookup (Decoder): Receive index $i^*$ and perform an $O(1)$ array lookup $\\hat{\\mathbf{X}} = \\mathcal{C}[i^*]$ to reconstruct the $k$-sample block.',
          ],
        },
        {
          heading: '3. Worked Rate Example and Conclusion',
          paragraphs: [
            'Suppose an $8$-bit grayscale image is divided into $4 \\times 4$ blocks ($k = 16$ pixels per vector) and encoded with an $N = 256$ entry codebook ($\\log_2 256 = 8$ bits per index). The resulting bit rate is $R = (\\log_2 N) / k = 8 / 16 = 0.5\\text{ bits/pixel}$—a $16:1$ compression ratio! Vector quantization naturally enables fractional bit rates and ultra-fast table-lookup decoding.',
          ],
        },
      ],
      inlineVisualId: 'vis-vq-vs-sq',
    },
  },
  {
    id: '2023-q5a-or',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: 'OR (a)',
    isOr: true,
    marks: 3,
    questionText: 'Differentiate Uniform Quantization with Non-Uniform Quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-2'],
    tags: ['comparison'],
    modelAnswer: {
      summaryBadge: '3 Marks — Brief Definitions + 5-Point Technical Comparison Table',
      sections: [
        {
          heading: 'Uniform vs. Non-Uniform Quantization',
          paragraphs: [
            'Scalar quantizers differ in how quantization intervals are spaced across the input amplitude range:',
          ],
          table: {
            headers: ['Parameter', 'Uniform Quantization', 'Non-Uniform Quantization'],
            rows: [
              ['Step Size ($\\Delta$)', 'Equal width across all interior decision intervals', 'Variable: narrow in high-density regions, wide at peaks'],
              ['Ideal Input PDF', 'Uniformly distributed signals', 'Peaked/skewed signals (speech, Laplacian image residuals)'],
              ['Small-Signal SNR', 'Poor SNR when signal amplitudes are small', 'Maintains uniformly high SNR across quiet & loud levels'],
              ['Common Designs', 'Midtread (includes `0`) and Midrise (no `0` level)', 'pdf-optimized (Lloyd–Max) and Companded ($\\mu$-law / A-law)'],
              ['Hardware Complexity', 'Simplest (uniform division and rounding)', 'Higher (lookup table or nonlinear compressor/expander)'],
            ],
          },
        },
      ],
    },
  },
  {
    id: '2023-q5b-or',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: 'OR (b)',
    isOr: true,
    marks: 4,
    questionText: 'Discuss advantages of Vector Quantization over Scalar Quantization.',
    chapterId: 'ch-6',
    topicIds: ['t6-5'],
    tags: ['comparison', 'theory'],
    modelAnswer: {
      summaryBadge: '4 Marks — Four Fundamental Advantages Explained in Complete Detail',
      sections: [
        {
          heading: 'Advantages of Vector Quantization (VQ) Over Scalar Quantization (SQ)',
          paragraphs: [
            'Rate-distortion theory proves that quantizing $k$-dimensional blocks of samples jointly always outperforms quantizing individual scalar samples separately. Vector quantization offers four major advantages:',
          ],
          bullets: [
            '1. Exploits Intra-Vector Correlation: Real multimedia samples (such as neighboring pixels or speech samples) are strongly correlated and cluster tightly in $k$-dimensional space. Scalar quantizers waste many grid cells in empty off-diagonal regions, whereas VQ places codevectors strictly where actual data clusters.',
            '2. Space-Filling Advantage (Superior Cell Geometry): Even for completely independent samples, scalar quantization produces rigid hyper-rectangular cells, whereas VQ creates flexible polygonal Voronoi cells (closer to spheres), yielding lower Mean Squared Error for a given cell volume.',
            '3. Fractional Bit Rates Naturally: Fixed-rate scalar quantization requires at least $1$ bit/sample ($M \\ge 2$). In VQ, using dimension $k$ and codebook size $N$ achieves bit rate $R = (\\log_2 N) / k$, allowing rates below $1$ bit/sample easily (e.g., $k=16, N=256 \\implies 0.5\\text{ bpp}$).',
            '4. Ultra-Fast Table-Lookup Decoding: Decoding requires only a single $O(1)$ array lookup `Codebook[index]`, making VQ well suited for broadcast, embedded, and low-power receivers.',
          ],
        },
      ],
    },
  },
  {
    id: '2023-q5c-or',
    year: 2023,
    questionNumber: 'Q.5',
    subQuestion: 'OR (c)',
    isOr: true,
    marks: 7,
    questionText: 'Explain Linde-Buzo-Gray Algorithm in detail.',
    chapterId: 'ch-6',
    topicIds: ['t6-6'],
    tags: ['algorithm', 'diagram', 'example'],
    modelAnswer: {
      summaryBadge: '7 Marks — Theory, Optimality Equations, Splitting Algorithm & Worked 2D Trace',
      sections: [
        {
          heading: '1. Introduction and Optimality Conditions',
          paragraphs: [
            'The **Linde–Buzo–Gray (LBG) Algorithm** (1980), also called the Generalized Lloyd Algorithm, is an iterative clustering method used to design an optimal Vector Quantization codebook directly from a training dataset when the source’s analytical probability density is unknown. It enforces two necessary optimality conditions:',
          ],
          bullets: [
            'Nearest-Neighbor Condition: Given fixed codevectors, each training vector $\\mathbf{X}_m$ is assigned to the Voronoi cluster $V_i$ of its closest codevector minimizing $\\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2$.',
            'Centroid Condition: Given fixed clusters, each optimal codevector equals the arithmetic mean (centroid) of all training vectors inside its cluster:',
          ],
          latexLines: [
            '\\mathbf{Y}_i^{(t+1)} = \\frac{1}{|V_i^{(t)}|} \\sum_{\\mathbf{X} \\in V_i^{(t)}} \\mathbf{X}, \\qquad \\text{Stop when } \\frac{D^{(t-1)} - D^{(t)}}{D^{(t)}} < \\varepsilon',
          ],
        },
        {
          heading: '2. Step-by-Step LBG Algorithm with Codebook Splitting',
          bullets: [
            '1. Initialize ($N_{\\text{cur}} = 1$): Compute the global centroid $\\mathbf{Y}_1 = \\frac{1}{M}\\sum_{m=1}^M \\mathbf{X}_m$ of the entire training set.',
            '2. Split: Double the codebook size ($1 \\to 2 \\to 4 \\dots$) by replacing each vector $\\mathbf{Y}_i$ with two slightly perturbed vectors $\\mathbf{Y}_i(1 - \\epsilon)$ and $\\mathbf{Y}_i(1 + \\epsilon)$, avoiding empty dead clusters.',
            '3. Voronoi Partition: Assign every training vector $\\mathbf{X}_m$ to its nearest codevector $\\mathbf{Y}_i^{(t)}$.',
            '4. Evaluate Distortion & Update: Compute average distortion $D^{(t)}$. While $(D^{(t-1)} - D^{(t)})/D^{(t)} \\ge \\varepsilon$, update each $\\mathbf{Y}_i$ to its cluster centroid and repeat Step 3.',
            '5. Repeat from Step 2 until target codebook size $N$ is reached.',
          ],
        },
        {
          heading: '3. Worked Numerical Example ($N = 2$)',
          paragraphs: [
            '**Given:** 2-D training points $\\{(1,1), (1,2), (5,4), (6,5)\\}$, perturbation $\\epsilon = 0.1$.',
            '**Calculation:** (1) Global centroid $\\mathbf{Y}_0 = \\frac{1}{4}(1+1+5+6,\\ 1+2+4+5) = (3.25,\\ 3.0)$. (2) Split into $\\mathbf{Y}_1 = 0.9(3.25, 3.0) = (2.925, 2.7)$ and $\\mathbf{Y}_2 = 1.1(3.25, 3.0) = (3.575, 3.3)$. (3) Nearest-neighbor assigns $\\{(1,1), (1,2)\\}$ to $V_1$ and $\\{(5,4), (6,5)\\}$ to $V_2$ (initial per-component distortion $D^{(0)} = 2.7603$). (4) Centroid update yields $\\mathbf{Y}_1^{\\text{new}} = (1.0, 1.5)$ and $\\mathbf{Y}_2^{\\text{new}} = (5.5, 4.5)$, dropping distortion to $D^{(1)} = 0.1875$. Repeating Step 3 keeps assignments identical ($\\Delta D = 0$), so LBG converges cleanly.',
          ],
        },
      ],
      inlineVisualId: 'vis-lbg',
    },
  },
];
