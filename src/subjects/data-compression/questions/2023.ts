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
      summaryBadge: '3 Marks — Concise Definition + 5-Point Comparison Table',
      sections: [
        {
          heading: 'Definitions',
          bullets: [
            '**Lossless Compression:** Compresses data by removing statistical redundancy so that decompression recovers the **exact bit-for-bit original** ($X = \\hat{X}$).',
            '**Lossy Compression:** Achieves higher compression by permanently discarding perceptually less important details, producing a close approximation ($\\hat{X} \\approx X$).',
          ],
        },
        {
          heading: 'Key Differences',
          table: {
            headers: ['Basis', 'Lossless Compression', 'Lossy Compression'],
            rows: [
              ['Information Loss', 'Zero loss; completely reversible', 'Some information permanently discarded; irreversible'],
              ['Compression Ratio', 'Moderate (typically 1.5:1 to 4:1)', 'High to very high (10:1 to 100:1+)'],
              ['Reconstruction Quality', 'Identical to original input', 'Approximate; measured via MSE / SNR / PSNR'],
              ['Applications', 'Text, source code, executables, medical DICOM', 'Photos (JPEG), audio (MP3/AAC), video (H.264)'],
              ['Techniques', 'Huffman, Arithmetic, LZ77, LZ78, LZW, BWT', 'Scalar/Vector Quantization, DCT JPEG, MPEG'],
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
      summaryBadge: '4 Marks — Definition, k-th Order Formulation, Example & Application',
      sections: [
        {
          heading: 'Definition',
          paragraphs: [
            'A **Markov Model** is a statistical source model used in data compression where the probability of the next symbol depends only on a finite window of $k$ immediately preceding symbols (called the **state** or **context**), rather than the entire past history.',
          ],
          latexLines: [
            'P(x_n \\mid x_{n-1}, x_{n-2}, \\dots, x_1) = P(x_n \\mid x_{n-1}, \\dots, x_{n-k})',
          ],
        },
        {
          heading: 'Key Properties & Types',
          bullets: [
            '**First-Order Markov Model ($k=1$):** Next symbol depends only on the single preceding symbol $x_{n-1}$. For an alphabet of size $M$, there are $M$ states and transition probabilities $P(a_j \\mid a_i)$.',
            '**$k$-th Order Markov Model:** Captures longer correlations (e.g., `"qu"` predicting `"i/e"` in English), using up to $M^k$ states.',
            '**Why Effective:** Conditioning on context reduces conditional entropy ($H(X_n \\mid X_{n-1}) \\le H(X_n)$), enabling tighter Huffman or Arithmetic codes per state.',
          ],
        },
        {
          heading: 'Example (Binary Facsimile Pixels)',
          paragraphs: [
            'In a black-and-white scanned document, pixels appear in long White ($W$) or Black ($B$) runs: $P(W \\mid W) = 0.95$, $P(B \\mid W) = 0.05$, $P(B \\mid B) = 0.80$, $P(W \\mid B) = 0.20$. Using a 2-state Markov model reduces entropy significantly compared to treating pixels as independent.',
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
      summaryBadge: '7 Marks — Intro, Algorithm, Worked Tree Example, Min-Variance Definition & Conclusion',
      sections: [
        {
          heading: '1. Introduction & Definition',
          paragraphs: [
            '**Huffman Coding** (David A. Huffman, 1952) is an optimal, greedy, variable-length **prefix-free** entropy coding technique that assigns shorter binary codewords to high-probability symbols and longer codewords to low-probability symbols.',
            '**Minimum Variance Huffman Code:** When ties occur between a newly merged composite node and existing nodes of equal probability, placing the **newly merged node as high as possible** in the ordered list produces a Huffman tree with the exact same minimum average length $\\bar{L}$ but the **smallest variance $\\sigma^2$ in codeword lengths**, preventing sudden bit-rate spikes.',
          ],
        },
        {
          heading: '2. Huffman Tree Construction Algorithm',
          bullets: [
            'List all source symbols in descending order of probabilities.',
            'Select the **two nodes with the smallest probabilities** and merge them into a new parent node whose probability equals their sum.',
            'Assign branch label `0` to one edge (e.g., upper/left) and `1` to the other edge (lower/right).',
            'Reinsert the merged node into the sorted list (for Minimum Variance, place it **above** any equal-probability nodes).',
            'Repeat merging until a single root node with probability $1.0$ remains. Read each symbol’s codeword from root to leaf.',
          ],
        },
        {
          heading: '3. Worked Example',
          paragraphs: [
            'Consider source $S = \\{a_1, a_2, a_3, a_4, a_5\\}$ with probabilities $P = \\{0.40, 0.20, 0.20, 0.10, 0.10\\}$:',
          ],
          bullets: [
            'Step 1: Merge $a_4(0.10)$ & $a_5(0.10) \\to N_1(0.20)$.',
            'Step 2 (Minimum Variance Tie-Break at $0.20$): Place $N_1(0.20)$ **above** $a_2(0.20)$ and $a_3(0.20)$, so merge $a_2(0.20)$ & $a_3(0.20) \\to N_2(0.40)$.',
            'Step 3: Remaining weights are $a_1(0.40)$, $N_2(0.40)$, and $N_1(0.20)$. Merge the two smallest ($N_1(0.20)$ and $a_1(0.40)$) $\\to N_3(0.60)$, then merge $N_2(0.40)$ & $N_3(0.60) \\to 1.00$.',
            'Final Min-Variance Codes: $a_1: \\text{`10`}$ (2), $a_2: \\text{`00`}$ (2), $a_3: \\text{`01`}$ (2), $a_4: \\text{`110`}$ (3), $a_5: \\text{`111`}$ (3).',
            'Average length $\\bar{L} = 0.4(2)+0.2(2)+0.2(2)+0.1(3)+0.1(3) = 2.20$ bits/symbol (Entropy $H = 2.122$ bits/symbol, efficiency $= 96.5\\%$). Notice lengths are tightly clustered in $\\{2, 3\\}$ rather than $\\{1, 2, 3, 4, 4\\}$!',
          ],
        },
        {
          heading: '4. Conclusion',
          paragraphs: [
            'Huffman coding guarantees $H(S) \\le \\bar{L} < H(S) + 1$, is instantaneously decodable (prefix-free), and minimum-variance tie-breaking ensures smooth codeword lengths ideal for fixed-rate communication buffers.',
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
          bullets: [
            '**Text & General File Compression:** Used in **DEFLATE** (`ZIP`, `gzip`), UNIX `pack`/`compact`, and **bzip2** (final entropy stage after BWT + MTF).',
            '**Lossless Image & Document Compression:** Used in **PNG** (via DEFLATE), **Old JPEG Lossless** (coding prediction residuals), and **CCITT Group 3/4 Fax** (Modified Huffman for run lengths).',
            '**Lossy Image Compression:** **Baseline JPEG** uses Huffman tables to encode quantized DC differences and AC `(run-length, size)` tokens.',
            '**Audio Compression:** **MP3** (MPEG-1 Layer III) and **AAC** use multiple static Huffman codebooks to compress quantized MDCT spectral coefficients.',
            '**Network & Web Formats:** HTTP compression (`gzip`), PDF stream encoding (`FlateDecode`), and archive installers.',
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
      summaryBadge: '4 Marks — Comprehensive 7-Point Comparison Table',
      sections: [
        {
          heading: 'Huffman Coding vs. Arithmetic Coding',
          table: {
            headers: ['Feature', 'Huffman Coding', 'Arithmetic Coding'],
            rows: [
              ['Coding Approach', 'Assigns a distinct integer-length binary codeword to each individual symbol', 'Maps the entire message into a single fractional subinterval / tag in $[0, 1)$'],
              ['Minimum Code Length', 'At least $1$ bit per symbol (inefficient when one symbol has $P \\approx 0.9$)', 'Can assign fractional bits per symbol ($<1$ bit/symbol without blocking)'],
              ['Entropy Bound', '$H(S) \\le \\bar{L} < H(S) + 1$', '$H(S) \\le \\bar{L} < H(S) + 2/N$ (approaches entropy closely)'],
              ['Model & Coder Coupling', 'Tightly coupled: changing probabilities requires rebuilding or updating tree', 'Cleanly separated: probabilities can adapt on every symbol effortlessly'],
              ['Speed & Implementation', 'Faster; simple lookup tables', 'Slightly slower; requires interval scaling / arithmetic ops'],
              ['Termination', 'Self-delimiting per codeword', 'Needs explicit message length or an EOF symbol'],
              ['Standards', 'ZIP, PNG, Baseline JPEG, MP3/AAC', 'JPEG2000 (MQ), H.264/HEVC (CABAC), PPM, JBIG'],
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
      summaryBadge: '7 Marks — Definition, CDF Setup, Step-by-Step Encoding + Tag Decoding',
      sections: [
        {
          heading: '1. Definition & Initial Subintervals',
          paragraphs: [
            '**Arithmetic Coding** is an entropy coding technique that encodes an entire sequence of source symbols into a single real-number fraction (**Tag**) inside a progressively narrowed subinterval of $[0, 1)$, achieving bit rates arbitrarily close to Shannon entropy.',
            'Given $P(A)=0.5$, $P(B)=0.3$, $P(C)=0.2$, cumulative base intervals are: **$A: [0.0, 0.5)$**, **$B: [0.5, 0.8)$**, **$C: [0.8, 1.0)$**.',
          ],
        },
        {
          heading: '2. Encoding "BACBA" ($l^{(n)} = l + r \\cdot F_{k-1},\\ u^{(n)} = l + r \\cdot F_k$)',
          table: {
            headers: ['Step', 'Symbol', 'Range $r = u - l$', 'New Lower $l$', 'New Upper $u$', 'Interval $[l, u)$'],
            rows: [
              ['0', 'Init', '1.0', '0.0', '1.0', '$[0.0,\\ 1.0)$'],
              ['1', '`B` $[0.5, 0.8)$', '1.0', '$0 + 1(0.5) = 0.5$', '$0 + 1(0.8) = 0.8$', '$[0.5,\\ 0.8)$'],
              ['2', '`A` $[0.0, 0.5)$', '0.3', '$0.5 + 0.3(0) = 0.5$', '$0.5 + 0.3(0.5) = 0.65$', '$[0.5,\\ 0.65)$'],
              ['3', '`C` $[0.8, 1.0)$', '0.15', '$0.5 + 0.15(0.8) = 0.62$', '$0.5 + 0.15(1.0) = 0.65$', '$[0.62,\\ 0.65)$'],
              ['4', '`B` $[0.5, 0.8)$', '0.03', '$0.62 + 0.03(0.5) = 0.635$', '$0.62 + 0.03(0.8) = 0.644$', '$[0.635,\\ 0.644)$'],
              ['5', '`A` $[0.0, 0.5)$', '0.009', '$0.635 + 0.009(0) = 0.635$', '$0.635 + 0.009(0.5) = 0.6395$', '$[0.635,\\ 0.6395)$'],
            ],
          },
          paragraphs: [
            '**Transmitted Tag (Midpoint):** $T = \\frac{0.635 + 0.6395}{2} = \\mathbf{0.63725}$.',
          ],
        },
        {
          heading: '3. Decoding Tag $T = 0.63725$ (5 Symbols)',
          table: {
            headers: ['Step', 'Current $[l, u)$', 'Scaled $T^* = (T - l)/(u - l)$', 'Matched Interval', 'Decoded Symbol'],
            rows: [
              ['1', '$[0.0, 1.0)$', '$0.63725$', '$[0.5, 0.8)$', '`B`'],
              ['2', '$[0.5, 0.8)$', '$(0.63725 - 0.5)/0.3 = 0.4575$', '$[0.0, 0.5)$', '`A`'],
              ['3', '$[0.5, 0.65)$', '$(0.63725 - 0.5)/0.15 = 0.915$', '$[0.8, 1.0)$', '`C`'],
              ['4', '$[0.62, 0.65)$', '$(0.63725 - 0.62)/0.03 = 0.575$', '$[0.5, 0.8)$', '`B`'],
              ['5', '$[0.635, 0.644)$', '$(0.63725 - 0.635)/0.009 = 0.25$', '$[0.0, 0.5)$', '`A`'],
            ],
          },
          paragraphs: [
            '**Conclusion:** The decoded sequence matches **`BACBA`** exactly.',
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
      summaryBadge: '7 Marks — Definition, Truncated Binary Rules & Full Calculation Table',
      sections: [
        {
          heading: '1. Definition & Theory',
          paragraphs: [
            '**Golomb Code** (Solomon Golomb, 1966) is a parameterized variable-length prefix-free code optimal for non-negative integers ($n \\ge 0$) following a geometric probability distribution. Given parameter $m > 0$, each integer $n$ is split into two components:',
          ],
          bullets: [
            '**Quotient:** $q = \\lfloor n / m \\rfloor$, coded in **unary** ($q$ `1`s followed by `0`, Sayood convention).',
            '**Remainder:** $r = n \\bmod m$, coded in **truncated binary** using $c = \\lceil \\log_2 m \\rceil$ and threshold $t = 2^c - m$: if $r < t$, emit $(c-1)$-bit binary of $r$; if $r \\ge t$, emit $c$-bit binary of $(r + t)$.',
          ],
        },
        {
          heading: '2. Parameters for $m = 9$',
          bullets: [
            '$c = \\lceil \\log_2 9 \\rceil = 4$, and threshold $t = 2^4 - 9 = 16 - 9 = 7$.',
            'Remainders $r \\in \\{0,1,2,3,4,5,6\\}$ use **3-bit** binary `bin(r)`; remainders $r \\in \\{7, 8\\}$ use **4-bit** binary `bin(r + 7)`.',
          ],
        },
        {
          heading: '3. Golomb Codes for $n = 8, 9, 10, 11, 12, 13$ ($m = 9$)',
          table: {
            headers: ['$n$', '$q = \\lfloor n/9 \\rfloor$', 'Unary ($q$ `1`s + `0`)', '$r = n \\bmod 9$', 'Remainder Rule', 'Truncated Binary', 'Final Golomb Code'],
            rows: [
              ['8', '0', '`0`', '8', '$8 \\ge 7 \\implies \\text{4-bit bin}(8+7=15)$', '`1111`', '`01111`'],
              ['9', '1', '`10`', '0', '$0 < 7 \\implies \\text{3-bit bin}(0)$', '`000`', '`10000`'],
              ['10', '1', '`10`', '1', '$1 < 7 \\implies \\text{3-bit bin}(1)$', '`001`', '`10001`'],
              ['11', '1', '`10`', '2', '$2 < 7 \\implies \\text{3-bit bin}(2)$', '`010`', '`10010`'],
              ['12', '1', '`10`', '3', '$3 < 7 \\implies \\text{3-bit bin}(3)$', '`011`', '`10011`'],
              ['13', '1', '`10`', '4', '$4 < 7 \\implies \\text{3-bit bin}(4)$', '`100`', '`10100`'],
            ],
          },
        },
        {
          heading: '4. Conclusion',
          paragraphs: [
            'All generated codewords (`01111` through `10100`) satisfy the prefix-free property and decode unambiguously without delimiters.',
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
      summaryBadge: '3 Marks — 6 Clear Real-World Application Areas',
      sections: [
        {
          heading: 'Applications of Dictionary Coding',
          bullets: [
            '**General-Purpose File Archivers:** `ZIP`, `gzip`, `7-Zip` (DEFLATE/LZ77), and UNIX `compress` (LZW).',
            '**Lossless Image Formats:** **GIF** and **TIFF** use LZW; **PNG** uses DEFLATE (LZ77 + Huffman).',
            '**Document Formats:** **PDF** uses `FlateDecode` (LZ77) and `LZWDecode` streams for text and graphics.',
            '**Web & Network Compression:** HTTP/HTTPS content compression (`gzip`, `Brotli`), SSH/TLS compressed streams.',
            '**Modem & Hardware Data Links:** ITU-T **V.42bis** standard uses LZW in hardware dial-up/serial modems.',
            '**Executable & Database Compression:** Software installers, firmware images, and columnar text storage.',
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
      summaryBadge: '4 Marks — Definition, Working Steps & Worked Example',
      sections: [
        {
          heading: 'Definition & Working Principle',
          paragraphs: [
            '**Diagram (Digram) Coding** is a **static dictionary** compression technique in which the dictionary stores all single characters of the alphabet plus the most frequent two-character pairs (**digrams**), all indexed by fixed-length $k$-bit codes.',
          ],
          bullets: [
            'Encoder reads two symbols $(x_i, x_{i+1})$ from the input.',
            'If the pair `x_i x_{i+1}` exists in the static dictionary, it emits the pair’s $k$-bit index and advances by **2 characters**.',
            'Otherwise, it emits the $k$-bit index for single character $x_i$ and advances by **1 character**.',
          ],
        },
        {
          heading: 'Worked Example',
          paragraphs: [
            'Suppose alphabet $= \\{a, b, c, d, r\\}$ and 3-bit static dictionary is: `000:a, 001:b, 010:c, 011:d, 100:r, 101:ab, 110:ac, 111:ad`.',
            'Encode **`abracadabra`** (11 chars $\\times 3 = 33$ bits uncoded):',
          ],
          bullets: [
            '`ab` (match) $\\to$ `101`; `r` (miss `ra`) $\\to$ `100`; `ac` (match) $\\to$ `110`; `ad` (match) $\\to$ `111`; `ab` (match) $\\to$ `101`; `r` (miss `ra`) $\\to$ `100`; `a` $\\to$ `000`.',
            'Output uses $7 \\times 3 = 21$ bits instead of $33$ bits ($36.4\\%$ space saving).',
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
    tags: ['algorithm', 'diagram', 'theory'],
    modelAnswer: {
      summaryBadge: '7 Marks — Architecture, Algorithm, Window-Size Justification, Pros/Cons',
      sections: [
        {
          heading: '1. Introduction & Sliding Window Concept',
          paragraphs: [
            '**LZ77** (Lempel–Ziv 1977) is an adaptive dictionary algorithm that maintains a sliding window $W = S + L$ partitioned into a **Search Buffer** ($S$, previously seen symbols acting as the implicit dictionary) and a **Lookahead Buffer** ($L$, upcoming symbols to encode).',
          ],
        },
        {
          heading: '2. LZ77 Algorithm Steps',
          bullets: [
            'Find the longest match in the Search Buffer starting at backward offset $o$ for the prefix of the Lookahead Buffer of length $l$ (matching may overlap from Search Buffer into Lookahead Buffer for periodic runs).',
            'Emit the 3-tuple $\\langle o, l, c \\rangle$, where $c$ is the first unmatched symbol after the $l$ characters (if no match exists, emit $\\langle 0, 0, c \\rangle$).',
            'Slide the entire window forward by $l + 1$ characters and repeat until the input terminates.',
            '**Decoding:** If $o > 0$, copy $l$ characters starting at `cursor - o` one by one, then append $c$.',
          ],
        },
        {
          heading: '3. Justification: How Window Size Affects LZ77 Performance',
          bullets: [
            '**Too Small Search Buffer ($S$):** Repeated phrases older than $S$ characters fall out of the window before they can be referenced, hurting compression ratio.',
            '**Too Large Search Buffer ($S$):** Finds slightly more distant matches, **but** increases search time drastically and enlarges the offset bit-width ($\\lceil \\log_2 S \\rceil$ bits per token), which can actually *worsen* bit rate on short matches!',
            '**Lookahead Buffer ($L$):** Increasing $L$ captures longer repeats, but increases length field width ($\\lceil \\log_2 L \\rceil$ bits). Hence a balanced window (e.g., $32\\text{ KB}$ in DEFLATE) is crucial.',
          ],
        },
        {
          heading: '4. Advantages & Disadvantages of LZ77',
          table: {
            headers: ['Advantages', 'Disadvantages'],
            rows: [
              ['Extremely fast, lightweight decoding (simple memory copy)', 'Slow encoding due to longest-match searching across $S$'],
              ['Fixed, bounded memory footprint (never overflows)', 'Cannot match patterns spaced farther apart than $S$'],
              ['Zero explicit dictionary overhead in file header', 'Fixed $\\langle o,l,c\\rangle$ emits a literal $c$ even when unnecessary'],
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
      summaryBadge: '3 Marks — 6 Core Domain Applications of Image Compression',
      sections: [
        {
          heading: 'Applications of Image Compression',
          bullets: [
            '**Web Publishing & Social Media:** JPEG, PNG, GIF, and WebP accelerate page loading and cut CDN bandwidth.',
            '**Medical Imaging (PACS / DICOM):** Lossless compression (JPEG-LS, CALIC, JPEG2000 lossless) archives X-ray, MRI, and CT scans safely.',
            '**Satellite & Space Telemetry:** Remote-sensing spacecraft use Rice/JPEG-LS to transmit high-resolution terrain imagery over limited RF links.',
            '**Digital Photography & Smartphones:** JPEG and HEIF allow thousands of photos to fit on camera flash storage.',
            '**Document Scanning & Facsimile:** CCITT Group 3/4 and JBIG compress scanned invoices, checks, and faxes.',
            '**CCTV & Video Surveillance:** Intra-frame image compression enables multi-week storage on NVR drives.',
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
      summaryBadge: '4 Marks — Formal Definition + Static vs. Dynamic Table',
      sections: [
        {
          heading: 'Definition of Dictionary',
          paragraphs: [
            'In dictionary-based compression, a **Dictionary** is a structured table or list of frequently occurring character strings (phrases) paired with compact numerical indices/codewords. During encoding, whenever a stored phrase appears in the input, it is replaced by its shorter index.',
          ],
        },
        {
          heading: 'Static vs. Dynamic Dictionary',
          table: {
            headers: ['Property', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
            rows: [
              ['Construction', 'Pre-built offline prior to encoding', 'Built dynamically from seen input on the fly'],
              ['Adaptability', 'Fixed; fails on unfamiliar patterns/languages', 'Automatically adapts to any file type'],
              ['Transmission Overhead', 'May require sending dictionary with file', 'No dictionary sent (decoder builds identical table)'],
              ['Best Use Case', 'Known domain text (e.g., Digram coding)', 'General files (LZ77, LZ78, LZW)'],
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
      summaryBadge: '7 Marks — LZ78 Encode/Decode Procedure + Complete 21-Step LZW Trace',
      sections: [
        {
          heading: '1. LZ78 Encoding & Decoding Technique',
          bullets: [
            '**LZ78 Encoding:** Starts with an empty dictionary (`0 = ""`). Reads the longest prefix $w$ already in the dictionary plus the next mismatch character $c$, emits pair `(index(w), c)`, and inserts `w + c` as the next dictionary index.',
            '**LZ78 Decoding:** Reads each `(idx, c)`, looks up `Dict[idx]`, outputs `phrase = Dict[idx] + c`, and inserts `phrase` into the decoder’s dictionary at the next index.',
          ],
        },
        {
          heading: '2. LZW Encoding of `wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo`',
          paragraphs: [
            'Following Khalid Sayood’s standard initial dictionary for this alphabet (`␢` = blank space): **`1: ␢`, `2: a`, `3: b`, `4: o`, `5: w`**.',
          ],
          table: {
            headers: ['Step', 'Current `w`', 'Next `c`', 'Emit Code', 'New Dict Entry'],
            rows: [
              ['1', '`w`', '`a`', '**5** (`w`)', '`6: wa`'],
              ['2', '`a`', '`b`', '**2** (`a`)', '`7: ab`'],
              ['3', '`b`', '`b`', '**3** (`b`)', '`8: bb`'],
              ['4', '`b`', '`a`', '**3** (`b`)', '`9: ba`'],
              ['5', '`a`', '`␢`', '**2** (`a`)', '`10: a␢`'],
              ['6', '`␢`', '`w`', '**1** (`␢`)', '`11: ␢w`'],
              ['7', '`wa`', '`b`', '**6** (`wa`)', '`12: wab`'],
              ['8', '`bb`', '`a`', '**8** (`bb`)', '`13: bba`'],
              ['9', '`a␢`', '`w`', '**10** (`a␢`)', '`14: a␢w`'],
              ['10', '`wab`', '`b`', '**12** (`wab`)', '`15: wabb`'],
              ['11', '`ba`', '`␢`', '**9** (`ba`)', '`16: ba␢`'],
              ['12', '`␢w`', '`a`', '**11** (`␢w`)', '`17: ␢wa`'],
              ['13', '`ab`', '`b`', '**7** (`ab`)', '`18: abb`'],
              ['14', '`ba␢`', '`w`', '**16** (`ba␢`)', '`19: ba␢w`'],
              ['15', '`w`', '`o`', '**5** (`w`)', '`20: wo`'],
              ['16', '`o`', '`o`', '**4** (`o`)', '`21: oo`'],
              ['17', '`o`', '`␢`', '**4** (`o`)', '`22: o␢`'],
              ['18', '`␢w`', '`o`', '**11** (`␢w`)', '`23: ␢wo`'],
              ['19', '`oo`', '`␢`', '**21** (`oo`)', '`24: oo␢`'],
              ['20', '`␢wo`', '`o`', '**23** (`␢wo`)', '`25: ␢woo`'],
              ['21', '`o`', 'EOF', '**4** (`o`)', '—'],
            ],
          },
        },
        {
          heading: '3. Final Encoded Output',
          paragraphs: [
            '**Final Encoded LZW Sequence (21 codes):** `5, 2, 3, 3, 2, 1, 6, 8, 10, 12, 9, 11, 7, 16, 5, 4, 4, 11, 21, 23, 4` (compressing 35 input characters down to 21 indices!).',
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
      summaryBadge: '3 Marks — Overview + Predictor Modes 1–7 + Limitations',
      sections: [
        {
          heading: 'Old JPEG Lossless Standard',
          paragraphs: [
            'The **Old JPEG Lossless Standard** (ISO 10918-1 lossless mode) compresses continuous-tone images without loss using **spatial predictive coding (DPCM)** rather than DCT.',
          ],
          bullets: [
            '**Prediction:** Each pixel $X$ is predicted from already-decoded causal neighbors $A=W$ (left), $B=N$ (above), and $C=NW$ (diagonal) using one of **7 predictors** (e.g., Mode 1: $A$, Mode 2: $B$, Mode 4: $A+B-C$, Mode 7: $(A+B)/2$).',
            '**Residual Entropy Coding:** The prediction error $e = X - \\hat{X}$ is grouped by magnitude category (`SSSS`) and encoded using Huffman or Arithmetic coding.',
            '**Limitation:** Uses a single fixed global predictor without local edge adaptation, yielding modest ~2:1 compression.',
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
      summaryBadge: '4 Marks — LOCO-I Architecture, MED Predictor, Context & Golomb-Rice',
      sections: [
        {
          heading: 'Working of JPEG-LS (LOCO-I Standard)',
          paragraphs: [
            '**JPEG-LS** achieves compression close to CALIC at very low computational complexity using four steps around neighbors $a(W), b(N), c(NW), d(NE)$:',
          ],
          bullets: [
            '**1. Mode Selection (Regular vs. Run Mode):** Computes gradients $D_1 = d-b$, $D_2 = b-c$, $D_3 = c-a$. If $D_1 = D_2 = D_3 = 0$ (flat constant patch), JPEG-LS enters **Run Mode** to run-length encode identical pixels; otherwise it uses **Regular Mode**.',
            '**2. Median Edge Detection (MED) Predictor:** Selects $\\hat{x} = \\min(a,b)$ if $c \\ge \\max(a,b)$, $\\max(a,b)$ if $c \\le \\min(a,b)$, else $a+b-c$.',
            '**3. Context Modeling & Bias Correction:** Quantizes $(D_1,D_2,D_3)$ into 365 contexts to cancel systematic prediction bias and computes residual $\\varepsilon = x - \\hat{x}$.',
            '**4. Golomb–Rice Coding:** Maps signed residual $\\varepsilon$ to non-negative integers and encodes them with adaptive **Golomb–Rice** codes.',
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
      summaryBadge: '7 Marks — Intro, Forward & Inverse BWT Steps, Complete "BANANA" Example',
      sections: [
        {
          heading: '1. Introduction & Purpose',
          paragraphs: [
            'The **Burrows–Wheeler Transform (BWT)** is a reversible block-sorting preprocessing algorithm (used in `bzip2`) that permutes a string block so identical characters cluster into long contiguous runs, making subsequent Move-to-Front (MTF) and entropy coding highly effective.',
          ],
        },
        {
          heading: '2. Forward & Inverse BWT Procedure',
          bullets: [
            '**Forward:** (1) Generate all $N$ cyclic rotations of input $S$; (2) Sort the $N$ rows lexicographically; (3) Output `(L, I)` where $L$ is the **last column** and $I$ is the row index of the original string $S$.',
            '**Inverse (LF Mapping):** Sort $L$ to get the **first column** $F$. Because the $k$-th occurrence of any symbol in $L$ corresponds to the $k$-th occurrence of the same symbol in $F$, and `L[r]` precedes `F[r]`, tracing from row $I$ recovers $S$ uniquely.',
          ],
        },
        {
          heading: '3. Worked Example: `S = "BANANA"` ($N = 6$)',
          table: {
            headers: ['Rotations of `BANANA`', 'Sorted Rows (Index)', 'First `F`', 'Last `L`'],
            rows: [
              ['`BANANA` (0)', '0: `ABANAN`', '`A`', '`N`'],
              ['`ANANAB` (1)', '1: `ANABAN`', '`A`', '`N`'],
              ['`NANABA` (2)', '2: `ANANAB`', '`A`', '`B`'],
              ['`ANABAN` (3)', '**3: `BANANA`** ($I=3$)', '`B`', '`A`'],
              ['`NABANA` (4)', '4: `NABANA`', '`N`', '`A`'],
              ['`ABANAN` (5)', '5: `NANABA`', '`N`', '`A`'],
            ],
          },
          paragraphs: [
            '**Forward Output:** `L = "NNBAAA"`, Primary Index $I = 3$ (0-based). Notice `N`s and `A`s grouped together! Tracing LF links from row `3` recovers `B-A-N-A-N-A`.',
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
      summaryBadge: '3 Marks — Adaptive Context Modeling + Escape Fallback Mechanism',
      sections: [
        {
          heading: 'PPM Algorithm & Role of Escape Symbol',
          paragraphs: [
            '**Prediction with Partial Match (PPM)** is an adaptive statistical text compressor that predicts the next symbol from the last $k$ seen characters (starting from max order $O_{\\max}$) and feeds those probabilities to an Arithmetic Coder.',
          ],
          bullets: [
            '**Escape Symbol (`Esc`):** When the incoming symbol $x$ has **never occurred** in the current order-$k$ context table, PPM emits a special **`Esc` symbol** and drops down to the shorter order-$(k-1)$ context.',
            'This fallback repeats down to order $0$ and finally order $-1$ (uniform alphabet) if necessary, cleanly solving the zero-frequency problem.',
            '**Exclusion Principle:** Any symbols already seen in skipped higher-order contexts are excluded at lower orders to boost $x$’s probability.',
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
      summaryBadge: '4 Marks — Definition, Encode/Decode Steps, Example & BWT Synergy',
      sections: [
        {
          heading: 'Move-to-Front (MTF) Coding',
          paragraphs: [
            '**MTF Coding** is a locally adaptive transform that maintains an ordered symbol list $L$, outputs each symbol’s **current list index**, and immediately moves that symbol to **index `0` (front)**.',
          ],
          bullets: [
            '**Purpose:** Turns repeated local runs (such as BWT output `"NNBAAA"`) into runs of `0`s and tiny integers ideal for RLE and Huffman/Arithmetic coding.',
            '**Example (`L = [A, B, N]`):** Encoding `"NNBAAA"` outputs: `N` $\\to$ **`2`** (`[N,A,B]`), `N` $\\to$ **`0`**, `B` $\\to$ **`2`** (`[B,N,A]`), `A` $\\to$ **`2`** (`[A,B,N]`), `A` $\\to$ **`0`**, `A` $\\to$ **`0`**. Output: `[2, 0, 2, 2, 0, 0]`.',
            '**Decoding:** Decoder maintains the exact same list, outputs `L[idx]`, and moves it to front `0` to recover the original block losslessly.',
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
      summaryBadge: '7 Marks — Modes, 7-Neighbor GAP Formulas, Context Feedback & Worked Example',
      sections: [
        {
          heading: '1. Introduction & Operating Modes',
          paragraphs: [
            '**CALIC (Context-Based Adaptive Lossless Image Coding)** adapts both prediction and context probability estimation to local image structure using two modes: **Binary Mode** (when $\\le 2$ distinct gray values exist locally) and **Continuous-Tone Mode** (4 stages: GAP prediction, context error feedback, error-energy quantization, and arithmetic coding).',
          ],
        },
        {
          heading: '2. Gradient-Adjusted Predictor (GAP) & 7 Neighbors',
          paragraphs: [
            'Uses 7 causal neighbors around $X$: `W, WW, N, NN, NW, NE, NNE` to compute horizontal and vertical gradients:',
          ],
          latexLines: [
            'd_h = |W - WW| + |N - NW| + |NE - N|, \\qquad d_v = |W - NW| + |N - NN| + |NE - NNE|',
          ],
          bullets: [
            'If $d_v - d_h > 80$ (sharp horizontal edge): $\\hat{I} = W$.',
            'If $d_v - d_h < -80$ (sharp vertical edge): $\\hat{I} = N$.',
            'Otherwise start at $\\hat{x} = (W+N)/2 + (NE-NW)/4$ and blend smoothly with $W$ or $N$ at thresholds $\\pm 32$ and $\\pm 8$.',
            '**Context Feedback:** Adds average context error bias $\\bar{e}(C)$ to form refined prediction $\\tilde{I} = \\hat{I} + \\bar{e}(C)$, then arithmetically encodes residual $e = I - \\tilde{I}$.',
          ],
        },
        {
          heading: '3. Worked Numerical Example',
          paragraphs: [
            'Given `W=120, WW=118, N=20, NN=22, NW=21, NE=20, NNE=21`: $d_h = |120-118|+|20-21|+|20-20| = 3$, $d_v = |120-21|+|20-22|+|20-21| = 102$. Since $d_v - d_h = 99 > 80$, GAP selects $\\hat{I} = W = 120$, cleanly tracking the horizontal boundary without blurring!',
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
      summaryBadge: '3 Marks — Purpose of Quantization + Classification List',
      sections: [
        {
          heading: 'Need for Quantization',
          bullets: [
            '**Infinite-to-Finite Mapping:** Analog signals have infinitely many real-valued amplitudes; quantization rounds them into a finite discrete set representable in $R$ bits.',
            '**High Lossy Compression:** Removing imperceptible amplitude precision dramatically lowers bit rate for images (JPEG DCT), audio (MP3), and video.',
          ],
        },
        {
          heading: 'Types of Quantization',
          bullets: [
            '**Scalar Quantization:** (1) Uniform (Midtread & Midrise), (2) Non-Uniform (pdf-optimized Lloyd–Max & Companded $\\mu$-law/A-law), (3) Adaptive (Forward & Backward), (4) Entropy-Coded Quantization.',
            '**Vector Quantization (VQ):** Jointly quantizes $k$-dimensional blocks/vectors using a trained codebook (e.g., LBG).',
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
      summaryBadge: '4 Marks — Working Principles + Side-by-Side Comparison',
      sections: [
        {
          heading: 'Adaptive Quantization Modes',
          bullets: [
            '**Forward Adaptive Quantization (AQ-F):** Encoder buffers a block of future input samples, estimates signal variance $\\sigma^2$ to set optimal step size $\\Delta$, quantizes the block, and sends $\\Delta$ as **side information** to the decoder.',
            '**Backward Adaptive Quantization (AQ-B):** Both encoder and decoder update $\\Delta_n$ dynamically from **previously quantized output indices** (e.g., Jayant rule $\\Delta_n = M(|l_{n-1}|)\\Delta_{n-1}$), needing **zero side information**.',
          ],
        },
        {
          heading: 'Key Differences',
          table: {
            headers: ['Property', 'Forward Adaptive (AQ-F)', 'Backward Adaptive (AQ-B)'],
            rows: [
              ['Side Information', 'Required (transmits $\\Delta$ per block)', 'None needed'],
              ['Latency / Delay', 'Buffering delay of 1 block', 'Zero delay (real-time sample-by-sample)'],
              ['Error Sensitivity', 'Resilient to isolated bit errors', 'Sensitive (bit errors desynchronize $\\Delta_n$)'],
              ['Accuracy', 'Optimal variance estimate for block', 'Slight lag on sudden signal jumps'],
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
      summaryBadge: '7 Marks — Definition, Codebook/Voronoi Theory, Full Procedure & Rate Example',
      sections: [
        {
          heading: '1. Definition & Working Principle',
          paragraphs: [
            '**Vector Quantization (VQ)** is a lossy compression technique that groups $k$ consecutive source samples into a $k$-dimensional vector $\\mathbf{X} \\in \\mathbb{R}^k$ and maps $\\mathbf{X}$ to the nearest representative **codevector** $\\mathbf{Y}_i$ inside a shared **codebook** $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$, transmitting only the $\\lceil \\log_2 N \\rceil$-bit index $i$.',
          ],
        },
        {
          heading: '2. Step-by-Step Procedure of Vector Quantization',
          bullets: [
            '**Step 1 — Codebook Generation (Training):** Use training vectors and a clustering algorithm (like **LBG**) to design an optimal $N$-entry codebook $\\mathcal{C}$, stored identically at both encoder and decoder.',
            '**Step 2 — Vector Formation:** Partition incoming signal/image samples into $k$-dimensional blocks (e.g., $4\\times 4$ pixel patches $\\implies k = 16$).',
            '**Step 3 — Nearest-Neighbor Search (Encoder):** Compute Euclidean squared distortion $d(\\mathbf{X}, \\mathbf{Y}_i) = \\|\\mathbf{X} - \\mathbf{Y}_i\\|^2$ across all $\\mathbf{Y}_i \\in \\mathcal{C}$ and pick index $i^* = \\arg\\min_i d(\\mathbf{X}, \\mathbf{Y}_i)$.',
            '**Step 4 — Transmission:** Transmit only the compact binary index $i^*$ ($\\log_2 N$ bits).',
            '**Step 5 — Codebook Lookup (Decoder):** Look up $\\hat{\\mathbf{X}} = \\mathcal{C}[i^*]$ directly in $O(1)$ time to reconstruct the block.',
          ],
        },
        {
          heading: '3. Example & Conclusion',
          paragraphs: [
            'Grouping $4\\times 4$ pixels ($k=16$) with an $N=256$ entry codebook ($8$-bit index) achieves a bit rate of $R = 8/16 = 0.5\\text{ bpp}$ ($16:1$ compression from $8\\text{ bpp}$). VQ exploits sample correlation and achieves fractional bit rates with fast table-lookup decoding.',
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
      summaryBadge: '3 Marks — 5-Row Technical Comparison Table',
      sections: [
        {
          heading: 'Uniform vs. Non-Uniform Quantization',
          table: {
            headers: ['Parameter', 'Uniform Quantization', 'Non-Uniform Quantization'],
            rows: [
              ['Step Size ($\\Delta$)', 'Equal width across all intervals', 'Variable: smaller near dense/low values, wider at peaks'],
              ['Target Sources', 'Uniformly distributed inputs', 'Skewed sources (speech, Laplacian image residuals)'],
              ['Small-Signal SNR', 'Poor SNR for quiet amplitudes', 'Uniformly good SNR across loud & quiet signals'],
              ['Design Types', 'Midtread or Midrise quantizers', 'Lloyd–Max (pdf-optimized) & Companded ($\\mu$-law/A-law)'],
              ['Complexity', 'Lowest (simple uniform rounding)', 'Higher (lookup thresholds or non-linear compander)'],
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
      summaryBadge: '4 Marks — Four Fundamental Advantages Explained Clearly',
      sections: [
        {
          heading: 'Advantages of Vector Quantization (VQ) Over Scalar Quantization (SQ)',
          bullets: [
            '**1. Exploits Correlation Across Samples:** Real signals (adjacent pixels, speech samples) are strongly correlated. VQ concentrates codevectors along high-density clusters rather than wasting levels on empty rectangular corners.',
            '**2. Space-Filling Advantage (Better Cell Geometry):** Scalar quantizers can only form hyper-rectangles, whereas VQ creates optimal polygonal/spherical **Voronoi cells** yielding lower distortion even for independent data.',
            '**3. Achieves Fractional Bit Rates Naturally:** Fixed-rate SQ needs $\\ge 1$ bit/sample, whereas VQ with $k$-D blocks and $N$ codevectors achieves $(\\log_2 N)/k < 1$ bit/sample easily.',
            '**4. Ultra-Fast Decoder:** Decoding is a single $O(1)$ codebook array lookup—ideal for asymmetric broadcast and embedded playback.',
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
      summaryBadge: '7 Marks — Principles, Splitting + Iterative Equations, Algorithm & Example',
      sections: [
        {
          heading: '1. Introduction & Optimality Conditions',
          paragraphs: [
            'The **Linde–Buzo–Gray (LBG) algorithm** (1980) is an iterative clustering method that designs an optimal Vector Quantization codebook from a training set without requiring an analytical PDF. It enforces two conditions:',
          ],
          bullets: [
            '**Nearest-Neighbor Condition:** Each training vector $\\mathbf{X}_m$ belongs to Voronoi cell $V_i$ of its closest codevector $\\mathbf{Y}_i$.',
            '**Centroid Condition:** Each codevector $\\mathbf{Y}_i$ equals the mean (centroid) of all training vectors in $V_i$.',
          ],
        },
        {
          heading: '2. LBG Algorithm with Codebook Splitting',
          bullets: [
            '**Step 1:** Compute global centroid $\\mathbf{Y}_1$ of all training vectors ($N=1$).',
            '**Step 2 (Splitting):** Replace each $\\mathbf{Y}_i$ with $\\mathbf{Y}_i(1+\\epsilon)$ and $\\mathbf{Y}_i(1-\\epsilon)$ to double codebook size ($1 \\to 2 \\to 4 \\dots$).',
            '**Step 3 (Partition):** Assign every training vector $\\mathbf{X}_m$ to nearest $\\mathbf{Y}_i$ minimizing $\\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2$.',
            '**Step 4 (Distortion Check):** Compute average distortion $D^{(t)}$. If $(D^{(t-1)} - D^{(t)})/D^{(t)} \\ge \\varepsilon$, update each $\\mathbf{Y}_i = \\frac{1}{|V_i|}\\sum_{\\mathbf{X}\\in V_i}\\mathbf{X}$ and repeat Step 3.',
            '**Step 5:** Repeat splitting + refinement until desired codebook size $N$ is reached.',
          ],
        },
        {
          heading: '3. Worked Example',
          paragraphs: [
            'For 2D training points $\\{(1,1), (1,2), (5,4), (6,5)\\}$ ($N=2$): global centroid $\\mathbf{Y}_0 = (3.25, 3.0)$. Splitting with $\\epsilon=0.1$ yields $(2.925, 2.7)$ and $(3.575, 3.3)$. Nearest-neighbor assigns $\\{(1,1),(1,2)\\}$ and $\\{(5,4),(6,5)\\}$, whose centroids immediately converge to **$(1.0, 1.5)$** and **$(5.5, 4.5)$**.',
          ],
        },
      ],
      inlineVisualId: 'vis-lbg',
    },
  },
];
