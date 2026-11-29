import type { Topic } from '../../../types';

export const TOPICS_PART_2: Topic[] = [
  // =========================================================
  // CHAPTER 3: DICTIONARY TECHNIQUES
  // =========================================================
  {
    id: 't3-1',
    chapterId: 'ch-3',
    code: '3.1',
    title: 'Static & Adaptive Dictionaries and Diagram (Digram) Coding',
    syllabusRef: 'Unit 3: Static Dictionary – Diagram Coding & Adaptive Dictionary',
    visualId: 'vis-digram-dictionary',
    visualTitle: 'Interactive Digram Coding Lookup & Static vs. Adaptive Dictionary View',
    introduction: {
      whatItIs:
        'Dictionary-based compression replaces frequently occurring variable-length substrings (phrases) with short fixed-length dictionary indices. Dictionaries can be **static** (fixed beforehand) or **dynamic/adaptive** (built on the fly from the data itself).',
      purpose:
        'Instead of coding one symbol at a time based on individual probabilities, dictionary techniques exploit recurring multi-character patterns such as `"the"`, `"ing"`, `"http://"`, or repeated image runs.',
      whyInCompression:
        'Text, source code, and structured records contain heavily repeated phrases. Static Digram Coding is the cleanest introductory example of a fixed dictionary, while comparing static vs. dynamic explains why LZ77/LZ78/LZW dominate general-purpose compression.',
      beginnerAnalogy:
        'Using `"GTU"` instead of `"Gujarat Technological University"` uses a **static dictionary** agreed upon in advance; defining your own shorthand legend on Page 1 of class notes as you write is an **adaptive/dynamic dictionary**!',
    },
    definitions: [
      {
        term: 'Dictionary (in Data Compression)',
        definition:
          'A lookup table or collection of frequently occurring strings (phrases) where each entry is assigned a compact numerical index/codeword that replaces occurrences of that string in the compressed output.',
        keywords: ['lookup table', 'strings', 'phrases', 'index replacement'],
      },
      {
        term: 'Static Dictionary',
        definition:
          'A fixed, pre-constructed dictionary agreed upon by both encoder and decoder before compression begins; it does not change during encoding and is best suited for specialized domains with known vocabulary.',
        keywords: ['fixed', 'pre-constructed', 'domain-specific', 'unchanging'],
      },
      {
        term: 'Dynamic (Adaptive) Dictionary',
        definition:
          'A dictionary initialized minimally (or empty) and built/updated dynamically on the fly from previously seen input phrases during encoding and decoding, adapting automatically to any input file.',
        keywords: ['built on the fly', 'adapts automatically', 'general-purpose'],
      },
      {
        term: 'Diagram (Digram) Coding',
        definition:
          'A classic static dictionary coding technique in which the dictionary stores all single characters of the source alphabet plus the most frequently occurring two-character pairs (**digrams**); pairs found in the dictionary are encoded by a single fixed-length index.',
        keywords: ['static dictionary', 'two-character pairs', 'digrams', 'fixed-length index'],
      },
    ],
    theory: [
      {
        heading: 'Comparison: Static vs. Dynamic (Adaptive) Dictionary',
        table: {
          headers: ['Feature', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
          rows: [
            ['Creation Time', 'Built prior to encoding (off-line training)', 'Built incrementally during encoding/decoding'],
            ['Adaptation', 'Cannot adapt to unexpected patterns in new inputs', 'Automatically adapts to local patterns in any file'],
            ['Header Overhead', 'None if hardcoded, or high if transmitted per file', 'Zero dictionary transmission needed (decoder rebuilds identically)'],
            ['Memory Management', 'Fixed table size', 'Needs window/reset/eviction policy when dictionary fills'],
            ['Speed', 'Very fast (read-only lookup)', 'Slightly more work updating entries on the fly'],
            ['Examples', 'Digram coding, Domain-specific text dictionaries', 'LZ77, LZ78, LZW, DEFLATE'],
          ],
        },
      },
      {
        heading: 'How Diagram (Digram) Coding Works',
        bullets: [
          'Suppose an alphabet has $5$ characters (`a, b, c, d, r`) and we use $3$-bit dictionary indices ($2^3 = 8$ entries).',
          'Entries `0..4` store the $5$ single characters; entries `5..7` store the $3$ most frequent two-letter pairs (digrams), e.g., `5: ab`, `6: ac`, `7: ad`.',
          'The encoder scans input left-to-right two characters at a time: if the pair $(x_i, x_{i+1})$ exists in the dictionary, it emits that 3-bit digram index and advances by 2 characters; otherwise, it emits the 3-bit single-character index for $x_i$ and advances by 1 character!',
        ],
      },
    ],
    formulas: [
      {
        name: 'Digram Codeword Bit Width & Dictionary Capacity',
        latex: 'k = \\lceil \\log_2 (|\\Sigma| + D_{\\text{pairs}}) \\rceil \\text{ bits/codeword}',
        variables: [
          { symbol: '|\\Sigma|', meaning: 'Number of single characters in the source alphabet' },
          { symbol: 'D_{\\text{pairs}}', meaning: 'Number of frequent 2-character digrams added to the static dictionary' },
          { symbol: 'k', meaning: 'Fixed bit width of every dictionary index' },
        ],
        meaning:
          'When total dictionary size is $2^k$, single characters take $k$ bits while every matched 2-character digram saves $k$ bits (2 characters sent in 1 codeword).',
        example: {
          problem: 'Dictionary: `0:a, 1:b, 2:c, 3:d, 4:r, 5:ab, 6:ac, 7:ad` (3-bit indices). Encode `"abracadabra"`.',
          steps: [
            'Read `ab` $\\to$ in dict (`5`), emit `101`. Advance 2.',
            'Read `ra` $\\to$ not in dict, emit `r` (`4 = 100`). Advance 1.',
            'Read `ac` $\\to$ in dict (`6`), emit `110`. Advance 2.',
            'Read `ad` $\\to$ in dict (`7`), emit `111`. Advance 2.',
            'Read `ab` $\\to$ in dict (`5`), emit `101`. Advance 2.',
            'Read `ra` $\\to$ not in dict, emit `r` (`4 = 100`), then `a` (`0 = 000`).',
          ],
          result: '7 codewords $\\times 3 = 21$ bits for 11 characters ($1.91$ bits/char vs $3$ bits/char uncoded)!',
        },
      },
    ],
    quickRevisionNotes: [
      'Note spelling: GTU syllabus & papers write "Diagram coding" (Khalid Sayood spells it "Digram coding")—both refer to 2-character pair static dictionary coding!',
      'In Diagram coding: match 2 chars $\\to$ advance 2; miss $\\to$ emit 1st char & advance 1.',
      'Static = fixed/domain-specific; Dynamic = adaptive/general-purpose (LZ77, LZ78, LZW).',
    ],
  },
  {
    id: 't3-2',
    chapterId: 'ch-3',
    code: '3.2',
    title: 'The LZ77 Approach (Sliding Window Compression)',
    syllabusRef: 'Unit 3: Adaptive Dictionary – The LZ77 approach',
    visualId: 'vis-lz77',
    visualTitle: 'Interactive LZ77 Sliding Window Encoder & Window Size Analyzer',
    introduction: {
      whatItIs:
        'LZ77 (Abraham Lempel and Jacob Ziv, 1977), also known as **Sliding Window Compression**, uses a fixed-size sliding buffer over the most recently seen input symbols as an implicit dynamic dictionary.',
      purpose:
        'Whenever a substring in the upcoming lookahead buffer matches a phrase already seen inside the recent search buffer, LZ77 replaces the entire phrase with a compact 3-tuple `(offset, length, next_symbol)`.',
      whyInCompression:
        'LZ77 needs zero explicit dictionary storage or transmission, adapts instantaneously to local context, and forms the core engine of `gzip`, `ZIP`, `PNG` (DEFLATE), and `LZ4`.',
      beginnerAnalogy:
        'Instead of retyping a sentence you just wrote two lines up in an essay, you simply point backward: "(go back 28 characters, copy 15 characters, then add `,`)".',
    },
    definitions: [
      {
        term: 'Sliding Window (LZ77)',
        definition:
          'A contiguous buffer of total size $W = S + L$ divided into a **Search Buffer** (size $S$, holding previously encoded symbols acting as the dictionary) and a **Lookahead Buffer** (size $L$, holding symbols yet to be encoded).',
        keywords: ['Search Buffer', 'Lookahead Buffer', 'implicit dictionary', 'slides forward'],
      },
      {
        term: 'LZ77 Triple $\\langle o, l, c \\rangle$',
        definition:
          'The fixed-format output token emitted at each LZ77 step, where $o$ is the backward **offset** from the boundary to the longest match start, $l$ is the **match length** (possibly extending into the lookahead buffer for run-length overlap), and $c$ is the first mismatched **next character**.',
        keywords: ['offset o', 'length l', 'next character c', 'triple'],
      },
    ],
    theory: [
      {
        heading: 'How Window Size Affects LZ77 Performance',
        bullets: [
          '**Effect of Search Buffer Size ($S$):** Larger $S$ lets the encoder look further back in history to find longer/more frequent matches (higher compression ratio), **but** increases search time (linear/hash scanning) and increases the bits needed per offset: $\\lceil \\log_2 S \\rceil$ bits!',
          '**Effect of Lookahead Buffer Size ($L$):** Larger $L$ allows capturing longer repeated runs (up to $L-1$ symbols), **but** costs $\\lceil \\log_2 L \\rceil$ bits per length field and can waste bits if typical matches are short.',
          '**Trade-off Summary:** Too small a window misses valid repetitions (poor compression); an excessively large window adds unnecessary pointer bit overhead ($\\lceil \\log_2 S \\rceil + \\lceil \\log_2 L \\rceil$) and slows encoding. Standard DEFLATE uses $S = 32\\text{ KB}$ as a practical sweet spot.',
        ],
      },
      {
        heading: 'Advantages & Disadvantages of LZ77',
        table: {
          headers: ['Advantages', 'Disadvantages'],
          rows: [
            ['Very fast, simple decoding (just array copy from history)', 'Encoding is slower because searching longest match in $S$ takes time'],
            ['Bounded fixed RAM usage ($W$ bytes); never overflows', 'Cannot remember patterns older than $S$ symbols once they slide out'],
            ['Handles runs longer than offset via self-overlapping copy!', 'Always outputs a literal character $c$ in strict $\\langle o, l, c \\rangle$, costing bits even after long matches'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'LZ77 Triple Bit Cost',
        latex: '\\text{Bits per triple} = \\lceil \\log_2 S \\rceil + \\lceil \\log_2 (S + L) \\rceil + \\lceil \\log_2 |\\Sigma| \\rceil',
        variables: [
          { symbol: 'S', meaning: 'Search buffer size (max offset $o \\le S$)' },
          { symbol: 'L', meaning: 'Lookahead buffer size (max match length $l < L$ or $S+L$)' },
          { symbol: '|\\Sigma|', meaning: 'Alphabet size for the explicit character $c$' },
        ],
        meaning:
          'Quantifies the exact fixed bit cost of each $\\langle o, l, c \\rangle$ triple; if total bits exceed $l \\cdot \\lceil \\log_2 |\\Sigma| \\rceil$, compression degrades.',
      },
    ],
    algorithm: {
      name: 'LZ77 Encoding & Decoding Procedure',
      input: 'Input stream $X$, Search buffer size $S$, Lookahead buffer size $L$.',
      output: 'Sequence of triples $\\langle \\text{offset } o, \\text{length } l, \\text{next symbol } c \\rangle$.',
      steps: [
        { text: 'Place the first $L$ symbols into the Lookahead Buffer; Search Buffer starts empty.', examImportant: true },
        { text: '**Search:** Scan backward in the Search Buffer for the longest prefix of the Lookahead Buffer (tie-break to smallest offset $o$).', examImportant: true },
        { text: '**Allow Overlap:** If a match starts in the Search Buffer at offset $o$, matching may continue across the boundary into the Lookahead Buffer (generating runs like `ababab`).', examImportant: true },
        { text: '**Emit:** Output $\\langle o, l, c \\rangle$ where $c$ is the symbol immediately following the $l$ matched characters (if no match, output $\\langle 0, 0, c \\rangle$).', examImportant: true },
        { text: '**Slide:** Shift the window right by $l + 1$ positions and repeat until Lookahead Buffer is empty.', examImportant: true },
        { text: '**Decode:** Given $\\langle o, l, c \\rangle$: if $o > 0$, copy $l$ symbols one-by-one from position `cursor - o`, then append $c$.', examImportant: true },
      ],
      workedExample: {
        title: 'Encode "cabracadabrarrarrad" (Sayood Window: S=7, L=6)',
        steps: [
          'First 4 chars (`cabr`): no prior match $\\to$ triples $\\langle 0,0,\\text{c}\\rangle, \\langle 0,0,\\text{a}\\rangle, \\langle 0,0,\\text{b}\\rangle, \\langle 0,0,\\text{r}\\rangle$.',
          'At `acadab` (Search=`cabr`): `a` matches at $o=3$, $l=1$, next `c` $\\implies \\langle 3,1,\\text{c}\\rangle$.',
          'At `adabra` (Search=`cabrac`): `a` matches at $o=2$, $l=1$, next `d` $\\implies \\langle 2,1,\\text{d}\\rangle$.',
          'At `abrarr` (Search=`abracad`): `abra` matches at $o=7$, $l=4$, next `r` $\\implies \\langle 7,4,\\text{r}\\rangle$.',
          'At `rarrad` (Search=`adabrar`): `rar` at $o=3$ self-overlaps into lookahead to match `rarra` ($l=5$) + `d` $\\implies \\langle 3,5,\\text{d}\\rangle$!',
        ],
        result: 'Demonstrates both backward pointer matching and self-overlapping run extension!',
      },
    },
    quickRevisionNotes: [
      'Always label Search Buffer ($S$), Lookahead Buffer ($L$), and $\\langle \\text{offset}, \\text{length}, \\text{next char} \\rangle$ clearly.',
      'Window size trade-off: larger $S$ = better matches but slower search + wider offset field $\\lceil \\log_2 S \\rceil$.',
      'Self-overlapping copy ($l > o$) is why LZ77 handles long periodic runs seamlessly—always highlight this in 7-mark answers!',
    ],
  },
  {
    id: 't3-3',
    chapterId: 'ch-3',
    code: '3.3',
    title: 'The LZ78 & LZW Approaches',
    syllabusRef: 'Unit 3: Adaptive Dictionary – The LZ78 Approach (+ Lab Exp. 7: LZW)',
    visualId: 'vis-lz78-lzw',
    visualTitle: 'Interactive LZ78 & LZW Dictionary Builder / Decoder',
    introduction: {
      whatItIs:
        'LZ78 (1978) eliminates LZ77’s sliding window limit by maintaining an explicit growing dictionary of previously encountered phrases and outputting `(dictionary_index, next_char)` pairs. **LZW** (Terry Welch, 1984) refines LZ78 by preloading all single symbols into the dictionary so only **indices** (no raw characters!) are transmitted.',
      purpose:
        'LZ78/LZW allow matches arbitrarily far back in the stream without scanning a sliding search buffer, making encoding fast via trie/hash lookup.',
      whyInCompression:
        'LZW powers GIF images, TIFF compression, and UNIX `compress`, and GTU tests both LZ78 (`SATATASACITASA`) and LZW encoding (`wabba␢wabba␢...`) & decoding (`6 3 4 5 ...`) heavily!',
      beginnerAnalogy:
        'LZ78 writes a growing glossary at the back of a book: "(look at entry #2, add `T`)" and saves that new phrase as entry #4. LZW starts with the A–Z alphabet already in entries #1–#26 so it ONLY sends numbers!',
    },
    definitions: [
      {
        term: 'LZ78 Algorithm',
        definition:
          'An explicit-dictionary adaptive compression scheme starting from an empty dictionary (`0 = empty`). At each step it parses the longest phrase $w$ already in the dictionary followed by the next character $c$, outputs `(index(w), c)`, and inserts `w + c` as the next dictionary entry.',
        keywords: ['explicit dictionary', '(index, char)', 'longest prefix', 'w + c'],
      },
      {
        term: 'LZW (Lempel–Ziv–Welch) Algorithm',
        definition:
          'An enhancement of LZ78 in which the dictionary is pre-initialized with every single symbol of the alphabet. The encoder outputs ONLY dictionary indices `index(w)` (no trailing character) and adds `w + c` to the dictionary.',
        keywords: ['pre-initialized alphabet', 'indices only', 'GIF/TIFF', 'special KwKwK case'],
      },
    ],
    theory: [
      {
        heading: 'Comparison: LZ77 vs. LZ78 vs. LZW',
        table: {
          headers: ['Feature', 'LZ77', 'LZ78', 'LZW'],
          rows: [
            ['Dictionary Type', 'Implicit sliding window (fixed $S$)', 'Explicit growing phrase table', 'Explicit table preloaded with alphabet'],
            ['Output Token', 'Triple $\\langle \\text{offset}, \\text{len}, \\text{char} \\rangle$', 'Pair $\\langle \\text{index}, \\text{char} \\rangle$', 'Single integer $\\text{index}$ only'],
            ['Memory Limit', 'Fixed window size $S+L$', 'Grows unbounded unless reset/frozen', 'Fixed table size (e.g., 4096 entries in 12-bit LZW)'],
            ['Decoding Edge Case', 'Self-overlapping run ($l > o$)', 'Simple direct lookup', 'Special `KwKwK` case when code equals `next_index`'],
          ],
        },
      },
      {
        heading: 'The Famous LZW Decoding Edge Case (`KwKwK`)',
        bullets: [
          'Notice the LZW encoder emits `index(w)` and adds `w + c` **before** processing `c`. Because the decoder lags one phrase behind, it occasionally receives a code $k$ equal to the **very entry it is about to create** (`k == next_dict_index`)!',
          'That ONLY happens when the output phrase begins and ends with the exact same first character of the previous phrase (`entry = prev + prev[0]`), such as encoding `"ABABA"` or `"t$it$i"` where the newly added dictionary index is referenced immediately on the very next token!',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'LZ78 & LZW Encoding / Decoding Steps',
      input: 'Input character string $X$ (and initial single-symbol dictionary for LZW).',
      output: 'LZ78 `(index, char)` pairs or LZW index sequence.',
      steps: [
        { text: '**LZ78 Encode:** Initialize `Dict[0] = ""`. Scan longest prefix `w` in `Dict`, read next symbol `c`, emit `(index(w), c)`, and store `Dict[next++] = w + c`.', examImportant: true },
        { text: '**LZ78 Decode:** For each `(idx, c)`, output `phrase = Dict[idx] + c` and insert `Dict[next++] = phrase`.', examImportant: true },
        { text: '**LZW Encode:** Initialize `Dict` with all single characters. Set `w = first_char`. For each next `c`: if `w + c` is in `Dict`, set `w = w + c`; else emit `Dict[w]`, insert `w + c` at `next++`, and reset `w = c`. Emit `Dict[w]` at EOF.', examImportant: true },
        { text: '**LZW Decode:** Read first code `k`, set `prev = Dict[k]`, output `prev`. For each next code `k`: if `k` in `Dict`, `entry = Dict[k]`; else (`k == next`) `entry = prev + prev[0]`. Output `entry`, insert `Dict[next++] = prev + entry[0]`, and set `prev = entry`.', examImportant: true },
      ],
      workedExample: {
        title: 'LZ78 Encode "SATATASACITASA" (GTU Winter 2024 Q.4(a))',
        steps: [
          '1. `S` not in dict $\\to$ emit `(0, S)`, `Dict[1] = "S"`.',
          '2. `A` not in dict $\\to$ emit `(0, A)`, `Dict[2] = "A"`.',
          '3. `T` not in dict $\\to$ emit `(0, T)`, `Dict[3] = "T"`.',
          '4. `A` in dict (`2`), `AT` not $\\to$ emit `(2, T)`, `Dict[4] = "AT"`.',
          '5. `A` (`2`), `AS` not $\\to$ emit `(2, S)`, `Dict[5] = "AS"`.',
          '6. `A` (`2`), `AC` not $\\to$ emit `(2, C)`, `Dict[6] = "AC"`.',
          '7. `I` not in dict $\\to$ emit `(0, I)`, `Dict[7] = "I"`.',
          '8. `T` (`3`), `TA` not $\\to$ emit `(3, A)`, `Dict[8] = "TA"`.',
          '9. `S` (`1`), `SA` not $\\to$ emit `(1, A)`, `Dict[9] = "SA"`.',
        ],
        result: '`(0,S), (0,A), (0,T), (2,T), (2,S), (2,C), (0,I), (3,A), (1,A)`.',
      },
    },
    quickRevisionNotes: [
      'LZ78 outputs `(index, char)`; LZW preloads alphabet and outputs ONLY `index`!',
      'In 2023 Q.3 OR(c), `wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo` uses `␢` (slashed `b`) = blank/space character from Sayood Ex. 5.4.2.',
      'In 2024 Q.4 OR(c), `6 3 4 5 2 3 1 6 2 9 11 16 12 14 4 20 10 8 23 13` decodes to `"this$hat$is$his$hat$it$is$his$hat"`.',
    ],
  },
  {
    id: 't3-4',
    chapterId: 'ch-3',
    code: '3.4',
    title: 'Applications of Dictionary Coding & Image Compression',
    syllabusRef: 'Unit 3: Applications – Image compression',
    visualId: 'vis-dict-apps',
    visualTitle: 'Dictionary Coding & Image Compression Standards Map',
    introduction: {
      whatItIs:
        'Dictionary coders and image compression schemes underpin everyday file archives, web assets, operating system installers, medical archives, and digital photography.',
      purpose:
        'Knowing which real-world file formats and industry systems rely on dictionary coding vs. image compression equips you to answer GTU 3-mark application questions accurately.',
      whyInCompression:
        'GTU Winter 2023 Q.3(a) directly asks applications of dictionary coding, and Q.3 OR(a) asks applications of image compression (explicitly mirroring syllabus Unit 3’s closing bullet "Applications – Image compression").',
      beginnerAnalogy:
        'Every time you download a `.zip` folder, view a `.gif` meme, open a `.png` screenshot, or scan a `.pdf` document, dictionary and image compression are working silently under the hood.',
    },
    definitions: [
      {
        term: 'GIF (Graphics Interchange Format)',
        definition:
          'A widely used lossless bitmap image format (256 indexed colors) built directly on **LZW dictionary compression** to compress repeated horizontal pixel color runs.',
        keywords: ['LZW', 'lossless', 'indexed color', 'bitmap image'],
      },
      {
        term: 'PNG (Portable Network Graphics)',
        definition:
          'A lossless raster image format that applies spatial pixel filtering followed by **DEFLATE** (LZ77 sliding window + Huffman coding).',
        keywords: ['DEFLATE', 'LZ77 + Huffman', 'lossless raster'],
      },
    ],
    theory: [
      {
        heading: 'Applications of Dictionary Coding',
        bullets: [
          '**General File Archivers:** `ZIP`, `gzip`, `7-Zip` (DEFLATE / LZMA based on LZ77), and UNIX `compress` (LZW).',
          '**Lossless Image Formats:** **GIF** and **TIFF** (LZW compression), **PNG** (LZ77 + Huffman via DEFLATE).',
          '**Document & Web Transmission:** **PDF** streams (FlateDecode / LZWDecode), **HTTP/HTTPS** response compression (`gzip`, `Brotli` using LZ77 + static dictionary), and **V.42bis** modem hardware compression (LZW).',
          '**Software & Source Code Distribution:** Executable installers, database backups, and firmware updates where exact bit recovery is mandatory.',
        ],
      },
      {
        heading: 'Applications of Image Compression',
        bullets: [
          '**Web Graphics & Digital Photography:** JPEG, WebP, PNG, and GIF drastically cut page load times and CDN bandwidth.',
          '**Medical Imaging & Diagnostics (Lossless):** DICOM X-rays, CT scans, and MRI datasets require lossless compression (JPEG-LS, JPEG 2000 lossless, CALIC) to prevent diagnostic artifacts.',
          '**Satellite & Remote Sensing:** Multispectral Earth-observation and space probe imagery (CCSDS Rice/JPEG-LS) maximize scarce downlink bandwidth.',
          '**Document Archiving & Facsimile:** Scanned legal records, checks, and CCITT Group 3/4 faxes (JBIG/JBIG2, RLE/Modified Huffman).',
          '**Video Surveillance & Streaming Frames:** Intra-frame compression inside CCTV storage and digital cinema.',
        ],
      },
    ],
    formulas: [],
    quickRevisionNotes: [
      'Dictionary Coding apps: ZIP/gzip (LZ77), UNIX compress/GIF/TIFF (LZW), PNG/PDF (DEFLATE), V.42bis modems, HTTP Brotli.',
      'Image Compression apps: Web/Photography (JPEG/PNG/GIF), Medical DICOM (JPEG-LS/CALIC), Satellite/Remote Sensing, Fax/Document Scanning.',
    ],
  },

  // =========================================================
  // CHAPTER 4: CONTEXT BASED COMPRESSION
  // =========================================================
  {
    id: 't4-1',
    chapterId: 'ch-4',
    code: '4.1',
    title: 'Prediction with Partial Match (PPM)',
    syllabusRef: 'Unit 4: PPM – Basic Algorithm, Escape symbol, Length of context, Exclusion Principle',
    visualId: 'vis-ppm',
    visualTitle: 'Interactive PPM Context Trie, Escape & Exclusion Simulator',
    introduction: {
      whatItIs:
        'Prediction with Partial Match (PPM), introduced by Cleary and Witten (1984), is one of the highest-performing statistical lossless text compression algorithms. It uses the last $k$ seen symbols (context) to predict the probability of the next symbol, gracefully falling back to shorter contexts via an **escape symbol** when an unseen transition occurs.',
      purpose:
        'Long contexts give ultra-sharp probability estimates (e.g., after `"compressi"`, `"o"` has $>95\\%$ probability), but you cannot pre-allocate every possible $k$-letter string. PPM solves this zero-frequency problem dynamically.',
      whyInCompression:
        'PPM combines higher-order adaptive Markov context modeling with Arithmetic Coding and uses the **Exclusion Principle** to achieve top-tier compression ratios on text.',
      beginnerAnalogy:
        'Suppose you try to guess the next word by checking the last 3 words someone said. If that exact 3-word phrase never happened before, you say "escape!" and step down to checking just the last 2 words, then 1 word, and finally a basic letter dictionary—ignoring letters you already ruled out at higher levels!',
    },
    definitions: [
      {
        term: 'Escape Symbol (`Esc`)',
        definition:
          'A special pseudo-symbol stored in every active context table of PPM whose probability represents the likelihood of encountering a symbol not yet seen in that context; emitting `Esc` tells the decoder to drop down to context order $k-1$.',
        keywords: ['unseen symbol', 'drop to order k-1', 'zero-frequency problem'],
      },
      {
        term: 'Length of Context ($k$)',
        definition:
          'The number of immediately preceding symbols examined to predict the next symbol, bounded by a maximum order $O_{\\max}$ (typically $k = 4$ or $5$ for English text before sparse-statistics overhead hurts).',
        keywords: ['preceding symbols', 'maximum order', 'context dilution'],
      },
      {
        term: 'Exclusion Principle',
        definition:
          'An optimization in PPM where, after an escape from order $k$ down to order $k-1$, any symbols that ALREADY appeared in the order-$k$ context table are **excluded** (assigned zero count) at order $k-1$—shrinking the denominator and raising the probabilities of remaining symbols!',
        keywords: ['exclude seen symbols', 'smaller denominator', 'higher probability', 'fewer bits'],
      },
    ],
    theory: [
      {
        heading: 'How PPM Works Step-by-Step',
        bullets: [
          'Maintain adaptive frequency tables for contexts of lengths $k = O_{\\max}, O_{\\max}-1, \\dots, 1, 0$, plus a uniform order $-1$ fallback table containing all alphabet symbols.',
          '**Hit at Order $k$:** If symbol $x$ exists in the current order-$k$ context table, encode $x$ with Arithmetic Coding using its probability in that order-$k$ table.',
          '**Miss at Order $k$:** If $x$ is unseen in order $k$, encode the `Esc` symbol at order $k$ and fall back to order $k-1$.',
          '**Apply Exclusion:** When falling back to order $k-1$, omit all symbols that were already listed in the rejected higher-order table(s).',
          '**Order $-1$ Guarantee:** If $x$ has never been seen even at order $0$, an escape reaches order $-1$ where every remaining unseen symbol has uniform probability $1 / |\\Sigma_{\\text{unseen}}|$.',
          '**Update Tables:** Finally, increment the count of $x$ (and `Esc` if new) across all active contexts from $0$ to $O_{\\max}$.',
        ],
      },
      {
        heading: 'Choice of Context Length ($O_{\\max}$) & Variants',
        bullets: [
          'Increasing $O_{\\max}$ up to $4$ or $5$ captures longer grammar/word patterns and improves compression.',
          'Beyond order $5$–$6$, many contexts occur only once, causing frequent escapes (**context dilution**) and excessive RAM usage.',
          '**PPMA vs. PPMB vs. PPMC:** Differ in how they assign the `Esc` count (PPMA sets $c(\\text{Esc}) = 1$; PPMC sets $c(\\text{Esc}) =$ number of unique symbols seen in that context).',
        ],
      },
    ],
    formulas: [
      {
        name: 'PPMC Symbol & Escape Probabilities (with Exclusion)',
        latex: 'P_k(x) = \\frac{c_k(x)}{T_k + d_k}, \\qquad P_k(\\text{Esc}) = \\frac{d_k}{T_k + d_k}',
        variables: [
          { symbol: 'c_k(x)', meaning: 'Observed count of symbol $x$ in the current order-$k$ context' },
          { symbol: 'T_k', meaning: 'Sum of counts of non-excluded symbols in that context' },
          { symbol: 'd_k', meaning: 'Number of distinct symbols observed in that context (PPMC escape weight)' },
        ],
        meaning:
          'Balances probability mass between observed symbols and the escape event; excluding higher-order symbols reduces $T_{k-1}$ so the true symbol gets a larger probability!',
      },
    ],
    algorithm: {
      name: 'PPM Encoding Procedure (with Escape & Exclusion)',
      input: 'Next symbol $x$, max context order $M$, recent buffer of $M$ symbols.',
      output: 'Arithmetic-coded probability intervals for $x$ (plus any `Esc` transitions).',
      steps: [
        { text: 'Set active order $k = M$ and initialize `Excluded = {}`.', examImportant: true },
        { text: 'Look up current length-$k$ context table (filtering out any symbols in `Excluded`).', examImportant: true },
        { text: 'If $x$ is present in this table: arithmetically encode $x$ using its excluded probability $P_k(x)$ and stop searching.', examImportant: true },
        { text: 'If $x$ is NOT present: if the table is non-empty, arithmetically encode `Esc`, add all symbols present in this table to `Excluded`, decrement $k \\leftarrow k - 1$, and go to Step 2.', examImportant: true },
        { text: 'If $k = -1$, encode $x$ uniformly among remaining alphabet symbols not in `Excluded`.', examImportant: true },
        { text: 'Update frequency tables for orders $0$ through $M$ with $x$.', examImportant: true },
      ],
      workedExample: {
        title: 'PPM Trace Example on "proboscis" after "probo..."',
        steps: [
          'Assume `"this_is_the"` already seen; now encoding `"t"` after `"_"` (say max order 2):',
          'Order 2 context `"e_"` unseen $\\to$ skip empty context.',
          'Order 1 context `"_"` has `{i:1, t:1}` (plus `Esc`). If next symbol is `"a"` (unseen in `"_"`): emit `Esc` from Order 1, add `{i, t}` to `Excluded`.',
          'Order 0 excludes `{i, t}`! Remaining seen symbols `{h, s, e, _}` shrink the denominator by $2$, boosting `a`’s escape/hit probability significantly.',
        ],
        result: 'Demonstrates fallback via `Esc` and denominator shrinkage via Exclusion!',
      },
    },
    quickRevisionNotes: [
      'Always explain all 4 syllabus pillars in PPM questions: Context Length ($k$), Context Tables, Escape Symbol (`Esc`), and Exclusion Principle!',
      'PPM pairs naturally with Arithmetic Coding because probabilities adapt smoothly at every character.',
      'Exclusion strictly improves compression because the decoder already knows the higher-order symbols couldn’t have been the target once `Esc` was sent.',
    ],
  },
  {
    id: 't4-2',
    chapterId: 'ch-4',
    code: '4.2',
    title: 'The Burrows–Wheeler Transform (BWT)',
    syllabusRef: 'Unit 4: The Burrows-Wheeler Transform',
    visualId: 'vis-bwt',
    visualTitle: 'Interactive BWT Rotation Matrix, Sorting & Inverse Transform Stepper',
    introduction: {
      whatItIs:
        'The Burrows–Wheeler Transform (Michael Burrows & David Wheeler, 1994) is a **completely reversible block-sorting preprocessing transform**—not a compressor by itself—that permutes a block of characters so identical characters cluster into long contiguous runs.',
      purpose:
        'By sorting all cyclic rotations of a text block lexicographically, characters that share the same right-hand context (like `t` before `he`, or `a` before `na`) land next to each other in the last column `L`.',
      whyInCompression:
        'Long runs of identical symbols produced by BWT become super easy to compress using **Move-to-Front (MTF)** coding followed by RLE and Huffman/Arithmetic coding (the exact pipeline of `bzip2`!).',
      beginnerAnalogy:
        'Imagine shuffling every page of a book into alphabetical order by the word *starting* on each line, then keeping only the last letter of each line—Wait: wouldn’t that scramble the book beyond repair? Amazingly, knowing just one row index lets you reconstruct the entire book word-for-word!',
    },
    definitions: [
      {
        term: 'Burrows–Wheeler Transform (BWT)',
        definition:
          'A reversible block transformation that generates all $N$ cyclic rotations of an $N$-character block, sorts them lexicographically, and outputs the pair $(L, I)$ consisting of the **last column $L$** of the sorted matrix and the **row index $I$** of the original string.',
        keywords: ['reversible', 'cyclic rotations', 'lexicographic sort', 'last column L', 'primary index I'],
      },
      {
        term: 'First-Last (LF) Mapping Property',
        definition:
          'The fundamental mathematical property enabling BWT inversion: the $k$-th occurrence of any character $c$ in the Last column $L$ corresponds to the **exact same character instance** in the original string as the $k$-th occurrence of $c$ in the sorted First column $F$.',
        keywords: ['LF mapping', 'same relative order', 'inverse BWT', 'F and L columns'],
      },
    ],
    theory: [
      {
        heading: 'Why BWT Improves Compression',
        bullets: [
          'In English text `"the..."`, `"there"`, `"then"`, `"these"` share the context `"he..."`. When sorted alphabetically by cyclic shifts, all rows starting with `"he..."` cluster together, placing multiple `t`s consecutively in column $L$!',
          'Unlike PPM (which builds large dynamic trees), BWT processes whole blocks quickly and turns high-order context correlations into simple local runs.',
          '**Standard BWT Pipeline:** $\\text{Input Block} \\xrightarrow{\\text{BWT}} (L, I) \\xrightarrow{\\text{MTF}} \\text{Small Integers (lots of 0s)} \\xrightarrow{\\text{RLE + Huffman/Arithmetic}} \\text{Compressed File}$.',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'Forward & Inverse Burrows–Wheeler Transform',
      input: 'Block string $S$ of length $N$ (Forward), or $(L, I)$ (Inverse).',
      output: '$(L, I)$ (Forward) or original string $S$ (Inverse).',
      steps: [
        { text: '**Forward Step 1:** Form an $N \\times N$ matrix containing all $N$ cyclic left-rotations of $S$.', examImportant: true },
        { text: '**Forward Step 2:** Sort all $N$ rows lexicographically (alphabetically).', examImportant: true },
        { text: '**Forward Step 3:** Extract the **last column $L$** and record the $0$-based (or $1$-based) **index $I$** of the original string $S$ in the sorted matrix.', examImportant: true },
        { text: '**Inverse Step 1:** Sort the characters of $L$ alphabetically to recover the **first column $F$**!', examImportant: true },
        { text: '**Inverse Step 2:** Build the LF mapping linking each $k$-th occurrence of a letter in $L$ to its $k$-th occurrence in $F$ (note: character at `L[r]` immediately precedes `F[r]` in the original cyclic text!).', examImportant: true },
        { text: '**Inverse Step 3:** Starting at row `r = I`, repeatedly trace backward or forward along the permutation chain $N$ times to recover $S$!', examImportant: true },
      ],
      workedExample: {
        title: 'Forward & Inverse BWT on "BANANA" (N = 6)',
        steps: [
          'Cyclic rotations of `BANANA`: `BANANA` (0), `ANANAB` (1), `NANABA` (2), `ANABAN` (3), `NABANA` (4), `ABANAN` (5).',
          'Sorted rows: `0: ABANAN`, `1: ANABAN`, `2: ANANAB`, `3: BANANA` $\\leftarrow I=3$, `4: NABANA`, `5: NANABA`.',
          'Last column $L =$ `NNBAAA`, Primary index $I = 3$ (0-based; or $4$ if 1-based). Notice `N`s and `A`s clustered!',
          'Inverse: $F =$ sorted(`NNBAAA`) = `AAABNN`. Match $k$-th occurrences: `L[0]=N_1 -> F[4]=N_1`, `L[1]=N_2 -> F[5]=N_2`, `L[2]=B_1 -> F[3]=B_1`, `L[3]=A_1 -> F[0]=A_1`, etc.',
          'Trace backwards from $I=3$ (where $F[3]=B$): `L[3]=A_1` $\\to$ row `0` (`L[0]=N_1`) $\\to$ row `4` (`L[4]=A_2`) $\\to$ row `1` (`L[1]=N_2`) $\\to$ row `5` (`L[5]=A_3`) $\\to$ row `2` (`L[2]=B_1`) $\\to$ read reversed = `BANANA`!',
        ],
        result: 'Forward output: `("NNBAAA", I=3)`; Inverse cleanly recovers `"BANANA"`.',
      },
    },
    quickRevisionNotes: [
      'BWT does NOT compress by itself—it permutes data so MTF + Entropy Coding achieve dramatic compression!',
      'Always show BOTH Forward (all rotations $\\to$ sort $\\to$ $L$ & $I$) AND Inverse (LF mapping) in 7-mark GTU questions!',
      'Double check whether you use 0-based or 1-based indexing for $I$ and state it explicitly.',
    ],
  },
  {
    id: 't4-3',
    chapterId: 'ch-4',
    code: '4.3',
    title: 'Move-to-Front (MTF) Coding',
    syllabusRef: 'Unit 4: The Burrows-Wheeler Transform – Move-to-Front Coding',
    visualId: 'vis-mtf',
    visualTitle: 'Interactive Move-to-Front (MTF) List & Index Animator',
    introduction: {
      whatItIs:
        'Move-to-Front (MTF) coding is a simple adaptive list-based transform that maintains an ordered list of alphabet symbols and encodes each incoming symbol by its **current position index** in that list, before moving that symbol to the very front (index `0`).',
      purpose:
        'Whenever symbols appear in local clusters or bursts (especially right after BWT!), MTF converts repeated characters into streams of `0`s and tiny integers (`0, 0, 0, 1, 0, 2...`).',
      whyInCompression:
        'Entropy coders (Huffman, Arithmetic) struggle to directly exploit locally bursty data without constant tree updates, whereas MTF instantly converts local bursts into a heavily skewed distribution dominated by `0`!',
      beginnerAnalogy:
        'Think of a stack of kitchen plates or your phone’s "Recent Calls" list: if you call your best friend five times in a row, after the first call their name sits at slot #0 at the very top every single time!',
    },
    definitions: [
      {
        term: 'Move-to-Front (MTF) Coding',
        definition:
          'A locally adaptive coding transform that outputs the current list index of each input symbol and immediately promotes that symbol to index `0` (front of the list), converting consecutive symbol repeats into runs of `0`s.',
        keywords: ['list index', 'move to front', 'locally adaptive', 'runs of zeros'],
      },
    ],
    theory: [
      {
        heading: 'How MTF Works with BWT',
        bullets: [
          'BWT clusters identical characters into consecutive runs (e.g., `"NNBAAA"` or `"ssslllooo"`).',
          'Feeding `"NNBAAA"` into MTF converts consecutive repeats (`NN`, `AAA`) directly into **`0`s** and recently used symbols into small indices (`1, 2`), creating a sharp peak at `0` ideal for RLE and Huffman/Arithmetic coding.',
          '**Reversibility:** Knowing the exact same initial symbol list (e.g., ASCII or sorted alphabet), the decoder simply outputs `List[idx]` and moves that character to front `0`—zero extra header overhead needed!',
        ],
      },
      {
        heading: 'Advantages & Limitations of MTF',
        bullets: [
          '**Advantages:** Fast $O(1)$–$O(|\\Sigma|)$ implementation, completely reversible, exploits locality of reference without needing large probability tables.',
          '**Limitation:** Does not compress data by itself (outputs integers); must be paired with an entropy coder (Huffman/Arithmetic/RLE) afterward.',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'MTF Encoding & Decoding Procedure',
      input: 'Input string $S$ and initial ordered symbol list $L$ (e.g., `[a, b, ..., z]` or `[A, B, N]`).',
      output: 'Sequence of integer indices.',
      steps: [
        { text: '**Initialize:** Create ordered list $L$ containing all unique alphabet symbols (0-indexed: `0, 1, 2, ...`).', examImportant: true },
        { text: '**Encode:** For each symbol $x$ in $S$: find its current index $i$ in $L$, output $i$, remove $x$ from position $i$, and insert $x$ at index `0` (front of $L$).', examImportant: true },
        { text: '**Decode:** Initialize the exact same list $L$. For each received integer $i$: look up $x = L[i]$, output $x$, and move $L[i]$ to index `0`.', examImportant: true },
      ],
      workedExample: {
        title: 'Encode "bananaaa" with initial list L = [a, b, n]',
        steps: [
          'Start: `L = [a, b, n]` (`0:a, 1:b, 2:n`).',
          '1. `b` $\\to$ index **1**, move `b` to front: `L = [b, a, n]`.',
          '2. `a` $\\to$ index **1**, move `a` to front: `L = [a, b, n]`.',
          '3. `n` $\\to$ index **2**, move `n` to front: `L = [n, a, b]`.',
          '4. `a` $\\to$ index **1**, move `a` to front: `L = [a, n, b]`.',
          '5. `n` $\\to$ index **1**, move `n` to front: `L = [n, a, b]`.',
          '6. `a` $\\to$ index **1**, move `a` to front: `L = [a, n, b]`.',
          '7. `a` $\\to$ index **0**, `L = [a, n, b]`.',
          '8. `a` $\\to$ index **0**, `L = [a, n, b]`.',
        ],
        result: 'MTF Output = `[1, 1, 2, 1, 1, 1, 0, 0]` (notice `aaa` turns into `1, 0, 0`!).',
      },
    },
    quickRevisionNotes: [
      'Always state your initial symbol list $L$ and whether indexing starts at `0` (standard) or `1` before tracing an example!',
      'Mention the `BWT -> MTF -> RLE -> Huffman` pipeline (used in `bzip2`) in 4-mark answers.',
    ],
  },

  // =========================================================
  // CHAPTER 5: LOSSLESS IMAGE COMPRESSION
  // =========================================================
  {
    id: 't5-1',
    chapterId: 'ch-5',
    code: '5.1',
    title: 'The Old JPEG Standard & Image Compression',
    syllabusRef: 'Unit 5: Lossless Image Compression – The Old JPEG Standard',
    needsManualReview: true,
    reviewNote:
      '2023 Q.4(a) and 2025 Q.5(c) specifically ask "Old JPEG standard" (Lossless predictive JPEG), whereas 2024 Q.5(c) asks generally "What is image compression? How JPEG compression is used for image compression?"—covering both Lossless Old JPEG and Baseline DCT JPEG principles.',
    visualId: 'vis-old-jpeg',
    visualTitle: 'Interactive Old JPEG 7-Predictor Grid & JPEG Pipeline',
    introduction: {
      whatItIs:
        'The **Old JPEG Lossless Standard** (ISO/IEC 10918-1 lossless mode) compresses still images without losing a single bit of pixel accuracy by using **spatial prediction (DPCM)** followed by Huffman or Arithmetic entropy coding of the prediction errors.',
      purpose:
        'Because adjacent pixels in continuous-tone images are strongly correlated, subtracting a linear prediction formed from neighboring already-decoded pixels (`N`, `W`, `NW`) collapses wide pixel values (`0..255`) into small zero-centered differences.',
      whyInCompression:
        'Understanding the Old JPEG 7 predictors explains how predictive lossless image compression works—and why newer schemes like CALIC and JPEG-LS were invented to overcome its static single-mode limitations.',
      beginnerAnalogy:
        'Instead of writing down the height of every step on a smooth staircase (`100, 102, 104, 106`), you guess each step equals the previous one plus 2 and only record the tiny surprise (`0, 0, 0`)!',
    },
    definitions: [
      {
        term: 'Old JPEG Lossless Standard',
        definition:
          'The original predictive lossless compression mode of the JPEG standard (1992) that predicts each pixel $I(i,j)$ using one of 8 selectable predictors (modes `0`–`7`, with `1`–`7` using causal neighbors `A=W`, `B=N`, `C=NW`) and entropy-codes the prediction residual $e = I - \\hat{I}$.',
        keywords: ['predictive DPCM', '7 predictors', 'N, W, NW neighbors', 'Huffman / Arithmetic'],
      },
      {
        term: 'Image Compression',
        definition:
          'The process of reducing redundant spatial, spectral, and psychovisual information in digital images to store or transmit them in fewer bytes (losslessly via JPEG-LS/CALIC/PNG or lossily via Baseline DCT JPEG).',
        keywords: ['spatial redundancy', 'spectral redundancy', 'psychovisual redundancy'],
      },
    ],
    theory: [
      {
        heading: 'The 8 Prediction Modes in Old JPEG Lossless Standard',
        table: {
          headers: ['Mode', 'Predictor Formula $\\hat{X}$', 'Description'],
          rows: [
            ['0', 'No prediction (Differential mode)', 'Used only for hierarchical differential coding'],
            ['1', '$\\hat{X} = A$ (Left / West `W`)', '1-D horizontal predictor'],
            ['2', '$\\hat{X} = B$ (Above / North `N`)', '1-D vertical predictor'],
            ['3', '$\\hat{X} = C$ (Diagonal / `NW`)', '1-D diagonal predictor'],
            ['4', '$\\hat{X} = A + B - C$', '2-D planar predictor ($W + N - NW$)'],
            ['5', '$\\hat{X} = A + (B - C)/2$', 'Horizontal biased 2-D predictor'],
            ['6', '$\\hat{X} = B + (A - C)/2$', 'Vertical biased 2-D predictor'],
            ['7', '$\\hat{X} = (A + B)/2$', 'Average of left and above pixels'],
          ],
        },
      },
      {
        heading: 'How Residual Coding & Baseline JPEG (2024 Q.5(c)) Work',
        bullets: [
          '**In Old JPEG Lossless:** For each pixel, compute residual $e = X - \\hat{X}$, categorize its magnitude bit-length $S$ (`SSSS`), Huffman-code $S$, and append the $S$ exact sign/magnitude bits.',
          '**Drawbacks of Old JPEG:** Uses a single fixed predictor for the entire image, lacks context conditioning on local variance, and typically yields only ~2:1 lossless compression.',
          '**How Standard Lossy JPEG Works (for 2024 Q.5(c)):** Converts RGB $\\to$ YCbCr (with chroma subsampling), divides into $8\\times 8$ blocks, applies 2D **DCT**, **Quantizes** high-frequency coefficients (lossy step), scans in **zig-zag** order, and applies **RLE + Huffman** coding!',
        ],
      },
    ],
    formulas: [
      {
        name: 'Predictive Residual Equation',
        latex: 'e(i,j) = X(i,j) - \\hat{X}(i,j), \\qquad X_{\\text{reconstructed}}(i,j) = \\hat{X}(i,j) + e(i,j)',
        variables: [
          { symbol: 'X(i,j)', meaning: 'Actual current pixel intensity' },
          { symbol: '\\hat{X}(i,j)', meaning: 'Predicted value computed from causal neighbors $A(W), B(N), C(NW)$' },
          { symbol: 'e(i,j)', meaning: 'Exact integer prediction error transmitted to decoder' },
        ],
        meaning:
          'Because both encoder and decoder use identical already-decoded causal neighbors (`A, B, C`), adding $e(i,j)$ back recovers $X(i,j)$ with zero error.',
      },
    ],
    quickRevisionNotes: [
      'Memorize Mode 1–7 predictor formulas using $A=W$ (left), $B=N$ (top), $C=NW$ (top-left)!',
      'Draw the $2\\times 2$ pixel template (`C B` / `A X`) in every Old JPEG answer.',
      'Be ready to explain both Old JPEG Lossless (predictive) AND standard DCT JPEG (color transform $\\to$ 8x8 DCT $\\to$ Quantize $\\to$ Zig-zag + RLE + Huffman) when asked generally like 2024 Q.5(c).',
    ],
  },
  {
    id: 't5-2',
    chapterId: 'ch-5',
    code: '5.2',
    title: 'CALIC (Context-Based Adaptive Lossless Image Coding)',
    syllabusRef: 'Unit 5: Lossless Image Compression – CALIC',
    visualId: 'vis-calic',
    visualTitle: 'Interactive CALIC 7-Neighbor Stencil & GAP Decision Diagram',
    introduction: {
      whatItIs:
        'CALIC (Xiaolin Wu & Nasir Memon, 1997) is a landmark high-efficiency lossless image compression scheme that adapts both its spatial **prediction** and **entropy modeling** to local image textures, edges, and pixel distributions.',
      purpose:
        'Old JPEG fails near sharp edges and mixed text/photo regions. CALIC detects local horizontal and vertical gradients around the current pixel and dynamically switches prediction formulas and error-refinement contexts.',
      whyInCompression:
        'CALIC appeared in **all three** GTU papers (2023, 2024, 2025)! Examiners expect the Binary vs. Continuous mode, the 7 causal neighbors, the GAP (Gradient-Adjusted Predictor) thresholds (`80`, `32`, `8`), and energy-based context modeling.',
      beginnerAnalogy:
        'Instead of guessing the next pixel blindly by always averaging left and top, CALIC looks at 7 surrounding pixels like a detective: if it spots a sharp vertical wall to the left, it predicts from above instead of blurring across the edge!',
    },
    definitions: [
      {
        term: 'CALIC (Context-Based Adaptive Lossless Image Coding)',
        definition:
          'A two-mode (Binary and Continuous-tone) lossless image codec employing a non-linear **Gradient-Adjusted Predictor (GAP)**, **context modeling** of prediction error feedback, and **entropy coding** of sign/magnitude residuals.',
        keywords: ['Binary mode', 'Continuous mode', 'GAP predictor', 'context modeling'],
      },
      {
        term: 'GAP (Gradient-Adjusted Predictor)',
        definition:
          'CALIC’s non-linear edge-adaptive predictor that estimates local vertical ($d_v$) and horizontal ($d_h$) intensity gradients from 7 neighboring pixels and picks a sharp, moderate, weak, or smooth prediction formula based on $d_v - d_h$.',
        keywords: ['d_v and d_h gradients', 'edge-adaptive', 'thresholds 80, 32, 8'],
      },
    ],
    theory: [
      {
        heading: 'Two Operating Modes of CALIC',
        bullets: [
          '**1. Binary Mode:** Activated automatically when a local neighborhood contains at most **2 distinct pixel values** (common in graphics, text overlays, or cartoon scans). Codes pixel states directly in context without GAP.',
          '**2. Continuous-Tone Mode:** Activated when $>2$ distinct gray levels exist nearby; runs the 4-stage pipeline: **(i) GAP Prediction $\\to$ (ii) Context Selection & Error Feedback $\\to$ (iii) Error Energy Quantization $\\to$ (iv) Entropy Coding**.',
        ],
      },
      {
        heading: 'The 4 Stages of CALIC Continuous-Tone Mode',
        bullets: [
          '**Stage 1 — Gradient-Adjusted Prediction (GAP):** Inspects 7 causal neighbors: `W` ($I[x-1,y]$), `WW` ($I[x-2,y]$), `N` ($I[x,y-1]$), `NN` ($I[x,y-2]$), `NW` ($I[x-1,y-1]$), `NE` ($I[x+1,y-1]$), and `NNE` ($I[x+1,y-2]$) to compute initial estimate $\\hat{I}_{\\text{GAP}}$.',
          '**Stage 2 — Context Formation & Error Bias Refinement:** Forms a texture context $C$ (combining 8-bit binary neighborhood comparison with quantized error energy $\\Delta$) and adds the running average prediction bias $\\bar{e}(C)$: $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
          '**Stage 3 — Residual Calculation & Sign Flipping:** Computes $e = I - \\tilde{I}$ (and flips sign when bias is negative to keep distribution symmetric).',
          '**Stage 4 — Arithmetic / Entropy Coding:** Uses 8 error-energy contexts to arithmetically encode the residual $e$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'CALIC Gradient Formulas ($d_h$ and $d_v$)',
        latex: 'd_h = |W - WW| + |N - NW| + |NE - N|, \\qquad d_v = |W - NW| + |N - NN| + |NE - NNE|',
        variables: [
          { symbol: 'd_h', meaning: 'Horizontal intensity variation (high value indicates a vertical edge!)' },
          { symbol: 'd_v', meaning: 'Vertical intensity variation (high value indicates a horizontal edge!)' },
          { symbol: 'W, WW, N, NN, NW, NE, NNE', meaning: '7 causal already-decoded neighbor pixels around target $X$' },
        ],
        meaning:
          'GAP compares $d_v - d_h$ against thresholds $\\pm 80$, $\\pm 32$, and $\\pm 8$ to pick the optimal edge direction.',
        example: {
          problem: 'GAP Decision Rules & Worked Example: Suppose `W=120, WW=118, N=20, NN=22, NW=21, NE=20, NNE=21`. Compute GAP prediction $\\hat{I}$.',
          steps: [
            '$d_h = |120 - 118| + |20 - 21| + |20 - 20| = 2 + 1 + 0 = 3$.',
            '$d_v = |120 - 21| + |20 - 22| + |20 - 21| = 99 + 2 + 1 = 102$.',
            'Since $d_v - d_h = 102 - 3 = 99 > 80$ (strong **horizontal edge** separating dark top row from bright current row!):',
            'GAP rule for $d_v - d_h > 80$: predict directly along the horizontal smooth side $\\hat{I} = W = 120$!',
          ],
          result: '$\\hat{I}_{\\text{GAP}} = 120$ (correctly avoids blending across the dark upper edge `N=20`!).',
        },
      },
    ],
    algorithm: {
      name: 'CALIC GAP (Gradient-Adjusted Predictor) Decision Rules',
      input: '7 causal neighbors `W, WW, N, NN, NW, NE, NNE`.',
      output: 'Predicted pixel value $\\hat{I}$.',
      steps: [
        { text: 'Compute $d_h$ and $d_v$.', examImportant: true },
        { text: 'If $d_v - d_h > 80$ (sharp horizontal edge): $\\hat{I} = W$.', examImportant: true },
        { text: 'Else if $d_v - d_h < -80$ (sharp vertical edge): $\\hat{I} = N$.', examImportant: true },
        { text: 'Else start with baseline $\\hat{I} = \\frac{W + N}{2} + \\frac{NE - NW}{4}$, then refine for moderate ($|\\Delta d| > 32$: blend $1/2 \\hat{I} + 1/2 W$ or $N$) and weak ($|\\Delta d| > 8$: blend $3/4 \\hat{I} + 1/4 W$ or $N$) edges.', examImportant: true },
      ],
      workedExample: {
        title: 'Summary of All 7 GAP Branches',
        steps: [
          '$d_v - d_h > 80 \\implies W$; $d_v - d_h < -80 \\implies N$.',
          'Baseline smooth: $\\hat{x} = (W + N)/2 + (NE - NW)/4$.',
          '$32 < d_v - d_h \\le 80 \\implies (\\hat{x} + W)/2$; $-80 \\le d_v - d_h < -32 \\implies (\\hat{x} + N)/2$.',
          '$8 < d_v - d_h \\le 32 \\implies (3\\hat{x} + W)/4$; $-32 \\le d_v - d_h < -8 \\implies (3\\hat{x} + N)/4$.',
          '$|d_v - d_h| \\le 8 \\implies \\hat{x}$.',
        ],
        result: 'Smoothly adapts from sharp edge copying to isotropic 2D smoothing!',
      },
    },
    quickRevisionNotes: [
      'Always draw the 7-pixel causal neighborhood (`NN`, `NNE` / `NW`, `N`, `NE` / `WW`, `W`, `X`) in GTU CALIC answers!',
      'Mention Binary Mode ($\le 2$ local values) vs Continuous Mode (GAP + Error Feedback + Arithmetic Coder).',
      'Memorize GAP thresholds `80, 32, 8` and formulas for $d_h$ and $d_v$.',
    ],
  },
  {
    id: 't5-3',
    chapterId: 'ch-5',
    code: '5.3',
    title: 'JPEG-LS (LOCO-I)',
    syllabusRef: 'Unit 5: Lossless Image Compression – JPEG-LS',
    visualId: 'vis-jpeg-ls',
    visualTitle: 'Interactive JPEG-LS Median Edge Detector & Mode Pipeline',
    introduction: {
      whatItIs:
        'JPEG-LS (ISO/IEC 14495-1), built on HP Labs’ **LOCO-I** (Low Complexity Lossless Compression for Images) algorithm, was standardized to deliver compression ratios close to CALIC at a fraction of the computational complexity.',
      purpose:
        'CALIC achieves slightly higher compression (~1–3% better) but uses complex arithmetic coding and 7-neighbor contexts; JPEG-LS achieves nearly the same compression using only **4 neighbors** (`W, N, NW, NE`) and ultra-fast **Golomb–Rice** coding.',
      whyInCompression:
        'JPEG-LS is the official modern ISO standard for lossless and near-lossless image compression in medical imaging, astronomy, and embedded cameras.',
      beginnerAnalogy:
        'If CALIC is a luxury race car tuned with 7 sensors and heavy gears, JPEG-LS is a nimble Formula-E car that gets 98% of the speed using a clever 3-way median edge switch and lightweight Golomb codes!',
    },
    definitions: [
      {
        term: 'JPEG-LS / LOCO-I',
        definition:
          'The ISO standard for lossless (and near-lossless) continuous-tone image compression combining a **Median Edge Detection (MED)** predictor, **bias-canceling context modeling**, a **Run mode** for flat regions, and **Golomb–Rice coding**.',
        keywords: ['LOCO-I', 'Median Edge Detector', 'Golomb-Rice coding', 'Run mode'],
      },
    ],
    theory: [
      {
        heading: 'How JPEG-LS Works (4-Step Architecture)',
        bullets: [
          '**1. Mode Selection (4-Neighbor Context):** Uses 4 causal pixels `a = W`, `b = N`, `c = NW`, `d = NE` to compute three local gradients: $D_1 = d - b$, $D_2 = b - c$, $D_3 = c - a$. If $D_1 = D_2 = D_3 = 0$ (flat constant patch), JPEG-LS enters **Run Mode** (run-length coding identical pixels); otherwise it uses **Regular Mode**.',
          '**2. Median Edge Detection (MED) Predictor:** Predicts $\\hat{x}$ by detecting vertical or horizontal edges directly from `a(W), b(N), c(NW)`.',
          '**3. Context Modeling & Bias Correction:** Quantizes $(D_1, D_2, D_3)$ into 365 contexts (using sign-symmetry folding), adds adaptive context bias $C[Q]$ to refine $\\hat{x}$, and maps residual $\\varepsilon = x - \\hat{x}$ to a non-negative integer $M(\\varepsilon)$.',
          '**4. Golomb–Rice Entropy Coding:** Selects Golomb parameter $k = \\lceil \\log_2 (A[Q] / N[Q]) \\rceil$ dynamically from context statistics and emits a fast Golomb–Rice code!',
        ],
      },
      {
        heading: 'Comparison: JPEG-LS vs. CALIC vs. Old JPEG',
        table: {
          headers: ['Feature', 'Old JPEG Lossless', 'CALIC', 'JPEG-LS (LOCO-I)'],
          rows: [
            ['Predictor', 'Static linear (Modes 1–7)', 'Non-linear GAP (7 neighbors)', 'Non-linear MED (3 neighbors + NE)'],
            ['Entropy Coder', 'Huffman or Arithmetic', 'Arithmetic Coding', 'Adaptive Golomb–Rice + Run Mode'],
            ['Complexity', 'Low', 'High', 'Very Low (fast in hardware/software)'],
            ['Compression Quality', 'Baseline (lowest)', 'Highest (~best lossless)', 'Nearly equal to CALIC (within 1–3%)'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'JPEG-LS Median Edge Detector (MED) Formula',
        latex: '\\hat{x} = \\begin{cases} \\min(a, b), & \\text{if } c \\ge \\max(a, b) \\\\ \\max(a, b), & \\text{if } c \\le \\min(a, b) \\\\ a + b - c, & \\text{otherwise} \\end{cases}',
        variables: [
          { symbol: 'a', meaning: 'West (left) neighbor $W$' },
          { symbol: 'b', meaning: 'North (above) neighbor $N$' },
          { symbol: 'c', meaning: 'North-West (diagonal) neighbor $NW$' },
        ],
        meaning:
          'Automatically behaves as a vertical edge detector ($b$), horizontal edge detector ($a$), or smooth planar predictor ($a+b-c$)—equivalent to `median(a, b, a + b - c)`!',
      },
    ],
    quickRevisionNotes: [
      'MED formula is the centerpiece of JPEG-LS: $\\text{median}(a, b, a+b-c)$!',
      'Remember Run Mode ($D_1=D_2=D_3=0$) vs Regular Mode (MED + 365 contexts + Golomb–Rice).',
      'JPEG-LS = Low complexity + Golomb–Rice (vs CALIC = GAP + Arithmetic Coding).',
    ],
  },
  {
    id: 't5-4',
    chapterId: 'ch-5',
    code: '5.4',
    title: 'Run-Length Encoding (RLE)',
    syllabusRef: 'Implicit Syllabus Topic (Examined in 2024 Q.5(a) under Lossless Compression)',
    needsManualReview: true,
    reviewNote:
      'Flagged for syllabus review: RLE does not appear as a standalone named bullet in syallbus.pdf, though it is a foundational lossless technique used inside fax/JPEG/BWT pipelines and was directly tested in GTU Winter 2024 Q.5(a).',
    visualId: 'vis-rle',
    visualTitle: 'Interactive Run-Length Encoding (RLE) Strip & Ratio Explorer',
    introduction: {
      whatItIs:
        'Run-Length Encoding (RLE) is one of the simplest lossless compression techniques: it replaces consecutive repetitions of the exact same data symbol (a **run**) with a single `(count, symbol)` pair.',
      purpose:
        'Files with long homogeneous stretches—such as binary black-and-white fax scans, simple icons, cartoons, or post-BWT/MTF streams—shrink dramatically without complex probability trees.',
      whyInCompression:
        'Tested directly in 2024 Q.5(a) ("Define RLE. Explain its characteristics.") and serves as a building block inside JPEG (zero-run AC coding), PCX/BMP/TIFF graphics, CCITT fax, and `bzip2`.',
      beginnerAnalogy:
        'Instead of reading aloud `"AAAAABBBBBBBCC"` letter by letter, you naturally say `"5 A’s, 7 B’s, 2 C’s"`.',
    },
    definitions: [
      {
        term: 'Run-Length Encoding (RLE)',
        definition:
          'A simple lossless data compression technique in which sequences of consecutive identical symbols (called a **run**) are replaced by a compact count and a single copy of the symbol: `(run_length, symbol)`.',
        keywords: ['consecutive identical symbols', 'run', 'count and symbol', 'lossless'],
      },
    ],
    theory: [
      {
        heading: 'Characteristics of Run-Length Encoding',
        bullets: [
          '**Lossless & Reversible:** Reconstructs the exact original byte sequence by repeating each symbol `count` times.',
          '**Extremely Fast & Simple:** Requires minimal CPU and virtually zero RAM (single linear pass, $O(n)$ time, $O(1)$ memory).',
          '**Data-Dependent Performance:** Achieves huge compression on data with long runs (binary documents, flat backgrounds, fax images), **but causes data expansion** (up to $2\\times$ larger!) if symbols alternate constantly (e.g., `"ABABAB"` $\\to$ `1A1B1A1B1A1B`).',
          '**Zero-Overhead Escape Variant (PackBits):** Uses a control byte to mix raw literal runs and repeated runs so non-repeating text doesn’t double in size.',
          '**Applications:** Fax transmission (CCITT Group 3/4), BMP/PCX/TGA image formats, JPEG quantized AC zero-runs, and `bzip2` (post-BWT/MTF zero runs).',
        ],
      },
    ],
    formulas: [
      {
        name: 'RLE Compression Ratio Example',
        latex: 'CR_{\\text{RLE}} = \\frac{N_{\\text{chars}}}{2 \\times N_{\\text{runs}}} \\quad \\text{(when each pair takes 2 units)}',
        variables: [
          { symbol: 'N_{\\text{chars}}', meaning: 'Total original characters' },
          { symbol: 'N_{\\text{runs}}', meaning: 'Number of distinct consecutive runs' },
        ],
        meaning:
          'RLE compresses only when the average run length exceeds $2$ symbols (for byte-count + byte-value encoding).',
        example: {
          problem: 'Encode `WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB` (53 chars).',
          steps: [
            'Count consecutive runs: `12W`, `1B`, `12W`, `3B`, `24W`, `1B`.',
            'Total encoded tokens = `12W1B12W3B24W1B` (14 characters if single-digit/byte pairs: 6 pairs = 12 bytes).',
          ],
          result: '53 bytes reduced to 12 bytes ($CR \\approx 4.42:1$).',
        },
      },
    ],
    quickRevisionNotes: [
      'Always mention RLE’s key pitfall in characteristics: data with no runs can EXPAND up to $2\\times$!',
      'Remember both `(count, symbol)` and binary alternating run-length representation (only store lengths when alternating `0`/`1`!).',
    ],
  },

  // =========================================================
  // CHAPTER 6: MATHEMATICAL PRELIMINARIES FOR LOSSY CODING
  // =========================================================
  {
    id: 't6-1',
    chapterId: 'ch-6',
    code: '6.1',
    title: 'Distortion Criteria (SNR & Error Measures)',
    syllabusRef: 'Unit 6: Mathematical Preliminaries for Lossy Coding – Distortion criteria',
    visualId: 'vis-snr-distortion',
    visualTitle: 'Interactive MSE, SNR & PSNR Distortion Visualizer',
    introduction: {
      whatItIs:
        'In lossy compression, the reconstructed output $\\hat{X}$ differs from the original input $X$. **Distortion criteria** provide mathematical formulas—such as Signal-to-Noise Ratio (SNR) and Mean Squared Error (MSE)—to quantify how much error was introduced.',
      purpose:
        'Engineers need objective numbers to compare different lossy quantizers and balance bit rate ($R$) against reconstruction fidelity ($D$).',
      whyInCompression:
        'Directly tested in 2024 Q.4 OR(a) ("Define the terms: (i) SNR, (ii) Conditional Entropy") and foundational for evaluating Scalar Quantizers and LBG Vector Quantization.',
      beginnerAnalogy:
        'If original music is the "signal" and faint speaker hiss from compression is the "noise", SNR measures how many times louder the music is compared to the hiss!',
    },
    definitions: [
      {
        term: 'Signal-to-Noise Ratio (SNR)',
        definition:
          'A dimensionless (typically expressed in decibels, dB) lossy distortion metric measuring the ratio of the average squared original signal energy (or variance $\\sigma_x^2$) to the average squared quantization/reconstruction error power ($MSE$ or $\\sigma_q^2$).',
        keywords: ['signal power', 'noise power', 'MSE', 'decibels dB'],
      },
      {
        term: 'Mean Squared Error (MSE)',
        definition:
          'The average of the squared differences between the original samples $x_n$ and reconstructed samples $\\hat{x}_n$: $MSE = \\frac{1}{N}\\sum_{n=1}^N (x_n - \\hat{x}_n)^2$.',
        keywords: ['average squared error', 'distortion metric', 'reconstruction error'],
      },
    ],
    theory: [
      {
        heading: 'Interpreting SNR in Lossy Compression',
        bullets: [
          'Higher **SNR (in dB)** means lower distortion relative to signal strength (better quality).',
          'For an $R$-bit uniform scalar quantizer on a full-scale signal, every **1 extra bit** per sample adds roughly **$6.02\\text{ dB}$** to the SNR: $\\text{SNR}_{\\text{dB}} \\approx 6.02 R + \\text{const}$.',
          'Related image metric: **PSNR (Peak SNR)** uses the peak pixel intensity squared ($255^2$ for 8-bit images) in the numerator instead of average signal variance.',
        ],
      },
    ],
    formulas: [
      {
        name: 'MSE and Signal-to-Noise Ratio (SNR in Linear & dB Form)',
        latex: '\\text{SNR} = \\frac{\\sigma_x^2}{\\sigma_q^2} = \\frac{\\frac{1}{N}\\sum_{n=1}^N x_n^2}{\\frac{1}{N}\\sum_{n=1}^N (x_n - \\hat{x}_n)^2}, \\qquad \\text{SNR}_{\\text{dB}} = 10 \\log_{10}(\\text{SNR})',
        variables: [
          { symbol: '\\sigma_x^2', meaning: 'Average signal power (variance of original source $X$)' },
          { symbol: '\\sigma_q^2', meaning: 'Quantization noise power / Mean Squared Error ($MSE$)' },
          { symbol: '\\text{SNR}_{\\text{dB}}', meaning: 'Signal-to-Noise Ratio expressed in decibels (dB)' },
        ],
        meaning:
          'Quantifies fidelity objectively: higher SNR (dB) corresponds to cleaner, less distorted lossy reconstruction.',
        example: {
          problem: 'Original signal power $\\sigma_x^2 = 100$ and quantizer MSE $\\sigma_q^2 = 0.25$. Compute $\\text{SNR}_{\\text{dB}}$.',
          steps: [
            '$\\text{SNR} = 100 / 0.25 = 400$.',
            '$\\text{SNR}_{\\text{dB}} = 10 \\log_{10}(400) = 10 \\times 2.602 = 26.02\\text{ dB}$.',
          ],
          result: '$\\text{SNR} = 26.02\\text{ dB}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Always write BOTH the ratio definition ($\\sigma_x^2 / \\text{MSE}$) AND the decibel formula $10\\log_{10}(\\sigma_x^2 / \\text{MSE})$ for full marks on SNR!',
      'Rule of thumb: $+1\\text{ bit/sample} \\approx +6.02\\text{ dB}$ SNR improvement.',
    ],
  },
  {
    id: 't6-2',
    chapterId: 'ch-6',
    code: '6.2',
    title: 'Quantization Problem, Sampling & Uniform vs. Non-Uniform Quantization',
    syllabusRef: 'Unit 6: Scalar Quantization – Problem, Uniform & Non-Uniform Quantizer',
    needsManualReview: true,
    reviewNote:
      '2025 Q.4(a) asks "Explain sampling and quantization in brief." Sampling is the prerequisite digitization step right before Scalar Quantization (Unit 6).',
    visualId: 'vis-scalar-quantizer',
    visualTitle: 'Interactive Sampling & Uniform vs. Non-Uniform Quantizer Curve',
    introduction: {
      whatItIs:
        'Digitizing continuous analog signals (audio, sensor readings, light) takes two steps: **Sampling** (discretizing time/space) and **Quantization** (rounding continuous amplitude values into a finite set of discrete reconstruction levels).',
      purpose:
        'Computers cannot store infinite-precision real numbers. Scalar quantization maps an infinite range of amplitudes into $L = 2^R$ discrete bins so each sample fits into $R$ bits—introducing controlled lossy compression.',
      whyInCompression:
        'Every lossy codec (JPEG, MP3, speech coding) gets its bit savings primarily from quantization. Choosing uniform vs. non-uniform step sizes directly controls SNR across loud vs. quiet signals.',
      beginnerAnalogy:
        'Sampling is taking snapshots of a moving car once every second; Quantization is rounding the car’s exact speedometer reading (`63.47 km/h`) to the nearest `5 km/h` tick mark (`65 km/h`)!',
    },
    definitions: [
      {
        term: 'Sampling',
        definition:
          'The process of converting a continuous-time (or continuous-space) analog signal $x(t)$ into a discrete-time sequence $x[n] = x(n T_s)$ by measuring its amplitude at uniform intervals $T_s$ (satisfying Nyquist rate $f_s \\ge 2 f_{\\max}$).',
        keywords: ['continuous-time to discrete-time', 'sampling interval', 'Nyquist rate'],
      },
      {
        term: 'Scalar Quantization',
        definition:
          'A lossy many-to-one mapping $Q(x)$ that partitions the continuous amplitude domain into $M$ disjoint intervals (decision boundaries $b_0, b_1, \\dots, b_M$) and maps every input inside interval $(b_{i-1}, b_i]$ to a single discrete reconstruction value $y_i$.',
        keywords: ['many-to-one mapping', 'decision boundaries', 'reconstruction levels', 'irreversible'],
      },
      {
        term: 'Uniform Quantizer',
        definition:
          'A scalar quantizer in which all interior decision intervals have equal step size $\\Delta$ and reconstruction levels sit uniformly at the midpoints of each interval (available in **midrise** or **midtread** forms).',
        keywords: ['equal step size', 'midrise', 'midtread', 'constant delta'],
      },
      {
        term: 'Non-Uniform Quantizer',
        definition:
          'A scalar quantizer with variable step sizes $\\Delta_i$—narrow (fine) steps where input probability or perceptual sensitivity is high (e.g., near zero for speech) and wide (coarse) steps in low-probability tail regions—implemented via **pdf-optimized (Lloyd–Max)** or **companding ($\\mu$-law / A-law)** design.',
        keywords: ['variable step sizes', 'pdf-optimized', 'Lloyd-Max', 'companding'],
      },
    ],
    theory: [
      {
        heading: 'Types of Quantization',
        bullets: [
          '**By Dimensionality:** **Scalar Quantization** (quantizes one sample at a time) vs. **Vector Quantization** (quantizes a block/vector of samples jointly).',
          '**By Step Spacing:** **Uniform** (equal intervals $\\Delta$) vs. **Non-Uniform** (variable intervals: pdf-optimized / companded).',
          '**By Adaptation:** **Static/Fixed** vs. **Adaptive** (Forward Adaptive & Backward Adaptive).',
          '**By Output Coding:** **Fixed-rate** vs. **Entropy-Coded Quantization**.',
        ],
      },
      {
        heading: 'Comparison: Uniform vs. Non-Uniform Quantization',
        table: {
          headers: ['Parameter', 'Uniform Quantization', 'Non-Uniform Quantization'],
          rows: [
            ['Step Size ($\\Delta$)', 'Constant across entire input range', 'Variable: smaller near dense/quiet values, larger at peaks'],
            ['Best Suited Source', 'Uniformly distributed inputs', 'Skewed/peaked sources (speech, Laplacian image residuals)'],
            ['SNR for Quiet Signals', 'Poor SNR when input amplitude is small', 'Uniformly good SNR across both quiet and loud amplitudes'],
            ['Design Methods', 'Midtread (includes 0) or Midrise (no 0 level)', 'Lloyd–Max pdf-optimized or Companding (Compressor $\\to$ Uniform Q $\\to$ Expander)'],
            ['Complexity', 'Simplest (division/rounding by $\\Delta$)', 'Higher (lookup table or non-linear $\\mu$-law / A-law curve)'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Uniform Step Size, Mean Squared Quantization Error & Midrise/Midtread',
        latex: '\\Delta = \\frac{X_{\\max} - X_{\\min}}{M}, \\qquad \\sigma_q^2 = \\frac{\\Delta^2}{12} \\quad \\text{(high-rate uniform input)}',
        variables: [
          { symbol: '\\Delta', meaning: 'Quantizer step size (interval width)' },
          { symbol: 'M', meaning: 'Total number of quantization levels ($M = 2^R$)' },
          { symbol: '\\sigma_q^2', meaning: 'Average quantization noise variance (granular distortion)' },
        ],
        meaning:
          'Cutting step size $\\Delta$ in half (adding 1 bit per sample) reduces quantization noise variance by a factor of $4$ ($+6.02\\text{ dB}$ SNR).',
      },
    ],
    quickRevisionNotes: [
      'Always sketch the staircase transfer curve $Q(x)$ vs $x$ (showing Midtread vs Midrise or Non-uniform tighter steps near 0)!',
      'Non-uniform types from syllabus: (1) pdf-optimized (Lloyd–Max) and (2) Companded Quantization (Compressor $\\to$ Uniform Quantizer $\\to$ Expander).',
    ],
  },
  {
    id: 't6-3',
    chapterId: 'ch-6',
    code: '6.3',
    title: 'Adaptive Quantization (Forward & Backward Adaptive)',
    syllabusRef: 'Unit 6: Scalar Quantization – Adaptive Quantization (Forward & Backward)',
    visualId: 'vis-adaptive-quantizer',
    visualTitle: 'Interactive Forward vs. Backward Adaptive Quantizer Block Diagrams',
    introduction: {
      whatItIs:
        'Real-world audio, speech, and image signals are **non-stationary**—loud passages alternate with quiet whispers. **Adaptive Quantization** dynamically scales the quantizer step size $\\Delta(n)$ up during loud passages (preventing overload clipping) and down during quiet passages (preventing granular noise).',
      purpose:
        'Maintains high SNR across wildly varying signal levels without wasting extra bits per sample.',
      whyInCompression:
        'Tested directly in 2023 Q.5(b) (4M) and 2025 Q.5(a) (3M). Examiners look for clear block diagrams and tradeoffs between Forward (AQ-F) and Backward (AQ-B) adaptation.',
      beginnerAnalogy:
        'Think of adjusting your camera zoom or microphone gain: **Forward Adaptive** previews the whole next scene before shooting and sends the zoom setting to the viewer; **Backward Adaptive** checks how loud the *previous* second was and nudges the dial automatically!',
    },
    definitions: [
      {
        term: 'Forward Adaptive Quantization (AQ-F)',
        definition:
          'An adaptive quantization scheme in which the encoder buffers a block of future samples, estimates their variance/peak to compute the optimal step size $\\Delta$, quantizes the block, and transmits $\\Delta$ explicitly as **side information** to the decoder.',
        keywords: ['lookahead buffer', 'side information', 'optimal block variance', 'buffering delay'],
      },
      {
        term: 'Backward Adaptive Quantization (AQ-B)',
        definition:
          'An adaptive quantization scheme in which both encoder and decoder independently update the step size $\\Delta_n$ based strictly on **past quantized outputs** ($\\hat{x}_{n-1}$ or codeword index), requiring **zero side information**.',
        keywords: ['past quantized outputs', 'zero side information', 'zero delay', 'error sensitive'],
      },
    ],
    theory: [
      {
        heading: 'Comparison: Forward Adaptive vs. Backward Adaptive Quantization',
        table: {
          headers: ['Criterion', 'Forward Adaptive (AQ-F)', 'Backward Adaptive (AQ-B)'],
          rows: [
            ['Adaptation Basis', 'Computed from unquantized input block ($x_n \\dots x_{n+B-1}$)', 'Computed from past quantized outputs ($\\hat{x}_{n-1} \\dots$)'],
            ['Side Information', 'Required (must send $\\Delta$ per block)', 'None required (decoder derives identical $\\Delta_n$)'],
            ['Delay / Latency', 'High buffering delay (must wait for full block)', 'Zero buffering delay (real-time sample-by-sample)'],
            ['Channel Error Sensitivity', 'More resilient (block resets independently)', 'Sensitive (bit error desynchronizes $\\Delta_n$ at decoder)'],
            ['Adaptation Accuracy', 'Exact variance known beforehand (optimal for block)', 'Lags sudden amplitude jumps slightly (Jayant multiplier)'],
          ],
        },
      },
      {
        heading: 'Jayant Backward Adaptive Step-Size Update',
        bullets: [
          'If the previous quantized codeword fell into an **outer (near-overload)** bin, multiply step size by $M(|i|) > 1$ to expand range quickly.',
          'If the previous codeword fell into an **inner (near-zero)** bin, multiply step size by $M(|i|) < 1$ to shrink $\\Delta$ for finer resolution.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Jayant Backward Step-Size Adaptation Rule',
        latex: '\\Delta_{n} = M(|l_{n-1}|) \\cdot \\Delta_{n-1}',
        variables: [
          { symbol: '\\Delta_n', meaning: 'Adapted quantizer step size at step $n$' },
          { symbol: 'l_{n-1}', meaning: 'Previous quantized codeword index emitted at step $n-1$' },
          { symbol: 'M(|l|)', meaning: 'Scale multiplier ($<1$ for inner levels, $>1$ for outer levels)' },
        ],
        meaning:
          'Allows encoder and decoder to stay synchronized without sending side information, because both observe $l_{n-1}$.',
      },
    ],
    quickRevisionNotes: [
      'Always draw BOTH block diagrams in 4-mark answers: AQ-F (Buffer $\\to$ Variance Estimator $\\to$ Side Info + Quantizer) and AQ-B (Quantizer output $\\to$ Step-Size Logic $\\to$ Feedback to Quantizer).',
      'Key trade-off: AQ-F = Side info + Buffering delay + Accurate; AQ-B = Zero side info + Zero delay + Channel-error sensitive.',
    ],
  },
  {
    id: 't6-4',
    chapterId: 'ch-6',
    code: '6.4',
    title: 'Entropy Coded Quantization',
    syllabusRef: 'Unit 6: Scalar Quantization – Entropy Coded Quantization (Lloyd-Max)',
    visualId: 'vis-entropy-quantizer',
    visualTitle: 'Interactive Entropy-Coded Quantizer Pipeline & Rate-Distortion Diagram',
    introduction: {
      whatItIs:
        'Standard quantizers assign fixed-length $R$-bit labels to all $M = 2^R$ reconstruction levels. **Entropy Coded Quantization** follows the quantizer with a variable-length entropy coder (Huffman or Arithmetic) so frequently visited middle quantization levels consume far fewer bits than rare outer tail levels.',
      purpose:
        'Reduces average bit rate $R$ dramatically for the exact same distortion—or achieves lower distortion at the same average bit rate!',
      whyInCompression:
        'Tested in GTU Winter 2025 Q.5(b). Understanding how **Lloyd–Max quantization** interacts with entropy coding (and why **Uniform Quantization + Entropy Coding** often beats Lloyd–Max + Entropy Coding at high rates!) is a core insight.',
      beginnerAnalogy:
        'Think of sorting mail into bins by weight: most packages are small `100g` letters, while `20kg` boxes are rare. Instead of giving every weight bin an identical 4-digit barcode, you stamp a 1-bit sticker on `100g` letters and longer barcodes on rare heavy boxes!',
    },
    definitions: [
      {
        term: 'Entropy Coded Quantization (ECQ)',
        definition:
          'A two-stage lossy compression architecture consisting of a scalar quantizer (mapping continuous inputs to discrete reconstruction indices $i$) followed by a lossless entropy coder (Huffman or Arithmetic) that exploits the unequal probabilities $P(i)$ of the quantizer outputs.',
        keywords: ['scalar quantizer + entropy coder', 'variable-length labels', 'minimum rate for given distortion'],
      },
      {
        term: 'Lloyd–Max Quantizer',
        definition:
          'The optimal fixed-rate pdf-optimized scalar quantizer that minimizes MSE for a fixed number of levels $M$ by satisfying two conditions: (1) decision boundaries sit halfway between adjacent reconstruction levels ($b_i = (y_i + y_{i+1})/2$), and (2) reconstruction levels equal the conditional centroids of their intervals.',
        keywords: ['nearest neighbor', 'centroid condition', 'minimum MSE', 'fixed number of levels'],
      },
    ],
    theory: [
      {
        heading: 'How Entropy Coding of Quantizer Outputs Works',
        bullets: [
          'For peaked sources (Gaussian or Laplacian speech/image residuals), middle quantization bins around $0$ occur with very high probability while outer tail bins occur rarely.',
          'Assigning fixed $\\log_2 M$-bit labels wastes bits on the frequent center bins; **Huffman or Arithmetic coding** lowers the average bit rate down toward the output entropy $H(Y) = -\\sum_{i=1}^M P(i) \\log_2 P(i)$.',
          '**Crucial Result (Gish & Pierce):** When followed by an ideal entropy coder at high rates, a simple **Uniform Quantizer** outperforms a fixed-rate **Lloyd–Max Quantizer**! Why? Because the constraint changes from fixed number of levels $M$ to fixed output entropy $H(Y)$, making equal step sizes $\\Delta$ optimal!',
          '**Dead-Zone Uniform Quantizers:** Widening the center zero bin slightly (used in JPEG2000 / H.264) further spikes $P(0)$ so entropy coding drops bit rates even lower.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Quantizer Output Entropy & High-Rate Bound',
        latex: 'R = H(Y) = -\\sum_{i=1}^{M} P(i) \\log_2 P(i), \\qquad D_{\\text{ECUQ}} \\approx \\frac{\\pi e}{6} \\sigma_x^2 2^{-2R} \\cdot \\text{factor}',
        variables: [
          { symbol: 'P(i)', meaning: 'Probability that input $X$ falls inside quantization interval $i$' },
          { symbol: 'H(Y)', meaning: 'Average bit rate achievable after entropy coding quantizer outputs' },
        ],
        meaning:
          'Shows that bit rate $R$ is governed by output entropy $H(Y)$ rather than $\\log_2 M$, saving substantial bits on skewed distributions.',
      },
    ],
    quickRevisionNotes: [
      'Pipeline diagram: $\\text{Input } X \\to \\text{Quantizer } Q \\to \\text{Index } i \\to \\text{Entropy Coder (Huffman/Arithmetic)} \\to \\text{Variable-Length Bits}$.',
      'Mention both Lloyd–Max conditions (midpoint boundary + interval centroid) AND the key insight that Uniform Quantization + Entropy Coding is asymptotically optimal!',
    ],
  },
  {
    id: 't6-5',
    chapterId: 'ch-6',
    code: '6.5',
    title: 'Vector Quantization & Advantages over Scalar Quantization',
    syllabusRef: 'Unit 6: Vector Quantization – Procedure & Advantages over Scalar Quantization',
    visualId: 'vis-vq-vs-sq',
    visualTitle: 'Interactive 2D Scalar Grid vs. Vector Quantization Voronoi Cells',
    introduction: {
      whatItIs:
        'Instead of quantizing one sample at a time (Scalar Quantization), **Vector Quantization (VQ)** groups $k$ consecutive samples (or pixels) into a $k$-dimensional vector $\\mathbf{X} = (x_1, x_2, \\dots, x_k)$ and replaces the entire vector with the index of the closest matching **codevector** in a shared **codebook**.',
      purpose:
        'Shannon’s Rate-Distortion Theory proves that coding blocks of samples jointly ALWAYS outperforms coding individual samples separately—even when samples are statistically independent—and the gains multiply dramatically when samples are correlated!',
      whyInCompression:
        'One of the highest-frequency topics across all 3 GTU papers (2023 Q.5(c), 2023 Q.5 OR(b), 2024 Q.5 OR(b), 2025 Q.4 OR(a))!',
      beginnerAnalogy:
        'Scalar quantization buys paint separately for Red, Green, and Blue on rigid square shelves even though purple-gray shades cluster in one corner. Vector quantization picks the 16 best custom-mixed paint swatches that actually match real room colors and assigns each swatch a tiny ID number!',
    },
    definitions: [
      {
        term: 'Vector Quantization (VQ)',
        definition:
          'A lossy compression mapping $Q: \\mathbb{R}^k \\to \\mathcal{C}$ that maps an input $k$-dimensional vector $\\mathbf{X}$ to the nearest representative **codevector** $\\mathbf{Y}_i$ in a finite codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ and transmits only the $b$-bit index $i$ ($b = \\lceil \\log_2 N \\rceil$).',
        keywords: ['k-dimensional vector', 'codebook', 'codevector', 'nearest neighbor', 'Voronoi regions'],
      },
    ],
    theory: [
      {
        heading: 'Advantages of Vector Quantization over Scalar Quantization',
        bullets: [
          '**1. Exploits Intra-Vector Correlation (Linear & Non-Linear Dependence):** Real data like adjacent image pixels or speech samples cluster tightly along diagonals; VQ places codevectors only where data actually lives instead of wasting bits on empty corners of a rectangular scalar grid!',
          '**2. Space-Filling Advantage (Better Cell Geometry):** Even for completely *independent* samples, scalar quantization is restricted to hyper-rectangular cells, whereas VQ forms arbitrary polygonal **Voronoi cells** (closer to optimal spheres/hexagons) that pack space with lower MSE per bit.',
          '**3. Fractional Bits per Sample Naturally:** With vector dimension $k=4$ and codebook size $N=16$ ($4$-bit index), VQ achieves $4 / 4 = 1\\text{ bit/sample}$ (or even $< 1\\text{ bit/sample}$, e.g., $k=8, N=16 \\implies 0.5\\text{ bit/sample}$!), impossible in fixed-rate scalar quantization.',
          '**4. Ultra-Fast Table-Lookup Decoding:** The decoder only stores the codebook table and looks up $\\mathbf{Y}_i = \\text{Codebook}[i]$ in $O(1)$ time—ideal for broadcast, mobile, or asymmetric video/speech playback.',
        ],
      },
      {
        heading: 'Comparison: Scalar Quantization vs. Vector Quantization',
        table: {
          headers: ['Feature', 'Scalar Quantization (SQ)', 'Vector Quantization (VQ)'],
          rows: [
            ['Input Unit', 'Single scalar value $x \\in \\mathbb{R}$', '$k$-dimensional vector $\\mathbf{X} \\in \\mathbb{R}^k$'],
            ['Partition Shape', '1D intervals (forms rigid $k$-D rectangles across samples)', 'Flexible $k$-D Voronoi polygons / spheres'],
            ['Correlation Exploitation', 'None (treats each sample independently)', 'Fully exploits linear & non-linear correlation among components'],
            ['Minimum Fixed Bit Rate', '$\\ge 1$ bit/sample ($M \\ge 2$)', 'Fractional rates ($(\\log_2 N)/k < 1$ bit/sample) easily possible'],
            ['Encoder Complexity', 'Very fast ($O(\\log M)$)', 'High ($O(kN)$ nearest-neighbor search + offline codebook training)'],
            ['Decoder Complexity', 'Very fast lookup', 'Very fast $O(1)$ codebook array lookup'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'VQ Bit Rate & Euclidean Nearest-Neighbor Distortion',
        latex: 'R = \\frac{\\log_2 N}{k} \\text{ bits/sample}, \\qquad d(\\mathbf{X}, \\mathbf{Y}_i) = \\|\\mathbf{X} - \\mathbf{Y}_i\\|^2 = \\sum_{j=1}^{k} (x_j - y_{i,j})^2',
        variables: [
          { symbol: 'N', meaning: 'Number of codevectors in codebook $\\mathcal{C}$' },
          { symbol: 'k', meaning: 'Vector dimension (samples per block)' },
          { symbol: 'R', meaning: 'Transmission bit rate in bits per source sample' },
          { symbol: 'd(\\mathbf{X}, \\mathbf{Y}_i)', meaning: 'Squared Euclidean distortion between input vector and codevector $i$' },
        ],
        meaning:
          'Encoder picks the codevector index $i^*$ minimizing $d(\\mathbf{X}, \\mathbf{Y}_i)$ and achieves rate $(\\log_2 N)/k$ bits/sample.',
      },
    ],
    algorithm: {
      name: 'Vector Quantization Encoding & Decoding Procedure',
      input: 'Training set / Input stream partitioned into $k$-D vectors $\\mathbf{X}$, shared codebook $\\mathcal{C}$ of size $N$.',
      output: 'Sequence of $\\lceil \\log_2 N \\rceil$-bit codebook indices (Encoder) and reconstructed vectors $\\mathbf{Y}_i$ (Decoder).',
      steps: [
        { text: '**Codebook Design (Offline):** Use a clustering algorithm such as **Linde–Buzo–Gray (LBG)** on representative training vectors to generate the optimal codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ and make it available to both encoder and decoder.', examImportant: true },
        { text: '**Blocking:** Group incoming source samples (e.g., $2\\times 2$ or $4\\times 4$ image blocks) into $k$-dimensional input vectors $\\mathbf{X}$.', examImportant: true },
        { text: '**Nearest-Neighbor Search (Encoder):** Compute distance $d(\\mathbf{X}, \\mathbf{Y}_i)$ between $\\mathbf{X}$ and every codevector $\\mathbf{Y}_i \\in \\mathcal{C}$, and select index $i^* = \\arg\\min_i d(\\mathbf{X}, \\mathbf{Y}_i)$.', examImportant: true },
        { text: '**Transmission:** Transmit only the binary index $i^*$ ($\\log_2 N$ bits).', examImportant: true },
        { text: '**Table Lookup (Decoder):** Read index $i^*$ and output the stored vector $\\hat{\\mathbf{X}} = \\mathbf{Y}_{i^*}$ from its identical codebook copy.', examImportant: true },
      ],
      workedExample: {
        title: '2D Image Block Vector Quantization Rate Calculation',
        steps: [
          'Partition a grayscale image into $4\\times 4$ blocks ($k = 16$ pixels per vector).',
          'Design a codebook of $N = 256$ representative $4\\times 4$ patch templates ($8$-bit index).',
          'Bit rate $R = \\frac{\\log_2 256}{16} = \\frac{8}{16} = 0.5$ bits per pixel (compared to $8\\text{ bpp}$ uncompressed $\\implies 16:1$ compression!).',
        ],
        result: 'Achieves $0.5\\text{ bpp}$ ($16:1$ compression) with ultra-fast single-table-lookup decoding.',
      },
    },
    quickRevisionNotes: [
      'Draw the 2D scatter plot comparing Scalar rectangular grid vs VQ Voronoi clusters—examiners LOVE this visual proof!',
      'Memorize all 4 advantages: (1) Exploits correlation, (2) Space-filling Voronoi shape, (3) Fractional bit rate $(\\log_2 N)/k$, (4) Fast lookup decoding.',
    ],
  },
  {
    id: 't6-6',
    chapterId: 'ch-6',
    code: '6.6',
    title: 'The Linde–Buzo–Gray (LBG) Algorithm',
    syllabusRef: 'Unit 6: Vector Quantization – The Linde-Buzo-Gray Algorithm',
    visualId: 'vis-lbg',
    visualTitle: 'Interactive LBG Codebook Clustering & Splitting Simulator',
    introduction: {
      whatItIs:
        'The **Linde–Buzo–Gray (LBG) algorithm** (1980)—also known as the Generalized Lloyd Algorithm (GLA)—is the classic iterative clustering procedure used to design an optimal Vector Quantization codebook from real training vectors when the analytical probability density is unknown.',
      purpose:
        'Directly generalizes the 1D Lloyd–Max scalar quantizer conditions (Nearest Neighbor & Centroid) into $k$-dimensional vector space, automatically placing codevectors at the densest centers of training data.',
      whyInCompression:
        'Tested in both 2023 Q.5 OR(c) (7M) and 2025 Q.5 OR(b) (4M — note typo `(LBZ)` in the 2025 paper!). Knowing both the iterative refinement loop and the **Codebook Splitting** initialization (`1 -> 2 -> 4 -> ... -> N`) secures full marks.',
      beginnerAnalogy:
        'Imagine opening $N$ pizza delivery hubs in a city: you first guess hub locations, assign every house to its closest hub (Voronoi zones), move each hub to the exact center of its assigned houses (Centroids), and repeat until no hub moves anymore!',
    },
    definitions: [
      {
        term: 'Linde–Buzo–Gray (LBG) Algorithm',
        definition:
          'An iterative training-set codebook design algorithm for Vector Quantization that alternates between (1) partitioning training vectors into **nearest-neighbor Voronoi regions** and (2) updating each codevector to the **centroid** of its assigned region until relative distortion change falls below a convergence threshold $\\varepsilon$.',
        keywords: ['iterative clustering', 'nearest neighbor', 'centroid update', 'codebook splitting', 'threshold epsilon'],
      },
    ],
    theory: [
      {
        heading: 'Two Optimality Conditions Satisfied by LBG',
        bullets: [
          '**1. Nearest-Neighbor Condition (Partition Rule):** Given fixed codevectors $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$, every training vector $\\mathbf{X}_m$ must be assigned to the Voronoi region $V_i$ of its closest codevector: $\\mathbf{X}_m \\in V_i \\iff \\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2 \\le \\|\\mathbf{X}_m - \\mathbf{Y}_j\\|^2$.',
          '**2. Centroid Condition (Update Rule):** Given fixed partitions $\\{V_1, \\dots, V_N\\}$, the optimal codevector minimizing MSE within region $V_i$ is the arithmetic mean (**centroid**) of all training vectors inside $V_i$: $\\mathbf{Y}_i^{\\text{new}} = \\frac{1}{|V_i|}\\sum_{\\mathbf{X} \\in V_i} \\mathbf{X}$.',
        ],
      },
      {
        heading: 'LBG Splitting Initialization (Avoiding Empty Cells)',
        bullets: [
          'Picking $N$ random starting vectors can leave dead/empty cells. **LBG Splitting** starts with $M = 1$ codevector equal to the global centroid of the whole training set.',
          'Each codevector $\\mathbf{Y}_i$ is split into two slightly perturbed vectors: $\\mathbf{Y}_i (1 + \\epsilon)$ and $\\mathbf{Y}_i (1 - \\epsilon)$, doubling codebook size ($1 \\to 2 \\to 4 \\to \\dots \\to N$).',
          'At each size, the LBG Nearest-Neighbor + Centroid loop runs until convergence before the next split!',
        ],
      },
    ],
    formulas: [
      {
        name: 'LBG Centroid Update & Convergence Stopping Criterion',
        latex: '\\mathbf{Y}_i^{(t+1)} = \\frac{1}{|V_i^{(t)}|} \\sum_{\\mathbf{X} \\in V_i^{(t)}} \\mathbf{X}, \\qquad \\frac{D^{(t-1)} - D^{(t)}}{D^{(t)}} < \\varepsilon',
        variables: [
          { symbol: 'V_i^{(t)}', meaning: 'Set of training vectors assigned to codevector $i$ at iteration $t$' },
          { symbol: 'D^{(t)}', meaning: 'Average squared distortion across all training vectors at iteration $t$' },
          { symbol: '\\varepsilon', meaning: 'Small convergence tolerance (e.g., $0.001$)' },
        ],
        meaning:
          'Every iteration monotonically decreases (or preserves) total distortion $D^{(t)}$, guaranteeing convergence to a local optimum.',
      },
    ],
    algorithm: {
      name: 'Linde–Buzo–Gray (LBG) Codebook Design Algorithm (with Splitting)',
      input: 'Training vector set $T = \\{\\mathbf{X}_1, \\dots, \\mathbf{X}_M\\}$, target codebook size $N = 2^b$, perturbation $\\epsilon$, stopping threshold $\\varepsilon$.',
      output: 'Trained codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$.',
      steps: [
        { text: '**Initialize ($k=1$):** Compute single codevector $\\mathbf{Y}_1 = \\frac{1}{M}\\sum_{m=1}^M \\mathbf{X}_m$ (average of all training vectors).', examImportant: true },
        { text: '**Split:** Replace each current codevector $\\mathbf{Y}_i$ with two vectors $\\mathbf{Y}_i(1 + \\epsilon)$ and $\\mathbf{Y}_i(1 - \\epsilon)$ to double codebook size.', examImportant: true },
        { text: '**Assign (Voronoi Partition):** Assign every training vector $\\mathbf{X}_m$ to the closest codevector $\\mathbf{Y}_i$ minimizing $\\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2$.', examImportant: true },
        { text: '**Compute Distortion:** Calculate average distortion $D^{(t)} = \\frac{1}{M k}\\sum_{m=1}^M \\|\\mathbf{X}_m - Q(\\mathbf{X}_m)\\|^2$.', examImportant: true },
        { text: '**Check Convergence:** If $\\frac{D^{(t-1)} - D^{(t)}}{D^{(t)}} \\ge \\varepsilon$, update each $\\mathbf{Y}_i$ to the **centroid** of its assigned vectors and go back to Step 3.', examImportant: true },
        { text: '**Repeat:** If current codebook size $< N$, return to Step 2 (Split); otherwise output final codebook $\\mathcal{C}$.', examImportant: true },
      ],
      workedExample: {
        title: '1-Iteration LBG Example on 2D Points {(1,1), (1,2), (5,4), (6,5)} for N=2',
        steps: [
          'Global centroid: $\\mathbf{Y}_0 = \\frac{1}{4}(1+1+5+6, 1+2+4+5) = (3.25, 3.0)$.',
          'Split with $\\epsilon = 0.1$: $\\mathbf{Y}_1 = (2.925, 2.7)$, $\\mathbf{Y}_2 = (3.575, 3.3)$.',
          'Nearest-neighbor assignment: `(1,1), (1,2)` go to $\\mathbf{Y}_1$; `(5,4), (6,5)` go to $\\mathbf{Y}_2$.',
          'Centroid update: $\\mathbf{Y}_1^{\\text{new}} = (1.0, 1.5)$, $\\mathbf{Y}_2^{\\text{new}} = (5.5, 4.5)$. Next iteration assignments stay identical ($\\Delta D = 0 < \\varepsilon$) $\\implies$ converged!',
        ],
        result: 'Optimal 2-vector codebook: `{(1.0, 1.5), (5.5, 4.5)}`.',
      },
    },
    quickRevisionNotes: [
      'Note: GTU 2025 Q.5 OR(b) accidentally printed `(LBZ)` instead of `(LBG)`—always recognize it as Linde–Buzo–Gray!',
      'Write all 3 pillars for full 7 marks: (1) Flowchart/Steps, (2) Nearest-Neighbor + Centroid equations, (3) Splitting (`Y*(1 ± ε)`) + worked numeric example.',
    ],
  },
];
