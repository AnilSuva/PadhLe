import type { Topic } from '../../../types';

export const TOPICS_PART_1: Topic[] = [
  // =========================================================
  // CHAPTER 1: INTRODUCTION
  // =========================================================
  {
    id: 't1-1',
    chapterId: 'ch-1',
    code: '1.1',
    title: 'Compression Techniques, Need & Performance Measures',
    syllabusRef: 'Unit 1: Compression Techniques, Modeling and Coding',
    visualId: 'vis-compression-metrics',
    visualTitle: 'Lossless vs. Lossy Architecture & Compression Metrics Calculator',
    introduction: {
      whatItIs:
        'Data compression is the art and science of representing digital information using fewer bits than its original unencoded representation by removing statistical, spatial, or perceptual redundancy.',
      purpose:
        'It reduces storage space on disks/memory and decreases transmission bandwidth and time across communication networks without sacrificing required information fidelity.',
      whyInCompression:
        'Raw multimedia (images, audio, video) and large text files contain massive repetition and predictable patterns. Compression algorithms exploit these patterns and provide standard metrics (Compression Ratio, BPP, Saving %) to measure efficiency.',
      beginnerAnalogy:
        'Think of writing "See you tomorrow at 5 PM" as "CU tmrw @ 5" or vacuum-packing winter clothes before putting them in a suitcase: lossless compression folds them tightly so they unpack identically, whereas lossy compression trims off tiny invisible loose threads that nobody notices.',
    },
    definitions: [
      {
        term: 'Data Compression',
        definition:
          'The process of encoding information using fewer bits than the original representation by eliminating redundancy (lossless) or irrelevancy (lossy).',
        keywords: ['encoding', 'fewer bits', 'redundancy', 'irrelevancy'],
      },
      {
        term: 'Lossless Compression',
        definition:
          'A reversible compression technique in which the reconstructed data after decompression is bit-for-bit identical to the original input data ($X = \\hat{X}$).',
        keywords: ['reversible', 'bit-for-bit identical', 'zero information loss'],
      },
      {
        term: 'Lossy Compression',
        definition:
          'An irreversible compression technique that achieves higher compression ratios by permanently discarding perceptually less significant details, so the reconstructed data is an approximation ($\\hat{X} \\approx X$).',
        keywords: ['irreversible', 'higher compression ratio', 'approximation'],
      },
      {
        term: 'Compression Ratio (CR)',
        definition:
          'The ratio of the size of the uncompressed original data to the size of the compressed data: $CR = \\text{Original Size} / \\text{Compressed Size}$. (Some texts also define its reciprocal as compression factor/rate; always state the formula clearly in GTU exams.)',
        keywords: ['Original Size', 'Compressed Size', 'CR > 1'],
      },
    ],
    theory: [
      {
        heading: 'Need for Data Compression in Storage and Communication',
        bullets: [
          '**Bandwidth Efficiency:** Raw high-definition video or uncompressed audio exceeds typical network capacities; compression enables real-time streaming, VoIP, and mobile communications.',
          '**Reduced Transmission Latency:** Sending fewer bits over a fixed-rate channel directly cuts download/upload time and reduces network congestion and packet drops.',
          '**Storage Cost Reduction:** Compressing databases, archives, medical scans, and backups allows significantly more data to fit on physical media and cloud storage.',
          '**Lower Power & Cost:** Transmitting fewer bits on wireless/IoT devices reduces radio-on time and battery consumption.',
        ],
      },
      {
        heading: 'Measurements Used to Evaluate Compression Algorithms',
        bullets: [
          '**Compression Ratio ($CR$):** $\\frac{\\text{Uncompressed Size}}{\\text{Compressed Size}}$ (dimensionless; e.g., $4:1$ means 4 bytes become 1 byte).',
          '**Space Saving (Percentage Reduction):** $\\left(1 - \\frac{\\text{Compressed Size}}{\\text{Original Size}}\\right) \\times 100\\%$.',
          '**Average Codeword Length / Bit Rate ($R$ or $BPP$):** Bits per symbol or bits per pixel (bpp), $\\bar{L} = \\sum p_i l_i$.',
          '**Compression Speed & Memory Overhead:** Time and RAM needed for encoding and decoding (symmetry vs. asymmetry).',
          '**Distortion / Reconstruction Quality (Lossy only):** Mean Squared Error ($MSE$), Signal-to-Noise Ratio ($SNR$), Peak $SNR$ ($PSNR$), and perceptual Mean Opinion Score ($MOS$).',
        ],
      },
      {
        heading: 'Comparison: Lossless vs. Lossy Compression',
        table: {
          headers: ['Parameter', 'Lossless Compression', 'Lossy Compression'],
          rows: [
            ['Data Reconstruction', 'Exact bit-by-bit copy of original ($X = \\hat{X}$)', 'Close approximation ($\\hat{X} \\approx X$); some data lost'],
            ['Compression Ratio', 'Moderate (typically 1.5:1 to 4:1)', 'High to Very High (10:1 to 100:1+)'],
            ['Information Removed', 'Statistical / structural redundancy only', 'Redundancy + perceptual irrelevancy'],
            ['Reversibility', 'Completely reversible', 'Irreversible'],
            ['Algorithms', 'Huffman, Arithmetic, LZ77, LZ78, LZW, BWT, JPEG-LS', 'JPEG, MP3, AAC, MPEG/H.264, Scalar/Vector Quantization'],
            ['Typical Applications', 'Text, source code, executables, medical/legal archives', 'Photographs, streaming audio, movies, video calls'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Compression Ratio, Compression Factor & Space Saving',
        latex: 'CR = \\frac{N_{\\text{orig}}}{N_{\\text{comp}}}, \\qquad \\text{Space Saving (\\%)} = \\left(1 - \\frac{N_{\\text{comp}}}{N_{\\text{orig}}}\\right) \\times 100\\%',
        variables: [
          { symbol: 'N_{\\text{orig}}', meaning: 'Size of original uncompressed data (bits or bytes)' },
          { symbol: 'N_{\\text{comp}}', meaning: 'Size of compressed output (bits or bytes)' },
          { symbol: 'CR', meaning: 'Compression Ratio (values $> 1$ indicate effective compression)' },
        ],
        meaning:
          'Measures how compact the compressed representation is compared to the raw input.',
        example: {
          problem: 'An image of size $1024 \\times 1024$ pixels at 8 bits/pixel ($1\\text{ MB}$) is compressed to $256\\text{ KB}$. Compute $CR$ and Space Saving.',
          steps: [
            '$N_{\\text{orig}} = 1024\\text{ KB}$, $N_{\\text{comp}} = 256\\text{ KB}$.',
            '$CR = 1024 / 256 = 4$ (or $4:1$).',
            '$\\text{Space Saving} = (1 - 256/1024) \\times 100\\% = 75\\%$.',
          ],
          result: '$CR = 4:1$, Space Saving $= 75\\%$, Average rate $= 8 / 4 = 2\\text{ bpp}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Lossless removes redundancy (exact recovery); Lossy removes redundancy + irrelevancy (approximate recovery, higher CR).',
      'Always define both Compression Ratio ($N_{\\text{orig}}/N_{\\text{comp}}$) and Bit Rate (bits/symbol or bpp) in GTU 3-mark metric questions.',
      'For lossless compression, reconstruction error is strictly 0; for lossy, evaluate MSE and SNR/PSNR.',
    ],
  },
  {
    id: 't1-2',
    chapterId: 'ch-1',
    code: '1.2',
    title: 'Modeling and Coding',
    syllabusRef: 'Unit 1: Compression Techniques, Modeling and Coding',
    visualId: 'vis-modeling-coding',
    visualTitle: 'Two-Stage Compression Architecture (Modeling + Coding)',
    introduction: {
      whatItIs:
        'Almost every modern lossless compression algorithm splits the task into two cleanly separated stages: Modeling (estimating structure and probabilities) and Coding (turning those probabilities or predictions into compact bitstreams).',
      purpose:
        'Separating Modeling from Coding allows engineers to pair a domain-specific predictor/model (e.g., Markov model for text, pixel predictor for images) with a general optimal entropy coder (e.g., Huffman or Arithmetic coding).',
      whyInCompression:
        'A coder can never beat the entropy implied by the model. Improving the model lowers conditional uncertainty, while improving the coder approaches that entropy limit cleanly.',
      beginnerAnalogy:
        'Imagine a weather forecaster (the Model) predicting tomorrow’s rain probability, and a telegraph operator (the Coder) assigning short Morse signals to common outcomes and longer signals to rare outcomes.',
    },
    definitions: [
      {
        term: 'Data Modeling',
        definition:
          'The stage of compression that analyzes the source data to extract structural patterns, dependencies, or probability distributions used to predict future symbols.',
        keywords: ['extract patterns', 'probability distribution', 'prediction'],
      },
      {
        term: 'Coding (Entropy Coding)',
        definition:
          'The stage that maps symbols, residuals, or events—using the probabilities supplied by the model—into a compact binary representation (codewords or arithmetic tags).',
        keywords: ['binary representation', 'codewords', 'probabilities'],
      },
    ],
    theory: [
      {
        heading: 'How Modeling and Coding Work Together',
        bullets: [
          '**Stage 1 — Modeling:** Observes source symbols $x_1, x_2, \\dots, x_n$ and produces a probability estimate $P(x_i \\mid \\text{context})$ or a prediction error residual $e_i = x_i - \\hat{x}_i$.',
          '**Stage 2 — Coding:** Uses the model’s probability estimates to assign shorter bit sequences to high-probability events and longer bit sequences to rare events.',
          '**Symmetry at Decoder:** The decoder uses the exact reverse coder and an identical (or synchronized adaptive) model to recover the original data.',
        ],
      },
      {
        heading: 'Compare & Contrast: Modeling vs. Coding',
        table: {
          headers: ['Aspect', 'Modeling', 'Coding'],
          rows: [
            ['Primary Goal', 'Discover structure, correlations, and symbol probabilities', 'Assign shortest possible binary bit representations'],
            ['Input / Output', 'Raw data $\\rightarrow$ Probability table / Residuals / Contexts', 'Symbols + Probabilities $\\rightarrow$ Compressed bitstream'],
            ['Domain Dependence', 'Data-specific (text vs. image vs. audio models differ)', 'Generic / Domain-independent mathematical engines'],
            ['Effect on Compression', 'Reduces effective entropy by capturing context', 'Approaches the entropy bound set by the model'],
            ['Examples', 'Markov models, PPM context tables, JPEG-LS/CALIC predictors', 'Huffman coding, Arithmetic coding, Golomb/Rice coding'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Model-Guided Expected Code Length Bound',
        latex: 'H_{\\text{model}}(X) \\le \\bar{L} < H_{\\text{model}}(X) + 1',
        variables: [
          { symbol: 'H_{\\text{model}}(X)', meaning: 'Entropy computed using the model’s estimated probabilities' },
          { symbol: '\\bar{L}', meaning: 'Average bits per symbol produced by an optimal prefix coder (e.g., Huffman)' },
        ],
        meaning:
          'Even the best prefix coder cannot compress below the entropy defined by the model; better modeling reduces $H_{\\text{model}}(X)$ itself.',
      },
    ],
    quickRevisionNotes: [
      'Modeling = understanding/predicting data; Coding = generating optimal bits from probabilities.',
      'Better model lowers source entropy; better coder gets closer to that entropy.',
      'Arithmetic coding separates modeling and coding most cleanly because probabilities can change at every symbol without rebuilding trees.',
    ],
  },
  {
    id: 't1-3',
    chapterId: 'ch-1',
    code: '1.3',
    title: 'Entropy & Information Theory',
    syllabusRef: 'Unit 1: Mathematical Preliminaries for Lossless Compression',
    needsManualReview: true,
    reviewNote:
      'In GTU syllabus PDF, Unit 1 lists "Mathematical Preliminaries for Lossless Compression" (derived from Sayood Ch. 2, where Entropy & Conditional Entropy reside) and 2024 Q.4 OR(a) combines (i) SNR [Unit 6] and (ii) Conditional Entropy [Unit 1].',
    visualId: 'vis-entropy-calc',
    visualTitle: 'Interactive First-Order Entropy & Self-Information Analyzer',
    introduction: {
      whatItIs:
        'Entropy, introduced by Claude Shannon (1948), measures the average uncertainty or information content per symbol generated by a discrete information source.',
      purpose:
        'It establishes the fundamental theoretical lower bound on the average number of bits per symbol required for lossless data compression.',
      whyInCompression:
        'Without knowing a source’s entropy, we cannot know whether a compression algorithm is optimal or how much room for improvement remains. Conditional entropy further captures savings when symbols depend on prior context.',
      beginnerAnalogy:
        'If a coin is rigged to land Heads 99% of the time, knowing it landed Heads is unsurprising (low information). A fair coin (50/50) carries maximum surprise (1 bit of entropy per toss).',
    },
    definitions: [
      {
        term: 'Self-Information ($i(A)$)',
        definition:
          'The amount of information gained when an event $A$ with probability $P(A)$ occurs: $i(A) = \\log_2 \\frac{1}{P(A)} = -\\log_2 P(A)$ bits.',
        keywords: ['self-information', 'rare event', '-log2 P(A)', 'bits'],
      },
      {
        term: 'First-Order Entropy ($H(S)$)',
        definition:
          'The average self-information per symbol of a discrete memoryless source $S$ with symbol probabilities $P(a_i)$: $H(S) = -\\sum_{i=1}^{M} P(a_i) \\log_2 P(a_i)$ bits/symbol.',
        keywords: ['average information', 'uncertainty', 'lower bound', 'bits per symbol'],
      },
      {
        term: 'Conditional Entropy ($H(Y|X)$)',
        definition:
          'The remaining average uncertainty (entropy) about symbol $Y$ given that previous or related symbol $X$ is already known: $H(Y|X) = -\\sum_{x,y} P(x,y) \\log_2 P(y|x)$.',
        keywords: ['remaining uncertainty', 'given X', 'context dependence', 'H(Y|X) <= H(Y)'],
      },
    ],
    theory: [
      {
        heading: 'Key Properties of Shannon Entropy',
        bullets: [
          '**Non-negativity:** $H(S) \\ge 0$. Entropy is $0$ only when one symbol has probability $1$ (zero uncertainty).',
          '**Maximum Entropy:** For an alphabet of size $M$, $H(S) \\le \\log_2 M$, achieved when all $M$ symbols are equally likely ($P(a_i) = 1/M$).',
          '**Shannon’s Source Coding Theorem:** No lossless uniquely decodable code can achieve an average code length $\\bar{L} < H(S)$.',
          '**Conditioning Reduces Entropy:** $H(X_n \\mid X_{n-1}) \\le H(X_n)$, which justifies using Markov and context models.',
        ],
      },
    ],
    formulas: [
      {
        name: 'First-Order Entropy',
        latex: 'H(S) = -\\sum_{i=1}^{M} p_i \\log_2 p_i = \\sum_{i=1}^{M} p_i \\log_2 \\left(\\frac{1}{p_i}\\right)',
        variables: [
          { symbol: 'M', meaning: 'Number of distinct symbols in the source alphabet' },
          { symbol: 'p_i', meaning: 'Probability of occurrence of symbol $a_i$ (with $0 \\log_2 0 = 0$)' },
          { symbol: 'H(S)', meaning: 'First-order entropy in bits/symbol' },
        ],
        meaning:
          'Gives the minimum average bits per symbol achievable when symbols are coded independently.',
        example: {
          problem: 'Calculate the first-order entropy of `"1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10"` (GTU Winter 2024 Q.1(b)).',
          steps: [
            'Total symbols $N = 16$.',
            'Frequencies: `1`(1), `2`(2), `3`(2), `4`(2), `5`(2), `6`(1), `7`(1), `8`(2), `9`(2), `10`(1).',
            '6 symbols have $p = 2/16 = 1/8$ ($-\\log_2(1/8) = 3$); 4 symbols have $p = 1/16$ ($-\\log_2(1/16) = 4$).',
            '$H = 6 \\times \\frac{2}{16} \\times 3 + 4 \\times \\frac{1}{16} \\times 4 = \\frac{36}{16} + \\frac{16}{16} = \\frac{52}{16} = 3.25$ bits/symbol.',
          ],
          result: '$H = 3.25$ bits/symbol.',
        },
      },
      {
        name: 'Conditional Entropy',
        latex: 'H(Y \\mid X) = -\\sum_{x \\in \\mathcal{X}} \\sum_{y \\in \\mathcal{Y}} P(x, y) \\log_2 P(y \\mid x)',
        variables: [
          { symbol: 'P(x,y)', meaning: 'Joint probability of observing $x$ followed by $y$' },
          { symbol: 'P(y \\mid x)', meaning: 'Conditional probability of $y$ given $x$' },
        ],
        meaning:
          'Quantifies how many bits are still required per symbol after knowing the context $x$.',
      },
    ],
    quickRevisionNotes: [
      'Always take log base 2 to express entropy in bits/symbol: $\\log_2 x = \\frac{\\ln x}{\\ln 2}$.',
      'Remember $H(Y|X) \\le H(Y)$: context can never increase average uncertainty.',
      'For 2024 Q.1(b), count frequencies carefully: 16 tokens total, $H = 3.25$ bits/symbol.',
    ],
  },
  {
    id: 't1-4',
    chapterId: 'ch-1',
    code: '1.4',
    title: 'Data Modeling: Physical, Probability & Markov Models',
    syllabusRef: 'Unit 1: Mathematical Preliminaries – Physical, Probability & Markov Models',
    visualId: 'vis-markov-model',
    visualTitle: 'Interactive Markov & Source Modeling Visualizer',
    introduction: {
      whatItIs:
        'Source models formalize how data is generated so a compression encoder can compute accurate probabilities or predictions for incoming symbols.',
      purpose:
        'Different data types behave differently: some follow physical laws (speech vocal tract), some behave like independent draws (probability model), and others depend strongly on recent history (Markov models).',
      whyInCompression:
        'Assuming symbols are independent misses huge correlations (e.g., `u` almost always follows `q` in English, or adjacent pixels in an image share nearly identical brightness). Markov models exploit this sequential correlation.',
      beginnerAnalogy:
        'If you read the letters `"th"`, you immediately expect `"e"` or `"a"` next—not `"z"`. A Probability Model just counts how common every letter is overall, whereas a Markov Model looks at the last few letters to predict the next one.',
    },
    definitions: [
      {
        term: 'Physical Model',
        definition:
          'A model built from knowledge of the physical process generating the data (for example, speech synthesis vocal-tract equations or document scanner physics).',
        keywords: ['physical process', 'domain physics', 'generation mechanism'],
      },
      {
        term: 'Probability Model',
        definition:
          'The simplest statistical model (zero-order / i.i.d.) that treats each source output as independent and characterizes the source solely by individual symbol probabilities $P(a_i)$.',
        keywords: ['independent', 'symbol probabilities', 'zero-order'],
      },
      {
        term: 'Markov Model (k-th Order)',
        definition:
          'A stochastic state model in which the probability of the next symbol depends only on the preceding $k$ symbols (the current state/context) and not on earlier history: $P(x_n \\mid x_{n-1}, \\dots, x_1) = P(x_n \\mid x_{n-1}, \\dots, x_{n-k})$.',
        keywords: ['preceding k symbols', 'state transition', 'conditional probability'],
      },
    ],
    theory: [
      {
        heading: 'Types of Models Used in Data Compression',
        bullets: [
          '**1. Physical Models:** Use physics of the source (e.g., linear predictive speech model simulating vocal tract resonances). Effective when physical structure is well understood, though often combined with statistical models.',
          '**2. Probability Models (Memoryless / Zero-Order):** Assume independent and identically distributed (i.i.d.) symbols. Easy to build via simple frequency histograms; yields first-order entropy $H = -\\sum p_i \\log_2 p_i$.',
          '**3. Markov Models:** Model inter-symbol dependence. In a **1st-order Markov model**, state $S_i$ represents the previous symbol $x_{n-1}$; transition probability $P(x_n \\mid x_{n-1})$ drives compression.',
          '**4. Composite Source Model:** Models data that switches between multiple distinct regimes (e.g., mixed text, whitespace, and graphics in a scanned document) using a switch controlling multiple sub-sources.',
        ],
      },
      {
        heading: 'Why Markov Models Excel in Image & Text Compression',
        bullets: [
          'In binary fax images (black/white pixels), long runs of white or black occur: $P(W\\mid W) \\gg P(B\\mid W)$ and $P(B\\mid B) \\gg P(W\\mid B)$.',
          'Using separate Huffman/arithmetic tables per Markov state drastically lowers average bits/pixel compared to a single zero-order probability table.',
          'Trade-off: A $k$-th order Markov model over alphabet size $M$ requires $M^k$ states—higher $k$ gives sharper predictions but suffers from sparse statistics (context dilution).',
        ],
      },
    ],
    formulas: [
      {
        name: 'First-Order Markov Chain Entropy',
        latex: 'H_{\\text{Markov}} = \\sum_{i=1}^{M} P(S_i) H(X \\mid S_i) = -\\sum_{i=1}^{M} P(S_i) \\sum_{j=1}^{M} P(a_j \\mid S_i) \\log_2 P(a_j \\mid S_i)',
        variables: [
          { symbol: 'S_i', meaning: 'Current state (previous symbol or context)' },
          { symbol: 'P(S_i)', meaning: 'Stationary probability of being in state $S_i$' },
          { symbol: 'P(a_j \\mid S_i)', meaning: 'Transition probability of emitting $a_j$ from state $S_i$' },
        ],
        meaning:
          'Weighted average of conditional entropies across all Markov states; always $\\le$ the zero-order entropy $H(X)$.',
        example: {
          problem: 'Binary image with $P(W)=0.8, P(B)=0.2$, where $P(W\\mid W)=0.95, P(B\\mid W)=0.05$ and $P(B\\mid B)=0.8, P(W\\mid B)=0.2$. Compare zero-order vs. 1st-order Markov entropy.',
          steps: [
            'Zero-order: $H_0 = -0.8\\log_2(0.8) - 0.2\\log_2(0.2) = 0.722$ bits/pixel.',
            '$H(X\\mid W) = -0.95\\log_2(0.95) - 0.05\\log_2(0.05) = 0.286$ bits.',
            '$H(X\\mid B) = -0.8\\log_2(0.8) - 0.2\\log_2(0.2) = 0.722$ bits.',
            '$H_{\\text{Markov}} = 0.8(0.286) + 0.2(0.722) = 0.373$ bits/pixel (nearly half of $H_0$!).',
          ],
          result: '$H_{\\text{Markov}} = 0.373\\text{ bpp} < H_0 = 0.722\\text{ bpp}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Physical Model = domain physics; Probability Model = independent symbols; Markov Model = depends on past $k$ symbols.',
      '1st-order Markov property: $P(x_n | x_{n-1}, x_{n-2}, \\dots) = P(x_n | x_{n-1})$.',
      'Always include a small 2-state (W/B) Markov transition diagram in GTU 4-mark & 7-mark modeling answers.',
    ],
  },
  {
    id: 't1-5',
    chapterId: 'ch-1',
    code: '1.5',
    title: 'Uniquely Decodable Codes (UDC) & Prefix Codes',
    syllabusRef: 'Unit 1: Mathematical Preliminaries – Uniquely Decodable Codes, Prefix codes',
    visualId: 'vis-udc-prefix',
    visualTitle: 'Interactive Prefix Tree & Sardinas-Patterson UDC Checker',
    introduction: {
      whatItIs:
        'When we use variable-length binary codewords (without commas or separators between them), we must guarantee that any concatenated sequence of codewords can be decoded back into one and only one original symbol sequence.',
      purpose:
        'Uniquely Decodable Codes (UDCs) prevent decoding ambiguity, while Prefix (Instantaneous) Codes allow immediate symbol-by-symbol decoding with zero lookahead.',
      whyInCompression:
        'Every practical variable-length lossless compressor (Huffman, Golomb, Rice) relies on generating prefix codes so the decoder never gets confused where one codeword ends and the next begins.',
      beginnerAnalogy:
        'If `A = 0`, `B = 1`, and `C = 01`, then receiving `"01"` is ambiguous: did the sender mean `"AB"` or `"C"`? That code is NOT uniquely decodable! Prefix codes prevent this by ensuring no codeword is the start of another.',
    },
    definitions: [
      {
        term: 'Uniquely Decodable Code (UDC)',
        definition:
          'A code in which every finite concatenated sequence of codewords corresponds to at most one unique sequence of source symbols (no two distinct symbol sequences produce the same encoded bit string).',
        keywords: ['unique symbol sequence', 'no ambiguity', 'concatenated codewords'],
      },
      {
        term: 'Prefix Code (Instantaneous Code)',
        definition:
          'A code in which no codeword is a prefix (initial substring) of any other codeword. Every codeword sits strictly at a leaf of the binary code tree, enabling instant decoding without lookahead.',
        keywords: ['no codeword is a prefix', 'leaf node', 'instantaneous decoding'],
      },
      {
        term: 'Dangling Suffix',
        definition:
          'When codeword $c_i$ is a prefix of codeword $c_j$ ($c_j = c_i s$), the remaining tail $s$ is called a dangling suffix used in the Sardinas–Patterson test for unique decodability.',
        keywords: ['tail s', 'Sardinas-Patterson', 'ambiguity check'],
      },
    ],
    theory: [
      {
        heading: 'Relationship Between All Codes, UDC, and Prefix Codes',
        bullets: [
          '**Hierarchy:** $\\text{Prefix Codes} \\subset \\text{Uniquely Decodable Codes} \\subset \\text{All Binary Codes}$.',
          '**Every Prefix Code is UDC:** Since no codeword starts another, the decoder reads bits left-to-right and stops as soon as a leaf is reached.',
          '**Not Every UDC is Prefix:** For example, `{0, 01, 011}` is NOT prefix (0 is prefix of 01), yet it IS uniquely decodable (a `0` marks the start of the next codeword, though lookahead is required!).',
          '**Kraft–McMillan Inequality:** Necessary condition for any binary UDC (and sufficient to build a prefix code with the same lengths): $\\sum_{i=1}^M 2^{-l_i} \\le 1$. Note that satisfying Kraft does NOT automatically guarantee a given specific assignment is UDC—Sardinas–Patterson must check the actual bit patterns!',
        ],
      },
      {
        heading: 'Comparison: Prefix Code vs. Non-Prefix UDC',
        table: {
          headers: ['Property', 'Prefix Code', 'Non-Prefix UDC (e.g., suffix code)'],
          rows: [
            ['Prefix Property', 'Strictly satisfied (leaf-only tree)', 'Violated (some codeword is prefix of another)'],
            ['Decoding Delay', 'Zero delay (instantaneous)', 'Requires lookahead / buffering until end of sequence'],
            ['Unique Decodability', 'Always UDC', 'UDC only if Sardinas–Patterson finds no codeword dangling suffix'],
            ['Efficiency', 'Achieves exact same optimal length bounds as any UDC (McMillan theorem)', 'No shorter average length possible than prefix code'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Kraft–McMillan Inequality',
        latex: '\\sum_{i=1}^{M} 2^{-l_i} \\le 1',
        variables: [
          { symbol: 'M', meaning: 'Number of codewords in the binary code' },
          { symbol: 'l_i', meaning: 'Bit length of the $i$-th codeword' },
        ],
        meaning:
          'Every binary UDC (and prefix code) must have codeword lengths satisfying this sum $\\le 1$.',
      },
    ],
    algorithm: {
      name: 'Sardinas–Patterson Algorithm (Test for Unique Decodability)',
      input: 'A set of binary codewords $C = \\{c_1, c_2, \\dots, c_M\\}$.',
      output: 'Decision: "Uniquely Decodable" or "Not Uniquely Decodable" (with an ambiguous bitstring witness).',
      steps: [
        { text: 'Check prefix property first: if no codeword is a prefix of another, immediately conclude Prefix AND UDC.', examImportant: true },
        { text: 'Build $S_1$: for every pair $(c_i, c_j) \\in C$ where $c_i$ is a proper prefix of $c_j$ ($c_j = c_i s$), add dangling suffix $s$ to $S_1$.', examImportant: true },
        { text: 'Repeat for $k = 1, 2, \\dots$: compare every suffix $d \\in S_k$ with every codeword $c \\in C$. If $c = d s$ add $s$ to $S_{k+1}$; if $d = c s$ add $s$ to $S_{k+1}$.', examImportant: true },
        { text: 'If at any step $S_k \\cap C \\ne \\emptyset$ (or empty string $\\varepsilon$ forms, i.e., $d = c$), STOP: the code is NOT uniquely decodable.', examImportant: true },
        { text: 'If $S_k = \\emptyset$ or $S_k$ repeats a previously computed set $S_j$ ($j < k$) without intersecting $C$, STOP: the code IS uniquely decodable.', examImportant: true },
      ],
      workedExample: {
        title: 'Check {0, 11, 101, 1110} (GTU Winter 2024 Q.2(c)-(5))',
        steps: [
          'Prefix check: `11` is a prefix of `1110` $\\implies$ NOT a Prefix code.',
          '$S_1 = \\{10\\}$ (since `1110` = `11` + `10`).',
          '$S_2$: Compare `10` with `101` $\\implies S_2 = \\{1\\}$.',
          '$S_3$: Compare `1` with `11`, `101`, `1110` $\\implies S_3 = \\{1, 01, 110\\}$.',
          '$S_4$: Compare `01` with `0` $\\implies$ dangling `1`; compare `110` with `11` $\\implies$ dangling `0`. So $0 \\in S_4 \\cap C$!',
          'Ambiguous sequence check: `11` + `101` + `11` + `0` = `11101110` = `1110` + `1110`.',
        ],
        result: 'Neither Prefix nor Uniquely Decodable.',
      },
    },
    quickRevisionNotes: [
      'Prefix $\\implies$ UDC always. Non-prefix does NOT automatically mean non-UDC—you MUST run Sardinas–Patterson!',
      'In 2024 Q.2(c): (3) `{1,01,001,0001}` and (4) `{11,010,101,0110}` are BOTH Prefix & UDC; (1), (2), (5) are neither.',
      'In 2025 Q.2(b): only (c) `{0, 10, 110, 111}` is UDC (and Prefix); (a), (b), (d) are NOT UDC.',
    ],
  },

  // =========================================================
  // CHAPTER 2: HUFFMAN CODING
  // =========================================================
  {
    id: 't2-1',
    chapterId: 'ch-2',
    code: '2.1',
    title: 'Huffman Coding & Minimum Variance Huffman Codes',
    syllabusRef: 'Unit 2: The Huffman Coding Algorithm – Minimum variance Huffman codes',
    visualId: 'vis-huffman-tree',
    visualTitle: 'Interactive Huffman & Minimum-Variance Tree Builder',
    introduction: {
      whatItIs:
        'Huffman coding (David Huffman, 1952) is an optimal prefix-free variable-length entropy coding algorithm that assigns shorter binary codes to frequent symbols and longer codes to rare symbols.',
      purpose:
        'It constructs the minimum expected-length prefix code for a known discrete probability distribution.',
      whyInCompression:
        'Fixed-length codes (like 8-bit ASCII) waste bits on common characters like `e` or `space`. Huffman coding eliminates this redundancy cleanly and achieves average length within 1 bit of Shannon entropy.',
      beginnerAnalogy:
        'In Morse code, the very common letter `E` gets a single dot (`.`), while rare `Q` gets `--.-`. Huffman coding builds this assignment mathematically so no symbol’s code is a prefix of another.',
    },
    definitions: [
      {
        term: 'Huffman Code',
        definition:
          'A greedy, bottom-up optimal variable-length prefix code constructed by repeatedly merging the two lowest-probability symbols/nodes into a binary tree until a single root remains.',
        keywords: ['optimal prefix code', 'bottom-up', 'lowest probability', 'binary tree'],
      },
      {
        term: 'Minimum Variance Huffman Code',
        definition:
          'Among multiple valid Huffman trees that yield the exact same minimum average codeword length, the tree that minimizes the variance of codeword lengths ($\\sigma^2$) by placing newly merged composite nodes as high as possible in the sorted probability list during tie-breaking.',
        keywords: ['minimum variance', 'tie-breaking', 'merged node highest', 'uniform lengths'],
      },
    ],
    theory: [
      {
        heading: 'Properties of Optimal Prefix (Huffman) Codes',
        bullets: [
          'The two least probable symbols have the **same maximum codeword length** and differ only in their **last bit** (sibling leaves at maximum depth).',
          'Symbols with higher probability always have codewords **shorter than or equal to** symbols with lower probability: $P(a_i) > P(a_j) \\implies l_i \\le l_j$.',
          'For a source with $M$ symbols, the complete Huffman tree has $M$ leaves and $M-1$ internal nodes (no node has only 1 child).',
        ],
      },
      {
        heading: 'Why Minimum Variance Matters',
        bullets: [
          'When a merged node’s probability ties with another symbol, placing the **combined node as high as possible** (above single symbols of equal weight) prevents the merged subtree from growing deeper.',
          'Both trees achieve the same minimum average length $\\bar{L}$, but the Minimum Variance Huffman tree produces narrower variation in codeword lengths—preventing buffer overflow/underflow in fixed-rate communication channels.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Expected Code Length, Entropy & Variance',
        latex: '\\bar{L} = \\sum_{i=1}^{M} p_i l_i, \\qquad \\eta = \\frac{H(S)}{\\bar{L}} \\times 100\\%, \\qquad \\sigma^2 = \\sum_{i=1}^{M} p_i (l_i - \\bar{L})^2',
        variables: [
          { symbol: 'p_i', meaning: 'Probability of the $i$-th symbol' },
          { symbol: 'l_i', meaning: 'Bit length of the Huffman codeword for symbol $i$' },
          { symbol: '\\bar{L}', meaning: 'Expected (average) codeword length in bits/symbol' },
          { symbol: '\\eta', meaning: 'Coding efficiency (closer to 100% is better)' },
          { symbol: '\\sigma^2', meaning: 'Variance of codeword lengths' },
        ],
        meaning:
          'Evaluates how closely the Huffman code approaches Shannon entropy $H(S)$ and how tightly lengths cluster around $\\bar{L}$.',
        example: {
          problem: 'Six-symbol source: $p = [0.35, 0.20, 0.15, 0.15, 0.10, 0.05]$ (GTU Winter 2025 Q.1(c)).',
          steps: [
            '$H(S) = -(0.35\\log_2 0.35 + 0.20\\log_2 0.20 + 2\\times 0.15\\log_2 0.15 + 0.10\\log_2 0.10 + 0.05\\log_2 0.05) = 2.3639$ bits/symbol.',
            'Minimum-variance merge gives lengths: $l(a_1)=2, l(a_2)=2, l(a_3)=3, l(a_4)=3, l(a_5)=3, l(a_6)=3$ (codes: `00, 10, 011, 010, 110, 111`).',
            '$\\bar{L} = 0.35(2) + 0.20(2) + (0.15+0.15+0.10+0.05)(3) = 0.70 + 0.40 + 1.35 = 2.45$ bits/symbol.',
            'Redundancy $= 2.45 - 2.3639 = 0.0861$ bits/symbol; Efficiency $\\eta = 2.3639 / 2.45 = 96.48\\%$.',
          ],
          result: '$H = 2.364$ bits/symbol, $\\bar{L} = 2.45$ bits/symbol.',
        },
      },
    ],
    algorithm: {
      name: 'Huffman & Minimum-Variance Construction Algorithm',
      input: 'Alphabet $\\{a_1, \\dots, a_M\\}$ with probabilities $\\{p_1, \\dots, p_M\\}$.',
      output: 'Binary prefix tree and optimal codeword assignment.',
      steps: [
        { text: 'Sort all symbols in descending order of probability.', examImportant: true },
        { text: 'Pick the two nodes with the smallest probabilities and merge them into a parent node with probability equal to their sum.', examImportant: true },
        { text: 'Assign bit `0` to one branch (typically top/left) and bit `1` to the other branch (bottom/right).', examImportant: true },
        { text: 'Reinsert the merged node into the sorted list. For **Minimum Variance Huffman codes**, place the merged node **above** any single nodes with the exact same probability.', examImportant: true },
        { text: 'Repeat Steps 2–4 until only one root node (probability $= 1.0$) remains.', examImportant: true },
        { text: 'Read each symbol’s codeword by tracing branch bits from the root down to its leaf.', examImportant: true },
      ],
      workedExample: {
        title: 'Minimum Variance Tie-Breaking on {a1:0.35, a2:0.20, a3:0.15, a4:0.15, a5:0.10, a6:0.05}',
        steps: [
          'Merge $a_5(0.10)$ & $a_6(0.05) \\rightarrow N_1(0.15)$.',
          'Tie at $0.15$ among $a_3, a_4, N_1$: Minimum-variance places $N_1$ highest, so $a_3(0.15)$ & $a_4(0.15)$ merge first $\\rightarrow N_2(0.30)$.',
          'Next smallest are $a_2(0.20)$ & $N_1(0.15) \\rightarrow N_3(0.35)$.',
          'Tie at $0.35$ between $a_1(0.35)$ and $N_3(0.35)$: place $N_3$ above $a_1$, merge bottom two $a_1(0.35)$ & $N_2(0.30) \\rightarrow N_4(0.65)$, then merge $N_4(0.65)$ & $N_3(0.35) \\rightarrow 1.00$ (giving lengths $[2,2,3,3,3,3]$!).',
          'Check variance: lengths $[2,2,3,3,3,3]$ has $\\sigma^2 = 0.2475$, whereas non-min-variance $[1,3,3,4,4,4]$ has $\\bar{L}=2.45$ too but much larger $\\sigma^2 = 1.6475$!',
        ],
        result: 'Min-variance code lengths $[2, 2, 3, 3, 3, 3]$, $\\bar{L} = 2.45$, $\\sigma^2 = 0.2475$.',
      },
    },
    quickRevisionNotes: [
      'Huffman is optimal symbol-by-symbol prefix coding: $H(S) \\le \\bar{L} < H(S) + 1$.',
      'Minimum variance rule: always move a newly merged node as HIGH as possible when ties occur!',
      'Limitation: requires two passes (or prior probability table) and cannot assign less than 1 bit per symbol.',
    ],
  },
  {
    id: 't2-2',
    chapterId: 'ch-2',
    code: '2.2',
    title: 'Adaptive Huffman Coding (FGK Algorithm)',
    syllabusRef: 'Unit 2: Adaptive Huffman coding – Update Procedure, Encoding, Decoding',
    visualId: 'vis-adaptive-huffman',
    visualTitle: 'Interactive FGK Adaptive Huffman Tree Animator ("aardvark")',
    introduction: {
      whatItIs:
        'Adaptive (Dynamic) Huffman coding builds and dynamically updates the Huffman tree on-the-fly as each symbol arrives, requiring only a single pass over the data and no pre-transmitted probability table.',
      purpose:
        'It makes Huffman compression usable for live streaming data, unknown probability distributions, or non-stationary files whose symbol frequencies change over time.',
      whyInCompression:
        'Static Huffman needs two passes (count frequencies, send tree header, then encode). Adaptive Huffman starts with an empty tree containing only an NYT (Not Yet Transmitted) node and synchronizes encoder and decoder identically after every symbol.',
      beginnerAnalogy:
        'Instead of surveying the whole classroom before seating students, Adaptive Huffman dynamically rearranges desks after every student walks through the door—putting frequent visitors closest to the exit!',
    },
    definitions: [
      {
        term: 'NYT (Not Yet Transmitted) Node',
        definition:
          'A special zero-weight leaf node maintained in the Adaptive Huffman tree whose path code signals to the decoder that an unseen symbol is about to follow in raw fixed-length binary.',
        keywords: ['zero weight', 'unseen symbol', 'escape path', 'spawns two children'],
      },
      {
        term: 'Sibling Property',
        definition:
          'A necessary and sufficient property of a Huffman tree: nodes can be numbered $1, 2, \\dots, 2n-1$ (root $= 2n-1$) in non-decreasing order of weights (each parent’s weight equals the sum of its children’s weights, and siblings occupy consecutive numbers).',
        keywords: ['sibling property', 'node numbering', 'non-decreasing weights', 'optimality'],
      },
    ],
    theory: [
      {
        heading: 'Significance & Advantages Over Static Huffman',
        bullets: [
          '**Single-Pass Compression:** Processes streams in real time without reading the entire file first.',
          '**Zero Header Overhead:** No frequency table needs to be stored or transmitted separately.',
          '**Adapts to Local Statistics:** Adjusts dynamically as symbol frequencies shift in large mixed files.',
          '**Disadvantage:** More complex per-symbol tree updates and higher sensitivity to bit errors (one flipped bit corrupts tree synchronization).',
        ],
      },
      {
        heading: 'Initial Fixed-Length Code for NYT Symbols',
        bullets: [
          'For an alphabet of size $m$, write $m = 2^e + r$ where $0 \\le r < 2^e$ (for $m=26$ lowercase letters: $26 = 2^4 + 10 \\implies e=4, r=10$).',
          'For symbol index $k \\in \\{1, \\dots, m\\}$: if $1 \\le k \\le 2r$, emit $(e+1)$-bit binary representation of $k-1$; otherwise emit $e$-bit binary representation of $k-r-1$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Adaptive NYT Fixed-Code Parameterization',
        latex: 'm = 2^e + r \\quad (0 \\le r < 2^e), \\qquad \\text{Code}(a_k) = \\begin{cases} \\text{bin}_{e+1}(k - 1), & 1 \\le k \\le 2r \\\\ \\text{bin}_{e}(k - r - 1), & k > 2r \\end{cases}',
        variables: [
          { symbol: 'm', meaning: 'Total alphabet size (e.g., $26$ for English letters)' },
          { symbol: 'e, r', meaning: 'Integer exponent and remainder so $m = 2^e + r$' },
          { symbol: 'k', meaning: '1-based index of the unseen symbol' },
        ],
        meaning:
          'Assigns a compact fixed binary code to each symbol on its very first appearance following the NYT node path.',
      },
    ],
    algorithm: {
      name: 'FGK (Faller–Gallager–Knuth) Encoding & Update Procedure',
      input: 'Stream of symbols $x_1, x_2, \\dots$ over alphabet of size $m$.',
      output: 'Encoded binary bitstream with dynamically synchronized tree.',
      steps: [
        { text: 'Initialize tree with a single root node labeled `NYT` (weight $= 0$, node number $= 2m - 1$, e.g., $51$ for $m=26$).', examImportant: true },
        { text: '**Encoding:** If symbol $x$ is already in the tree, emit the path bits from root to leaf $x$. If $x$ is NEW, emit the path bits to `NYT` followed by its fixed-length code.', examImportant: true },
        { text: '**Update — New Symbol:** Split `NYT` into two children: left child = new `NYT` (number $-2$, weight $0$), right child = new symbol leaf (number $-1$, weight $1$). Old `NYT` becomes an internal node (weight $1$); move pointer to its parent.', examImportant: true },
        { text: '**Update — Existing Symbol:** Set current node pointer to the symbol’s leaf.', examImportant: true },
        { text: '**Block Swap Check:** While current node is not null: find the node with the **highest node number** having the **same weight** (excluding current node’s parent). If such a node exists and has a higher number, **swap** the two subtrees (keeping their node numbers fixed in place!).', examImportant: true },
        { text: 'Increment the current node’s weight by $1$ and move up to its parent; repeat Step 5 until root is updated.', examImportant: true },
      ],
      workedExample: {
        title: 'FGK Trace on "a a r d v a r k" (GTU Winter 2024 Q.2 OR(c))',
        steps: [
          'Start: `NYT(51:0)`.',
          '1. `a` (new): emit `00000` (5-bit index 0). Tree: `51:1 [L=NYT(49:0), R=a(50:1)]`.',
          '2. `a` (existing): emit `1`. Weight of `a(50)` becomes $2$, root `51` becomes $2$.',
          '3. `r` (new, $k=18 \\implies 10001$): emit `0` + `10001`. `NYT(49)` spawns `NYT(47:0)` & `r(48:1)`.',
          '4. `d` (new, $k=4 \\implies 00011$): emit `00` + `00011`. `NYT(47)` spawns `NYT(45:0)` & `d(46:1)`.',
          '5. `v` (new, $k=22 > 20 \\implies 4$-bit `1011`): emit `000` + `1011`. During update, `47(w=1)` swaps with `48(r,w=1)`, then `49(w=2)` swaps with `50(a,w=2)`, leaving `a(49:2)` on left and `50:3` subtree on right!',
          '6. `a` (existing): emit `0`. Weight `a(49)` becomes $3$.',
          '7. `r` (existing): emit `10`. Weight `r(47)` becomes $2$.',
          '8. `k` (new, $k=11 \\implies 01010$): emit `1100` + `01010`. `NYT(43)` spawns `NYT(41:0)` & `k(42:1)`, and `45(w=1)` swaps with `46(d,w=1)`.',
        ],
        result: 'Full encoded stream: `00000 1 010001 0000011 0001011 0 10 110001010` (39 bits vs 64 bits uncompressed 8-bit ASCII!).',
      },
    },
    quickRevisionNotes: [
      'Encoder and decoder run the exact same Update Procedure after every symbol, keeping trees synchronized.',
      'Always preserve node numbers in place when swapping subtrees (only the subtree contents/pointers swap).',
      'Watch `"aardvark"` step 5 (`v`): two swaps occur (`47 <-> 48` and `49 <-> 50`)—use our interactive animator below to inspect every swap!',
    ],
  },
  {
    id: 't2-3',
    chapterId: 'ch-2',
    code: '2.3',
    title: 'Golomb Codes',
    syllabusRef: 'Unit 2: Golomb Codes',
    visualId: 'vis-golomb-rice',
    visualTitle: 'Interactive Golomb & Truncated Binary Code Generator',
    introduction: {
      whatItIs:
        'Golomb coding (Solomon Golomb, 1966) is an optimal prefix-free coding family designed specifically for non-negative integers ($n = 0, 1, 2, \\dots$) that follow a geometric probability distribution.',
      purpose:
        'Instead of building huge Huffman trees for unbounded integers (such as run lengths or pixel prediction residuals), Golomb coding computes each integer’s codeword mathematically on the fly using a single tuning parameter $m$.',
      whyInCompression:
        'Small values are far more common than large ones in prediction residuals and run lengths. Golomb coding uses almost no memory and is optimal for geometric sources.',
      beginnerAnalogy:
        'To write a number like `13` in groups of `9`, you tell the reader "1 full bucket of 9, plus remainder 4". You count the buckets with tallies (`10`) and write the small remainder in compact binary!',
    },
    definitions: [
      {
        term: 'Golomb Code ($G_m(n)$)',
        definition:
          'A parameterized prefix-free variable-length code for non-negative integer $n$ using positive integer parameter $m$, splitting $n$ into quotient $q = \\lfloor n/m \\rfloor$ (coded in unary) and remainder $r = n \\bmod m$ (coded in truncated binary).',
        keywords: ['non-negative integer', 'parameter m', 'unary quotient', 'truncated binary remainder'],
      },
    ],
    theory: [
      {
        heading: 'How Golomb Coding Works',
        bullets: [
          'For parameter $m > 0$, decompose any integer $n \\ge 0$ into $n = qm + r$, where $q = \\lfloor n/m \\rfloor$ and $0 \\le r < m$.',
          '**Quotient $q$ (Unary Part):** Coded as $q$ ones followed by a terminating `0` (Sayood textbook convention: e.g., $q=0 \\rightarrow \\text{`0`}, q=1 \\rightarrow \\text{`10`}, q=2 \\rightarrow \\text{`110`}$). *(Note: some references invert 0/1; state convention explicitly.)*',
          '**Remainder $r$ (Truncated Binary Part):** Let $c = \\lceil \\log_2 m \\rceil$. Notice $2^c - m$ values can use just $(c-1)$ bits without ambiguity!',
          'If $r < 2^c - m$: encode $r$ using $(c-1)$-bit binary. Otherwise ($r \\ge 2^c - m$): encode $r + (2^c - m)$ using $c$-bit binary.',
          'When $m = 2^k$ (power of 2), $2^c - m = 0$, so every remainder simply uses a plain $k$-bit binary number (this special case is a **Rice code**!).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Golomb Quotient, Remainder & Truncated Binary Formula',
        latex: 'q = \\left\\lfloor \\frac{n}{m} \\right\\rfloor, \\quad r = n \\bmod m, \\quad c = \\lceil \\log_2 m \\rceil, \\quad t = 2^c - m',
        variables: [
          { symbol: 'n', meaning: 'Non-negative integer to encode ($n \\ge 0$)' },
          { symbol: 'm', meaning: 'Golomb parameter ($m \\ge 1$)' },
          { symbol: 'q', meaning: 'Quotient, encoded in unary ($q$ ones + `0`)' },
          { symbol: 'r', meaning: 'Remainder ($0 \\le r < m$): $(c-1)$-bit `bin(r)` if $r < t$, else $c$-bit `bin(r + t)`' },
        ],
        meaning:
          'Produces a uniquely decodable prefix code whose lengths match a geometric distribution with parameter $p \\approx 2^{-1/m}$.',
        example: {
          problem: 'Find Golomb code for $n = 8, 9, \\dots, 13$ with $m = 9$ (GTU Winter 2023 Q.2 OR(c)).',
          steps: [
            '$c = \\lceil \\log_2 9 \\rceil = 4$, threshold $t = 2^4 - 9 = 16 - 9 = 7$.',
            'So $r \\in \\{0..6\\}$ gets $3$-bit `bin(r)`, and $r \\in \\{7, 8\\}$ gets $4$-bit `bin(r + 7)`.',
            '$n=8$: $q=0$ (`0`), $r=8 \\ge 7 \\rightarrow 4$-bit `bin(8+7=15)` = `1111` $\\implies$ `01111`.',
            '$n=9$: $q=1$ (`10`), $r=0 < 7 \\rightarrow 3$-bit `000` $\\implies$ `10000`.',
            '$n=10$: $q=1$ (`10`), $r=1 \\rightarrow$ `001` $\\implies$ `10001`.',
            '$n=11$: `10010`; $n=12$: `10011`; $n=13$: `10100`.',
          ],
          result: 'Codes for $8..13$ ($m=9$): `01111, 10000, 10001, 10010, 10011, 10100`.',
        },
      },
    ],
    algorithm: {
      name: 'Golomb Encoding Procedure',
      input: 'Non-negative integer $n$ and parameter $m$.',
      output: 'Prefix-free binary Golomb codeword.',
      steps: [
        { text: 'Compute $q = \\lfloor n / m \\rfloor$ and $r = n \\bmod m$.', examImportant: true },
        { text: 'Compute $c = \\lceil \\log_2 m \\rceil$ and cutoff $t = 2^c - m$.', examImportant: true },
        { text: 'Encode $q$ in unary: write $q$ `1`s followed by one `0`.', examImportant: true },
        { text: 'If $r < t$, append $(c-1)$-bit binary of $r$; else append $c$-bit binary of $(r + t)$.', examImportant: true },
      ],
      workedExample: {
        title: 'Golomb Code for m = 7, n = 0 to 9 (GTU Winter 2025 Q.2(a))',
        steps: [
          '$c = \\lceil \\log_2 7 \\rceil = 3$, $t = 2^3 - 7 = 1$.',
          'Only $r = 0$ uses $(c-1) = 2$ bits (`00`); $r = 1..6$ use $3$-bit binary of $(r + 1)$ (`010` to `111`).',
          '$n=0..6$: $q=0$ (`0`) + remainder $\\implies$ `000, 0010, 0011, 0100, 0101, 0110, 0111`.',
          '$n=7,8,9$: $q=1$ (`10`) + remainder $\\implies$ `1000, 10010, 10011`.',
        ],
        result: '0:`000`, 1:`0010`, 2:`0011`, 3:`0100`, 4:`0101`, 5:`0110`, 6:`0111`, 7:`1000`, 8:`10010`, 9:`10011`.',
      },
    },
    quickRevisionNotes: [
      'Always compute $c = \\lceil \\log_2 m \\rceil$ and $t = 2^c - m$ first!',
      'First $t$ remainders ($0 \\le r < t$) get $(c-1)$ bits; remaining $m-t$ remainders get $c$ bits of $(r+t)$.',
      'Decoder knows automatically when to read $c-1$ vs $c$ bits because the first $c-1$ bits immediately distinguish $< t$ from $\\ge t$!',
    ],
  },
  {
    id: 't2-4',
    chapterId: 'ch-2',
    code: '2.4',
    title: 'Rice Codes',
    syllabusRef: 'Unit 2: Rice codes',
    visualId: 'vis-golomb-rice',
    visualTitle: 'Interactive Rice Code Bit-Split & CCSDS Adaptive Selector',
    introduction: {
      whatItIs:
        'Rice coding (Robert F. Rice, NASA/JPL) is a fast, hardware-friendly adaptive entropy coding scheme equivalent to Golomb coding restricted to powers of two ($m = 2^k$).',
      purpose:
        'Choosing $m = 2^k$ replaces expensive integer division and modulo arithmetic with trivial bit-shifting and bit-masking, and enables adaptive block-by-block selection across data blocks.',
      whyInCompression:
        'Used extensively in space telemetry (CCSDS standard), lossless audio (FLAC, Shorten), and lossless image compression (JPEG-LS) because it adapts quickly to varying noise levels with minimal CPU overhead.',
      beginnerAnalogy:
        'Instead of dividing a binary number by 7, Rice coding simply slices off the last $k$ bits directly with scissors as the remainder, and tallies whatever upper bits are left!',
    },
    definitions: [
      {
        term: 'Rice Code',
        definition:
          'A special case of Golomb coding with $m = 2^k$ where each non-negative integer $n$ is encoded by placing its $k$ least-significant bits directly as the remainder and coding the upper bits ($n \\gg k$) in unary (Fundamental Sequence).',
        keywords: ['power of 2', 'm = 2^k', 'k least-significant bits', 'Fundamental Sequence'],
      },
      {
        term: 'Fundamental Sequence (FS)',
        definition:
          'The unary representation used in CCSDS Rice coding for an integer $q$, consisting of $q$ zeros followed by a single one (or $q$ ones followed by zero).',
        keywords: ['unary representation', 'CCSDS', 'quotient bits'],
      },
    ],
    theory: [
      {
        heading: 'How Rice Coding Works (Block-Adaptive Architecture)',
        bullets: [
          '**Step 1 — Mapping Residuals to Non-Negative Integers:** Signed prediction errors $d_i$ are mapped to non-negative integers $y_i$ via interleaving: $y_i = 2d_i$ if $d_i \\ge 0$, and $y_i = 2|d_i| - 1$ if $d_i < 0$ ($0, 1, 2, 3, \\dots \\leftrightarrow 0, -1, 1, -2, \\dots$).',
          '**Step 2 — Split-Sample Coding (k-split):** For a block of $J$ samples (e.g., $J=16$), split each $y_i$ into the $k$ least-significant bits (sent verbatim) and the upper MSB quotient $q = \\lfloor y_i / 2^k \\rfloor$ (coded in unary).',
          '**Step 3 — Adaptive Option Selection:** Several candidate encoders run in parallel (zero-block option, fundamental sequence $k=0$, split-sample $k=1,2,\\dots$, and raw backup option). The option yielding the **shortest block length** is selected and signaled via a short ID header!',
        ],
      },
      {
        heading: 'Advantages of Rice Coding',
        bullets: [
          'Zero division or table lookup required—pure bit shifts and masks.',
          'Adapts cleanly to changing data statistics on every small block of 8–16 samples.',
          'Guaranteed worst-case expansion bound via the uncoded backup option.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Rice Codeword Length & Signed Mapping',
        latex: 'y = \\begin{cases} 2d, & d \\ge 0 \\\\ 2|d| - 1, & d < 0 \\end{cases} \\qquad \\text{Length}(y, k) = \\left\\lfloor \\frac{y}{2^k} \\right\\rfloor + 1 + k',
        variables: [
          { symbol: 'd', meaning: 'Signed prediction error / residual' },
          { symbol: 'y', meaning: 'Mapped non-negative integer ($y \\ge 0$)' },
          { symbol: 'k', meaning: 'Number of least-significant split bits ($m = 2^k$)' },
        ],
        meaning:
          'Gives the exact bit count of a Rice codeword: unary quotient length ($q + 1$) plus $k$ split bits.',
        example: {
          problem: 'Encode $y = 13$ (binary `01101`) using Rice code with $k = 2$ ($m = 4$).',
          steps: [
            'Lower $k=2$ bits of `01101`: `01` (remainder $r = 1$).',
            'Upper bits (`011` = $q = 3$): unary `1110` (3 ones + 0).',
            'Concatenate unary + $k$-LSB: `1110` + `01` = `111001` (6 bits total).',
          ],
          result: 'Rice($13, k=2$) = `111001`.',
        },
      },
    ],
    quickRevisionNotes: [
      'Rice code = Golomb code with $m = 2^k$, making hardware/bit-level implementation ultra-fast.',
      'In CCSDS Rice coder, a small block of samples tests multiple $k$ values plus Zero-Block and Backup options, emitting a short option-ID prefix.',
      'Used in JPEG-LS, FLAC audio, and NASA Mars/deep-space image telemetry.',
    ],
  },
  {
    id: 't2-5',
    chapterId: 'ch-2',
    code: '2.5',
    title: 'Tunstall Codes',
    syllabusRef: 'Unit 2: Tunstall Codes',
    visualId: 'vis-tunstall-tree',
    visualTitle: 'Interactive Tunstall Variable-to-Fixed Codebook Tree',
    introduction: {
      whatItIs:
        'Unlike Huffman coding (which maps fixed symbols to variable-length bit strings), Tunstall coding (Brian Parker Tunstall, 1967) is an optimal **variable-to-fixed** length coding technique: it maps variable-length sequences of source symbols to **fixed-length** $n$-bit binary codewords.',
      purpose:
        'Fixed-length output codes completely eliminate bit-framing errors and simplify random access and parallel hardware decoding while still achieving compression on skewed sources.',
      whyInCompression:
        'When a single symbol dominates (e.g., $P(A) = 0.9$), Huffman still uses at least 1 bit per symbol ($A \\to 0$). Tunstall can map `"AAA"`, `"AAB"`, `"ABA"`, `"B"` each to fixed 2-bit or 3-bit codewords, compressing far below 1 bit per source symbol!',
      beginnerAnalogy:
        'Instead of wrapping different-sized gifts in custom paper sizes (variable-length bits), Tunstall packs common multi-item combos (`AAA`, `AA`) into standardized shipping boxes of identical size ($n$ bits each)!',
    },
    definitions: [
      {
        term: 'Tunstall Code',
        definition:
          'An optimal variable-to-fixed length prefix-free source code in which variable-length sequences of input symbols are mapped to fixed $n$-bit binary codewords of size $2^n$ (maximizing average input symbols per codeword).',
        keywords: ['variable-to-fixed', 'fixed n-bit codewords', 'maximum expected length', 'prefix-free parse'],
      },
    ],
    theory: [
      {
        heading: 'Properties & Comparison with Huffman Coding',
        bullets: [
          '**Variable-to-Fixed Mapping:** Every leaf in the Tunstall parse tree represents a source string and gets a unique fixed $n$-bit index ($0$ to $2^n - 1$).',
          '**Error Resilience:** A single bit flip inside a codeword corrupts only that fixed $n$-bit block and does NOT cause loss of synchronization across the rest of the bitstream.',
          '**Condition for Tree Size:** Expanding an internal node removes 1 leaf and adds $N$ leaves (net gain of $N-1$ leaves). After $K$ expansions, total leaves $= N + K(N - 1) \\le 2^n$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tunstall Codebook Size & Average Compression Rate',
        latex: 'L_{\\text{leaves}} = N + K(N - 1) \\le 2^n, \\qquad \\text{Bits per source symbol} = \\frac{n}{\\mathbb{E}[\\text{phrase length}]}',
        variables: [
          { symbol: 'N', meaning: 'Size of the source alphabet' },
          { symbol: 'K', meaning: 'Number of greedy leaf-splitting iterations' },
          { symbol: 'n', meaning: 'Fixed output codeword width in bits' },
        ],
        meaning:
          'Maximizing expected phrase length $\\mathbb{E}[\\text{phrase length}]$ directly minimizes bits per input symbol.',
      },
    ],
    algorithm: {
      name: 'Tunstall Codebook Construction Algorithm',
      input: 'Source alphabet of size $N$ with i.i.d. probabilities $\\{p_1, \\dots, p_N\\}$, and target fixed bit width $n$ ($2^n$ max codewords).',
      output: 'Optimal variable-to-fixed codebook of up to $2^n$ symbol phrases.',
      steps: [
        { text: 'Start with a tree of $N$ leaves, one for each single symbol $a_i$ with probability $p_i$.', examImportant: true },
        { text: 'While current leaf count $+ (N - 1) \\le 2^n$:', examImportant: true },
        { text: '  Select the leaf $u$ with the **highest probability** $P(u)$.', examImportant: true },
        { text: '  Expand $u$ by attaching all $N$ alphabet symbols as its children, with probabilities $P(u) \\cdot p_i$.', examImportant: true },
        { text: 'Assign distinct $n$-bit fixed binary numbers (`000`, `001`, ...) to all final leaves.', examImportant: true },
      ],
      workedExample: {
        title: '3-bit Tunstall Code for {A: 0.7, B: 0.2, C: 0.1}',
        steps: [
          'Alphabet size $N = 3$, target $n = 3 \\implies 2^3 = 8$ max leaves, so $3 + K(2) \\le 8 \\implies K = 2$ expansions ($7$ leaves).',
          'Start (3 leaves): `A(0.7)`, `B(0.2)`, `C(0.1)`.',
          'Iteration 1: Expand highest leaf `A(0.7)` $\\rightarrow$ `AA(0.49)`, `AB(0.14)`, `AC(0.07)`. Leaves (5): `AA(0.49), B(0.20), AB(0.14), C(0.10), AC(0.07)`.',
          'Iteration 2: Expand highest leaf `AA(0.49)` $\\rightarrow$ `AAA(0.343)`, `AAB(0.098)`, `AAC(0.049)`. Total 7 leaves!',
          'Assign 3-bit fixed codes `000`..`110` to `{AAA, B, AB, C, AAB, AC, AAC}`.',
        ],
        result: 'Average phrase length $= 1 + 0.7 + 0.49 = 2.19$ symbols/codeword $\\implies 3 / 2.19 = 1.37$ bits/symbol!',
      },
    },
    quickRevisionNotes: [
      'Huffman = Fixed-to-Variable; Tunstall = Variable-to-Fixed!',
      'Always expand the leaf with the HIGHEST probability, stopping when adding $N-1$ leaves would exceed $2^n$.',
      'Huge benefit: fixed $n$-bit output avoids bit-slip error propagation.',
    ],
  },
  {
    id: 't2-6',
    chapterId: 'ch-2',
    code: '2.6',
    title: 'Applications of Huffman Coding',
    syllabusRef: 'Unit 2: Applications of Huffman Coding – Lossless Image, Text & Audio Compression',
    visualId: 'vis-huffman-apps',
    visualTitle: 'Huffman Coding Across Text, Lossless Image & Audio Pipelines',
    introduction: {
      whatItIs:
        'Huffman coding rarely works alone on raw media; instead, it serves as the final entropy-coding backend inside major text, lossless image, and perceptual audio compression standards.',
      purpose:
        'Understanding how Huffman pairs with domain-specific models explains why standards like DEFLATE (ZIP), JPEG, and MP3/AAC achieve strong real-world compression.',
      whyInCompression:
        'GTU exams consistently ask both 3-mark lists of Huffman applications and 7-mark detailed explanations covering Text, Lossless Image, and Audio compression.',
      beginnerAnalogy:
        'Think of Huffman coding as the universal high-speed shipping packer at the end of three different factory assembly lines (a book publisher, a photo lab, and a recording studio).',
    },
    definitions: [
      {
        term: 'DEFLATE (Text / General Compression)',
        definition:
          'The standard lossless compression algorithm used in ZIP, gzip, and PNG that combines LZ77 sliding-window matching with static or dynamic canonical Huffman coding.',
        keywords: ['ZIP', 'gzip', 'LZ77 + Huffman', 'canonical Huffman'],
      },
    ],
    theory: [
      {
        heading: '1. Text Compression Applications',
        bullets: [
          'English text is highly skewed (`e`, `t`, `a`, `space` dominate while `q`, `x`, `z` are rare). Static or Adaptive Huffman coding compresses typical ASCII text from 8 bits/char down to ~4.5–5 bits/char.',
          '**UNIX `compact` & `pack`:** Classic utilities using Adaptive Huffman (`compact`) and Two-Pass Huffman (`pack`).',
          '**DEFLATE (`gzip`, `ZIP`, `7-Zip`):** Uses Huffman trees to encode literal bytes, LZ77 match lengths, and match distance offsets.',
          '**Bzip2:** Applies Burrows–Wheeler Transform + MTF + RLE + multiple Huffman tables.',
        ],
      },
      {
        heading: '2. Lossless Image Compression Applications',
        bullets: [
          'Adjacent pixels in natural images have nearly identical intensities, so raw pixels have flat histograms. Instead of coding pixels directly, lossless image codecs first apply a **spatial predictor** (DPCM / Old JPEG predictor) to produce small **prediction residuals** $e = x - \\hat{x}$ clustered near $0$.',
          'Because residuals follow a sharp Laplacian distribution centered at $0$, **Huffman coding** efficiently maps small errors (`0, +1, -1`) to 1–3 bit codes.',
          'Used in **Lossless Old JPEG** (Huffman codes for error category + raw extra bits), **Baseline JPEG** (Huffman coding of quantized AC run-length/size pairs and DC differences), **PNG** (DEFLATE/Huffman), and **CCITT Group 3/4 Fax** (Modified Huffman for black/white run lengths).',
        ],
      },
      {
        heading: '3. Audio Compression Applications',
        bullets: [
          'In **Lossless Audio** (e.g., early predictive coders), linear prediction residuals of audio samples are compressed with Huffman or Rice coding.',
          'In **Perceptual Lossy Audio (MP3 / MPEG-1 Layer III and AAC):** After filter-bank MDCT transformation, psychoacoustic masking, and non-uniform quantization, the quantized spectral coefficients contain long runs of zeros at high frequencies and clustered small integers.',
          'MP3 and AAC use **multi-table Huffman coding** (selecting among 32 specialized Huffman codebooks in MP3 or 12 codebooks in AAC per frequency region, including 2-tuple and 4-tuple Huffman grouping to beat the 1 bit/symbol floor!).',
        ],
      },
    ],
    formulas: [],
    quickRevisionNotes: [
      'Text: `pack`/`compact`, DEFLATE (`gzip`/`ZIP`), `bzip2` (after BWT+MTF).',
      'Lossless Image: Spatial Prediction $\\rightarrow$ Laplacian residuals $\\rightarrow$ Huffman (Old JPEG Lossless, CCITT Fax, PNG).',
      'Audio: MDCT + Psychoacoustic Quantization $\\rightarrow$ Multi-table Huffman on quantized spectral pairs/quads (MP3, AAC).',
    ],
  },
  {
    id: 't2-7',
    chapterId: 'ch-2',
    code: '2.7',
    title: 'Arithmetic Coding (Tag Generation & Decoding)',
    syllabusRef: 'Unit 2: Arithmetic coding – Coding a sequence, Generating & Deciphering a Tag',
    visualId: 'vis-arithmetic-coding',
    visualTitle: 'Interactive Arithmetic Coding Interval Subdivision & Tag Decoder',
    introduction: {
      whatItIs:
        'Arithmetic coding represents an entire message sequence—not as separate symbol-by-symbol codewords—but as a single real-number fraction (a **Tag**) inside a progressively narrowed subinterval of $[0, 1)$.',
      purpose:
        'By encoding the whole sequence jointly into one interval, arithmetic coding breaks Huffman’s 1-bit-per-symbol barrier and achieves an average code length arbitrarily close to the source entropy $H(S)$.',
      whyInCompression:
        'For skewed sources (e.g., $P(A)=0.95$), Huffman needs at least 1 bit per symbol (over 3x worse than entropy!), whereas Arithmetic coding achieves near-entropy compression and pairs seamlessly with adaptive context models like PPM and JPEG2000.',
      beginnerAnalogy:
        'Imagine finding a house on a 1-mile road $[0, 1)$. Each letter of the message tells you which fractional section of the current street block to zoom into—after all letters are processed, ANY GPS coordinate inside that final tiny doorway uniquely identifies the entire message!',
    },
    definitions: [
      {
        term: 'Arithmetic Tag',
        definition:
          'A real number $T \\in [l^{(n)}, u^{(n)})$ inside the final narrowed interval after encoding all $n$ symbols (commonly chosen as the midpoint $\\frac{l^{(n)} + u^{(n)}}{2}$ or shortest binary fraction inside the interval) that uniquely identifies the entire symbol sequence.',
        keywords: ['single real number', 'subinterval [l, u)', 'midpoint', 'uniquely identifies'],
      },
      {
        term: 'Cumulative Distribution Function ($F_X(k)$)',
        definition:
          'The running cumulative sum of symbol probabilities partitioning $[0, 1)$ into disjoint base subintervals $[F_X(k-1), F_X(k))$ of width equal to each symbol’s probability $P(a_k)$.',
        keywords: ['cumulative probability', 'disjoint subintervals', 'width P(a_k)'],
      },
    ],
    theory: [
      {
        heading: 'How Tag Generation (Encoding) Works',
        bullets: [
          'Partition $[0, 1)$ according to the ordered alphabet’s cumulative probabilities $F_X(k) = \\sum_{i=1}^k P(a_i)$, with $F_X(0) = 0$.',
          'Start with initial interval $[l^{(0)}, u^{(0)}) = [0, 1)$.',
          'For each input symbol $x_i = a_k$, compute current range $R = u^{(i-1)} - l^{(i-1)}$ and narrow the interval to $[l^{(i)}, u^{(i)})$ using $a_k$’s cumulative bounds.',
          'Once all symbols are encoded, the final interval $[l^{(n)}, u^{(n)})$ has width $\\prod_{i=1}^n P(x_i)$. Output the midpoint $T = (l^{(n)} + u^{(n)}) / 2$ (or binary code of length $\\lceil -\\log_2 \\text{width} \\rceil + 1$ bits).',
        ],
      },
      {
        heading: 'How Tag Deciphering (Decoding) Works',
        bullets: [
          'The decoder begins with $[l^{(0)}, u^{(0)}) = [0, 1)$ and the received tag $T$.',
          'At step $i$, compute the normalized tag position inside the current interval: $T^* = \\frac{T - l}{u - l}$.',
          'Find the unique symbol $a_k$ satisfying $F_X(k-1) \\le T^* < F_X(k)$ (equivalently check which subinterval $[l + R \\cdot F_X(k-1), l + R \\cdot F_X(k))$ contains $T$).',
          'Emit $a_k$, update $[l, u)$ identically to the encoder, and repeat until the known message length (or EOF symbol) is reached.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Interval Narrowing Equations (Encoder) & Tag Scaling (Decoder)',
        latex: 'l^{(n)} = l^{(n-1)} + (u^{(n-1)} - l^{(n-1)}) F_X(k-1), \\qquad u^{(n)} = l^{(n-1)} + (u^{(n-1)} - l^{(n-1)}) F_X(k)',
        variables: [
          { symbol: 'l^{(n)}, u^{(n)}', meaning: 'Lower and upper endpoints after the $n$-th symbol' },
          { symbol: 'F_X(k-1), F_X(k)', meaning: 'Lower and upper cumulative probabilities of symbol $a_k$' },
          { symbol: 'T^* = \\frac{T - l}{u - l}', meaning: 'Rescaled tag value used during decoding' },
        ],
        meaning:
          'Linearly maps $[0, 1)$ onto the current working interval $[l^{(n-1)}, u^{(n-1)})$ at every step.',
        example: {
          problem: 'Encode and decode `"BACBA"` with $P(A)=0.5, P(B)=0.3, P(C)=0.2$ (GTU Winter 2023 Q.2(c)).',
          steps: [
            'Base intervals: $A:[0, 0.5)$, $B:[0.5, 0.8)$, $C:[0.8, 1.0)$.',
            '1. `B`: $[0.5, 0.8)$ ($R=0.3$).',
            '2. `A`: $[0.5 + 0.3(0), 0.5 + 0.3(0.5)) = [0.5, 0.65)$ ($R=0.15$).',
            '3. `C`: $[0.5 + 0.15(0.8), 0.5 + 0.15(1.0)) = [0.62, 0.65)$ ($R=0.03$).',
            '4. `B`: $[0.62 + 0.03(0.5), 0.62 + 0.03(0.8)) = [0.635, 0.644)$ ($R=0.009$).',
            '5. `A`: $[0.635, 0.635 + 0.009(0.5)) = [0.635, 0.6395)$.',
            'Midpoint Tag $T = (0.635 + 0.6395)/2 = 0.63725$.',
          ],
          result: 'Final interval $[0.635, 0.6395)$, Tag $T = 0.63725$ (decodes cleanly back to `BACBA`).',
        },
      },
    ],
    algorithm: {
      name: 'Arithmetic Encoding & Tag Decoding Procedure',
      input: 'Message sequence $x_1\\dots x_N$ (or Tag $T$ and $N$), symbol cumulative probabilities $F_X$.',
      output: 'Final Tag $T \\in [0, 1)$ (or decoded sequence $x_1\\dots x_N$).',
      steps: [
        { text: 'Set $l = 0.0$, $u = 1.0$.', examImportant: true },
        { text: '**Encode:** For each symbol $x_i = a_k$: let $r = u - l$, update $u = l + r \\cdot F_X(k)$ and $l = l + r \\cdot F_X(k-1)$ (update $u$ before overwriting $l$!).', examImportant: true },
        { text: 'After last symbol, output midpoint tag $T = (l + u)/2$.', examImportant: true },
        { text: '**Decode:** Starting from $[0, 1)$, compute $T^* = (T - l)/(u - l)$, find $a_k$ such that $F_X(k-1) \\le T^* < F_X(k)$, emit $a_k$, and update $[l, u)$ identically.', examImportant: true },
      ],
      workedExample: {
        title: 'Decode Tag = 0.128192 for 6 chars, {A:0.4, B:0.3, C:0.2, D:0.1} (GTU Winter 2025 Q.3(c))',
        steps: [
          'Cumulative intervals: $A:[0, 0.4)$, $B:[0.4, 0.7)$, $C:[0.7, 0.9)$, $D:[0.9, 1.0)$.',
          'Step 1: $0.128192 \\in [0, 0.4) \\implies$ `A`, new $[0, 0.4)$.',
          'Step 2: $T^* = 0.128192 / 0.4 = 0.32048 \\in [0, 0.4) \\implies$ `A`, new $[0, 0.16)$.',
          'Step 3: $T^* = 0.128192 / 0.16 = 0.8012 \\in [0.7, 0.9) \\implies$ `C`, new $[0.112, 0.144)$.',
          'Step 4: $T^* = (0.128192 - 0.112)/0.032 = 0.506 \\in [0.4, 0.7) \\implies$ `B`, new $[0.1248, 0.1344)$.',
          'Step 5: $T^* = (0.128192 - 0.1248)/0.0096 = 0.35333 \\in [0, 0.4) \\implies$ `A`, new $[0.1248, 0.12864)$.',
          'Step 6: $T^* = (0.128192 - 0.1248)/0.00384 = 0.88333 \\in [0.7, 0.9) \\implies$ `C`, new $[0.127488, 0.128256)$.',
        ],
        result: 'Decoded sequence: `AACBAC`.',
      },
    },
    quickRevisionNotes: [
      'CRITICAL EXAM TIP: Always compute $r = u - l$ and update BOTH $l$ and $u$ using the OLD $l$!',
      'Notice in 2025 Q.3(c) `0.128192` decodes cleanly to `AACBAC`, and in 2025 Q.3 OR(c) `ABCABD` gives $[0.250432, 0.250720)$ with midpoint $0.250576$!',
      'To decode reliably, remember you need either the message length $N$ or a special End-of-File (`EOF`) symbol.',
    ],
  },
  {
    id: 't2-8',
    chapterId: 'ch-2',
    code: '2.8',
    title: 'Comparison of Huffman and Arithmetic Coding',
    syllabusRef: 'Unit 2: Comparison of Huffman and Arithmetic coding',
    visualId: 'vis-huffman-vs-arithmetic',
    visualTitle: 'Interactive Huffman vs. Arithmetic Efficiency & Bit-Budget Visual',
    introduction: {
      whatItIs:
        'Huffman coding and Arithmetic coding are the two flagship statistical entropy coders. Comparing their efficiency, speed, memory footprint, and adaptability is a classic GTU exam topic.',
      purpose:
        'Selecting the right entropy coder requires balancing coding efficiency on skewed/adaptive sources against hardware speed and patent/implementation complexity.',
      whyInCompression:
        'While Huffman coding is simpler and faster on general CPUs, Arithmetic coding overcomes Huffman’s integer-bit-per-symbol limitation and naturally integrates with dynamic context models.',
      beginnerAnalogy:
        'Huffman coding sells snacks individually (minimum 1 coin per candy even if a candy costs 0.1 coins); Arithmetic coding totals your whole shopping basket first and charges you one exact combined bill!',
    },
    definitions: [
      {
        term: 'Coding Redundancy',
        definition:
          'The difference $\\bar{L} - H(S)$ between a coder’s average bits per symbol and the source’s Shannon entropy; smaller redundancy implies higher compression efficiency.',
        keywords: ['average length minus entropy', 'redundancy', 'coding efficiency'],
      },
    ],
    theory: [
      {
        heading: 'Detailed Comparison: Huffman Coding vs. Arithmetic Coding',
        table: {
          headers: ['Criterion', 'Huffman Coding', 'Arithmetic Coding'],
          rows: [
            ['Mapping Unit', 'Maps each individual symbol to an integer-length binary codeword', 'Maps the entire message sequence to a single real-number subinterval / tag in $[0,1)$'],
            ['Minimum Bits per Symbol', 'At least 1 bit per symbol (unless blocking multiple symbols together)', 'Can use fractional bits per symbol (e.g., 0.15 bits/symbol for skewed binary sources)'],
            ['Optimality & Entropy Gap', '$H(S) \\le \\bar{L} < H(S) + 1$ (noticeable loss when $p_{\\max} \\to 1$)', 'Approaches $H(S)$ arbitrarily closely as sequence length grows: $\\bar{L} \\le H(S) + 2/n$'],
            ['Separation of Model & Coder', 'Tightly coupled: changing probabilities requires rebuilding or updating a tree', 'Completely decoupled: probability table can change dynamically at every single step'],
            ['Speed & Complexity', 'Very fast (simple lookup table for decoding)', 'Slower (requires multiplications/divisions or bit-renormalization arithmetic)'],
            ['Error Propagation', 'Resynchronizes quickly in many cases', 'High sensitivity: a bit error can corrupt the rest of the decoded stream'],
            ['Termination / Length Knowledge', 'Self-delimiting per codeword', 'Requires explicit symbol count or an End-of-Message (EOF) symbol'],
            ['Notable Uses', 'DEFLATE (ZIP/PNG), Baseline JPEG, MP3/AAC', 'JPEG2000 (MQ-coder), H.264/H.265 (CABAC), PPM, JBIG'],
          ],
        },
      },
      {
        heading: 'When Huffman Matches vs. Trails Arithmetic Coding',
        bullets: [
          'Huffman achieves **zero coding redundancy** ONLY when every symbol probability is an exact negative power of $2$ ($2^{-k}$, e.g., $0.5, 0.25, 0.25$).',
          'For small alphabets with a dominant symbol (e.g., binary source with $P(0)=0.95, P(1)=0.05$, $H=0.286$ bits), single-symbol Huffman requires $1.0$ bit/symbol ($3.5\\times$ worse than entropy!), whereas Arithmetic coding achieves $\\approx 0.29$ bits/symbol without blocking.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Theoretical Average Length Bounds',
        latex: '\\text{Huffman: } H(S) \\le \\bar{L}_H < H(S) + p_{\\max} + 0.086, \\qquad \\text{Arithmetic: } H(S) \\le \\bar{L}_A < H(S) + \\frac{2}{N}',
        variables: [
          { symbol: 'p_{\\max}', meaning: 'Largest symbol probability in the alphabet' },
          { symbol: 'N', meaning: 'Length of the encoded sequence' },
        ],
        meaning:
          'Shows mathematically why Huffman degrades when $p_{\\max}$ is large (near 1) while Arithmetic’s overhead $2/N$ vanishes with longer messages.',
      },
    ],
    quickRevisionNotes: [
      'Memorize 6+ crisp comparison points: Mapping unit, Bits/symbol, Entropy gap, Model-Coder separation, Speed, Termination (EOF/length).',
      'Always illustrate the $P(A)=0.95$ example to prove why Arithmetic beats single-symbol Huffman on skewed sources.',
    ],
  },
];
