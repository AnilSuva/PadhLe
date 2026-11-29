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
        'Data compression is the technique of representing digital information using fewer bits than its original unencoded form by exploiting predictable patterns, repetition, and human perceptual limits.',
      purpose:
        'Its main purpose is to save storage capacity on disks and memory devices and to reduce the bandwidth and time required to transmit data over communication networks.',
      whyInCompression:
        'Uncompressed text, images, audio, and video files contain massive amounts of statistical and spatial repetition. Standard performance measures such as compression ratio, bit rate, and distortion metrics allow engineers to evaluate and compare compression algorithms objectively.',
      beginnerAnalogy:
        'Think of writing "See you tomorrow at 5 PM" as "CU tmrw @ 5", or vacuum-packing winter clothes before putting them into a suitcase. Lossless compression folds the data tightly so it unpacks identically, while lossy compression trims away tiny details that human eyes or ears do not notice.',
    },
    definitions: [
      {
        term: 'Data Compression',
        definition:
          'Data compression is the process of encoding information using fewer bits than its original representation. It works by identifying and removing statistical or structural redundancy in lossless methods, or by discarding perceptually insignificant details in lossy methods, thereby reducing storage requirements and transmission time.',
        keywords: ['encoding', 'fewer bits', 'redundancy', 'irrelevancy'],
      },
      {
        term: 'Lossless Compression',
        definition:
          'Lossless compression is a completely reversible compression technique in which the reconstructed data obtained after decompression is bit-for-bit identical to the original input ($X = \\hat{X}$). It achieves size reduction solely by eliminating statistical or structural redundancy without discarding any information, making it essential for text, executable programs, source code, and medical records.',
        keywords: ['reversible', 'bit-for-bit identical', 'zero information loss', 'redundancy'],
      },
      {
        term: 'Lossy Compression',
        definition:
          'Lossy compression is an irreversible compression technique that achieves significantly higher compression ratios by permanently discarding details that are less noticeable to human perception. Because some information is lost during quantization, the decompressed output is a close approximation of the original ($\\hat{X} \\approx X$), which is well suited for photographs, audio, and video.',
        keywords: ['irreversible', 'higher compression ratio', 'approximation', 'irrelevancy'],
      },
      {
        term: 'Compression Ratio (CR)',
        definition:
          'Compression ratio is a quantitative metric that expresses the relative reduction in data size achieved by a compression algorithm. It is defined as the ratio of the uncompressed original data size to the compressed output size ($CR = N_{\\text{orig}} / N_{\\text{comp}}$), where values greater than $1$ indicate effective compression.',
        keywords: ['original size', 'compressed size', 'performance metric', 'CR > 1'],
      },
      {
        term: 'Redundancy and Irrelevancy',
        definition:
          'Redundancy refers to predictable patterns, repeated symbols, or non-uniform symbol frequencies that can be removed and restored exactly without loss. Irrelevancy refers to fine signal components that lie below the threshold of human visual or auditory perception and can therefore be discarded permanently in lossy coding.',
        keywords: ['statistical patterns', 'human perception', 'lossless', 'lossy'],
      },
    ],
    theory: [
      {
        heading: 'Introduction and Need for Data Compression',
        paragraphs: [
          'Modern digital systems generate enormous volumes of text, high-resolution imagery, digital audio, and streaming video every second. Storing and transmitting these files in raw uncompressed form quickly exhausts hard drives, network links, and battery power. For example, a single uncompressed high-definition video stream requires well over a gigabit per second, far exceeding typical broadband connections.',
          'Data compression bridges this gap between raw multimedia size and practical hardware limits. By compacting information before storage or transmission and reconstructing it at the destination, compression makes web browsing, cloud backups, mobile video calls, and digital broadcasting economically and technically feasible.',
        ],
        bullets: [
          'Bandwidth Efficiency: Compressing audio, video, and web pages enables real-time streaming, VoIP, and smooth internet delivery over bandwidth-limited wireless and wired links.',
          'Reduced Transmission Latency: Fewer transmitted bits directly shorten upload and download times across fixed-rate communication channels and reduce network congestion.',
          'Storage Cost Reduction: Databases, server logs, satellite archives, and backup systems require far less disk space and lower cloud storage expenses.',
          'Lower Power Consumption: On battery-operated IoT and mobile devices, sending shorter bitstreams keeps wireless radios active for less time and extends battery life.',
        ],
      },
      {
        heading: 'Lossless vs. Lossy Compression Paradigms',
        paragraphs: [
          'Compression algorithms are broadly classified into two families—lossless and lossy—depending on whether exact reconstruction is required. Lossless algorithms treat data as exact sequences of symbols and remove only statistical or structural redundancy. Every bit lost in a bank ledger, software binary, or medical diagnostic image could corrupt meaning, so lossless recovery ($X = \\hat{X}$) is mandatory in those domains.',
          'Lossy algorithms go one step further by exploiting limitations of the human visual and auditory systems. Because human eyes are insensitive to very high spatial frequencies and human ears cannot hear quiet tones masked by louder sounds, lossy encoders discard this irrelevant information via quantization. Although the process is irreversible ($\\hat{X} \\approx X$), it achieves compression ratios ten to one hundred times higher than lossless methods.',
        ],
        table: {
          headers: ['Parameter', 'Lossless Compression', 'Lossy Compression'],
          rows: [
            ['Data Reconstruction', 'Exact bit-by-bit copy of original ($X = \\hat{X}$)', 'Close approximation ($\\hat{X} \\approx X$); minor distortion'],
            ['Compression Ratio', 'Moderate (typically $1.5:1$ to $4:1$)', 'High to very high ($10:1$ to $100:1$ or more)'],
            ['Information Removed', 'Statistical or structural redundancy only', 'Both redundancy and perceptual irrelevancy'],
            ['Reversibility', 'Completely reversible', 'Irreversible'],
            ['Repeated Re-encoding', 'Zero quality degradation across generations', 'Accumulates generation loss on repeated edits'],
            ['Standard Algorithms', 'Huffman, Arithmetic, LZ77, LZ78, LZW, BWT, JPEG-LS', 'Scalar/Vector Quantization, DCT JPEG, MP3, AAC, H.264'],
            ['Typical Applications', 'Text, source code, executables, medical DICOM, archives', 'Digital photos, streaming audio, movies, video calls'],
          ],
        },
      },
      {
        heading: 'Measurements Used to Evaluate Compression Algorithms',
        paragraphs: [
          'To judge whether one compression scheme is better than another, engineers use standard quantitative metrics that capture size reduction, speed, memory use, and—for lossy codecs—reconstruction fidelity. Note that some textbooks define the reciprocal $N_{\\text{comp}} / N_{\\text{orig}}$ as the compression factor or rate, so it is always good practice to write the explicit formula in a GTU examination answer.',
        ],
        bullets: [
          'Compression Ratio ($CR$): Defined as $\\text{Original Size} / \\text{Compressed Size}$. For example, compressing $1000\\text{ KB}$ to $250\\text{ KB}$ yields $CR = 4:1$.',
          'Space Saving (Percentage Reduction): Measures the percentage of original space saved, calculated as $(1 - N_{\\text{comp}} / N_{\\text{orig}}) \\times 100\\%$.',
          'Average Codeword Length / Bit Rate: Measures the average number of bits used per source symbol ($\\bar{L} = \\sum p_i l_i$) or bits per pixel (bpp) in images.',
          'Execution Speed and Memory Overhead: Measures encoding/decoding time and RAM usage, distinguishing symmetric algorithms from asymmetric ones (slow encode, fast decode).',
          'Distortion Metrics (Lossy Only): Evaluates fidelity loss using Mean Squared Error ($MSE$), Signal-to-Noise Ratio ($SNR$), Peak $SNR$ ($PSNR$), and subjective Mean Opinion Score ($MOS$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Compression Ratio, Bit Rate & Space Saving',
        latex: 'CR = \\frac{N_{\\text{orig}}}{N_{\\text{comp}}}, \\qquad \\text{Space Saving (\\%)} = \\left(1 - \\frac{N_{\\text{comp}}}{N_{\\text{orig}}}\\right) \\times 100\\%, \\qquad \\bar{L} = \\sum_{i=1}^{M} p_i l_i',
        variables: [
          { symbol: 'N_{\\text{orig}}', meaning: 'Size of original uncompressed data (bits or bytes)' },
          { symbol: 'N_{\\text{comp}}', meaning: 'Size of compressed output (bits or bytes)' },
          { symbol: 'CR', meaning: 'Compression Ratio (values $> 1$ indicate effective compression)' },
          { symbol: '\\bar{L}', meaning: 'Average codeword length in bits per symbol' },
        ],
        meaning:
          'Quantifies both the overall size reduction factor and the average number of bits spent per symbol.',
        example: {
          problem: 'An $8$-bit grayscale image of size $1024 \\times 1024$ pixels ($1024\\text{ KB}$) is compressed to $256\\text{ KB}$. Compute $CR$, Space Saving, and output bit rate.',
          steps: [
            'Given: $N_{\\text{orig}} = 1024\\text{ KB}$ (at $8\\text{ bpp}$), $N_{\\text{comp}} = 256\\text{ KB}$.',
            'Compression Ratio: $CR = \\frac{1024}{256} = 4$ (written as $4:1$).',
            'Space Saving: $\\left(1 - \\frac{256}{1024}\\right) \\times 100\\% = 0.75 \\times 100\\% = 75\\%$.',
            'Output Bit Rate: $\\frac{8\\text{ bpp}}{4} = 2\\text{ bits/pixel}$.',
          ],
          result: '$CR = 4:1$, Space Saving $= 75\\%$, and compressed bit rate $= 2\\text{ bpp}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Lossless compression removes redundancy only ($X = \\hat{X}$); lossy compression removes redundancy and perceptual irrelevancy ($\\hat{X} \\approx X$).',
      'Always write the exact formula for Compression Ratio ($N_{\\text{orig}} / N_{\\text{comp}}$) and Space Saving in 3-mark metric questions.',
      'For lossless compression, distortion is zero; for lossy compression, report $MSE$, $SNR$, or $PSNR$ alongside bit rate.',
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
        'Virtually every modern lossless compression algorithm separates the compression task into two distinct stages: Modeling, which learns the structure and probabilities of the source data, and Coding, which converts those probabilities into a compact binary bitstream.',
      purpose:
        'Decoupling modeling from coding allows engineers to design specialized models for text, images, or audio while reusing proven, general-purpose entropy coders such as Huffman or Arithmetic coding.',
      whyInCompression:
        'A coder can never compress below the entropy defined by the model. Improving the model reduces conditional uncertainty, while improving the coder helps approach that theoretical limit closely.',
      beginnerAnalogy:
        'Think of a weather forecaster (the Model) estimating tomorrow’s probability of rain from cloud patterns, and a telegraph operator (the Coder) assigning short signals to likely forecasts and longer signals to rare surprises.',
    },
    definitions: [
      {
        term: 'Data Modeling',
        definition:
          'Data modeling is the first stage of a compression system that examines the incoming data to discover structural patterns, correlations, or statistical dependencies. It summarizes this knowledge as symbol probability estimates or prediction residuals, which directly determine the minimum bit rate achievable by the encoder.',
        keywords: ['patterns', 'correlations', 'probability estimates', 'prediction residuals'],
      },
      {
        term: 'Coding (Entropy Coding)',
        definition:
          'Coding is the second stage of compression that maps source symbols or prediction errors into a binary bitstream using the probability distribution supplied by the model. It achieves compression by assigning shorter bit sequences to high-probability events and longer bit sequences to rare events.',
        keywords: ['binary bitstream', 'variable-length codes', 'probabilities', 'entropy limit'],
      },
      {
        term: 'Adaptive (Synchronized) Model',
        definition:
          'An adaptive model is a statistical model whose probability estimates are updated dynamically as each symbol is processed during encoding and decoding. Because both the encoder and decoder follow the exact same update rules on previously decoded symbols, no separate probability table needs to be transmitted.',
        keywords: ['dynamic update', 'synchronized decoder', 'no header overhead', 'single pass'],
      },
    ],
    theory: [
      {
        heading: 'Two-Stage Compression Architecture and Working Principle',
        paragraphs: [
          'Trying to compress raw data with a single monolithic algorithm often leads to poor results because different data types behave very differently. Text follows grammatical rules, photographs have smooth gradients between adjacent pixels, and speech exhibits periodic vocal oscillations. Separating compression into Modeling and Coding solves this cleanly.',
          'During encoding, the Modeling stage inspects each incoming symbol $x_i$ along with its surrounding context (earlier characters or neighboring pixels) and either outputs a conditional probability distribution $P(x_i \\mid \\text{context})$ or subtracts a predicted value $\\hat{x}_i$ to form a small prediction residual $e_i = x_i - \\hat{x}_i$. The Coding stage then takes these probabilities or residuals and generates an optimal binary bitstream using an entropy coder such as Huffman or Arithmetic coding.',
          'At the receiving end, the decoder reverses the steps in exact lockstep. First, the decoder’s Coding stage reads bits from the compressed stream using the current probability table to recover the symbol or residual. Next, the decoder’s Modeling stage uses the recovered value to reconstruct the original data and updates its model identically so it stays synchronized with the encoder for the next symbol.',
        ],
      },
      {
        heading: 'Compare and Contrast: Modeling vs. Coding',
        paragraphs: [
          'Although Modeling and Coding work together inside every compressor, they play fundamentally different roles. The model sets the theoretical compression limit by lowering the source’s conditional entropy, whereas the coder ensures that few bits are wasted above that limit.',
        ],
        table: {
          headers: ['Aspect', 'Modeling Stage', 'Coding Stage'],
          rows: [
            ['Primary Function', 'Extracts structure, correlations, and symbol probabilities', 'Converts symbols and probabilities into compact binary bits'],
            ['Input and Output', 'Raw data $\\rightarrow$ probability distribution or residuals', 'Symbols + probabilities $\\rightarrow$ compressed bitstream'],
            ['Domain Dependence', 'Highly domain-specific (text, image, audio models differ)', 'Domain-independent mathematical engine'],
            ['Impact on Compression', 'Actively lowers effective source entropy $H_{\\text{model}}$', 'Approaches the entropy limit set by the model'],
            ['Representative Methods', 'Probability histograms, Markov models, PPM, GAP/MED predictors', 'Huffman, Adaptive Huffman, Arithmetic, Golomb–Rice'],
          ],
        },
      },
      {
        heading: 'Why Separating Modeling from Coding Is Beneficial',
        paragraphs: [
          'Because modeling and coding have clean mathematical interfaces, improvements in one stage immediately benefit systems without requiring a redesign of the other.',
        ],
        bullets: [
          'Modularity and Reuse: One general-purpose Arithmetic coder can be paired with a text context model (PPM) or an image pixel model (CALIC).',
          'Independent Optimization: Researchers can focus separately on better predictors (lowering residual entropy) and faster, tighter bit packers.',
          'Adaptive Flexibility: With Arithmetic coding, probability distributions supplied by the model can change on every single symbol without rebuilding code trees.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Model-Guided Expected Code Length Bound',
        latex: 'H_{\\text{model}}(X) \\le \\bar{L} < H_{\\text{model}}(X) + 1',
        variables: [
          { symbol: 'H_{\\text{model}}(X)', meaning: 'Entropy computed under the model’s probability estimates' },
          { symbol: '\\bar{L}', meaning: 'Average bits per symbol achieved by an optimal prefix coder' },
        ],
        meaning:
          'Even an ideal prefix coder cannot compress below the entropy implied by the model; improving the model lowers $H_{\\text{model}}(X)$ directly.',
      },
    ],
    quickRevisionNotes: [
      'Modeling discovers data structure and supplies probabilities; Coding converts those probabilities into binary bits.',
      'Better modeling lowers the achievable entropy bound, while better coding reduces wastage above that bound.',
      'Arithmetic coding separates modeling and coding most cleanly because probabilities can vary on every symbol.',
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
        'Entropy, formulated by Claude Shannon in 1948, is a mathematical measure of the average uncertainty or information content associated with a random discrete source.',
      purpose:
        'In data compression, entropy establishes the fundamental theoretical lower bound on the average number of bits per symbol required to represent a source without losing any information, under the assumptions of the source model.',
      whyInCompression:
        'Without knowing a source’s entropy, an engineer cannot judge whether a compression algorithm is close to optimal or whether further compression is mathematically possible. Conditional entropy extends this idea to sources where symbols depend on previous context.',
      beginnerAnalogy:
        'Imagine flipping a trick coin that lands Heads 99% of the time: being told it landed Heads carries almost no surprise (very low information). A fair 50/50 coin carries maximum surprise—exactly 1 bit of entropy per toss.',
    },
    definitions: [
      {
        term: 'Self-Information ($i(A)$)',
        definition:
          'Self-information measures the amount of information gained when a specific event or symbol $A$ with occurrence probability $P(A)$ is observed. It is defined as $i(A) = \\log_2(1 / P(A)) = -\\log_2 P(A)$ bits, reflecting the principle that rare events convey more information than highly predictable ones.',
        keywords: ['uncertainty', 'rare event', 'logarithm base 2', 'bits'],
      },
      {
        term: 'First-Order Entropy ($H(S)$)',
        definition:
          'Entropy is a measure of the average uncertainty or information content associated with a random source. In data compression, first-order entropy $H(S) = -\\sum_{i=1}^M p_i \\log_2 p_i$ represents the theoretical minimum average number of bits per symbol required to encode the symbols of an independent source without losing information.',
        keywords: ['average information', 'uncertainty', 'lower bound', 'bits per symbol'],
      },
      {
        term: 'Conditional Entropy ($H(Y|X)$)',
        definition:
          'Conditional entropy measures the average remaining uncertainty about a random symbol $Y$ given that a related or preceding symbol $X$ is already known. Mathematically given by $H(Y \\mid X) = -\\sum_{x,y} P(x,y) \\log_2 P(y \\mid x)$, it is always less than or equal to the unconditional entropy $H(Y)$ whenever correlation exists.',
        keywords: ['remaining uncertainty', 'given context', 'correlation', 'H(Y|X) <= H(Y)'],
      },
      {
        term: 'Shannon’s Source Coding Theorem',
        definition:
          'Shannon’s Source Coding Theorem states that for a discrete memoryless source with entropy $H(S)$, no lossless uniquely decodable code can achieve an average codeword length smaller than $H(S)$ bits per symbol, while optimal block or arithmetic coders can approach $H(S)$ arbitrarily closely.',
        keywords: ['lower bound', 'uniquely decodable', 'average length', 'lossless limit'],
      },
    ],
    theory: [
      {
        heading: 'From Self-Information to Shannon Entropy',
        paragraphs: [
          'In information theory, the term "information" is tied directly to surprise or uncertainty reduction. If an event is guaranteed to happen ($P(A) = 1$), learning that it happened gives zero new information ($-\\log_2 1 = 0$ bits). Conversely, observing a rare symbol ($P(A) = 1/16$) provides $-\\log_2(1/16) = 4$ bits of self-information.',
          'Because a source produces different symbols with different probabilities $p_1, p_2, \\dots, p_M$, we compute the expected (probability-weighted) self-information across the entire alphabet. This weighted average is the first-order entropy $H(S)$. Using logarithm base $2$ expresses entropy directly in bits per symbol, matching binary computer representations.',
        ],
      },
      {
        heading: 'Key Properties of Entropy',
        paragraphs: [
          'Shannon entropy satisfies several mathematical properties that explain how data compression behaves in practice:',
        ],
        bullets: [
          'Non-Negativity: $H(S) \\ge 0$ always, because $0 \\le p_i \\le 1$ implies $-\\log_2 p_i \\ge 0$. Entropy equals $0$ only when one symbol has probability $1$ (zero uncertainty).',
          'Maximum Entropy at Uniform Distribution: For an alphabet of size $M$, $H(S) \\le \\log_2 M$. Equality holds only when all symbols are equally likely ($p_i = 1/M$), meaning a uniform source cannot be compressed by symbol-wise variable-length coding.',
          'Source Coding Lower Bound: Any uniquely decodable symbol code must satisfy $\\bar{L} \\ge H(S)$.',
          'Conditioning Reduces Uncertainty: Knowing a context symbol $X$ never increases average uncertainty about $Y$, so $H(Y \\mid X) \\le H(Y)$, with equality only when $X$ and $Y$ are statistically independent.',
        ],
      },
      {
        heading: 'Why First-Order Entropy Differs from True Source Entropy',
        paragraphs: [
          'First-order entropy assumes each symbol is drawn independently from a fixed histogram. Real data—such as English sentences or natural images—contains strong sequential correlations: in English, the letter "u" almost certainly follows "q", and adjacent pixels in an image usually have nearly identical brightness.',
          'When we model those dependencies, conditional entropy $H(X_n \\mid X_{n-1})$ drops significantly below the first-order estimate $H(X_n)$. That is why context-based compressors (Markov models, PPM, BWT, and spatial image predictors) achieve much higher compression than simple zero-order Huffman coding.',
        ],
      },
    ],
    formulas: [
      {
        name: 'First-Order Entropy',
        latex: 'H(S) = -\\sum_{i=1}^{M} p_i \\log_2 p_i = \\sum_{i=1}^{M} p_i \\log_2 \\left(\\frac{1}{p_i}\\right)',
        variables: [
          { symbol: 'M', meaning: 'Number of distinct symbols in the source alphabet' },
          { symbol: 'p_i', meaning: 'Probability of occurrence of symbol $a_i$ (using $0 \\log_2 0 = 0$)' },
          { symbol: 'H(S)', meaning: 'First-order entropy in bits per symbol' },
        ],
        meaning:
          'Gives the theoretical minimum average bits per symbol achievable when symbols are modeled independently.',
        example: {
          problem: 'Calculate the first-order entropy of the message "1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10" (GTU Winter 2024 Q.1(b)).',
          steps: [
            'Given: Total number of tokens $N = 16$.',
            'Count frequencies: symbols `2, 3, 4, 5, 8, 9` each appear $2$ times ($p = 2/16 = 1/8$); symbols `1, 6, 7, 10` each appear $1$ time ($p = 1/16$).',
            'Self-information for $p = 1/8$: $-\\log_2(1/8) = \\log_2(8) = 3$ bits. Contribution per symbol: $(1/8) \\times 3 = 3/8$. Across $6$ symbols: $6 \\times 3/8 = 18/8 = 2.25$.',
            'Self-information for $p = 1/16$: $-\\log_2(1/16) = \\log_2(16) = 4$ bits. Contribution per symbol: $(1/16) \\times 4 = 1/4$. Across $4$ symbols: $4 \\times 1/4 = 1.00$.',
            'Sum all contributions: $H(S) = 2.25 + 1.00 = 3.25$ bits/symbol.',
          ],
          result: '$H(S) = 3.25\\text{ bits/symbol}$.',
        },
      },
      {
        name: 'Conditional Entropy',
        latex: 'H(Y \\mid X) = -\\sum_{x \\in \\mathcal{X}} \\sum_{y \\in \\mathcal{Y}} P(x, y) \\log_2 P(y \\mid x)',
        variables: [
          { symbol: 'P(x, y)', meaning: 'Joint probability of observing context $x$ and symbol $y$' },
          { symbol: 'P(y \\mid x)', meaning: 'Conditional probability of symbol $y$ given context $x$' },
        ],
        meaning:
          'Measures the average bits per symbol still required once the context $X$ is known.',
      },
    ],
    quickRevisionNotes: [
      'Always use base-2 logarithms so entropy is expressed in bits/symbol: $\\log_2 x = \\ln x / \\ln 2$.',
      'Maximum first-order entropy is $\\log_2 M$ when all $M$ symbols are equiprobable.',
      'Conditional entropy obeys $H(Y \\mid X) \\le H(Y)$, proving why context modeling improves compression.',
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
        'Source models are mathematical descriptions of how data is generated, allowing a compression algorithm to assign accurate probabilities or predictions to incoming symbols.',
      purpose:
        'Different types of data possess different underlying structure: speech reflects physical vocal-tract acoustics, random symbols behave like independent draws, and text or scanned images depend strongly on immediately preceding symbols.',
      whyInCompression:
        'Treating symbols as independent wastes compression potential whenever patterns exist across adjacent symbols. Markov models capture sequential dependencies directly and dramatically reduce conditional entropy.',
      beginnerAnalogy:
        'If you see the letters "th" at the start of a word, you naturally expect "e" or "a" next rather than "z". A probability model only counts how common each letter is overall in the dictionary, whereas a Markov model looks at the last few letters before making a prediction.',
    },
    definitions: [
      {
        term: 'Physical Model',
        definition:
          'A physical model describes a data source using equations or properties derived from the physical process that generates the signal. Examples include modeling vocal-tract resonance in human speech or optical scanning mechanics in document imaging, often paired with statistical residual coding.',
        keywords: ['physical process', 'signal generation', 'domain physics', 'linear prediction'],
      },
      {
        term: 'Probability Model',
        definition:
          'A probability model (also called a zero-order or memoryless model) assumes that each symbol emitted by the source is statistically independent of all previous symbols. It characterizes the source completely through individual symbol occurrence probabilities $P(a_i)$, typically estimated from a frequency histogram.',
        keywords: ['memoryless', 'independent symbols', 'zero-order', 'frequency histogram'],
      },
      {
        term: 'Markov Model ($k$-th Order)',
        definition:
          'A $k$-th order Markov model is a state-based statistical model in which the probability of the next symbol depends strictly on the $k$ immediately preceding symbols (the current state) rather than the entire earlier history. It satisfies $P(x_n \\mid x_{n-1}, \\dots, x_1) = P(x_n \\mid x_{n-1}, \\dots, x_{n-k})$, capturing local sequential correlation.',
        keywords: ['state transition', 'preceding k symbols', 'conditional probability', 'sequential correlation'],
      },
      {
        term: 'Composite Source Model',
        definition:
          'A composite source model represents heterogeneous data that alternates between distinct statistical regimes, such as a scanned page containing text, blank margins, and halftone photographs. It models the output as a switch that selects among multiple individual sub-source models depending on the local region.',
        keywords: ['heterogeneous data', 'sub-sources', 'mode switching', 'mixed documents'],
      },
    ],
    theory: [
      {
        heading: 'Types of Models Used in Data Compression',
        paragraphs: [
          'Selecting an appropriate source model is often the single most important decision when designing a compression system. Even the best entropy coder cannot remove structure that the model fails to capture. In Data Compression, four principal categories of models are used.',
          'First, Physical Models rely on known laws of physics or biology behind data generation. In speech coding, for instance, vocal-tract models predict upcoming audio samples from past samples using linear predictive filters, leaving only small excitation errors to be coded. Second, Probability Models represent the simplest statistical approach: they ignore symbol order, count how often each symbol appears, and estimate $P(a_i) = \\text{count}(a_i) / N$. While easy to build, zero-order probability models miss strong correlations between neighbors.',
          'Third, Markov Models generalize probability models by introducing memory of the past $k$ symbols. In a first-order Markov model ($k = 1$), each distinct previous symbol acts as a state $S_i$, and transition probabilities $P(a_j \\mid S_i)$ specify how likely symbol $a_j$ is to appear next. Fourth, Composite Source Models handle mixed documents by switching dynamically among separate sub-models when data shifts from one statistical pattern to another.',
        ],
        table: {
          headers: ['Model Type', 'Core Assumption', 'Complexity / State Space', 'Typical Compression Application'],
          rows: [
            ['Physical Model', 'Driven by physical generation laws', 'Domain-specific equations', 'Speech coding (LPC vocal-tract model), telemetry'],
            ['Probability Model (Zero-Order)', 'All symbols are independent (i.i.d.)', 'Simple table of size $M$', 'Basic static Huffman coding, raw histograms'],
            ['Markov Model ($k$-th Order)', 'Next symbol depends on last $k$ symbols', '$M^k$ possible states', 'Text compression (PPM), binary fax images (JBIG)'],
            ['Composite Source Model', 'Source switches across multiple regimes', 'Multiple sub-models + switch', 'Mixed text/image scanned pages, CALIC modes'],
          ],
        },
      },
      {
        heading: 'Working Principle and Trade-Offs of Markov Models',
        paragraphs: [
          'Markov models are especially powerful for binary facsimile images and natural language text. Consider a black-and-white scanned document where pixels occur in long horizontal runs of White ($W$) or Black ($B$). Knowing that the current pixel is White makes it overwhelmingly likely (say $95\\%$) that the next pixel is also White, whereas after a Black pixel the chance of seeing Black remains high (say $80\\%$). By maintaining one coding table for State $W$ and a second table for State $B$, the compressor exploits these skewed transition probabilities to cut the average bit rate nearly in half.',
          'However, increasing the Markov order $k$ introduces an important engineering trade-off. For an alphabet of size $M$, a $k$-th order Markov model has $M^k$ possible states. When $k$ grows too large relative to the file size, most states are visited rarely or never, causing unreliable probability estimates and excessive memory use—a phenomenon called context dilution.',
        ],
        bullets: [
          'Entropy Reduction: Markov conditioning guarantees $H_{\\text{Markov}} = \\sum_i P(S_i) H(X \\mid S_i) \\le H_0$.',
          'State Explosion: With ASCII text ($M = 256$), a $3$-rd order table would need $256^3 > 16.7\\text{ million}$ states if stored densely, requiring sparse trie structures as used in PPM.',
          'Non-Stationary Data: Adaptive Markov models update transition counts dynamically to track changing statistics across a file.',
        ],
      },
    ],
    formulas: [
      {
        name: 'First-Order Markov Chain Entropy',
        latex: 'H_{\\text{Markov}} = \\sum_{i=1}^{M} P(S_i) H(X \\mid S_i) = -\\sum_{i=1}^{M} P(S_i) \\sum_{j=1}^{M} P(a_j \\mid S_i) \\log_2 P(a_j \\mid S_i)',
        variables: [
          { symbol: 'S_i', meaning: 'Current Markov state (preceding symbol or context)' },
          { symbol: 'P(S_i)', meaning: 'Stationary probability of being in state $S_i$' },
          { symbol: 'P(a_j \\mid S_i)', meaning: 'Transition probability of emitting symbol $a_j$ from state $S_i$' },
        ],
        meaning:
          'Computes the stationary-weighted conditional entropy across all Markov states, which is always less than or equal to the zero-order entropy.',
        example: {
          problem: 'A binary image has $P(W)=0.8, P(B)=0.2$, with $P(W\\mid W)=0.95, P(B\\mid W)=0.05$ and $P(B\\mid B)=0.80, P(W\\mid B)=0.20$. Compare zero-order entropy and first-order Markov entropy.',
          steps: [
            'Zero-order entropy: $H_0 = -0.8\\log_2(0.8) - 0.2\\log_2(0.2) = 0.2575 + 0.4644 = 0.7219\\text{ bpp}$.',
            'State $W$ conditional entropy: $H(X\\mid W) = -0.95\\log_2(0.95) - 0.05\\log_2(0.05) = 0.2864\\text{ bpp}$.',
            'State $B$ conditional entropy: $H(X\\mid B) = -0.80\\log_2(0.80) - 0.20\\log_2(0.20) = 0.7219\\text{ bpp}$.',
            'Weighted Markov entropy: $H_{\\text{Markov}} = 0.8(0.2864) + 0.2(0.7219) = 0.2291 + 0.1444 = 0.3735\\text{ bpp}$.',
          ],
          result: '$H_{\\text{Markov}} = 0.3735\\text{ bpp}$, nearly $48\\%$ lower than zero-order entropy $H_0 = 0.7219\\text{ bpp}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Physical models use generation physics; Probability models assume independent symbols; Markov models condition on the previous $k$ symbols.',
      'First-order Markov property: $P(x_n \\mid x_{n-1}, x_{n-2}, \\dots) = P(x_n \\mid x_{n-1})$.',
      'In GTU 4-mark and 7-mark modeling answers, include the 2-state ($W/B$) transition diagram and show how $H_{\\text{Markov}} < H_0$.',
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
        'When variable-length binary codewords are transmitted back-to-back without separators or commas, the receiver must be able to parse the bit stream into one and only one sequence of original symbols.',
      purpose:
        'Uniquely Decodable Codes (UDCs) guarantee that decoding is completely unambiguous, while Prefix (Instantaneous) Codes additionally ensure that each codeword can be recognized immediately as soon as its last bit arrives.',
      whyInCompression:
        'Practical entropy coders such as Huffman, Golomb, and Rice coding generate prefix codes because instantaneous decoding eliminates buffering delays and guarantees error-free symbol boundary detection.',
      beginnerAnalogy:
        'Suppose `A = 0`, `B = 1`, and `C = 01`. If you receive the bits `"01"`, you cannot tell whether the sender transmitted `"AB"` or `"C"`. A prefix code forbids any codeword from being the starting pattern of another codeword, eliminating such confusion completely.',
    },
    definitions: [
      {
        term: 'Uniquely Decodable Code (UDC)',
        definition:
          'A variable-length code is uniquely decodable if every finite concatenated sequence of its codewords corresponds to at most one unique sequence of source symbols. In other words, no two distinct source messages can ever encode into the exact same binary bit string.',
        keywords: ['unique sequence', 'no ambiguity', 'concatenated codewords', 'invertible'],
      },
      {
        term: 'Prefix Code (Instantaneous Code)',
        definition:
          'A prefix code is a uniquely decodable code in which no codeword is a prefix (initial segment) of any other codeword in the set. Geometrically, every codeword resides strictly at a leaf node of a binary code tree, allowing the decoder to recognize each symbol instantaneously without looking ahead at future bits.',
        keywords: ['no codeword is prefix', 'leaf node', 'instantaneous decoding', 'zero lookahead'],
      },
      {
        term: 'Dangling Suffix',
        definition:
          'Whenever one codeword $c_i$ is a proper prefix of a longer codeword $c_j$ such that $c_j = c_i s$, the remaining non-empty trailing bit string $s$ is called a dangling suffix. Tracking dangling suffixes across iterations forms the basis of the Sardinas–Patterson test for unique decodability.',
        keywords: ['trailing bits', 'Sardinas-Patterson', 'prefix overlap', 'ambiguity check'],
      },
      {
        term: 'Kraft–McMillan Inequality',
        definition:
          'The Kraft–McMillan inequality states that the codeword lengths $l_1, l_2, \\dots, l_M$ of any binary uniquely decodable code (and any prefix code) must satisfy $\\sum_{i=1}^M 2^{-l_i} \\le 1$. Conversely, given any set of integer lengths satisfying this inequality, at least one binary prefix code with those exact lengths can always be constructed.',
        keywords: ['codeword lengths', 'necessary condition', 'prefix existence', 'Kraft sum <= 1'],
      },
    ],
    theory: [
      {
        heading: 'Hierarchy: Prefix Codes, Uniquely Decodable Codes, and General Codes',
        paragraphs: [
          'Every binary prefix code is automatically uniquely decodable, because as bits arrive left to right, the decoder follows a binary tree from the root and hits a valid codeword leaf before encountering any other codeword. Once at a leaf, it emits that symbol immediately and resets to the root with zero lookahead.',
          'However, the reverse is not always true: a code can be uniquely decodable without being a prefix code. For example, `{0, 01, 011}` violates the prefix property because `0` is a prefix of `01` and `011`. Yet it is still uniquely decodable because `0` always marks the start of a new codeword (acting like a comma). To decode `"010"`, the decoder must look ahead to see the next `0` before knowing that the first codeword was `01` rather than `0`, introducing decoding delay.',
          'It is also important not to confuse the Kraft–McMillan inequality with a sufficient test for a given bit assignment. Satisfying $\\sum 2^{-l_i} \\le 1$ only verifies that the lengths are valid; it does not prove that a specific set of bit strings like `{0, 01, 11, 111}` is uniquely decodable. Only the Sardinas–Patterson algorithm decides unique decodability definitively.',
        ],
        table: {
          headers: ['Property', 'Prefix (Instantaneous) Code', 'Non-Prefix UDC (e.g., Suffix Code)'],
          rows: [
            ['Prefix Condition', 'Strictly satisfied; codewords occupy leaves only', 'Violated; at least one codeword starts another'],
            ['Decoding Delay', 'Zero delay (instantaneous symbol recognition)', 'Requires lookahead until a separating bit or EOF'],
            ['Unique Decodability', 'Guaranteed for every finite or infinite string', 'Guaranteed only if Sardinas–Patterson finds no collision'],
            ['Average Length Bound', 'Achieves same minimum $\\bar{L}$ as any UDC (McMillan)', 'Offers no length advantage over an equivalent prefix code'],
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
          { symbol: 'l_i', meaning: 'Length in bits of the $i$-th codeword' },
        ],
        meaning:
          'Necessary condition for any binary UDC and sufficient condition for the existence of a prefix code with lengths $l_1, \\dots, l_M$.',
      },
    ],
    algorithm: {
      name: 'Sardinas–Patterson Algorithm (Test for Unique Decodability)',
      input: 'A finite set of binary codewords $C = \\{c_1, c_2, \\dots, c_M\\}$.',
      output: 'Determination of whether $C$ is a Prefix Code, a non-prefix UDC, or Not Uniquely Decodable.',
      steps: [
        { text: 'Check the prefix property first: if no codeword is a prefix of any other codeword, $C$ is immediately both a Prefix Code and Uniquely Decodable.', examImportant: true },
        { text: 'Construct the initial dangling-suffix set $S_1$: for every pair $(c_i, c_j) \\in C$ where $c_i$ is a proper prefix of $c_j$ ($c_j = c_i s$), insert the remaining suffix $s$ into $S_1$.', examImportant: true },
        { text: 'Iteratively generate $S_{k+1}$ for $k = 1, 2, \\dots$: compare each dangling suffix $d \\in S_k$ with every codeword $c \\in C$. If $c = d s$, add $s$ to $S_{k+1}$; if $d = c s$, add $s$ to $S_{k+1}$; if $c = d$, add the empty string $\\varepsilon$.', examImportant: true },
        { text: 'Check for failure at each step: if $S_k$ contains any original codeword from $C$ ($S_k \\cap C \\ne \\emptyset$) or contains $\\varepsilon$, halt and conclude the code is NOT uniquely decodable.', examImportant: true },
        { text: 'Check for termination: if $S_k = \\emptyset$ or $S_k$ repeats an earlier set $S_j$ ($j < k$) without ever intersecting $C$, halt and conclude the code IS uniquely decodable.', examImportant: true },
      ],
      workedExample: {
        title: 'Verify C = {0, 11, 101, 1110} (GTU Winter 2024 Q.2(c)-(5))',
        steps: [
          'Prefix check: `11` is a prefix of `1110`, so $C$ is NOT a Prefix code.',
          'Compute $S_1$: `1110` = `11` + `10`, giving $S_1 = \\{10\\}$.',
          'Compute $S_2$: Compare `10` in $S_1$ with `101` in $C$ (`101` = `10` + `1`), giving $S_2 = \\{1\\}$.',
          'Compute $S_3$: Compare `1` in $S_2$ with `11`, `101`, `1110` in $C$, giving $S_3 = \\{1, 01, 110\\}$.',
          'Compute $S_4$: Comparing `01` with `0` gives dangling suffix `1`; comparing `110` with `11` gives `0`; comparing `1` gives `{1, 01, 110}`. Thus $S_4 = \\{0, 1, 01, 110\\}$.',
          'Since `0` belongs to both $S_4$ and $C$ ($S_4 \\cap C \\ne \\emptyset$), stop immediately. Ambiguity witness: `11 + 101 + 11 + 0 = 1110 + 1110 = 11101110`.',
        ],
        result: 'The code `{0, 11, 101, 1110}` is neither a Prefix code nor Uniquely Decodable.',
      },
    },
    quickRevisionNotes: [
      'Every Prefix Code is Uniquely Decodable, but a non-prefix code may still be UDC—always run Sardinas–Patterson before concluding.',
      'Checking Kraft sum $\\le 1$ is necessary for UDC, not sufficient to prove a given codeword set is UDC.',
      'In GTU questions, always construct $S_1, S_2, \\dots$ explicitly and provide an ambiguous binary sequence whenever a code fails.',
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
        'Huffman coding, invented by David A. Huffman in 1952, is an optimal variable-length prefix coding algorithm that builds a binary tree bottom-up so that frequent symbols receive short bit sequences and rare symbols receive longer ones.',
      purpose:
        'For any discrete memoryless source with known symbol probabilities, Huffman coding constructs a prefix-free code that achieves the smallest possible expected codeword length among all symbol-by-symbol prefix codes.',
      whyInCompression:
        'Fixed-length representations like 8-bit ASCII allocate the same number of bits to common spaces or vowels as to rare punctuation. Huffman coding eliminates this coding redundancy cleanly and forms the entropy-coding stage of ZIP, PNG, JPEG, and MP3.',
      beginnerAnalogy:
        'In Morse code, the very common letter `E` is represented by a single dot, whereas rare `Q` takes four signals. Huffman coding formalizes this idea mathematically so that no codeword is ever a prefix of another.',
    },
    definitions: [
      {
        term: 'Huffman Code',
        definition:
          'A Huffman code is an optimal, variable-length prefix-free source code constructed by a greedy bottom-up procedure that repeatedly combines the two symbols or intermediate nodes having the lowest probabilities into a parent node until a single root tree is formed. It achieves minimum expected codeword length $\\bar{L}$ satisfying $H(S) \\le \\bar{L} < H(S) + 1$.',
        keywords: ['optimal prefix code', 'bottom-up', 'lowest probability', 'binary tree'],
      },
      {
        term: 'Minimum Variance Huffman Code',
        definition:
          'A minimum variance Huffman code is a specific valid Huffman tree chosen during probability tie-breaking that achieves the smallest variance $\\sigma^2$ in codeword lengths while keeping the minimum expected length $\\bar{L}$ unchanged. It is obtained by consistently placing a newly merged composite node as high as possible in the sorted list whenever its probability equals that of existing nodes.',
        keywords: ['minimum variance', 'tie-breaking', 'merged node highest', 'uniform lengths'],
      },
      {
        term: 'Codeword Length Variance ($\\sigma^2$)',
        definition:
          'Codeword length variance measures how widely individual codeword bit lengths deviate around the expected codeword length $\\bar{L}$, computed as $\\sigma^2 = \\sum p_i (l_i - \\bar{L})^2$. Keeping variance small stabilizes output bit rates and prevents buffer overflow or underflow in fixed-rate communication links.',
        keywords: ['length spread', 'buffer stability', 'fixed-rate channel', 'expected length'],
      },
    ],
    theory: [
      {
        heading: 'Core Idea and Properties of Optimal Huffman Codes',
        paragraphs: [
          'Suppose we want to encode an alphabet of $M$ symbols with known probabilities $p_1 \\ge p_2 \\ge \\dots \\ge p_M$ into a prefix-free binary code that minimizes the average number of bits per symbol. David Huffman proved that an optimal prefix tree must always satisfy two structural properties: first, symbols with higher probabilities never have longer codewords than symbols with lower probabilities; second, the two least probable symbols must sit as sibling leaves at the deepest level of the tree, having equal length and differing only in their final bit.',
          'Using these two properties recursively leads directly to Huffman’s greedy bottom-up algorithm. First, the algorithm sorts all symbols in descending order of probability. Next, it identifies the two nodes with the lowest probabilities and combines them into a single composite parent node whose probability equals their sum. This process is repeated until only one node remains, which becomes the root of the Huffman tree. Finally, tracing branch labels (`0` and `1`) from the root to each leaf assigns every symbol its unique prefix-free codeword.',
        ],
        bullets: [
          'Two Least Probable Siblings: The two symbols with the smallest probabilities always share the longest codeword length and differ only in the last bit.',
          'Monotonic Length Ordering: If $P(a_i) > P(a_j)$, then optimal codeword lengths satisfy $l_i \\le l_j$.',
          'Full Binary Tree Structure: For $M$ source symbols, a Huffman tree has exactly $M$ leaf nodes and $M - 1$ internal nodes, with no internal node having only a single child.',
          'Optimality Bound: For any symbol-by-symbol prefix code, Huffman achieves the minimum average length $\\bar{L}$ within $H(S) \\le \\bar{L} < H(S) + p_{\\max} + 0.086$.',
        ],
      },
      {
        heading: 'Minimum Variance Tie-Breaking and Why It Matters',
        paragraphs: [
          'During tree construction, a newly combined parent node often has the exact same probability as one or more unmerged symbols in the list. Placing the combined node at the bottom of the tied group versus placing it at the top leads to two different valid Huffman trees. Both trees achieve the exact same minimum average codeword length $\\bar{L}$, yet their individual codeword lengths differ significantly.',
          'If we place the merged composite node as high as possible above equal-weight nodes, the older unmerged nodes are merged earlier and the composite subtree stops growing deeper. As a result, the lengths of all codewords cluster tightly around the mean $\\bar{L}$, producing a Minimum Variance Huffman code. On a communication channel transmitting data at a constant rate, small length variance reduces sudden bursts of long codewords and prevents hardware buffer overflow or underflow.',
        ],
        table: {
          headers: ['Tie-Breaking Rule (for p = [0.35, 0.20, 0.15, 0.15, 0.10, 0.05])', 'Resulting Lengths', 'Expected Length $\\bar{L}$', 'Length Variance $\\sigma^2$'],
          rows: [
            ['Minimum Variance (Place merged node highest)', '$[2, 2, 3, 3, 3, 3]$', '$2.45$ bits/symbol', '$0.2475$'],
            ['Standard (Keep merged node lowest)', '$[1, 3, 3, 3, 4, 4]$', '$2.45$ bits/symbol', '$1.2475$'],
          ],
        },
      },
      {
        heading: 'Limitations of Static Huffman Coding',
        paragraphs: [
          'Despite being optimal for single-symbol prefix coding, static Huffman coding has two well-known practical limitations:',
        ],
        bullets: [
          'Two-Pass Overhead: Static Huffman requires knowing symbol probabilities in advance, forcing either two passes over the file plus transmitting the code table header, or relying on a fixed pre-trained table.',
          'One-Bit-Per-Symbol Floor: Every symbol must receive at least $1$ bit. If a binary source has $P(0) = 0.95$ and $P(1) = 0.05$ ($H = 0.286$ bits), single-symbol Huffman still uses $1.0$ bit/symbol unless symbols are grouped into blocks or Arithmetic coding is used.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Expected Code Length, Efficiency & Codeword Length Variance',
        latex: '\\bar{L} = \\sum_{i=1}^{M} p_i l_i, \\qquad \\eta = \\frac{H(S)}{\\bar{L}} \\times 100\\%, \\qquad \\sigma^2 = \\sum_{i=1}^{M} p_i (l_i - \\bar{L})^2',
        variables: [
          { symbol: 'p_i', meaning: 'Probability of the $i$-th symbol' },
          { symbol: 'l_i', meaning: 'Bit length of the assigned Huffman codeword' },
          { symbol: '\\bar{L}', meaning: 'Expected (average) codeword length in bits per symbol' },
          { symbol: '\\eta', meaning: 'Coding efficiency percentage' },
          { symbol: '\\sigma^2', meaning: 'Variance of codeword lengths around $\\bar{L}$' },
        ],
        meaning:
          'Measures how closely the Huffman code approaches Shannon entropy and how uniformly codeword lengths are distributed.',
        example: {
          problem: 'Compute entropy, minimum-variance Huffman codes, and expected length for $p = [0.35, 0.20, 0.15, 0.15, 0.10, 0.05]$ (GTU Winter 2025 Q.1(c)).',
          steps: [
            'Source entropy: $H(S) = -(0.35\\log_2 0.35 + 0.20\\log_2 0.20 + 2\\times 0.15\\log_2 0.15 + 0.10\\log_2 0.10 + 0.05\\log_2 0.05) = 0.5301 + 0.4644 + 0.4105 + 0.4105 + 0.3322 + 0.2161 = 2.3639$ bits/symbol.',
            'Minimum-variance merges yield lengths $[2, 2, 3, 3, 3, 3]$ (for example, $a_1$: `00`, $a_2$: `10`, $a_3$: `011`, $a_4$: `010`, $a_5$: `110`, $a_6$: `111`).',
            'Expected length: $\\bar{L} = 0.35(2) + 0.20(2) + 0.15(3) + 0.15(3) + 0.10(3) + 0.05(3) = 0.70 + 0.40 + 1.35 = 2.45$ bits/symbol.',
            'Redundancy $= 2.45 - 2.3639 = 0.0861$ bits/symbol; Efficiency $\\eta = (2.3639 / 2.45) \\times 100\\% = 96.48\\%$.',
          ],
          result: '$H(S) = 2.3639$ bits/symbol, $\\bar{L} = 2.45$ bits/symbol, efficiency $= 96.48\\%$.',
        },
      },
    ],
    algorithm: {
      name: 'Huffman & Minimum-Variance Construction Algorithm',
      input: 'Source alphabet $\\{a_1, \\dots, a_M\\}$ with probabilities $\\{p_1, \\dots, p_M\\}$.',
      output: 'Optimal binary prefix tree and corresponding codeword table.',
      steps: [
        { text: 'Arrange all $M$ source symbols as leaf nodes sorted in descending order of probability.', examImportant: true },
        { text: 'Select the two nodes having the smallest probabilities and merge them into a new parent node whose probability is equal to their sum.', examImportant: true },
        { text: 'Label the two branches connecting the parent to its children with `0` (upper/left branch) and `1` (lower/right branch).', examImportant: true },
        { text: 'Reinsert the newly formed composite node into the sorted probability list. To obtain a Minimum Variance Huffman code, place the composite node above any existing nodes having the same probability.', examImportant: true },
        { text: 'Repeat Steps 2–4 until only a single root node with probability $1.0$ remains.', examImportant: true },
        { text: 'Read each symbol’s unique binary codeword by tracing branch bits from the root down to its leaf.', examImportant: true },
      ],
      workedExample: {
        title: 'Minimum Variance Tie-Breaking on {a1:0.35, a2:0.20, a3:0.15, a4:0.15, a5:0.10, a6:0.05}',
        steps: [
          'Step 1: Combine the two smallest symbols $a_5(0.10)$ and $a_6(0.05)$ to form $N_1(0.15)$.',
          'Step 2: Three nodes now share probability $0.15$: $N_1, a_3, a_4$. Placing $N_1$ at the top of the $0.15$ tie puts $a_3(0.15)$ and $a_4(0.15)$ at the bottom, so they merge next into $N_2(0.30)$.',
          'Step 3: Remaining list in descending order is $[a_1(0.35), N_2(0.30), a_2(0.20), N_1(0.15)]$. Merge the bottom two: $a_2(0.20)$ and $N_1(0.15)$ into $N_3(0.35)$.',
          'Step 4: Now $N_3(0.35)$ ties with $a_1(0.35)$. Placing merged node $N_3$ above $a_1$ yields $[N_3(0.35), a_1(0.35), N_2(0.30)]$. Merge $a_1(0.35)$ and $N_2(0.30)$ into $N_4(0.65)$.',
          'Step 5: Finally, merge $N_4(0.65)$ (left, `0`) and $N_3(0.35)$ (right, `1`) into Root($1.00$). The resulting lengths are $[2, 2, 3, 3, 3, 3]$ with $\\sigma^2 = 0.2475$, compared to $[1, 3, 3, 3, 4, 4]$ with $\\sigma^2 = 1.2475$ when merged nodes stay lowest.',
        ],
        result: 'Minimum-variance code lengths $[2, 2, 3, 3, 3, 3]$, $\\bar{L} = 2.45$, $\\sigma^2 = 0.2475$.',
      },
    },
    quickRevisionNotes: [
      'Huffman coding produces the optimal symbol-by-symbol prefix code satisfying $H(S) \\le \\bar{L} < H(S) + 1$.',
      'Minimum variance rule: whenever a merged node ties in probability with other nodes, move the merged node as high as possible in the list.',
      'Static Huffman requires prior probabilities (two passes or header overhead) and cannot assign fewer than $1$ bit per symbol.',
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
        'Adaptive (Dynamic) Huffman coding is a one-pass compression algorithm that constructs and continuously updates the Huffman tree on the fly as each symbol is read, eliminating the need to transmit a frequency table ahead of the data.',
      purpose:
        'It makes Huffman coding practical for real-time data streams, unknown probability distributions, and files whose symbol frequencies shift from one section to another.',
      whyInCompression:
        'Static Huffman coding requires two passes over the input and extra header bits for the code table. Adaptive Huffman begins with an empty tree containing only an NYT (Not Yet Transmitted) node and keeps encoder and decoder synchronized after every symbol.',
      beginnerAnalogy:
        'Instead of taking a full attendance survey before assigning seats in a lecture hall, Adaptive Huffman dynamically swaps seats as students arrive—moving the students who show up most often into the front rows closest to the door.',
    },
    definitions: [
      {
        term: 'Adaptive (Dynamic) Huffman Coding',
        definition:
          'Adaptive Huffman coding (developed by Faller, Gallager, and Knuth as the FGK algorithm, and later refined by Vitter) is a single-pass entropy coding scheme that updates its binary code tree dynamically after every symbol. Because both encoder and decoder apply identical update steps, no probability table needs to be transmitted.',
        keywords: ['single pass', 'FGK algorithm', 'dynamic tree', 'no header overhead'],
      },
      {
        term: 'NYT (Not Yet Transmitted) Node',
        definition:
          'The NYT node is a special zero-weight leaf node maintained inside the Adaptive Huffman tree to represent all symbols that have not yet appeared in the input stream. Whenever an unseen symbol arrives, the encoder emits the current path to the NYT node followed by the symbol’s fixed-length initial binary code, then splits the NYT node to add the new symbol.',
        keywords: ['zero weight', 'unseen symbol', 'escape path', 'spawns two children'],
      },
      {
        term: 'Sibling Property',
        definition:
          'The Sibling Property is the necessary and sufficient condition for a weighted binary tree to be a valid Huffman tree. It states that all nodes in the tree can be numbered in ascending order $1, 2, \\dots, 2n-1$ (with the root at $2n-1$) such that node weights are non-decreasing and each pair of sibling nodes occupies consecutive numbers.',
        keywords: ['sibling property', 'node numbering', 'non-decreasing weights', 'Huffman optimality'],
      },
    ],
    theory: [
      {
        heading: 'Significance Over Static Huffman Coding',
        paragraphs: [
          'Static Huffman coding faces a major limitation in communication systems: it must read the entire message twice—first to count symbol frequencies and build the tree, and second to encode the symbols—and must send the tree structure as side overhead. In live network links or huge files, buffering the entire message first is often impractical.',
          'Adaptive Huffman coding removes this limitation by starting with no prior knowledge of symbol statistics. Both encoder and decoder initialize their trees with a single NYT node of weight $0$. After each symbol is transmitted and decoded, both sides run the exact same Update Procedure, ensuring their trees remain identical at all times while adapting smoothly to changing local statistics.',
        ],
        bullets: [
          'Single-Pass Streaming: Processes data immediately as it arrives without buffering the entire file.',
          'Zero Header Overhead: Saves bandwidth on small or medium messages since no codebook table is transmitted.',
          'Local Adaptability: Dynamically shortens codewords for symbols that become frequent in the current portion of a mixed file.',
          'Limitation: Per-symbol tree swaps add computational overhead, and a single channel bit error can desynchronize the encoder and decoder trees.',
        ],
      },
      {
        heading: 'Working Principle: Encoding, Initial NYT Coding, and Update Procedure',
        paragraphs: [
          'For an alphabet of size $m$, each unseen symbol needs a compact initial binary code when it appears for the very first time. We decompose $m = 2^e + r$ with $0 \\le r < 2^e$. For the $26$ lowercase English letters, $26 = 2^4 + 10$, giving $e = 4$ and $r = 10$. For the $k$-th letter ($1 \\le k \\le m$), if $k \\le 2r$, it is transmitted using the $(e+1)$-bit binary representation of $k - 1$; otherwise it uses the $e$-bit binary representation of $k - r - 1$.',
          'During encoding, if an incoming symbol is already in the tree, the encoder simply sends the binary path from the root to that symbol’s leaf. If the symbol is new, it sends the path from the root to the current NYT node followed by the symbol’s fixed initial code, and splits NYT into a new NYT left child (weight $0$) and the new symbol leaf on the right (weight $1$).',
          'After encoding or splitting, the tree must be checked so the Sibling Property holds before incrementing node weights. Starting from the updated node and climbing toward the root, whenever a node is not the highest-numbered node in its equal-weight block (excluding its own parent), it swaps positions in the tree with that highest-numbered node while keeping node numbers fixed in place, and then increments its weight by $1$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Adaptive NYT Fixed-Code Parameterization',
        latex: 'm = 2^e + r \\quad (0 \\le r < 2^e), \\qquad \\text{Code}(a_k) = \\begin{cases} \\text{bin}_{e+1}(k - 1), & 1 \\le k \\le 2r \\\\ \\text{bin}_{e}(k - r - 1), & k > 2r \\end{cases}',
        variables: [
          { symbol: 'm', meaning: 'Total number of symbols in the source alphabet (e.g., $26$ for English lowercase)' },
          { symbol: 'e, r', meaning: 'Integer exponent and remainder satisfying $m = 2^e + r$' },
          { symbol: 'k', meaning: '1-based index of the newly encountered symbol ($1 \\le k \\le m$)' },
        ],
        meaning:
          'Assigns a unique prefix-free fixed-width binary code to each symbol on its very first occurrence right after the NYT path.',
      },
    ],
    algorithm: {
      name: 'FGK (Faller–Gallager–Knuth) Encoding, Decoding & Update Procedure',
      input: 'Stream of symbols $x_1, x_2, \\dots$ over an alphabet of size $m$.',
      output: 'Adaptive binary bitstream (Encoder) or exact reconstructed symbol stream (Decoder).',
      steps: [
        { text: 'Initialize the tree with a single root node labeled `NYT`, having weight $0$ and maximum node number $2m - 1$ (for example, $51$ when $m = 26$).', examImportant: true },
        { text: 'Encoding: If incoming symbol $x$ is already in the tree, output the root-to-leaf path bits for $x$. If $x$ is new, output the root-to-NYT path bits (empty for the very first symbol) followed by the fixed-length initial code for $x$.', examImportant: true },
        { text: 'Update for New Symbol: Split the current `NYT` node into two children—a new left `NYT` child (number $-2$, weight $0$) and a right leaf child for $x$ (number $-1$, weight $1$). Assign weight $1$ to the old `NYT` node (now internal) and set the current node pointer to its parent.', examImportant: true },
        { text: 'Update for Existing Symbol: Set the current node pointer directly to the leaf node corresponding to $x$.', examImportant: true },
        { text: 'Sibling-Property Swap Check: While the current node is not null, check if there is another node (other than its parent) with the exact same weight and a higher node number. If so, swap the two subtrees while keeping all node numbers fixed in place.', examImportant: true },
        { text: 'Increment the current node’s weight by $1$, move the pointer to its parent, and repeat Step 5 until the root is updated.', examImportant: true },
        { text: 'Decoding: Read bits from the root until reaching a leaf. If it is `NYT`, read the next $e$ bits (and $1$ more bit if the value is $< r$) to identify the new symbol; then run the exact same Update Procedure.', examImportant: true },
      ],
      workedExample: {
        title: 'FGK Trace on "a a r d v a r k" (GTU Winter 2024 Q.2 OR(c))',
        steps: [
          'Setup ($m=26, e=4, r=10$): Root `NYT` starts at `#51`, weight $0$. For $k \\le 20$, use 5-bit `bin(k-1)`; for $k > 20$, use 4-bit `bin(k-11)`.',
          '1. `a` ($k=1$, new): Emit `00000`. Split `#51` into `#49(NYT:0)` and `#50(a:1)`; `#51` gets weight $1$.',
          '2. `a` (existing): Emit `1`. Increment `#50(a)` to $2$ and `#51` to $2$ (no swap needed).',
          '3. `r` ($k=18$, new -> `10001`): Emit NYT path `0` + `10001`. Split `#49` into `#47(NYT:0)` and `#48(r:1)`; `#49` becomes $1$, `#51` becomes $3$.',
          '4. `d` ($k=4$, new -> `00011`): Emit NYT path `00` + `00011`. Split `#47` into `#45(NYT:0)` and `#46(d:1)`; `#47` becomes $1$, `#49` becomes $2$, `#51` becomes $4$.',
          '5. `v` ($k=22 > 20$, new -> 4-bit `1011`): Emit NYT path `000` + `1011`. Split `#45` into `#43(NYT:0)` and `#44(v:1)`; `#45` becomes $1$. Climbing to `#47(w=1)`: swaps with `#48(r, w=1)`, then `#47` (now `#48`) increments to $2$. Climbing to `#49(w=2)`: swaps with `#50(a, w=2)`, placing `a` at `#49(w=2)` on the left and the remaining subtree at `#50(w=3)` on the right; `#51` becomes $5$.',
          '6. `a` (existing): Emit `0`. Increment `#49(a)` to $3$ and `#51` to $6$.',
          '7. `r` (existing): Emit `10`. Increment `#47(r)` to $2$, `#50` to $4$, and `#51` to $7$.',
          '8. `k` ($k=11$, new -> `01010`): Emit NYT path `1100` + `01010`. Split `#43` into `#41(NYT:0)` and `#42(k:1)`. Climbing to `#45(w=1)`: swaps with `#46(d, w=1)`, updating ancestors to `#46:2`, `#48:3`, `#50:5`, `#51:8`.',
        ],
        result: 'Complete bitstream: `00000 1 010001 0000011 0001011 0 10 110001010` ($39$ bits vs. $64$ bits for 8-bit ASCII).',
      },
    },
    quickRevisionNotes: [
      'Encoder and decoder execute the exact same Update Procedure after every symbol, keeping both trees synchronized without headers.',
      'During a block swap, subtree contents move while node numbers stay fixed in place.',
      'In `"aardvark"`, the key swap step occurs on `v` (`#47` swaps with `#48`, then `#49` swaps with `#50`) and on `k` (`#45` swaps with `#46`).',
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
        'Golomb coding, introduced by Solomon W. Golomb in 1966, is an optimal prefix-free variable-length code family designed specifically for non-negative integers ($n = 0, 1, 2, \\dots$) that follow a geometric probability distribution.',
      purpose:
        'Rather than constructing and storing a huge Huffman tree for unbounded integers such as run lengths or pixel prediction errors, Golomb coding computes a unique prefix codeword mathematically on the fly using a single integer parameter $m$.',
      whyInCompression:
        'Prediction residuals and run lengths strongly favor small non-negative integers near zero. Golomb coding requires virtually zero memory and achieves optimal prefix-code efficiency for geometric sources.',
      beginnerAnalogy:
        'To describe a number like `13` in buckets of size `9`, you simply state "1 full bucket of 9, plus remainder 4". You tally the full buckets with simple strokes (`10`) and write the small remainder cleanly in compact binary.',
    },
    definitions: [
      {
        term: 'Golomb Code ($G_m(n)$)',
        definition:
          'A Golomb code is a parameterized, prefix-free variable-length code for encoding non-negative integers $n \\ge 0$ using a positive integer parameter $m$. It divides $n$ by $m$ into a quotient $q = \\lfloor n/m \\rfloor$, encoded in unary, and a remainder $r = n \\bmod m$, encoded in truncated binary, making it optimal for geometrically distributed integers.',
        keywords: ['non-negative integer', 'parameter m', 'unary quotient', 'truncated binary'],
      },
      {
        term: 'Truncated Binary Encoding',
        definition:
          'Truncated binary encoding is a variable-width binary representation for $m$ equally likely remainders $r \\in \\{0, 1, \\dots, m-1\\}$ when $m$ is not a power of two. Letting $c = \\lceil \\log_2 m \\rceil$ and $t = 2^c - m$, the first $t$ remainders ($r < t$) use $(c-1)$ bits while the remaining $m - t$ remainders use $c$ bits representing $(r + t)$, saving one bit whenever possible without losing prefix uniqueness.',
        keywords: ['remainder r', 'cutoff t', 'prefix-free', 'c bits and c-1 bits'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle of Golomb Coding',
        paragraphs: [
          'Suppose a source generates non-negative integers $n \\in \\{0, 1, 2, \\dots\\}$ whose probabilities decay geometrically: $P(n) = (1 - p) p^n$ for some $0 < p < 1$. Building a static Huffman table for all integers would be infinite, yet Golomb proved that splitting $n$ by a carefully chosen divisor $m$ (specifically $m \\approx \\lceil -1 / \\log_2 p \\rceil$) yields an optimal prefix code.',
          'To encode $n$ with parameter $m \\ge 1$, we first compute the quotient $q = \\lfloor n / m \\rfloor$ and remainder $r = n \\bmod m$, so $n = q m + r$ with $0 \\le r < m$. The quotient $q$ is encoded in unary using $q$ ones followed by a single terminating `0` (following Khalid Sayood’s standard convention: $q=0 \\to$ `0`, $q=1 \\to$ `10`, $q=2 \\to$ `110`). Because the terminating `0` marks the exact end of the quotient, the decoder immediately knows where the remainder begins.',
          'Next, the remainder $r$ is encoded using truncated binary over $m$ symbols. Let $c = \\lceil \\log_2 m \\rceil$ and $t = 2^c - m$. If $r < t$, we emit the $(c-1)$-bit binary representation of $r$. Otherwise ($r \\ge t$), we emit the $c$-bit binary representation of $r + t$. Notice how clever this is: the decoder reads the first $c - 1$ bits of the remainder; if their integer value is strictly less than $t$, the remainder is already complete! If their value is $\\ge t$, the decoder reads one more bit and subtracts $t$ to recover $r$.',
        ],
        bullets: [
          'When $m$ is a Power of Two ($m = 2^k$): The threshold becomes $t = 2^k - 2^k = 0$, so every remainder $r$ uses a standard $k$-bit binary integer. This fast special case is known as a Rice code.',
          'Prefix Property Proof: The unary prefix is self-delimiting via its trailing `0`, and the truncated binary suffix satisfies the prefix property over $\\{0, \\dots, m-1\\}$.',
          'Low Memory Requirement: No codebook or Huffman tree needs to be stored or transmitted—only the single integer parameter $m$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Golomb Quotient, Remainder & Truncated Binary Rules',
        latex: 'q = \\left\\lfloor \\frac{n}{m} \\right\\rfloor, \\quad r = n \\bmod m, \\quad c = \\lceil \\log_2 m \\rceil, \\quad t = 2^c - m',
        variables: [
          { symbol: 'n', meaning: 'Non-negative integer to be encoded ($n \\ge 0$)' },
          { symbol: 'm', meaning: 'Positive Golomb coding parameter ($m \\ge 1$)' },
          { symbol: 'q', meaning: 'Quotient encoded in unary ($q$ ones followed by `0`)' },
          { symbol: 'r', meaning: 'Remainder ($0 \\le r < m$): $(c-1)$-bit `bin(r)` if $r < t$, else $c$-bit `bin(r+t)`' },
        ],
        meaning:
          'Generates a uniquely decodable prefix codeword for every non-negative integer $n$ using only integer division and bit shifts.',
        example: {
          problem: 'Find the Golomb code for $n = 8, 9, 10, 11, 12, 13$ with parameter $m = 9$ (GTU Winter 2023 Q.2 OR(c)).',
          steps: [
            'Given: $m = 9$, $n \\in \\{8, 9, 10, 11, 12, 13\\}$.',
            'Compute $c = \\lceil \\log_2 9 \\rceil = 4$ and threshold $t = 2^4 - 9 = 16 - 9 = 7$.',
            'Truncated binary rule: for $r \\in \\{0, \\dots, 6\\}$ ($r < 7$), use $3$-bit `bin(r)`; for $r \\in \\{7, 8\\}$ ($r \\ge 7$), use $4$-bit `bin(r + 7)`.',
            '$n = 8$: $q = 0$ (`0`), $r = 8 \\ge 7 \\implies$ $4$-bit `bin(8+7=15)` = `1111` $\\implies$ `01111`.',
            '$n = 9$: $q = 1$ (`10`), $r = 0 < 7 \\implies$ $3$-bit `000` $\\implies$ `10000`.',
            '$n = 10$: $q = 1$ (`10`), $r = 1 < 7 \\implies$ $3$-bit `001` $\\implies$ `10001`.',
            '$n = 11$: $q = 1$ (`10`), $r = 2 < 7 \\implies$ $3$-bit `010` $\\implies$ `10010`.',
            '$n = 12$: $q = 1$ (`10`), $r = 3 < 7 \\implies$ $3$-bit `011` $\\implies$ `10011`.',
            '$n = 13$: $q = 1$ (`10`), $r = 4 < 7 \\implies$ $3$-bit `100` $\\implies$ `10100`.',
          ],
          result: 'Golomb codes ($m=9$): $8 \\to$ `01111`, $9 \\to$ `10000`, $10 \\to$ `10001`, $11 \\to$ `10010`, $12 \\to$ `10011`, $13 \\to$ `10100`.',
        },
      },
    ],
    algorithm: {
      name: 'Golomb Encoding & Decoding Procedure',
      input: 'Non-negative integer $n$ (or bitstream) and positive parameter $m$.',
      output: 'Prefix-free binary Golomb codeword (or decoded integer $n$).',
      steps: [
        { text: 'Compute $c = \\lceil \\log_2 m \\rceil$ and threshold $t = 2^c - m$.', examImportant: true },
        { text: 'Encode Quotient: Calculate $q = \\lfloor n / m \\rfloor$ and write $q$ ones (`1`) followed by one zero (`0`).', examImportant: true },
        { text: 'Encode Remainder: Calculate $r = n \\bmod m$. If $r < t$, append the $(c - 1)$-bit binary representation of $r$; otherwise append the $c$-bit binary representation of $(r + t)$.', examImportant: true },
        { text: 'Decode: Count leading `1`s until the first `0` to obtain $q$. Read the next $(c - 1)$ bits as integer $x$. If $x < t$, set $r = x$; otherwise read $1$ additional bit to form $c$-bit integer $x$ and set $r = x - t$. Reconstruct $n = qm + r$.', examImportant: true },
      ],
      workedExample: {
        title: 'Design Golomb Code for m = 7 and n = 0 to 9 (GTU Winter 2025 Q.2(a))',
        steps: [
          'For $m = 7$: $c = \\lceil \\log_2 7 \\rceil = 3$ and $t = 2^3 - 7 = 8 - 7 = 1$.',
          'Hence $r = 0$ uses $(c-1) = 2$ bits (`00`), while $r \\in \\{1..6\\}$ use $3$-bit binary of $(r + 1)$ (`010` through `111`).',
          'For $n = 0..6$: $q = 0$ (`0`), giving `000, 0010, 0011, 0100, 0101, 0110, 0111`.',
          'For $n = 7, 8, 9$: $q = 1$ (`10`), giving `1000, 10010, 10011`.',
        ],
        result: '0:`000`, 1:`0010`, 2:`0011`, 3:`0100`, 4:`0101`, 5:`0110`, 6:`0111`, 7:`1000`, 8:`10010`, 9:`10011`.',
      },
    },
    quickRevisionNotes: [
      'Always start Golomb numericals by computing $c = \\lceil \\log_2 m \\rceil$ and $t = 2^c - m$.',
      'Remainders $0 \\le r < t$ take $(c - 1)$ bits of $r$; remainders $r \\ge t$ take $c$ bits of $(r + t)$.',
      'State the unary convention explicitly ($q$ ones + `0`, following Sayood’s textbook).',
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
        'Rice coding, developed by Robert F. Rice at NASA’s Jet Propulsion Laboratory, is a fast, hardware-friendly adaptive entropy coding method equivalent to Golomb coding restricted to powers of two ($m = 2^k$).',
      purpose:
        'Setting the divisor $m = 2^k$ eliminates integer division and modulo operations, replacing them with simple bit shifts and bit masks while allowing fast block-by-block adaptation.',
      whyInCompression:
        'Because prediction errors in images and audio fluctuate across regions, Rice coding can evaluate multiple split parameters $k$ on small blocks of samples in parallel and choose the shortest code immediately—powering CCSDS space telemetry, FLAC audio, and JPEG-LS.',
      beginnerAnalogy:
        'Instead of doing long division by 7, Rice coding simply snips off the last $k$ bits of a binary number with scissors as the remainder and counts the remaining upper bits as tallies.',
    },
    definitions: [
      {
        term: 'Rice Code',
        definition:
          'A Rice code is a special case of a Golomb code where the parameter $m$ is constrained to a power of two ($m = 2^k$). For any non-negative integer $y$, the $k$ least-significant bits form the binary remainder directly, while the remaining upper bits ($q = \\lfloor y / 2^k \\rfloor$) are coded in unary, enabling division-free bit-level execution.',
        keywords: ['power of 2', 'm = 2^k', 'k least-significant bits', 'bit-shift'],
      },
      {
        term: 'Fundamental Sequence (FS)',
        definition:
          'In the CCSDS Rice coding architecture, the Fundamental Sequence is the standard unary code ($k = 0$ option) representing a non-negative integer $q$ as $q$ zeros followed by a terminating `1` (or $q$ ones followed by a terminating `0` in Sayood’s notation).',
        keywords: ['unary code', 'k=0 option', 'CCSDS', 'quotient prefix'],
      },
      {
        term: 'Signed-to-Unsigned Interleaving Map',
        definition:
          'The signed-to-unsigned mapping converts signed prediction residuals $d \\in \\mathbb{Z}$ (which may be positive, negative, or zero) into non-negative integers $y \\ge 0$ while keeping small-magnitude errors near zero via $y = 2d$ for $d \\ge 0$ and $y = 2|d| - 1$ for $d < 0$.',
        keywords: ['prediction residual', 'non-negative mapping', 'interleaving', '0, -1, 1, -2'],
      },
    ],
    theory: [
      {
        heading: 'How Rice Coding Works (Block-Adaptive Architecture)',
        paragraphs: [
          'General Golomb coding works well when source statistics stay constant, but real signals like satellite images or music contain quiet flat regions mixed with detailed textures. Robert Rice solved this by combining a power-of-two Golomb structure ($m = 2^k$) with a block-adaptive selector.',
          'First, a preprocessor (such as DPCM spatial prediction) removes local correlation and produces signed integer residuals $d_i$ clustered around $0$. Because Golomb–Rice codes operate on non-negative integers, each signed residual $d_i$ is interleaved into a non-negative integer $y_i$: zero maps to $0$, $-1$ maps to $1$, $+1$ maps to $2$, $-2$ maps to $3$, and so on. This preserves the monotonic decay of probabilities away from zero.',
          'Next, a sequence of $J$ samples (for example, $J = 16$) is grouped into a block and tested across several coding options in parallel. For a chosen $k$-split option, each $y_i$ is split directly in binary: its $k$ least-significant bits are copied verbatim, and its upper bits $q_i = y_i \\gg k$ are emitted in unary. Additional options handle blocks of all zeros (zero-block option) or noisy uncompressible blocks (backup option sending raw uncoded samples). Whichever option yields the fewest total bits for that block is selected and marked with a short option-ID header.',
        ],
        bullets: [
          'Division-Free Hardware Implementation: Computing $q$ and $r$ requires only a bit shift and a mask, avoiding slow division hardware.',
          'Guaranteed Worst-Case Expansion Bound: Whenever noise causes expansion, the uncoded backup option caps overhead to a tiny option-ID header.',
          'Applications: Standardized in CCSDS space-probe telemetry, lossless audio codecs (FLAC, Shorten), and JPEG-LS image compression.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Signed Residual Mapping & Rice Codeword Length',
        latex: 'y = \\begin{cases} 2d, & d \\ge 0 \\\\ 2|d| - 1, & d < 0 \\end{cases} \\qquad \\text{Length}(y, k) = \\left\\lfloor \\frac{y}{2^k} \\right\\rfloor + 1 + k',
        variables: [
          { symbol: 'd', meaning: 'Signed integer prediction error or residual' },
          { symbol: 'y', meaning: 'Mapped non-negative integer ($y \\ge 0$)' },
          { symbol: 'k', meaning: 'Number of least-significant split bits ($m = 2^k$)' },
        ],
        meaning:
          'Maps signed errors monotonically onto non-negative integers and gives the exact encoded length of each Rice codeword.',
        example: {
          problem: 'Encode signed residual $d = -7$ using Rice coding with $k = 2$ ($m = 4$).',
          steps: [
            'Step 1 (Signed Mapping): Since $d = -7 < 0$, $y = 2|-7| - 1 = 13$.',
            'Step 2 (Binary Representation): $13_{10} = 01101_2$.',
            'Step 3 (Split at $k = 2$): The $k = 2$ least-significant bits are `01` (remainder $r = 1$).',
            'Step 4 (Unary Quotient): Upper bits are `011` ($q = 3$), coded in unary as `1110`.',
            'Step 5 (Concatenate): Combine unary prefix `1110` and split suffix `01` to obtain `111001`.',
          ],
          result: 'Rice codeword for $d = -7$ ($y = 13, k = 2$) is `111001` ($6$ bits).',
        },
      },
    ],
    quickRevisionNotes: [
      'A Rice code is simply a Golomb code with $m = 2^k$, eliminating division and truncated-binary offsets.',
      'Always recall the signed-to-unsigned mapping: $0 \\to 0, -1 \\to 1, +1 \\to 2, -2 \\to 3$.',
      'In CCSDS Rice coding, each block of $J$ samples selects the best option among Zero-Block, Fundamental Sequence ($k=0$), $k$-split options, and Backup.',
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
        'Unlike Huffman coding, which maps single symbols into variable-length bit strings, Tunstall coding (developed by Brian Parker Tunstall in 1967) is an optimal variable-to-fixed length coding technique that parses variable-length input symbol sequences into fixed-length $n$-bit binary codewords.',
      purpose:
        'Fixed-length output codes completely prevent bit-framing synchronization errors, simplify random access and parallel hardware decoding, and achieve compression below $1$ bit per source symbol on skewed alphabets.',
      whyInCompression:
        'When one symbol occurs $80\\%$ or $90\\%$ of the time, single-symbol Huffman still spends at least $1$ full bit per symbol. Tunstall coding packs common multi-symbol runs like `"AAA"` into single fixed-width codewords, beating the $1$-bit-per-symbol barrier cleanly.',
      beginnerAnalogy:
        'Instead of wrapping every single snack in custom-sized paper bags (variable-length bits), Tunstall packs popular multi-snack combos like `"AAA"` and `"AAB"` into uniform, standardized shipping boxes of identical $n$-bit size.',
    },
    definitions: [
      {
        term: 'Tunstall Code',
        definition:
          'A Tunstall code is an optimal variable-to-fixed length prefix-free source code in which variable-length strings of source symbols are parsed and mapped to fixed-length $n$-bit binary codewords (forming a codebook of up to $2^n$ entries). It maximizes the expected number of input symbols represented per codeword, minimizing the average bit rate per source symbol.',
        keywords: ['variable-to-fixed', 'fixed n-bit codewords', 'maximum expected length', 'prefix-free'],
      },
      {
        term: 'Variable-to-Fixed Length Coding',
        definition:
          'Variable-to-fixed length coding is a coding paradigm in which the input stream is segmented into phrases of varying lengths from a prefix-free dictionary, and each phrase is transmitted using a uniform $n$-bit integer index. Because every codeword has identical width, bit errors remain isolated to individual blocks without causing catastrophic framing loss.',
        keywords: ['variable input phrases', 'fixed output bits', 'error containment', 'random access'],
      },
    ],
    theory: [
      {
        heading: 'How Tunstall Coding Works and Why Fixed Output Helps',
        paragraphs: [
          'In variable-length codes like Huffman, a single flipped bit inside a compressed stream can cause the decoder to lose track of codeword boundaries and corrupt many subsequent symbols. Furthermore, random access into the middle of a variable-length bitstream is difficult. Tunstall coding solves both issues by reversing the mapping: input phrases have variable lengths, while every output codeword has a fixed width of $n$ bits.',
          'Tunstall showed that to minimize the average number of output bits per input symbol ($n / \\mathbb{E}[\\text{phrase length}]$), we should maximize the average length of the input phrases stored in the $2^n$-entry codebook. Starting from a tree whose $N$ leaves are the individual source symbols, each iteration picks the single leaf with the highest current probability and expands it into $N$ child branches (one for each symbol in the alphabet). Expanding one leaf removes $1$ leaf and adds $N$ new leaves, increasing the total leaf count by $N - 1$.',
          'This greedy expansion continues as long as adding $N - 1$ leaves does not exceed the fixed codebook limit $2^n$. Once expansion stops, every leaf in the final tree corresponds to a prefix-free variable-length phrase, and all leaves are assigned distinct $n$-bit binary numbers from $0$ to $2^n - 1$.',
        ],
        table: {
          headers: ['Characteristic', 'Huffman Coding', 'Tunstall Coding'],
          rows: [
            ['Mapping Direction', 'Fixed input symbol $\\rightarrow$ Variable-length bits', 'Variable-length input phrase $\\rightarrow$ Fixed $n$-bit codeword'],
            ['Minimum Bits per Symbol', 'At least $1$ bit/symbol (without blocking)', 'Can drop well below $1$ bit/symbol on skewed sources'],
            ['Error Propagation', 'Single bit flip can disrupt codeword framing', 'Error stays confined to a single fixed $n$-bit codeword'],
            ['Tree Expansion Rule', 'Merge two lowest-probability nodes bottom-up', 'Split highest-probability leaf top-down'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Tunstall Leaf Capacity & Average Compression Rate',
        latex: 'L_{\\text{leaves}} = N + K(N - 1) \\le 2^n, \\qquad \\text{Bit Rate} = \\frac{n}{\\mathbb{E}[\\text{phrase length}]} \\text{ bits/symbol}',
        variables: [
          { symbol: 'N', meaning: 'Number of symbols in the source alphabet' },
          { symbol: 'K', meaning: 'Number of greedy leaf-splitting iterations performed' },
          { symbol: 'n', meaning: 'Fixed binary width of every output codeword ($2^n$ max entries)' },
        ],
        meaning:
          'Ensures the final parse tree fits inside $2^n$ codewords and determines the achieved bits per source symbol.',
      },
    ],
    algorithm: {
      name: 'Tunstall Codebook Construction Algorithm',
      input: 'Source alphabet of size $N$ with i.i.d. probabilities $\\{p_1, \\dots, p_N\\}$, and fixed output bit width $n$.',
      output: 'Optimal variable-to-fixed codebook containing at most $2^n$ source phrases.',
      steps: [
        { text: 'Initialize the parse tree with $N$ leaves representing the single symbols $a_1, \\dots, a_N$, with initial leaf probabilities $p_1, \\dots, p_N$.', examImportant: true },
        { text: 'Check whether $(\\text{current leaf count}) + (N - 1) \\le 2^n$. If false, stop expanding.', examImportant: true },
        { text: 'Select the leaf node $u$ that has the highest probability $P(u)$ among all current leaves.', examImportant: true },
        { text: 'Expand leaf $u$ by adding $N$ child leaves corresponding to phrases $u \\cdot a_i$, assigning each child probability $P(u) \\cdot p_i$. Return to Step 2.', examImportant: true },
        { text: 'Assign distinct fixed-length $n$-bit binary codewords (`00...0`, `00...1`, etc.) to all remaining leaves in the final tree.', examImportant: true },
      ],
      workedExample: {
        title: 'Construct a 3-bit Tunstall Code for {A: 0.7, B: 0.2, C: 0.1}',
        steps: [
          'Given $N = 3$ and $n = 3$: maximum codebook capacity is $2^3 = 8$. Since each expansion adds $N - 1 = 2$ leaves, $3 + 2K \\le 8$ allows $K = 2$ expansions ($7$ final leaves).',
          'Initial state (3 leaves): `A(0.70), B(0.20), C(0.10)`.',
          'Iteration 1: Highest-probability leaf is `A(0.70)`. Expand `A` into `AA(0.49), AB(0.14), AC(0.07)`. Current 5 leaves: `AA(0.49), B(0.20), AB(0.14), C(0.10), AC(0.07)`.',
          'Iteration 2: Highest-probability leaf is now `AA(0.49)`. Expand `AA` into `AAA(0.343), AAB(0.098), AAC(0.049)`. Current 7 leaves: `AAA(0.343), B(0.200), AB(0.140), C(0.100), AAB(0.098), AC(0.070), AAC(0.049)`. (Cannot expand again since $7 + 2 = 9 > 8$).',
          'Assign 3-bit fixed codes `000` through `110` to the 7 phrases.',
          'Expected phrase length: $\\mathbb{E}[L] = 3(0.343+0.098+0.049) + 2(0.140+0.070) + 1(0.200+0.100) = 1.47 + 0.42 + 0.30 = 2.19$ symbols/codeword.',
        ],
        result: 'Achieves $3 / 2.19 = 1.37$ bits per source symbol using fixed 3-bit codewords.',
      },
    },
    quickRevisionNotes: [
      'Remember the fundamental distinction: Huffman is Fixed-to-Variable; Tunstall is Variable-to-Fixed.',
      'Always expand the leaf with the HIGHEST probability, stopping before leaf count exceeds $2^n$.',
      'Because all codewords have fixed width $n$, a bit flip inside one codeword never shifts subsequent phrase boundaries.',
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
        'In practical multimedia and file archiving standards, Huffman coding rarely operates directly on raw bytes; instead, it serves as the fast final entropy-coding backend after a domain-specific model or transform exposes statistical skewness.',
      purpose:
        'Understanding how Huffman coding integrates into text compressors, lossless image standards, and perceptual audio codecs shows how simple prefix trees achieve strong real-world compression.',
      whyInCompression:
        'GTU papers repeatedly ask both 3-mark lists of Huffman applications and 7-mark detailed explanations describing how Huffman works inside text, lossless image, and audio compression systems.',
      beginnerAnalogy:
        'Think of Huffman coding as a universal high-speed packaging station sitting at the end of three different factory assembly lines—a book printing press (text), a digital photo darkroom (images), and a sound studio (audio).',
    },
    definitions: [
      {
        term: 'DEFLATE',
        definition:
          'DEFLATE is a widely adopted lossless compression algorithm used in ZIP, gzip, and PNG files that combines LZ77 sliding-window phrase matching with static or dynamic canonical Huffman coding. Huffman trees compress literal byte values, matched string lengths, and backward match distances into a compact bitstream.',
        keywords: ['ZIP', 'gzip', 'PNG', 'LZ77 plus Huffman'],
      },
      {
        term: 'Modified Huffman Coding (Fax)',
        definition:
          'Modified Huffman coding is a specialized one-dimensional run-length coding standard used in CCITT Group 3 and Group 4 facsimile machines. Because black and white pixel runs follow skewed distributions across document lines, standardized Huffman tables encode terminating and make-up run lengths efficiently.',
        keywords: ['CCITT fax', 'run-length', 'terminating codes', 'binary documents'],
      },
      {
        term: 'Spatial Predictive Residual Coding',
        definition:
          'Spatial predictive residual coding is a lossless image preprocessing step where each pixel intensity is predicted from previously encoded neighboring pixels, and only the difference (prediction residual) is passed to a Huffman coder. Because natural images change smoothly, residuals cluster sharply around zero, making Huffman coding highly effective.',
        keywords: ['neighbors', 'prediction residual', 'Laplacian distribution', 'Old JPEG lossless'],
      },
    ],
    theory: [
      {
        heading: '1. Huffman Coding in Text Compression',
        paragraphs: [
          'In plain English or source-code text stored in 8-bit ASCII, character frequencies are highly uneven: spaces and common letters such as `e`, `t`, `a`, and `o` appear far more frequently than `q`, `x`, or `z`. Applying static or adaptive Huffman coding directly reduces average code length from $8$ bits per character down to roughly $4.5$–$5.0$ bits per character.',
          'Early UNIX utilities pioneered this directly: `pack` used two-pass static Huffman coding, while `compact` used Adaptive Huffman coding. In modern archivers, Huffman coding works after dictionary or context transforms so it can exploit longer multi-character patterns as well.',
        ],
        bullets: [
          'DEFLATE (ZIP, gzip, 7-Zip, HTTP compression): Uses canonical Huffman trees to encode literal bytes, LZ77 match lengths, and backward distance offsets.',
          'bzip2: Permutes blocks via the Burrows–Wheeler Transform (BWT), converts runs to small integers with Move-to-Front (MTF) and zero-run RLE, and finishes with multiple Huffman tables.',
        ],
      },
      {
        heading: '2. Huffman Coding in Lossless Image Compression',
        paragraphs: [
          'In a natural grayscale photograph, raw pixel values from $0$ to $255$ often have a relatively flat histogram, meaning direct Huffman coding of raw pixels achieves very little compression. However, adjacent pixels in an image are strongly correlated.',
          'To expose this redundancy, lossless image codecs first apply a spatial predictor (such as in Old JPEG Lossless) that estimates each pixel $\\hat{X}$ from previously decoded neighbors above and to the left. Subtracting the prediction yields a prediction residual $e = X - \\hat{X}$. Because most predictions are very close to the actual value, residuals follow a sharply peaked Laplacian distribution centered at $0$, allowing Huffman coding to assign short $1$–$3$ bit codes to small errors (`0`, `+1`, `-1`).',
        ],
        bullets: [
          'Old JPEG Lossless Mode: Predicts pixels using Modes 1–7, groups residuals by bit-length category `SSSS`, Huffman-codes the category, and appends raw sign/offset bits.',
          'PNG (Portable Network Graphics): Applies row-wise spatial filters (`Sub`, `Up`, `Average`, `Paeth`) to produce near-zero residuals, then compresses them with DEFLATE (LZ77 + Huffman).',
          'CCITT Group 3/4 Facsimile: Uses Modified Huffman tables to encode black and white horizontal run lengths on scanned documents.',
          'Baseline Lossy JPEG: Also uses Huffman tables as its lossless backend to encode quantized DC differences and AC `(run-length, size)` pairs.',
        ],
      },
      {
        heading: '3. Huffman Coding in Audio Compression',
        paragraphs: [
          'Uncompressed CD audio (16-bit PCM at 44.1 kHz stereo) requires over $1.4\\text{ Mbps}$. Perceptual audio standards such as MP3 (MPEG-1 Audio Layer III) and AAC (Advanced Audio Coding) achieve roughly $10:1$ compression by transforming time-domain audio frames into frequency sub-bands using a Modified Discrete Cosine Transform (MDCT) and applying a psychoacoustic model.',
          'After inaudible masked frequencies are quantized away, the quantized spectral coefficients contain large clusters of small integers (`0`, `±1`, `±2`) and long runs of zeros at high frequencies. Both MP3 and AAC finish with multi-table Huffman coding to compress these quantized values without further loss.',
        ],
        bullets: [
          'Multi-Codebook Selection: MP3 provides 32 specialized static Huffman codebooks (and AAC provides 12 codebooks), choosing the table that best matches the dynamic range of each frequency region.',
          'Tuple Grouping (2-tuples and 4-tuples): Instead of coding one small spectral line per codeword (which cannot beat $1$ bit/sample), MP3 and AAC group pairs or quadruples of small coefficients into a single Huffman symbol, pushing bit rates well below $1$ bit per spectral coefficient.',
        ],
      },
    ],
    formulas: [],
    quickRevisionNotes: [
      'Text: `pack`, `compact`, DEFLATE (`ZIP`, `gzip`), and `bzip2` (final entropy stage after BWT+MTF).',
      'Lossless Image: Spatial Prediction $\\rightarrow$ Zero-peaked residuals $\\rightarrow$ Huffman (Old JPEG Lossless, PNG filters + DEFLATE, CCITT Fax).',
      'Audio: MDCT + Psychoacoustic Quantization $\\rightarrow$ Multi-table 2-tuple/4-tuple Huffman (MP3, AAC).',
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
        'Arithmetic coding is an entropy coding method that maps an entire sequence of symbols—rather than one symbol at a time—to a single real-number fraction (called a Tag) inside a progressively narrowed subinterval of $[0, 1)$.',
      purpose:
        'By coding the whole message jointly into one high-precision interval, arithmetic coding overcomes Huffman’s 1-bit-per-symbol minimum and achieves an average code length arbitrarily close to the Shannon entropy $H(S)$.',
      whyInCompression:
        'When a source is heavily skewed (such as $P(A) = 0.95$), single-symbol Huffman wastes over $70\\%$ of its bits, whereas Arithmetic coding allocates fractional bits naturally and integrates smoothly with adaptive context models such as PPM, CALIC, JPEG2000, and H.264/H.265 CABAC.',
      beginnerAnalogy:
        'Imagine locating a single doorway along a 1-mile road $[0, 1)$. Each letter in the message tells you which proportional slice of the current block to zoom into. After processing the whole message, any single coordinate inside that final tiny doorway uniquely identifies the entire message.',
    },
    definitions: [
      {
        term: 'Arithmetic Coding',
        definition:
          'Arithmetic coding is a statistical lossless entropy coding technique that represents an entire message sequence as a single fractional value (tag) within a subinterval of $[0, 1)$. At each symbol, the current working interval is partitioned proportionally according to symbol probabilities and narrowed to the selected symbol’s subinterval, achieving coding rates arbitrarily close to source entropy.',
        keywords: ['entire sequence', 'subinterval of [0,1)', 'fractional bits', 'near entropy'],
      },
      {
        term: 'Arithmetic Tag',
        definition:
          'An arithmetic tag is a real number $T$ lying inside the final narrowed interval $[l^{(n)}, u^{(n)})$ after all $n$ symbols have been processed. Commonly selected as the interval midpoint $(l^{(n)} + u^{(n)}) / 2$ or the shortest binary fraction within $[l^{(n)}, u^{(n)})$, the tag uniquely identifies the original symbol sequence.',
        keywords: ['single real number', 'final subinterval', 'midpoint', 'unique identifier'],
      },
      {
        term: 'Cumulative Distribution Function ($F_X(k)$)',
        definition:
          'The cumulative distribution function $F_X(k) = \\sum_{i=1}^k P(a_i)$ (with $F_X(0) = 0$ and $F_X(M) = 1$) partitions the unit interval $[0, 1)$ into contiguous, non-overlapping subintervals $[F_X(k-1), F_X(k))$ whose widths equal the corresponding symbol probabilities $P(a_k)$.',
        keywords: ['cumulative probability', 'disjoint subintervals', 'unit interval'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle: Generating a Tag (Encoding)',
        paragraphs: [
          'To encode a sequence $x_1, x_2, \\dots, x_N$, we first arrange the alphabet $\\{a_1, \\dots, a_M\\}$ in an agreed order and compute the cumulative distribution $F_X(k)$, partitioning $[0, 1)$ into disjoint intervals $[F_X(k-1), F_X(k))$ of width $P(a_k)$. Both encoder and decoder start with the full unit interval $[l^{(0)}, u^{(0)}) = [0.0, 1.0)$.',
          'As each symbol $x_i = a_k$ arrives, we measure the current interval width $r = u^{(i-1)} - l^{(i-1)}$ and shrink the interval to the proportional slice belonging to $a_k$: $l^{(i)} = l^{(i-1)} + r \\cdot F_X(k-1)$ and $u^{(i)} = l^{(i-1)} + r \\cdot F_X(k)$. Note that the width of the interval after $N$ symbols equals the product of the symbol probabilities $\\prod_{i=1}^N P(x_i)$. After the final symbol, any point inside $[l^{(N)}, u^{(N)})$—typically the midpoint $T = (l^{(N)} + u^{(N)}) / 2$—is emitted as the tag.',
        ],
      },
      {
        heading: 'Working Principle: Deciphering the Tag (Decoding)',
        paragraphs: [
          'The decoder begins with the same initial interval $[0.0, 1.0)$ and cumulative distribution $F_X$. Because every subsequent subinterval produced by the encoder lies strictly inside the current symbol’s interval, the received tag $T$ itself must fall inside the correct symbol’s subinterval at every step.',
          'At step $i$, the decoder computes the normalized position of $T$ within the current interval via $T^* = (T - l) / (u - l)$. It then identifies the unique symbol $a_k$ satisfying $F_X(k-1) \\le T^* < F_X(k)$, outputs $a_k$, and updates $[l, u)$ using the exact same equations as the encoder. Because an infinite sequence of trailing symbols could keep narrowing the interval around $T$, the decoder must know when to stop—either via an explicit message length $N$ or a special End-of-Message (`EOF`) symbol.',
        ],
      },
      {
        heading: 'Binary Code Generation, Efficiency, and Integer Implementation',
        paragraphs: [
          'To transmit the tag over a binary channel rather than as a decimal real number, we choose a binary fraction inside $[l^{(N)}, u^{(N)})$. Mathematical analysis proves that truncating the binary representation of the midpoint to $L_T = \\lceil -\\log_2(u^{(N)} - l^{(N)}) \\rceil + 1$ bits always yields a unique binary codeword whose subinterval lies completely inside $[l^{(N)}, u^{(N)})$. Since $-\\log_2 \\prod P(x_i) = -\\sum \\log_2 P(x_i)$, the average length per symbol satisfies $H(S) \\le \\bar{L} < H(S) + 2/N$, approaching entropy as sequence length $N$ grows.',
          'In real software and hardware, floating-point arithmetic would quickly run out of precision as the interval shrinks after dozens of symbols. Practical implementations solve this with incremental bit transmission (renormalization) and fixed-width integer arithmetic: whenever both $l$ and $u$ lie entirely in the lower half $[0, 0.5)$ (`E1` scaling) or upper half $[0.5, 1)$ (`E2` scaling), the leading bit (`0` or `1`) is emitted immediately and the interval is doubled to restore precision; if the interval straddles $0.5$ inside $[0.25, 0.75)$ (`E3` scaling), it is zoomed around the center and a pending opposite-bit counter is incremented.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Interval Narrowing Equations (Encoder) & Tag Rescaling (Decoder)',
        latex: 'l^{(n)} = l^{(n-1)} + r \\cdot F_X(k-1), \\quad u^{(n)} = l^{(n-1)} + r \\cdot F_X(k), \\quad T^* = \\frac{T - l}{u - l}',
        variables: [
          { symbol: 'r', meaning: 'Current interval width $r = u^{(n-1)} - l^{(n-1)}$' },
          { symbol: 'F_X(k-1), F_X(k)', meaning: 'Lower and upper cumulative probabilities for symbol $a_k$' },
          { symbol: 'T^*', meaning: 'Rescaled tag position inside $[0, 1)$ checked during decoding' },
        ],
        meaning:
          'Maps the unit cumulative distribution linearly onto the active subinterval at every encoding and decoding step.',
        example: {
          problem: 'Encode and decode "BACBA" with $P(A) = 0.5, P(B) = 0.3, P(C) = 0.2$ (GTU Winter 2023 Q.2(c)).',
          steps: [
            'Base intervals: $A:[0.0, 0.5)$, $B:[0.5, 0.8)$, $C:[0.8, 1.0)$.',
            '1. `B`: $r = 1.0 \\implies [0.5, 0.8)$.',
            '2. `A`: $r = 0.3 \\implies [0.5 + 0.3(0),\\ 0.5 + 0.3(0.5)) = [0.5, 0.65)$.',
            '3. `C`: $r = 0.15 \\implies [0.5 + 0.15(0.8),\\ 0.5 + 0.15(1.0)) = [0.62, 0.65)$.',
            '4. `B`: $r = 0.03 \\implies [0.62 + 0.03(0.5),\\ 0.62 + 0.03(0.8)) = [0.635, 0.644)$.',
            '5. `A`: $r = 0.009 \\implies [0.635,\\ 0.635 + 0.009(0.5)) = [0.635, 0.6395)$.',
            'Midpoint Tag: $T = (0.635 + 0.6395) / 2 = 0.63725$. Decoding $T = 0.63725$ step-by-step recovers `BACBA` cleanly.',
          ],
          result: 'Final interval $[0.635, 0.6395)$, Midpoint Tag $T = 0.63725$.',
        },
      },
    ],
    algorithm: {
      name: 'Arithmetic Encoding & Tag Decoding Procedure',
      input: 'Symbol sequence $x_1\\dots x_N$ (or Tag $T$ and $N$), with cumulative probabilities $F_X$.',
      output: 'Tag value $T \\in [0, 1)$ (Encoder) or reconstructed sequence $x_1\\dots x_N$ (Decoder).',
      steps: [
        { text: 'Initialize $l = 0.0$ and $u = 1.0$.', examImportant: true },
        { text: 'Encode: For each symbol $x_i = a_k$, compute $r = u - l$, then update $u_{\\text{new}} = l + r \\cdot F_X(k)$ and $l_{\\text{new}} = l + r \\cdot F_X(k-1)$ using the previous $l$.', examImportant: true },
        { text: 'After the last symbol, output the midpoint tag $T = (l + u) / 2$ (or shortest binary fraction in $[l, u)$).', examImportant: true },
        { text: 'Decode: Starting from $[0.0, 1.0)$, compute $r = u - l$ and $T^* = (T - l) / r$, find $a_k$ such that $F_X(k-1) \\le T^* < F_X(k)$, output $a_k$, and update $[l, u)$ identically for $N$ steps.', examImportant: true },
      ],
      workedExample: {
        title: 'Decode Tag = 0.128192 for 6 characters, {A:0.4, B:0.3, C:0.2, D:0.1} (GTU Winter 2025 Q.3(c))',
        steps: [
          'Cumulative subintervals: $A:[0, 0.4)$, $B:[0.4, 0.7)$, $C:[0.7, 0.9)$, $D:[0.9, 1.0)$.',
          'Step 1: $T^* = 0.128192 \\in [0, 0.4) \\implies$ `A`, new $[0, 0.4)$.',
          'Step 2: $T^* = 0.128192 / 0.4 = 0.32048 \\in [0, 0.4) \\implies$ `A`, new $[0, 0.16)$.',
          'Step 3: $T^* = 0.128192 / 0.16 = 0.8012 \\in [0.7, 0.9) \\implies$ `C`, new $[0.112, 0.144)$.',
          'Step 4: $T^* = (0.128192 - 0.112)/0.032 = 0.506 \\in [0.4, 0.7) \\implies$ `B`, new $[0.1248, 0.1344)$.',
          'Step 5: $T^* = (0.128192 - 0.1248)/0.0096 = 0.35333 \\in [0, 0.4) \\implies$ `A`, new $[0.1248, 0.12864)$.',
          'Step 6: $T^* = (0.128192 - 0.1248)/0.00384 = 0.88333 \\in [0.7, 0.9) \\implies$ `C`, new $[0.127488, 0.128256)$.',
        ],
        result: 'Decoded 6-character sequence: `AACBAC`.',
      },
    },
    quickRevisionNotes: [
      'Always compute $r = u - l$ first and update both $l$ and $u$ using the old value of $l$.',
      'Tag decoding requires either the known message length $N$ or an explicit `EOF` symbol to terminate.',
      'For GTU 2025 Q.3: `0.128192` decodes to `AACBAC`, and `ABCABD` encodes to $[0.250432, 0.250720)$ with tag $0.250576$.',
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
        'Huffman coding and Arithmetic coding are the two foundational statistical entropy coding techniques in data compression, differing fundamentally in whether symbols are coded individually or jointly as a single sequence interval.',
      purpose:
        'Comparing their coding efficiency, computational speed, adaptability, and error sensitivity enables engineers to choose the best entropy coder for a given compression standard or hardware constraint.',
      whyInCompression:
        'While Huffman coding excels in speed and simplicity, Arithmetic coding eliminates Huffman’s integer-bit-per-symbol overhead and integrates effortlessly with dynamic context models—making their comparison a recurring 4-mark and 7-mark GTU examination question.',
      beginnerAnalogy:
        'Huffman coding is like paying for each grocery item individually rounded up to the nearest whole rupee, whereas Arithmetic coding adds all items into one shopping cart and settles the exact combined bill at the end.',
    },
    definitions: [
      {
        term: 'Coding Redundancy',
        definition:
          'Coding redundancy is the excess average bit length $\\bar{L} - H(S)$ spent by an entropy coder above the source’s Shannon entropy $H(S)$. Lower coding redundancy indicates that the coder packs symbols more tightly toward the theoretical lossless compression limit.',
        keywords: ['excess bits', 'entropy gap', 'coding efficiency', 'redundancy'],
      },
      {
        term: 'Extended Source Blocking',
        definition:
          'Extended source blocking is a workaround used in Huffman coding where $k$ consecutive source symbols are grouped into super-symbols (creating an extended alphabet of size $M^k$) so the $1$-bit overhead spreads across $k$ symbols. Although this reduces redundancy to $< 1/k$ bits/symbol, the Huffman table size grows exponentially as $M^k$.',
        keywords: ['blocking', 'super-symbols', 'exponential table growth', 'Huffman workaround'],
      },
    ],
    theory: [
      {
        heading: 'Structural Comparison: Symbol-Level vs. Sequence-Level Coding',
        paragraphs: [
          'The fundamental distinction between Huffman coding and Arithmetic coding lies in their unit of mapping. Huffman coding maps every individual source symbol to a distinct integer-length binary codeword. Because no codeword can be shorter than $1$ bit, Huffman coding incurs noticeable coding redundancy whenever one symbol has a very high probability or when symbol probabilities are not exact negative powers of two ($2^{-k}$).',
          'Arithmetic coding avoids integer codeword lengths altogether by mapping the entire message sequence into a single subinterval of $[0, 1)$. Effectively, a frequent symbol contributes only $-\\log_2 P(x)$ fractional bits to the total precision width of the interval, with at most $2$ extra termination bits shared across the entire message of length $N$.',
        ],
        table: {
          headers: ['Criterion', 'Huffman Coding', 'Arithmetic Coding'],
          rows: [
            ['Mapping Unit', 'Maps each single symbol to an integer-bit codeword', 'Maps the entire message sequence to one interval/tag in $[0,1)$'],
            ['Minimum Bits per Symbol', 'At least $1$ bit/symbol (unless blocking symbols)', 'Can allocate fractional bits ($< 1$ bit/symbol directly)'],
            ['Efficiency / Entropy Gap', '$H(S) \\le \\bar{L} < H(S) + p_{\\max} + 0.086$', '$H(S) \\le \\bar{L} < H(S) + 2/N$ (arbitrarily close to $H$)'],
            ['Model and Coder Separation', 'Tightly coupled; changing probabilities alters the tree', 'Completely decoupled; probabilities can adapt per symbol'],
            ['Execution Speed', 'Very fast decoding using simple lookup tables', 'Higher CPU cost (multiplications or bit-renormalization)'],
            ['Error Sensitivity', 'Often resynchronizes after a few codewords', 'High sensitivity; a single bit error can corrupt the rest'],
            ['Message Termination', 'Self-delimiting per codeword', 'Requires explicit message length $N$ or an `EOF` symbol'],
            ['Standard Applications', 'DEFLATE (ZIP/PNG), Baseline JPEG, MP3, AAC', 'JPEG2000 (MQ), H.264/H.265 (CABAC), PPM, CALIC, JBIG'],
          ],
        },
      },
      {
        heading: 'Why Huffman Trails on Skewed Sources and How Significance Differs',
        paragraphs: [
          'Huffman coding achieves zero coding redundancy only in the ideal case where every symbol probability is an exact power of $2^{-k}$ (such as $0.5, 0.25, 0.25$). By contrast, consider a skewed binary source where $P(0) = 0.95$ and $P(1) = 0.05$. Its Shannon entropy is $H = 0.286$ bits/symbol. Single-symbol Huffman must assign `0` ($1$ bit) and `1` ($1$ bit), yielding $\\bar{L} = 1.0$ bit/symbol—more than three times the theoretical entropy! While blocking $k$ symbols together helps Huffman approach entropy, the codebook grows exponentially ($2^k$). Arithmetic coding achieves $\\approx 0.29$ bits/symbol directly without exponential tables.',
          'Nevertheless, both algorithms remain vital in engineering practice. Huffman coding is indispensable when decoding speed, simplicity, and low latency matter—such as in `ZIP`, `PNG`, Baseline `JPEG`, and `MP3/AAC`. Arithmetic coding is preferred when maximum compression efficiency is critical or when adaptive context probabilities change continuously at every symbol, as in `PPM`, `CALIC`, `JPEG2000`, and `H.264/H.265 CABAC`.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Theoretical Average Codeword Length Bounds',
        latex: '\\text{Huffman: } H(S) \\le \\bar{L}_H < H(S) + p_{\\max} + 0.086, \\qquad \\text{Arithmetic: } H(S) \\le \\bar{L}_A < H(S) + \\frac{2}{N}',
        variables: [
          { symbol: 'p_{\\max}', meaning: 'Largest individual symbol probability in the alphabet' },
          { symbol: 'N', meaning: 'Total number of symbols in the encoded message' },
        ],
        meaning:
          'Demonstrates mathematically why Huffman loses efficiency when $p_{\\max}$ approaches $1$, whereas Arithmetic overhead $2/N$ vanishes for long sequences.',
      },
    ],
    quickRevisionNotes: [
      'Huffman maps symbols individually ($\\ge 1$ bit/symbol); Arithmetic maps the whole sequence into a tag in $[0, 1)$.',
      'Always illustrate the $P(0) = 0.95$ skewed-source example in 7-mark comparison questions.',
      'Arithmetic coding decouples modeling and coding cleanly, making it the natural partner for adaptive context models.',
    ],
  },
];
