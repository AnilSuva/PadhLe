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
        'Dictionary-based compression replaces frequently occurring variable-length substrings (phrases) with short dictionary indices. Dictionaries can be static (predefined before encoding) or dynamic/adaptive (constructed on the fly from the data being compressed).',
      purpose:
        'Instead of encoding one character at a time using individual symbol probabilities, dictionary coding captures recurring multi-character words, prefixes, or byte sequences directly.',
      whyInCompression:
        'Text documents, source code, and structured databases contain repeated phrases such as `"the"`, `"ing"`, or `"http://"`. Diagram (Digram) coding introduces the static dictionary concept simply, while dynamic dictionaries power modern standards like ZIP, PNG, GIF, and HTTP compression.',
      beginnerAnalogy:
        'Using the fixed abbreviation `"GTU"` instead of writing `"Gujarat Technological University"` relies on a static dictionary agreed upon ahead of time; creating your own shorthand glossary on the first page of a notebook as new terms appear is an adaptive dictionary.',
    },
    definitions: [
      {
        term: 'Dictionary (in Data Compression)',
        definition:
          'In dictionary-based compression, a dictionary is a structured lookup table or phrase collection that maps frequently occurring character strings to compact numerical indices or fixed-width codewords. Whenever a stored phrase appears in the input stream, the encoder outputs its shorter index instead of transmitting each character separately.',
        keywords: ['lookup table', 'phrases', 'index replacement', 'multi-character match'],
      },
      {
        term: 'Static Dictionary',
        definition:
          'A static dictionary is a fixed, pre-constructed phrase table agreed upon by both encoder and decoder before compression begins, remaining completely unchanged throughout encoding. It delivers very fast lookup when the input vocabulary is predictable in advance, though it cannot adapt to unexpected patterns in unfamiliar files.',
        keywords: ['fixed table', 'pre-constructed', 'domain-specific', 'unchanging'],
      },
      {
        term: 'Dynamic (Adaptive) Dictionary',
        definition:
          'A dynamic or adaptive dictionary starts empty or minimally initialized and is constructed and updated incrementally from phrases already encountered in the input stream. Because the decoder mirrors the exact same update rules on decoded data, no dictionary needs to be transmitted, making adaptive dictionaries effective for arbitrary general-purpose files.',
        keywords: ['built on the fly', 'adaptive', 'no transmission overhead', 'general-purpose'],
      },
      {
        term: 'Diagram (Digram) Coding',
        definition:
          'Diagram coding (spelled Digram coding in Khalid Sayood’s textbook) is a classic static dictionary compression technique in which a fixed-size table stores every single character of the source alphabet along with the most frequently occurring two-character pairs (digrams). Pairs present in the dictionary are encoded by a single fixed-length index, saving one full codeword whenever a match occurs.',
        keywords: ['static dictionary', 'two-character pairs', 'digrams', 'fixed-length index'],
      },
    ],
    theory: [
      {
        heading: 'Static vs. Dynamic (Adaptive) Dictionary Approaches',
        paragraphs: [
          'Dictionary techniques achieve compression by storing common substrings in a table and transmitting only table positions. The central design question is how that table is created. In a static dictionary scheme, an engineer studies representative sample files beforehand and populates the dictionary with the most common phrases for that specific domain—such as common English words or frequent two-letter pairs.',
          'While static dictionaries require zero computation to update during runtime, they struggle whenever a file deviates from the expected domain—for instance, compressing program source code using an English prose dictionary. Dynamic (adaptive) dictionary techniques such as LZ77, LZ78, and LZW solve this limitation by building the dictionary continuously from the actual data being compressed, adapting smoothly to any language, image, or binary format.',
        ],
        table: {
          headers: ['Criterion', 'Static Dictionary', 'Dynamic (Adaptive) Dictionary'],
          rows: [
            ['Creation Time', 'Built offline before compression starts', 'Built incrementally during encoding and decoding'],
            ['Adaptability', 'Fixed; ineffective on unexpected data patterns', 'Adapts automatically to local patterns in any file'],
            ['Dictionary Transmission', 'Zero if hardcoded; high overhead if sent per file', 'None needed (decoder rebuilds the exact same table)'],
            ['Memory Behavior', 'Fixed constant table size', 'Grows dynamically; requires windowing or reset/freeze policy'],
            ['Lookup Speed', 'Very fast read-only lookup', 'Slightly higher runtime cost for insertions and searches'],
            ['Representative Methods', 'Diagram (Digram) coding, domain dictionaries', 'LZ77, LZ78, LZW, DEFLATE'],
          ],
        },
      },
      {
        heading: 'Working Principle of Diagram (Digram) Coding',
        paragraphs: [
          'Diagram (Digram) coding is one of the simplest static dictionary algorithms. Note that GTU syllabus and question papers spell it "Diagram coding," whereas standard textbooks like Khalid Sayood spell it "Digram coding" (meaning a pair of two letters). Both refer to the exact same technique.',
          'Given a source alphabet of size $|\\Sigma|$, we choose a codeword width $k$ such that $2^k > |\\Sigma|$. The first $|\\Sigma|$ slots of the dictionary hold all individual single characters, and the remaining $2^k - |\\Sigma|$ slots hold the most frequent two-character pairs (digrams) expected in the data. For example, with a $5$-letter alphabet `{a, b, c, d, r}` and $k = 3$ bits ($2^3 = 8$ slots), slots `0..4` store single letters and slots `5..7` store `ab`, `ac`, and `ad`.',
          'To encode a string, the encoder reads two characters $(x_i, x_{i+1})$ starting at the current position. First, it checks whether the two-character pair `x_i x_{i+1}` exists in the dictionary. If a match is found, the encoder outputs that digram’s $k$-bit codeword and advances the reading cursor by $2$ characters. If no match exists, the encoder outputs the $k$-bit codeword for the single first character $x_i$ and advances the cursor by only $1$ character, continuing until the end of the input.',
        ],
        bullets: [
          'Advantage: Extremely fast, simple fixed-width encoding and decoding with zero dynamic memory allocation.',
          'Limitation: Compression ratio is bounded by $2:1$ (two characters per codeword) and degrades if the chosen digrams rarely occur in a new input file.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Digram Codeword Bit Width & Dictionary Capacity',
        latex: 'k = \\lceil \\log_2 (|\\Sigma| + D_{\\text{pairs}}) \\rceil \\text{ bits/codeword}',
        variables: [
          { symbol: '|\\Sigma|', meaning: 'Number of single characters in the source alphabet' },
          { symbol: 'D_{\\text{pairs}}', meaning: 'Number of two-character digrams included in the static dictionary' },
          { symbol: 'k', meaning: 'Fixed bit width of every dictionary codeword' },
        ],
        meaning:
          'Determines the fixed index size; every matched two-character digram conveys $2$ characters in $k$ bits instead of $2k$ bits.',
        example: {
          problem: 'Given static 3-bit dictionary `000:a, 001:b, 010:c, 011:d, 100:r, 101:ab, 110:ac, 111:ad`, encode `"abracadabra"`.',
          steps: [
            'Uncoded fixed-width size ($11$ characters at $3$ bits/char) $= 33$ bits.',
            'Position 1 (`ab`): found in dictionary (`5`) $\\rightarrow$ emit `101`, advance $2$.',
            'Position 3 (`ra`): not a stored digram $\\rightarrow$ emit `r` (`100`), advance $1$.',
            'Position 4 (`ac`): found (`6`) $\\rightarrow$ emit `110`, advance $2$.',
            'Position 6 (`ad`): found (`7`) $\\rightarrow$ emit `111`, advance $2$.',
            'Position 8 (`ab`): found (`5`) $\\rightarrow$ emit `101`, advance $2$.',
            'Position 10 (`ra`): not found $\\rightarrow$ emit `r` (`100`), advance $1$; remaining `a` $\\rightarrow$ emit `000`.',
          ],
          result: 'Encoded output (`7` codewords $\\times 3 = 21$ bits): `101 100 110 111 101 100 000`, reducing $33$ bits to $21$ bits ($CR = 1.57:1$).',
        },
      },
    ],
    quickRevisionNotes: [
      'GTU uses "Diagram coding" and Sayood uses "Digram coding"; both describe two-character static dictionary coding.',
      'Parsing rule: if the next 2 characters match a dictionary pair, emit its code and advance 2; otherwise emit the 1st character and advance 1.',
      'Static dictionaries are fixed and domain-specific; dynamic dictionaries (LZ77, LZ78, LZW) adapt automatically.',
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
        'LZ77, proposed by Abraham Lempel and Jacob Ziv in 1977 and widely known as Sliding Window Compression, uses a fixed-length moving window over the most recent input symbols as an implicit dynamic dictionary.',
      purpose:
        'Whenever an upcoming substring in the lookahead buffer matches a phrase that appeared recently in the search buffer, LZ77 replaces that entire repeated phrase with a compact backward pointer triple.',
      whyInCompression:
        'LZ77 requires no explicit dictionary table in memory or in the compressed file header, bounds RAM usage tightly, and serves as the core compression engine behind `ZIP`, `gzip`, `PNG` (DEFLATE), and `LZ4`.',
      beginnerAnalogy:
        'Instead of retyping a long phrase you already wrote two lines earlier in an essay, you insert a short pointer saying "step back 28 letters, copy 15 letters forward, and then write a comma."',
    },
    definitions: [
      {
        term: 'LZ77 Sliding Window',
        definition:
          'The LZ77 sliding window is a contiguous memory buffer of total length $W = S + L$ that moves left-to-right across the input stream. It consists of a Search Buffer of size $S$, holding recently encoded symbols that act as an implicit dictionary, and a Lookahead Buffer of size $L$, holding upcoming symbols waiting to be encoded.',
        keywords: ['Search Buffer', 'Lookahead Buffer', 'implicit dictionary', 'sliding window'],
      },
      {
        term: 'LZ77 Output Triple ($\\langle o, l, c \\rangle$)',
        definition:
          'An LZ77 output triple $\\langle o, l, c \\rangle$ is a fixed-format token emitted at each encoding step. Here $o$ denotes the backward offset from the search/lookahead boundary to the start of the longest match, $l$ denotes the matched phrase length, and $c$ denotes the first mismatched character immediately following the match (ensuring progress even when $l = 0$).',
        keywords: ['offset o', 'match length l', 'next character c', 'token triple'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle and Self-Overlapping Runs',
        paragraphs: [
          'In LZ77, the encoder never maintains a separate dictionary structure. Instead, the most recently encoded $S$ symbols sitting in the Search Buffer serve directly as the dictionary. At every step, the encoder scans backward inside the Search Buffer to find the longest match for the prefix of symbols currently sitting in the Lookahead Buffer. If multiple matches of equal maximum length exist, the smallest offset $o$ is chosen.',
          'A remarkable property of LZ77 is its ability to match runs whose length exceeds the backward offset ($l > o$) by copying across the boundary into the Lookahead Buffer. For example, if the last two characters in the Search Buffer are `ab` ($o = 2$) and the Lookahead Buffer starts with `ababab`, the encoder first matches `ab` from the Search Buffer and then continues matching character-by-character into the Lookahead Buffer itself! During decoding, copying one character at a time from `cursor - o` naturally reproduces the newly written characters (`ababab`), turning LZ77 into an automatic run-length encoder as well.',
          'Once the longest match of length $l$ is identified, the encoder emits the triple $\\langle o, l, c \\rangle$, where $c$ is the next character immediately after the $l$ matched symbols (or $\\langle 0, 0, c \\rangle$ if no match was found). Both buffers then slide forward by $l + 1$ positions.',
        ],
      },
      {
        heading: 'How Window Size Affects LZ77 Performance',
        paragraphs: [
          'Choosing appropriate buffer sizes $S$ (Search Buffer) and $L$ (Lookahead Buffer) involves a direct trade-off between match probability, pointer bit overhead, and encoding speed. Each triple requires $\\lceil \\log_2 S \\rceil$ bits to encode the offset $o$, $\\lceil \\log_2 (S + L) \\rceil$ (or $\\lceil \\log_2 L \\rceil$) bits for length $l$, and $\\lceil \\log_2 |\\Sigma| \\rceil$ bits for literal character $c$.',
        ],
        bullets: [
          'If Search Buffer ($S$) Is Too Small: Recurring phrases spaced farther apart than $S$ symbols fall out of the window before they can be matched, lowering compression efficiency.',
          'If Search Buffer ($S$) Is Too Large: Encoding slows down significantly because the encoder must search a larger history for matches, and every triple consumes extra offset bits ($\\lceil \\log_2 S \\rceil$), which can worsen compression on short matches.',
          'Effect of Lookahead Buffer ($L$): Larger $L$ allows capturing very long repeated blocks, but increases the bit width of the length field ($\\lceil \\log_2 L \\rceil$). Practical codecs like DEFLATE balance this with $S = 32\\text{ KB}$ and $L = 258$ bytes.',
        ],
      },
      {
        heading: 'Advantages and Disadvantages of LZ77',
        paragraphs: [
          'LZ77 displays an asymmetric performance profile: encoding requires searching through history, whereas decoding is an ultra-fast linear array copy.',
        ],
        table: {
          headers: ['Advantages of LZ77', 'Disadvantages of LZ77'],
          rows: [
            ['Very fast, simple decoding via direct history array copy', 'Slower encoding due to longest-match search across $S$'],
            ['Bounded, constant memory requirement ($W = S + L$)', 'Cannot reference phrases older than $S$ symbols'],
            ['Zero dictionary header overhead transmitted in file', 'Strict $\\langle o, l, c \\rangle$ wastes bits emitting literal $c$ after long matches'],
            ['Handles periodic repetitions seamlessly via self-overlapping ($l > o$)', 'Fixed-width offset/length fields hurt unless entropy-coded (as in LZSS/DEFLATE)'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'LZ77 Fixed Triple Bit Cost',
        latex: '\\text{Bits per triple} = \\lceil \\log_2 S \\rceil + \\lceil \\log_2 (S + L) \\rceil + \\lceil \\log_2 |\\Sigma| \\rceil',
        variables: [
          { symbol: 'S', meaning: 'Search buffer size (maximum backward offset $o \\le S$)' },
          { symbol: 'L', meaning: 'Lookahead buffer size (window total $W = S + L$)' },
          { symbol: '|\\Sigma|', meaning: 'Source alphabet size for literal character $c$' },
        ],
        meaning:
          'Computes the fixed bit budget per LZ77 token, illustrating why enlarging $S$ or $L$ increases pointer overhead.',
      },
    ],
    algorithm: {
      name: 'LZ77 Encoding & Decoding Procedure',
      input: 'Input sequence $X$, Search Buffer size $S$, Lookahead Buffer size $L$.',
      output: 'Sequence of triples $\\langle o, l, c \\rangle$ (Encoder) or reconstructed string $X$ (Decoder).',
      steps: [
        { text: 'Initialize the sliding window so the Search Buffer is empty and the Lookahead Buffer contains the first $L$ symbols of $X$.', examImportant: true },
        { text: 'Search backward in the Search Buffer ($1 \\le o \\le S_{\\text{cur}}$) for the longest match with the prefix of the Lookahead Buffer (tie-breaking toward smaller offset $o$).', examImportant: true },
        { text: 'Extend matching across the Search/Lookahead boundary if consecutive characters continue matching (self-overlap), stopping at least one character before the end so $c$ exists.', examImportant: true },
        { text: 'Emit the triple $\\langle o, l, c \\rangle$, where $c$ is the unmatched character immediately following the $l$ matched characters (or $\\langle 0, 0, c \\rangle$ if no match exists).', examImportant: true },
        { text: 'Slide the window right by $l + 1$ positions and repeat Steps 2–4 until the entire input has been encoded.', examImportant: true },
        { text: 'Decoding: For each triple $\\langle o, l, c \\rangle$, if $o > 0$, copy $l$ symbols sequentially one by one starting from position `cursor - o` in the decoded output buffer, then append $c$.', examImportant: true },
      ],
      workedExample: {
        title: 'Encode "cabracadabrarrarrad" with Window S = 7, L = 6 (Sayood Textbook Example)',
        steps: [
          'First $4$ symbols (`cabr`): Search buffer lacks each character $\\implies \\langle 0, 0, \\text{c}\\rangle, \\langle 0, 0, \\text{a}\\rangle, \\langle 0, 0, \\text{b}\\rangle, \\langle 0, 0, \\text{r}\\rangle$.',
          'At `acadab` (Search=`cabr`): `a` matches at $o = 3$ with $l = 1$, next `c` $\\implies \\langle 3, 1, \\text{c}\\rangle$.',
          'At `adabra` (Search=`cabrac`): `a` matches at $o = 2$ with $l = 1$, next `d` $\\implies \\langle 2, 1, \\text{d}\\rangle$.',
          'At `abrarr` (Search=`abracad`): `abra` matches at $o = 7$ with $l = 4$, next `r` $\\implies \\langle 7, 4, \\text{r}\\rangle$.',
          'At `rarrad` (Search=`adabrar`): `rar` starting at $o = 3$ self-overlaps into the lookahead buffer to match `rarra` ($l = 5$), followed by `d` $\\implies \\langle 3, 5, \\text{d}\\rangle$.',
        ],
        result: '8 triples encode the 19-character string, demonstrating both backward matching and self-overlapping run extension.',
      },
    },
    quickRevisionNotes: [
      'Always define the Search Buffer ($S$), Lookahead Buffer ($L$), and triple $\\langle \\text{offset}, \\text{length}, \\text{next char} \\rangle$ clearly.',
      'Window-size rule: larger $S$ catches distant matches but slows search and increases $\\lceil \\log_2 S \\rceil$ offset bits.',
      'Explain self-overlapping copies ($l > o$) when decoding character-by-character in 7-mark LZ77 answers.',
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
        'LZ78 (1978) removes LZ77’s fixed sliding-window restriction by storing an explicit growing dictionary of encountered phrases and outputting `(index, next_char)` pairs. LZW (Terry Welch, 1984) refines LZ78 by preloading all single alphabet symbols into the dictionary so that only numerical indices are emitted.',
      purpose:
        'Explicit dictionaries allow phrases seen anywhere earlier in a file to be referenced later without searching backward across a linear sliding window.',
      whyInCompression:
        'LZW forms the basis of GIF images, TIFF compression, and UNIX `compress`, while LZ78 and LZW encoding/decoding numericals appear consistently across GTU examination papers.',
      beginnerAnalogy:
        'LZ78 builds a growing glossary at the back of a book as new phrases appear: "(copy entry #2 and add `T`) -> save as entry #4". LZW starts with the entire A–Z alphabet already pre-numbered in entries #1–#26 so it never has to send raw letters—only entry numbers!',
    },
    definitions: [
      {
        term: 'LZ78 Algorithm',
        definition:
          'LZ78 is an explicit-dictionary adaptive compression algorithm that starts with an empty dictionary (`0 = ""`). At each step it reads the longest phrase $w$ already present in the dictionary followed by the next mismatch character $c$, emits the pair `(index(w), c)`, and inserts the concatenated phrase `w + c` as a new dictionary entry.',
        keywords: ['explicit dictionary', '(index, char)', 'longest match', 'w + c'],
      },
      {
        term: 'LZW (Lempel–Ziv–Welch) Algorithm',
        definition:
          'LZW is a practical refinement of LZ78 in which the dictionary is pre-initialized with every single symbol of the source alphabet before encoding begins. Because every character already has a dictionary entry, the encoder outputs only integer indices `index(w)` without trailing characters, while inserting `w + c` into the dictionary for future matches.',
        keywords: ['pre-initialized alphabet', 'indices only', 'GIF', 'TIFF'],
      },
      {
        term: 'LZW `KwKwK` Decoding Edge Case',
        definition:
          'The `KwKwK` case is a special condition during LZW decoding where the decoder receives an index $k$ equal to the very dictionary entry it is about to create (`k == next_index`). It occurs whenever an encoded phrase starts and ends with the exact same first character of the preceding phrase, and is resolved uniquely by setting `entry = prev + prev[0]`.',
        keywords: ['special decoding case', 'k == next_index', 'prev + prev[0]', 'LZW decoder'],
      },
    ],
    theory: [
      {
        heading: 'From LZ78 to LZW: Key Differences and Comparison',
        paragraphs: [
          'While LZ77 remembers only phrases inside a fixed sliding window, LZ78 builds an explicit phrase table (typically implemented as a trie) that retains learned substrings indefinitely until memory limits trigger a table freeze or reset. However, LZ78 still spends bits transmitting an explicit character `c` inside every `(index, c)` pair.',
          'Terry Welch eliminated this trailing character in 1984 with LZW. By initializing entries `1` through $|\\Sigma|$ with every individual character of the alphabet, LZW ensures that any single character can be referenced by its index. When the encoder sees `w` in the dictionary followed by `c` such that `w + c` is not yet stored, it transmits only `index(w)`, inserts `w + c` into the dictionary, and begins the next phrase starting with `w = c`.',
        ],
        table: {
          headers: ['Feature', 'LZ77', 'LZ78', 'LZW'],
          rows: [
            ['Dictionary Type', 'Implicit sliding window (fixed $S$)', 'Explicit growing phrase dictionary', 'Explicit dictionary preloaded with alphabet'],
            ['Output Format', 'Triple $\\langle o, l, c \\rangle$', 'Pair `(index, next_char)`', 'Single integer `index` only'],
            ['Memory Management', 'Fixed size $S + L$', 'Unbounded unless reset or frozen', 'Fixed maximum size (e.g., 4096 for 12-bit LZW)'],
            ['Decoding Edge Case', 'Self-overlapping run ($l > o$)', 'None (direct `Dict[idx] + c`)', 'Special `KwKwK` case when `k == next_index`'],
          ],
        },
      },
      {
        heading: 'Understanding the Famous LZW `KwKwK` Decoding Edge Case',
        paragraphs: [
          'In LZW, the encoder emits `index(w)` and inserts `w + c` before advancing to `c`. Because the decoder cannot know `c` (the first character of the next phrase) until it reads the next code `k`, the decoder always lags one dictionary insertion behind the encoder.',
          'Normally, the received code `k` already exists in the decoder’s dictionary, so the decoder takes `entry = Dict[k]` and inserts `prev + entry[0]`. Occasionally, however, the encoder immediately uses the newly inserted phrase `prev + prev[0]` on the very next step—which happens whenever input follows the pattern `KwKwK` (such as `"ABABA"`). In that situation, the decoder receives `k == next_index` before inserting it. Since the new entry must equal `prev + entry[0]` and the missing phrase starts with `prev`, its first character `entry[0]` must equal `prev[0]`, giving `entry = prev + prev[0]`.',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'LZ78 & LZW Encoding and Decoding Procedures',
      input: 'Input character sequence $X$ (plus initial single-symbol table for LZW).',
      output: 'LZ78 `(index, char)` pairs or LZW index stream.',
      steps: [
        { text: 'LZ78 Encode: Initialize `Dict[0] = ""` and `next = 1`. Find the longest prefix `w` in `Dict`, read the next character `c`, output `(index(w), c)`, and insert `Dict[next++] = w + c`.', examImportant: true },
        { text: 'LZ78 Decode: Initialize `Dict[0] = ""` and `next = 1`. For each pair `(idx, c)`, form `phrase = Dict[idx] + c`, output `phrase`, and insert `Dict[next++] = phrase`.', examImportant: true },
        { text: 'LZW Encode: Preload `Dict` with all single alphabet symbols. Set `w = first_char`. For each next character `c`: if `w + c` is in `Dict`, set `w = w + c`; otherwise emit `Dict[w]`, insert `Dict[next++] = w + c`, and reset `w = c`. Emit `Dict[w]` at the end.', examImportant: true },
        { text: 'LZW Decode: Preload identical initial dictionary. Read first code `k`, output `prev = Dict[k]`. For each subsequent code `k`: if `k` is in `Dict`, set `entry = Dict[k]`; else (`k == next`) set `entry = prev + prev[0]`. Output `entry`, insert `Dict[next++] = prev + entry[0]`, and update `prev = entry`.', examImportant: true },
      ],
      workedExample: {
        title: 'LZ78 Encoding of "SATATASACITASA" (GTU Winter 2024 Q.4(a))',
        steps: [
          '1. `S` unseen $\\implies$ emit `(0, S)`, `Dict[1] = "S"`.',
          '2. `A` unseen $\\implies$ emit `(0, A)`, `Dict[2] = "A"`.',
          '3. `T` unseen $\\implies$ emit `(0, T)`, `Dict[3] = "T"`.',
          '4. `A` in `Dict[2]`, `AT` unseen $\\implies$ emit `(2, T)`, `Dict[4] = "AT"`.',
          '5. `A` in `Dict[2]`, `AS` unseen $\\implies$ emit `(2, S)`, `Dict[5] = "AS"`.',
          '6. `A` in `Dict[2]`, `AC` unseen $\\implies$ emit `(2, C)`, `Dict[6] = "AC"`.',
          '7. `I` unseen $\\implies$ emit `(0, I)`, `Dict[7] = "I"`.',
          '8. `T` in `Dict[3]`, `TA` unseen $\\implies$ emit `(3, A)`, `Dict[8] = "TA"`.',
          '9. `S` in `Dict[1]`, `SA` unseen $\\implies$ emit `(1, A)`, `Dict[9] = "SA"`.',
        ],
        result: 'Output pairs: `(0,S), (0,A), (0,T), (2,T), (2,S), (2,C), (0,I), (3,A), (1,A)`.',
      },
    },
    quickRevisionNotes: [
      'LZ78 starts empty and outputs `(index, next_char)`; LZW preloads single characters and outputs only `index`.',
      'In 2023 Q.3 OR(c), `wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo` uses `␢` (slashed b) as the blank/space symbol from Sayood Example 5.4.2.',
      'In LZW decoding, always check for the `k == next_index` (`KwKwK`) condition and resolve it as `prev + prev[0]`.',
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
        'Dictionary compression and image compression form the backbone of everyday digital storage, web delivery, software distribution, document archiving, medical diagnostics, and space communications.',
      purpose:
        'Connecting theoretical algorithms like LZ77, LZW, CALIC, and JPEG to real-world file formats and industry standards prepares you for direct GTU application questions.',
      whyInCompression:
        'GTU Winter 2023 directly asks for applications of dictionary coding in Q.3(a) and applications of image compression in Q.3 OR(a), reflecting the closing application bullet of Unit 3 in the official syllabus.',
      beginnerAnalogy:
        'Every time you extract a `.zip` folder, load a `.png` screenshot, watch an animated `.gif`, or scan a document to `.pdf`, dictionary and image compression are operating silently behind the scenes.',
    },
    definitions: [
      {
        term: 'GIF (Graphics Interchange Format)',
        definition:
          'GIF is a widely supported lossless raster image format for up to $256$ indexed colors that uses the LZW adaptive dictionary algorithm to compress horizontal sequences of identical or repeating pixel color indices.',
        keywords: ['LZW', 'lossless', 'indexed color', 'raster image'],
      },
      {
        term: 'PNG (Portable Network Graphics)',
        definition:
          'PNG is a modern lossless raster image format designed to replace GIF. It first applies row-wise spatial pixel prediction filters to reduce inter-pixel correlation and then compresses the resulting byte stream using DEFLATE (LZ77 sliding-window matching combined with Huffman coding).',
        keywords: ['DEFLATE', 'LZ77 plus Huffman', 'spatial filtering', 'lossless raster'],
      },
      {
        term: 'Image Compression',
        definition:
          'Image compression is the application of data compression algorithms to digital images in order to reduce storage space and transmission bandwidth by removing spatial redundancy, coding redundancy, and—in lossy formats—psychovisual redundancy.',
        keywords: ['spatial redundancy', 'coding redundancy', 'psychovisual', 'storage and bandwidth'],
      },
    ],
    theory: [
      {
        heading: 'Applications of Dictionary Coding',
        paragraphs: [
          'Because dictionary algorithms require no prior knowledge of data distributions and adapt rapidly to recurring byte strings, they dominate general-purpose lossless compression across operating systems, networks, and document formats.',
        ],
        bullets: [
          'File Archivers and Utilities: `ZIP`, `gzip`, and `7-Zip` rely on LZ77 variants (DEFLATE and LZMA), while classic UNIX `compress` uses LZW.',
          'Lossless Image Formats: GIF and TIFF use LZW dictionary compression, while PNG uses DEFLATE (LZ77 + Huffman).',
          'Document and Web Delivery: PDF files embed compressed text and object streams via `FlateDecode` (LZ77) and `LZWDecode`; web servers compress HTML, CSS, and JSON payloads with `gzip` and `Brotli` (LZ77 + static dictionary).',
          'Hardware Data Communications: The ITU-T V.42bis standard implements adaptive LZW inside dial-up and serial modems to accelerate link throughput.',
          'Software Distribution and Databases: Operating system installers, firmware packages, and columnar text databases rely on fast LZ-family decompression.',
        ],
      },
      {
        heading: 'Applications of Image Compression',
        paragraphs: [
          'Uncompressed images consume vast amounts of memory—a single $24$-bit $4000 \\times 3000$ photograph takes $36\\text{ MB}$. Image compression enables visual media to be stored and transmitted efficiently across both consumer and mission-critical domains.',
        ],
        bullets: [
          'Digital Photography and Web Graphics: Lossy JPEG and WebP shrink camera photos and website images by $10:1$ to $20:1$, while PNG and GIF preserve sharp logos and screenshots losslessly.',
          'Medical Imaging (DICOM / PACS): Hospitals archive X-ray, MRI, CT, and ultrasound scans using lossless codecs such as JPEG-LS, CALIC, and lossless JPEG 2000 so diagnostic accuracy is never compromised.',
          'Satellite and Space Remote Sensing: Earth-observation satellites and planetary rovers compress multispectral imagery using CCSDS Rice and JPEG-LS to fit limited radio downlink bandwidth.',
          'Document Archiving and Facsimile: Banks, libraries, and fax systems compress scanned text, signatures, and legal records using CCITT Group 3/4 and JBIG/JBIG2 standards.',
          'Video Surveillance and Security: Closed-circuit television (CCTV) recorders apply intra-frame image compression to store weeks of camera footage on fixed disk arrays.',
        ],
      },
    ],
    formulas: [],
    quickRevisionNotes: [
      'Dictionary coding uses: ZIP/gzip/PNG (LZ77/DEFLATE), GIF/TIFF/UNIX compress/V.42bis (LZW), PDF (`FlateDecode`), HTTP (`gzip`/`Brotli`).',
      'Image compression uses: Web/Photography (JPEG, PNG, GIF), Medical DICOM (JPEG-LS, CALIC), Satellite Telemetry (Rice, JPEG-LS), Fax/Documents (CCITT, JBIG), Surveillance.',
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
        'Prediction with Partial Match (PPM), developed by Cleary and Witten in 1984, is one of the strongest statistical lossless text compression algorithms. It predicts each upcoming symbol using a variable-length adaptive Markov context of up to $O_{\\max}$ preceding characters and passes those probabilities to an Arithmetic coder.',
      purpose:
        'Long contexts yield highly accurate probability predictions, but an encoder cannot store counts for every unseen string beforehand. PPM solves this zero-frequency problem smoothly through an escape mechanism that backs off to shorter contexts.',
      whyInCompression:
        'By combining adaptive multi-order contexts, escape probabilities, and the Exclusion Principle with Arithmetic coding, PPM achieves some of the lowest bits-per-character rates on natural language text.',
      beginnerAnalogy:
        'Suppose you try to guess the next letter in a sentence by looking at the previous 4 letters. If you have never seen that exact 4-letter group before, you say "escape!" and step back to check the last 3 letters, then 2, and so on—ignoring any letters you already checked and ruled out at the higher levels.',
    },
    definitions: [
      {
        term: 'Prediction with Partial Match (PPM)',
        definition:
          'PPM is an adaptive, context-based statistical compression algorithm that maintains frequency tables for contexts of lengths $0, 1, \\dots, O_{\\max}$ and uses the longest matching context to estimate the probability of the next symbol for an Arithmetic coder. When an unseen symbol occurs in a higher-order context, it drops down to shorter contexts via escape symbols.',
        keywords: ['adaptive context', 'Markov trie', 'Arithmetic coding', 'longest match'],
      },
      {
        term: 'Escape Symbol (`Esc`)',
        definition:
          'The escape symbol (`Esc`) is a special pseudo-symbol included in every active PPM context table to allocate probability mass for symbols not yet observed in that context. Whenever the next input symbol has zero count at context order $k$, the encoder transmits `Esc` and falls back to context order $k - 1$.',
        keywords: ['zero-frequency problem', 'context fallback', 'order k-1', 'pseudo-symbol'],
      },
      {
        term: 'Length of Context ($O_{\\max}$)',
        definition:
          'Context length is the maximum number $O_{\\max}$ of immediately preceding symbols examined when predicting the next symbol. Increasing context length initially improves prediction accuracy, but beyond order $4$ or $5$ for English text, many contexts occur rarely, causing excessive escapes (context dilution) and high memory overhead.',
        keywords: ['maximum order', 'preceding symbols', 'context dilution', 'memory trade-off'],
      },
      {
        term: 'Exclusion Principle',
        definition:
          'The Exclusion Principle is a probability-sharpening optimization in PPM applied whenever an escape drops from order $k$ down to order $k - 1$. Because the decoder already knows that the target symbol could not have been any symbol listed in the failed order-$k$ table, those higher-order symbols are excluded from the order-$(k-1)$ table, shrinking its total count denominator and increasing the probability assigned to the true symbol.',
        keywords: ['exclude seen symbols', 'smaller denominator', 'higher probability', 'fewer bits'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle: Context Fallback, Order -1, and Variants',
        paragraphs: [
          'PPM continuously maintains a trie of adaptive frequency tables for contexts from maximum order $k = O_{\\max}$ down to order $0$ (unconditioned symbol counts), backed by a static order $-1$ fallback table containing all symbols of the alphabet with uniform probabilities. Neither encoder nor decoder builds the trie in advance; both update identical counts after every symbol is processed.',
          'To encode the next symbol $x$, the encoder starts at the longest active context of length $k = O_{\\max}$. If $x$ already appears in that order-$k$ context table, it is encoded immediately using an Arithmetic coder with its probability from that table, and no escape is needed. If $x$ has not been seen in that context, the encoder arithmetically encodes the `Esc` symbol at order $k$ and drops to order $k - 1$ (skipping empty unseen contexts automatically without wasting an escape). If $x$ has never appeared anywhere in the file even at order $0$, an escape reaches order $-1$, guaranteeing that every possible symbol can be encoded.',
          'Different PPM variants—most notably PPMA, PPMB, and PPMC—differ mainly in how they assign probability weight to the escape symbol. In PPMA, `Esc` always receives a fixed count of $1$. In PPMC (the most widely taught textbook variant), `Esc` is assigned a count equal to $d_k$, the number of distinct symbols observed in that context, reflecting the intuition that contexts with higher variety are more likely to introduce new unseen symbols.',
        ],
      },
      {
        heading: 'Effect of Context Length ($O_{\\max}$) and the Exclusion Principle',
        paragraphs: [
          'Choosing the maximum context order $O_{\\max}$ involves an important balance. When $O_{\\max}$ increases from $0$ to $4$ or $5$ on English text, predictions become dramatically sharper—for example, `"compres"` predicts `"s"` almost deterministically. Beyond $O_{\\max} \\approx 5$, however, contexts become so specific that most appear only once or twice, forcing frequent `Esc` transmissions and consuming huge amounts of memory without improving compression.',
          'The Exclusion Principle makes every escape significantly cheaper. Suppose order-$2$ context `"he"` has previously seen `{r: 2, n: 1}` plus `Esc`, and the next symbol is `"a"`. Since `"a"` is not in `"he"`, the encoder emits `Esc` from order $2$ and drops to order-$1$ context `"e"`, which contains `{r: 2, s: 1, a: 1, Esc: 3}`. Because the decoder already knows `"a"` was NOT in `"he"`, neither `r` nor `n` can possibly be the symbol being encoded! Excluding `r` removes $2$ from the order-$1$ denominator, boosting `"a"`’s probability from $1/7$ to $1/5$ and directly saving bits.',
        ],
      },
    ],
    formulas: [
      {
        name: 'PPMC Symbol and Escape Probabilities (with Exclusion)',
        latex: 'P_k(x) = \\frac{c_k(x)}{T_k + d_k}, \\qquad P_k(\\text{Esc}) = \\frac{d_k}{T_k + d_k}',
        variables: [
          { symbol: 'c_k(x)', meaning: 'Observed count of symbol $x$ in the order-$k$ context' },
          { symbol: 'T_k', meaning: 'Total count of all non-excluded symbols in that context' },
          { symbol: 'd_k', meaning: 'Number of distinct symbols seen in that context (PPMC escape weight)' },
        ],
        meaning:
          'Allocates probability mass between observed symbols and the escape event; excluding higher-order symbols reduces $T_{k-1}$ and boosts $P_{k-1}(x)$.',
      },
    ],
    algorithm: {
      name: 'PPM Encoding Procedure (with Escape & Exclusion)',
      input: 'Incoming symbol $x$, maximum context order $O_{\\max}$, recent buffer of $O_{\\max}$ symbols.',
      output: 'Arithmetic-coded probability stream for $x$ (including any `Esc` transitions).',
      steps: [
        { text: 'Set active context order $k = O_{\\max}$ and initialize an empty set `Excluded = {}`.', examImportant: true },
        { text: 'Look up the current length-$k$ context table, ignoring any symbol already present in `Excluded`. If that context has never been seen yet (empty table), decrement $k \\leftarrow k - 1$ without emitting `Esc` and repeat.', examImportant: true },
        { text: 'If $x$ exists in this active order-$k$ table: encode $x$ arithmetically using its probability computed over non-excluded symbols, then proceed to Step 6.', examImportant: true },
        { text: 'If $x$ is NOT in this table: arithmetically encode `Esc` at order $k$, add all symbols present in this order-$k$ table to `Excluded`, decrement $k \\leftarrow k - 1$, and return to Step 2.', examImportant: true },
        { text: 'If fallback reaches order $k = -1$: encode $x$ using uniform probability $1 / (|\\Sigma| - |\\text{Excluded}|)$ across remaining unseen alphabet symbols.', examImportant: true },
        { text: 'Update frequency counts (adding $x$ and incrementing counts) across context orders $0$ through $O_{\\max}$, then slide the context buffer forward.', examImportant: true },
      ],
      workedExample: {
        title: 'PPMC Trace on "proboscis" after "probo" (Max Order = 2, 26-letter alphabet)',
        steps: [
          'After `"p r o b o"`, Order-0 holds `{p:1, r:1, o:2, b:1}` ($T_0 = 5, d_0 = 4, \\text{Esc} = 4$). Order-1 `"o"` holds `{b:1, \\text{Esc}:1}`. Order-2 `"bo"` has never occurred.',
          'Encoding next symbol `"s"`: Order-2 `"bo"` is empty (skipped with 0 bits).',
          'At Order-1 `"o"`: `"s"` is absent, so emit `Esc` with $P_1(\\text{Esc}) = 1 / (1+1) = 1/2$, and add `{b}` to `Excluded`.',
          'At Order-0: excluding `{b}` leaves `{p:1, r:1, o:2}` ($T_0\' = 4$). `"s"` is absent, so emit `Esc` with $P_0(\\text{Esc}) = 4 / (4+4) = 1/2$ (vs. $4/9$ without exclusion!), and add `{p, r, o}` to `Excluded`.',
          'At Order $-1$: $4$ letters (`p, r, o, b`) are excluded from $26$, so `"s"` is encoded uniformly with probability $1 / (26 - 4) = 1/22$ (higher than $1/26$!).',
          'After updating `"s"`, `"c"`, `"i"`, when the final `"s"` arrives (`"probosci"` + `"s"`), Order-0 already contains `"s"` (`c(s)=1`) and encodes it without falling back to Order $-1$.',
        ],
        result: 'Demonstrates empty-context skipping, `Esc` fallback down to Order $-1$, and denominator reduction via Exclusion.',
      },
    },
    quickRevisionNotes: [
      'Every complete PPM answer must explain four core concepts: Context Length ($O_{\\max}$), Context Tables, Escape Symbol (`Esc`), and Exclusion Principle.',
      'Order $-1$ acts as the uniform safety net so even completely unseen characters can always be encoded.',
      'Exclusion strictly improves compression by removing impossible symbols from lower-order denominators after an escape.',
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
        'The Burrows–Wheeler Transform (BWT), invented by Michael Burrows and David Wheeler in 1994, is a completely reversible block-sorting preprocessing transformation that rearranges the characters of a data block so identical characters cluster into long contiguous runs.',
      purpose:
        'BWT does not reduce file size on its own; rather, it converts high-order contextual correlations into local character repetitions that simple post-processors like Move-to-Front (MTF), RLE, and Huffman coding (`bzip2`) compress very effectively.',
      whyInCompression:
        'BWT achieves compression comparable to complex PPM context trees while operating fast on whole memory blocks, making it one of the most heavily repeated 4-mark and 7-mark GTU exam topics across 2023, 2024, and 2025.',
      beginnerAnalogy:
        'Imagine taking every cyclic rotation of a sentence, sorting all rows alphabetically by their first letters, and keeping only the last column of letters plus one row number. Even though the text looks scrambled, that single row index acts like a secret key that reconstructs the original sentence character-for-character!',
    },
    definitions: [
      {
        term: 'Burrows–Wheeler Transform (BWT)',
        definition:
          'The Burrows–Wheeler Transform is a reversible block-sorting transformation that forms all $N$ cyclic rotations of an $N$-character input block $S$, sorts those rotations lexicographically, and outputs the pair $(L, I)$, where $L$ is the last column of the sorted matrix and $I$ is the row index where the original string $S$ appears.',
        keywords: ['reversible transform', 'cyclic rotations', 'lexicographic sort', 'last column L', 'primary index I'],
      },
      {
        term: 'First-Last (LF) Mapping Property',
        definition:
          'The First-Last (LF) mapping property states that in the sorted BWT rotation matrix, the $k$-th occurrence of any character $c$ in the last column $L$ represents the exact same character instance from the original string as the $k$-th occurrence of $c$ in the sorted first column $F$. Because each row is a cyclic shift, `L[r]` always precedes `F[r]` in the original text, enabling unique inversion.',
        keywords: ['LF mapping', 'same relative order', 'inverse BWT', 'F and L columns'],
      },
    ],
    theory: [
      {
        heading: 'Why BWT Clusters Characters and Aids Compression',
        paragraphs: [
          'In natural language text, words such as `"the"`, `"there"`, `"then"`, and `"these"` share the common following context `"he..."`. When BWT generates all cyclic shifts of a text block and sorts the rows alphabetically, every shift beginning with `"he..."` is grouped together into consecutive rows.',
          'Because each row is a cyclic shift, the character placed in the last column $L$ of a row is literally the character that immediately preceded that row’s starting context in the original string. Consequently, all those rows beginning with `"he..."` place multiple copies of `t` right next to each other in column $L$! Similarly, other common contexts group their preceding letters into long, predictable runs.',
          'By itself, $L$ has the exact same length $N$ and same character counts as the original string $S$. However, feeding $(L, I)$ into Move-to-Front (MTF) coding converts those clustered runs into streams dominated by `0`s, which Run-Length Encoding and Huffman or Arithmetic coding compress tightly—the exact pipeline used by `bzip2`.',
        ],
        bullets: [
          'Standard BWT Compression Pipeline: Input Block $\\xrightarrow{\\text{BWT}} (L, I) \\xrightarrow{\\text{MTF}} \\text{Small Integers (mostly 0s)} \\xrightarrow{\\text{RLE + Entropy Coding}} \\text{Compressed Bitstream}$.',
          'Reversible Without the Matrix: Even though the encoder discards all middle columns of the $N \\times N$ matrix, the decoder recovers the entire string solely from $L$ and $I$.',
        ],
      },
      {
        heading: 'How Inverse BWT Reconstructs the Original String',
        paragraphs: [
          'At first glance, recovering $S$ from only the last column $L$ and row index $I$ seems impossible. Yet notice two facts: first, the first column $F$ of the sorted matrix is simply all characters of $L$ sorted alphabetically! Second, in every row $r$, the character `L[r]` immediately precedes `F[r]` in the cyclic original string.',
          'Furthermore, why does the $k$-th appearance of a letter (say `A`) in $L$ match the $k$-th appearance of `A` in $F$? Consider two rows in the sorted matrix that both end with `A`. Their relative sorted order is determined by the substrings sitting to the right of that `A` (starting at column $0$). Now rotate both rows right by one position so `A` moves to column $0$ (column $F$): both rows now begin with `A`, followed by those exact same substrings! Since the substrings kept their identical alphabetical order, the two `A`s appear in the exact same top-to-bottom order in $F$ as they did in $L$. Tracing backwards (or forwards) $N$ steps along this LF permutation from row $I$ reconstructs $S$ completely.',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'Forward & Inverse Burrows–Wheeler Transform',
      input: 'Input block $S$ of length $N$ (Forward), or pair $(L, I)$ (Inverse).',
      output: '$(L, I)$ consisting of last column $L$ and primary index $I$ (Forward), or original string $S$ (Inverse).',
      steps: [
        { text: 'Forward Step 1 (Cyclic Shifts): Form an $N \\times N$ table containing all $N$ cyclic left-rotations of $S$.', examImportant: true },
        { text: 'Forward Step 2 (Lexicographic Sort): Sort all $N$ rows alphabetically.', examImportant: true },
        { text: 'Forward Step 3 (Extract Output): Read the last column $L$ from top to bottom and record the row index $I$ where the unshifted original string $S$ sits.', examImportant: true },
        { text: 'Inverse Step 1 (Recover $F$): Sort the characters of $L$ alphabetically to obtain the first column $F$.', examImportant: true },
        { text: 'Inverse Step 2 (Build LF Mapping): Label the $k$-th occurrence of each distinct character in $L$ and match it to the $k$-th occurrence of that same character in $F$, defining a permutation $T[r]$ telling which row in $F$ holds `L[r]`.', examImportant: true },
        { text: 'Inverse Step 3 (Reconstruct $S$): Starting at row $r = I$ (whose `F[I]` is the first character, or tracing backward via `L[r]` and $r \\leftarrow T[r]$ for $N$ steps and reversing), read off all $N$ characters of $S$.', examImportant: true },
      ],
      workedExample: {
        title: 'Forward & Inverse BWT on "BANANA" (N = 6, 0-based indexing)',
        steps: [
          'Cyclic Rotations: `0: BANANA`, `1: ANANAB`, `2: NANABA`, `3: ANABAN`, `4: NABANA`, `5: ABANAN`.',
          'Sorted Rows: `0: ABANAN`, `1: ANABAN`, `2: ANANAB`, `3: BANANA` ($I = 3$), `4: NABANA`, `5: NANABA`.',
          'Forward Output: Last column $L =$ `NNBAAA` and primary index $I = 3$ (notice `NN` and `AAA` clustered!).',
          'Inverse Setup: Sort $L =$ `NNBAAA` to obtain $F =$ `AAABNN`. Match $k$-th occurrences between $L$ and $F$: `L[0]=N1->F[4]`, `L[1]=N2->F[5]`, `L[2]=B1->F[3]`, `L[3]=A1->F[0]`, `L[4]=A2->F[1]`, `L[5]=A3->F[2]`.',
          'Trace backward $6$ steps from $r = I = 3$: `L[3]=A1` (goto `0`) $\\to$ `L[0]=N1` (goto `4`) $\\to$ `L[4]=A2` (goto `1`) $\\to$ `L[1]=N2` (goto `5`) $\\to$ `L[5]=A3` (goto `2`) $\\to$ `L[2]=B1`.',
          'Reading the collected characters `[A, N, A, N, A, B]` in reverse gives the exact original string `BANANA`!',
        ],
        result: 'Forward output: `("NNBAAA", I = 3)`; Inverse LF trace recovers `"BANANA"`.',
      },
    },
    quickRevisionNotes: [
      'BWT does not reduce size by itself; it groups context-related characters into runs for MTF + RLE + Huffman.',
      'In 7-mark GTU questions, always show BOTH Forward BWT (rotations, sort, $L$ and $I$) AND Inverse BWT ($F$ column + LF mapping trace).',
      'State clearly whether row index $I$ is 0-based (standard in programming) or 1-based.',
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
        'Move-to-Front (MTF) coding is an adaptive list-based transform that maintains an ordered list of alphabet symbols, encodes each incoming character by its current position index in the list, and immediately moves that character to the front (index `0`).',
      purpose:
        'Whenever data exhibits local bursts or runs of identical symbols—especially immediately after a Burrows–Wheeler Transform—MTF converts those repeated symbols into runs of `0`s and tiny integers.',
      whyInCompression:
        'Static Huffman and simple zero-order models cannot exploit temporary local bursts on their own. By transforming local clusters into a sharp histogram peaked at `0`, MTF makes subsequent RLE and Huffman/Arithmetic coding vastly more efficient.',
      beginnerAnalogy:
        'Think of your smartphone’s "Recent Calls" list: if you dial the same person five times in a row, after the first call their name jumps to slot #0 at the very top so every repeat call is just index `0`.',
    },
    definitions: [
      {
        term: 'Move-to-Front (MTF) Coding',
        definition:
          'Move-to-Front coding is a locally adaptive, reversible symbol transformation that maintains a dynamic ordered list of all alphabet symbols. Each incoming symbol is replaced by its current integer index in the list and is immediately promoted to index `0` (the front of the list), turning consecutive symbol repeats into `0`s.',
        keywords: ['list index', 'move to front', 'locally adaptive', 'runs of zeros'],
      },
      {
        term: 'Locality of Reference',
        definition:
          'Locality of reference is the statistical property in which symbols or words that appeared recently in a stream are highly likely to reappear again soon. MTF coding exploits locality of reference by keeping recently observed symbols near the front of its lookup list so they receive tiny numerical indices.',
        keywords: ['recent symbols', 'local bursts', 'small indices', 'BWT synergy'],
      },
    ],
    theory: [
      {
        heading: 'How MTF Works and Synergy with BWT',
        paragraphs: [
          'Move-to-Front coding begins by initializing an ordered list $L$ containing every unique symbol of the alphabet in an agreed order (for example, ASCII order or alphabetical order), indexed starting at `0`. As each input symbol $x$ is read, the encoder locates $x$ inside $L$, outputs its current position index $i$, removes $x$ from position $i$, and inserts $x$ at index `0`, shifting intermediate symbols one slot to the right.',
          'Consider what happens when MTF receives the output of a Burrows–Wheeler Transform such as `"NNBAAA"`. When the first `N` arrives, it moves to index `0`; the second consecutive `N` is immediately found at index `0`! Similarly, in `"AAA"`, the second and third `A`s both emit `0`. Even when two or three characters alternate locally (`"ababab"`), they stay near indices `0` and `1` instead of spreading across the entire alphabet range.',
          'Because the decoder starts with the exact same initial list $L$, inversion is effortless and requires no extra header information: upon reading each integer index $i$, the decoder retrieves `x = L[i]`, outputs `x`, and moves `x` to index `0` in exact lockstep with the encoder.',
        ],
        bullets: [
          'Advantages: Simple implementation, completely reversible with zero overhead, and transforms local context runs into a heavily skewed distribution centered at `0`.',
          'Limitation: MTF outputs integer indices of the same sequence length $N$ as its input, so it does not compress data by itself—it must be followed by RLE and/or an entropy coder such as Huffman or Arithmetic coding.',
        ],
      },
    ],
    formulas: [],
    algorithm: {
      name: 'Move-to-Front (MTF) Encoding & Decoding Procedure',
      input: 'Input sequence $S$ and agreed initial symbol list $L$ (0-indexed).',
      output: 'Sequence of non-negative integer indices (Encoder) or exact original sequence $S$ (Decoder).',
      steps: [
        { text: 'Initialize: Construct an ordered list $L$ containing all symbols of the alphabet (indexed `0, 1, 2, ...`).', examImportant: true },
        { text: 'Encode: For each symbol $x$ in $S$, locate its current position index $i$ in $L$, output integer $i$, delete $x$ from position $i$, and insert $x$ at index `0`.', examImportant: true },
        { text: 'Decode: Initialize the identical list $L$. For each received index $i$, retrieve symbol $x = L[i]$, output $x$, delete $L[i]$, and insert $x$ at index `0`.', examImportant: true },
      ],
      workedExample: {
        title: 'Encode and Decode "bananaaa" with initial list L = [a, b, n]',
        steps: [
          'Initial list: `L = [a, b, n]` (`0:a, 1:b, 2:n`).',
          '1. `b` $\\to$ output **1**, move `b` to front $\\implies$ `L = [b, a, n]`.',
          '2. `a` $\\to$ output **1**, move `a` to front $\\implies$ `L = [a, b, n]`.',
          '3. `n` $\\to$ output **2**, move `n` to front $\\implies$ `L = [n, a, b]`.',
          '4. `a` $\\to$ output **1**, move `a` to front $\\implies$ `L = [a, n, b]`.',
          '5. `n` $\\to$ output **1**, move `n` to front $\\implies$ `L = [n, a, b]`.',
          '6. `a` $\\to$ output **1**, move `a` to front $\\implies$ `L = [a, n, b]`.',
          '7. `a` $\\to$ output **0**, list stays `[a, n, b]`.',
          '8. `a` $\\to$ output **0**, list stays `[a, n, b]`.',
        ],
        result: 'MTF Output = `[1, 1, 2, 1, 1, 1, 0, 0]`; decoding with `L = [a, b, n]` recovers `"bananaaa"` identically.',
      },
    },
    quickRevisionNotes: [
      'Always state the initial symbol list $L$ and index base (`0`-based is standard) before tracing an example.',
      'Highlight the standard `bzip2` pipeline: `BWT -> MTF -> RLE -> Huffman Coding`.',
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
        'The Old JPEG Lossless Standard (ISO/IEC 10918-1 lossless mode) compresses continuous-tone grayscale and color images without losing a single bit of information by combining Differential Pulse Code Modulation (DPCM) spatial prediction with Huffman or Arithmetic residual coding.',
      purpose:
        'Because neighboring pixels in an image have strongly correlated intensities, predicting each pixel from already-decoded neighbors collapses broad pixel values (`0..255`) into small prediction errors clustered closely around zero.',
      whyInCompression:
        'Understanding the 8 prediction modes (`0`–`7`) of Old JPEG establishes the foundation of predictive lossless image compression and explains why modern algorithms like CALIC and JPEG-LS were invented to handle edges adaptively.',
      beginnerAnalogy:
        'Instead of writing down the exact height of every step on a smooth staircase (`100, 102, 104, 106`), you guess each new step from the steps just beside and above it and record only the tiny difference (`0, 0, 0`).',
    },
    definitions: [
      {
        term: 'Old JPEG Lossless Standard',
        definition:
          'The Old JPEG Lossless Standard (lossless mode of ISO/IEC 10918-1, 1992) is a predictive lossless image compression scheme that bypasses DCT transform and quantization. Instead, it predicts each pixel intensity $\\hat{X}$ using one of eight selectable predictor modes based on three causal neighbors ($A=W$, $B=N$, $C=NW$) and entropy-codes the exact prediction residual $e = X - \\hat{X}$ using Huffman or Arithmetic coding.',
        keywords: ['predictive DPCM', '8 modes', 'causal neighbors', 'Huffman or Arithmetic'],
      },
      {
        term: 'Image Compression',
        definition:
          'Image compression is the process of encoding digital images using fewer bits than raw pixel matrices by removing spatial redundancy (correlation among adjacent pixels), coding redundancy (non-uniform symbol histograms), and—in lossy coding—psychovisual redundancy (details invisible to the human eye).',
        keywords: ['spatial redundancy', 'coding redundancy', 'psychovisual redundancy', 'bit reduction'],
      },
      {
        term: 'Causal Pixel Neighborhood',
        definition:
          'In raster-scan image compression (left-to-right, top-to-bottom), the causal neighborhood of target pixel $X$ consists solely of neighboring pixels that have already been encoded and decoded earlier in the scan—namely West ($A = W$), North ($B = N$), and North-West ($C = NW$) in Old JPEG—ensuring the decoder can compute the exact same prediction without side information.',
        keywords: ['raster scan', 'already decoded', 'W, N, NW', 'synchronized prediction'],
      },
    ],
    theory: [
      {
        heading: 'Spatial Prediction and the 8 Modes of Old JPEG Lossless',
        paragraphs: [
          'Unlike standard lossy JPEG—which uses the Discrete Cosine Transform (DCT) and quantization—the lossless mode of the original JPEG standard preserves every pixel value exactly. During raster-scan traversal, when encoding target pixel $X$, the encoder and decoder already know three neighboring pixels in a $2 \\times 2$ template: $A$ (immediately left, West `W`), $B$ (immediately above, North `N`), and $C$ (diagonally top-left, `NW`).',
          'Before encoding an image or scan, Old JPEG selects one of eight prediction modes (`0` through `7`) and stores that mode number in the image header. Mode `0` performs no prediction (used only for hierarchical differential frames). Modes `1`, `2`, and `3` are simple 1-D predictors using $A$, $B$, or $C$ individually, while Modes `4` through `7` are 2-D linear combinations incorporating both horizontal and vertical neighbors. For the very first row and column where some neighbors lie outside the image boundary, boundary rules fall back to $1$-D prediction or half the maximum dynamic range ($2^{P-1}$).',
        ],
        table: {
          headers: ['Mode', 'Predictor Formula $\\hat{X}$', 'Predictor Type & Behavior'],
          rows: [
            ['0', 'No prediction', 'Differential mode for hierarchical JPEG only'],
            ['1', '$\\hat{X} = A$ (Left / West `W`)', '1-D horizontal predictor (tracks vertical edges)'],
            ['2', '$\\hat{X} = B$ (Above / North `N`)', '1-D vertical predictor (tracks horizontal edges)'],
            ['3', '$\\hat{X} = C$ (Diagonal / `NW`)', '1-D diagonal predictor'],
            ['4', '$\\hat{X} = A + B - C$', '2-D planar predictor (exact for smooth linear ramps)'],
            ['5', '$\\hat{X} = A + (B - C) / 2$', '2-D predictor biased toward horizontal neighbor $A$'],
            ['6', '$\\hat{X} = B + (A - C) / 2$', '2-D predictor biased toward vertical neighbor $B$'],
            ['7', '$\\hat{X} = (A + B) / 2$', 'Simple 2-D average of West and North pixels'],
          ],
        },
      },
      {
        heading: 'Residual Coding and Limitations of Old JPEG Lossless',
        paragraphs: [
          'After computing $\\hat{X}$, the encoder calculates the prediction error $e = X - \\hat{X}$. Rather than assigning individual Huffman codes to every possible error from $-255$ to $+255$, Old JPEG classifies the magnitude $|e|$ into a bit-length category `SSSS` (`0` to `16`). For example, $e = 0$ belongs to category `0`, $e \\in \\{-1, +1\\}$ belongs to category `1` ($1$ extra bit), and $e \\in \\{-3, -2, +2, +3\\}$ belongs to category `2` ($2$ extra bits). The small category symbol `SSSS` is compressed using Huffman (or Arithmetic) coding, followed immediately by the $S$ exact sign/offset bits specifying the precise residual.',
          'Although clean and fast, Old JPEG Lossless has notable limitations. Because a single fixed linear predictor must be chosen for the entire image, it cannot adapt locally when crossing sharp horizontal or vertical edges. Furthermore, it lacks context conditioning to adjust probability models between smooth sky regions and busy textures, limiting typical lossless compression ratios to roughly $2:1$—motivating adaptive codecs like CALIC and JPEG-LS.',
        ],
      },
      {
        heading: 'How Standard Lossy JPEG Compresses Images (Baseline DCT Pipeline)',
        paragraphs: [
          'When general exam questions ask how JPEG compression works for images (such as GTU Winter 2024 Q.5(c)), it is important to explain the widely used Baseline DCT JPEG pipeline alongside the Old JPEG Lossless mode:',
        ],
        bullets: [
          '1. Color Space Conversion and Chroma Subsampling: Converts RGB into luminance ($Y$) and chrominance ($Cb, Cr$), then subsamples $Cb$ and $Cr$ (`4:2:0`) since human vision is much less sensitive to color detail than brightness.',
          '2. $8 \\times 8$ Block Splitting and 2D-DCT: Partitions each plane into $8 \\times 8$ blocks and applies the 2D Discrete Cosine Transform (DCT), concentrating signal energy into a few top-left low-frequency coefficients.',
          '3. Quantization (The Main Lossy Step): Divides each DCT coefficient by a perceptual quantization table entry $Q(u, v)$ and rounds to integers, zeroing out most high-frequency details.',
          '4. Zig-Zag Ordering, RLE, and Huffman Coding: Reads each quantized $8 \\times 8$ block in zig-zag sequence to group trailing zeros together, applies Run-Length Encoding (`(run, size)`), and compresses DC differences (via DPCM) and AC tokens with Huffman coding.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Predictive Residual and Exact Lossless Reconstruction',
        latex: 'e(i,j) = X(i,j) - \\hat{X}(i,j), \\qquad X_{\\text{reconstructed}}(i,j) = \\hat{X}(i,j) + e(i,j)',
        variables: [
          { symbol: 'X(i,j)', meaning: 'Actual integer pixel intensity at row $i$, column $j$' },
          { symbol: '\\hat{X}(i,j)', meaning: 'Predicted value computed from causal neighbors $A(W), B(N), C(NW)$' },
          { symbol: 'e(i,j)', meaning: 'Exact integer prediction error transmitted to the decoder' },
        ],
        meaning:
          'Guarantees zero reconstruction error because both encoder and decoder derive the exact same $\\hat{X}(i,j)$ from previously decoded pixels.',
      },
    ],
    quickRevisionNotes: [
      'Always sketch the $2 \\times 2$ causal pixel grid (`C B` over `A X`) and list Modes `1`–`7` accurately.',
      'Old JPEG Lossless uses spatial prediction (DPCM) + `SSSS` Huffman/Arithmetic coding; Baseline JPEG uses RGB->YCbCr, $8\\times 8$ DCT, Quantization, Zig-Zag, RLE, and Huffman.',
      'Main limitation of Old JPEG Lossless: a single fixed predictor across the whole image fails at sharp edges and textures.',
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
        'CALIC (Context-Based Adaptive Lossless Image Coding), proposed by Xiaolin Wu and Nasir Memon in 1997, is a benchmark high-efficiency lossless image compression scheme that adapts both its spatial predictor and its error probability model to local edges and textures.',
      purpose:
        'Whereas Old JPEG applies one rigid linear predictor everywhere and blurs across edges, CALIC inspects local intensity gradients around each pixel to follow edge directions cleanly and cancels systematic context bias through feedback.',
      whyInCompression:
        'CALIC appeared in all three GTU examination papers (2023, 2024, and 2025). Examiners expect Binary vs. Continuous-Tone modes, the 7-neighbor stencil, the GAP ($d_h, d_v$) thresholds (`80`, `32`, `8`), error-energy context modeling, and a numerical example.',
      beginnerAnalogy:
        'Instead of always guessing a pixel by blindly averaging left and top, CALIC acts like a detective checking 7 surrounding pixels: if it sees a sharp horizontal boundary right above, it predicts strictly from the left side so it never blurs across the border.',
    },
    definitions: [
      {
        term: 'CALIC (Context-Based Adaptive Lossless Image Coding)',
        definition:
          'CALIC is a context-adaptive lossless image compression algorithm that switches dynamically between a Binary Mode for two-tone regions and a four-stage Continuous-Tone Mode. In Continuous-Tone Mode, it combines a non-linear Gradient-Adjusted Predictor (GAP), context-based error bias feedback, error-energy quantization, and adaptive Arithmetic coding to achieve high compression ratios.',
        keywords: ['Binary mode', 'Continuous-Tone mode', 'GAP predictor', 'context feedback'],
      },
      {
        term: 'Gradient-Adjusted Predictor (GAP)',
        definition:
          'GAP is CALIC’s non-linear edge-adaptive spatial predictor that estimates local horizontal ($d_h$) and vertical ($d_v$) intensity gradients using seven already-decoded causal neighbors (`W, WW, N, NN, NW, NE, NNE`). Depending on how $d_v - d_h$ compares against fixed thresholds ($\\pm 80, \\pm 32, \\pm 8$), GAP selects a sharp edge predictor, a weighted directional blend, or a smooth planar estimate.',
        keywords: ['7 causal neighbors', 'gradients dh and dv', 'thresholds 80, 32, 8', 'edge-adaptive'],
      },
      {
        term: 'Error Energy Estimator ($\\Delta$)',
        definition:
          'In CALIC, the error energy estimator $\\Delta = d_h + d_v + 2|e_w|$ (where $e_w$ is the previous prediction error at West pixel $W$) is a causal measure of local image activity and expected prediction error magnitude. Quantizing $\\Delta$ into eight levels allows CALIC to group smooth and textured regions separately during Arithmetic coding.',
        keywords: ['local texture activity', '8 energy contexts', 'previous error ew', 'variance conditioning'],
      },
    ],
    theory: [
      {
        heading: 'Dual Operating Modes of CALIC',
        paragraphs: [
          'Natural and compound images often combine smooth photographic regions with crisp computer graphics or text overlays. CALIC handles both efficiently by inspecting the causal neighborhood of the current pixel $X$ before coding and choosing between two operating modes:',
        ],
        bullets: [
          '1. Binary Mode: Triggered automatically whenever the local neighborhood contains at most two distinct pixel intensity values (common in scanned text, icons, and flat synthetic graphics). Instead of running GAP arithmetic, CALIC encodes the pixel directly as a binary state conditioned on its surrounding pattern.',
          '2. Continuous-Tone Mode: Triggered whenever more than two distinct intensity levels appear in the local neighborhood. It executes four tightly coupled stages: (i) GAP prediction, (ii) Context Formation and Error Bias Feedback, (iii) Residual Sign Flipping, and (iv) Context-Conditioned Arithmetic Coding.',
        ],
      },
      {
        heading: 'The Four Stages of CALIC Continuous-Tone Mode',
        paragraphs: [
          'In Stage 1 (Gradient-Adjusted Prediction), CALIC inspects seven already-decoded causal neighbors around target pixel $X(i,j)$: `W` (left), `WW` (two left), `N` (above), `NN` (two above), `NW` (top-left), `NE` (top-right), and `NNE` (above `NE`). It computes horizontal variation $d_h$ and vertical variation $d_v$. Notice an important insight: a large $d_h$ means intensity changes sharply left-to-right, indicating a vertical edge; conversely, a large $d_v$ indicates a horizontal edge, so GAP predicts along the smooth horizontal neighbor `W` instead of crossing the edge.',
          'In Stage 2 (Context Modeling and Error Bias Cancellation), CALIC reduces any remaining systematic prediction bias. It forms a compound texture context $C$ combining an $8$-bit binary pattern (comparing eight local values—`N, W, NW, NE, NN, WW, 2N-NN, 2W-WW`—against $\\hat{I}_{\\text{GAP}}$) with a $4$-level quantized error energy $\\Delta$. By tracking the running average prediction error $\\bar{e}(C)$ observed earlier in context $C$, CALIC produces a refined prediction $\\tilde{I} = \\hat{I}_{\\text{GAP}} + \\bar{e}(C)$.',
          'In Stage 3 (Residual Calculation and Sign Flipping), the encoder computes $e = I - \\tilde{I}$. If the running conditional bias indicates that negative errors are slightly more likely, CALIC flips the sign of $e$ (and reverses it identically at the decoder) so symmetric probability tables align cleanly. Finally, in Stage 4 (Entropy Coding), CALIC quantizes $\\Delta$ into eight error-energy contexts and feeds the residual $e$ into an adaptive Arithmetic coder.',
        ],
      },
    ],
    formulas: [
      {
        name: 'CALIC Gradients ($d_h, d_v$) and Error Energy Estimator ($\\Delta$)',
        latex: 'd_h = |W - WW| + |N - NW| + |NE - N|, \\quad d_v = |W - NW| + |N - NN| + |NE - NNE|, \\quad \\Delta = d_h + d_v + 2|e_w|',
        variables: [
          { symbol: 'd_h', meaning: 'Horizontal intensity variation (large $d_h$ indicates a vertical edge)' },
          { symbol: 'd_v', meaning: 'Vertical intensity variation (large $d_v$ indicates a horizontal edge)' },
          { symbol: 'e_w', meaning: 'Prediction error at the West neighbor $W$' },
          { symbol: '\\Delta', meaning: 'Error energy estimator quantized into $8$ contexts for entropy coding' },
        ],
        meaning:
          'Quantifies both edge orientation for GAP prediction and local texture volatility for adaptive Arithmetic coding.',
        example: {
          problem: 'Given causal neighbors `W=120, WW=118, N=20, NN=22, NW=21, NE=20, NNE=21`, compute the GAP prediction $\\hat{I}_{\\text{GAP}}$ (GTU Winter 2023 Q.4 OR(c)).',
          steps: [
            'Horizontal gradient: $d_h = |120 - 118| + |20 - 21| + |20 - 20| = 2 + 1 + 0 = 3$.',
            'Vertical gradient: $d_v = |120 - 21| + |20 - 22| + |20 - 21| = 99 + 2 + 1 = 102$.',
            'Gradient difference: $d_v - d_h = 102 - 3 = 99$.',
            'Apply GAP threshold rule: since $d_v - d_h = 99 > 80$, a sharp horizontal edge separates the dark upper row (`N=20`) from the bright current row (`W=120`). Therefore GAP selects $\\hat{I}_{\\text{GAP}} = W = 120$.',
          ],
          result: '$\\hat{I}_{\\text{GAP}} = 120$ (correctly tracks the horizontal boundary without blurring with `N=20`).',
        },
      },
    ],
    algorithm: {
      name: 'CALIC GAP (Gradient-Adjusted Predictor) Decision Rules',
      input: 'Seven causal neighbor intensities `W, WW, N, NN, NW, NE, NNE`.',
      output: 'Gradient-adjusted pixel prediction $\\hat{I}_{\\text{GAP}}$.',
      steps: [
        { text: 'Compute $d_h = |W - WW| + |N - NW| + |NE - N|$ and $d_v = |W - NW| + |N - NN| + |NE - NNE|$.', examImportant: true },
        { text: 'Sharp Horizontal Edge: If $d_v - d_h > 80$, set $\\hat{I}_{\\text{GAP}} = W$.', examImportant: true },
        { text: 'Sharp Vertical Edge: Else if $d_v - d_h < -80$, set $\\hat{I}_{\\text{GAP}} = N$.', examImportant: true },
        { text: 'Otherwise compute the smooth baseline estimate $\\hat{x} = \\frac{W + N}{2} + \\frac{NE - NW}{4}$, and adjust for moderate or weak edges:', examImportant: true },
        { text: 'Moderate Edge ($32 < |d_v - d_h| \\le 80$): If $d_v - d_h > 32$, set $\\hat{I}_{\\text{GAP}} = (\\hat{x} + W)/2$; if $d_v - d_h < -32$, set $\\hat{I}_{\\text{GAP}} = (\\hat{x} + N)/2$.', examImportant: true },
        { text: 'Weak Edge ($8 < |d_v - d_h| \\le 32$): If $d_v - d_h > 8$, set $\\hat{I}_{\\text{GAP}} = (3\\hat{x} + W)/4$; if $d_v - d_h < -8$, set $\\hat{I}_{\\text{GAP}} = (3\\hat{x} + N)/4$.', examImportant: true },
        { text: 'Smooth Texture ($|d_v - d_h| \\le 8$): Keep $\\hat{I}_{\\text{GAP}} = \\hat{x}$.', examImportant: true },
      ],
      workedExample: {
        title: 'Summary of All 7 GAP Branches',
        steps: [
          '$d_v - d_h > 80 \\implies W$; $d_v - d_h < -80 \\implies N$.',
          '$32 < d_v - d_h \\le 80 \\implies (\\hat{x} + W)/2$; $-80 \\le d_v - d_h < -32 \\implies (\\hat{x} + N)/2$.',
          '$8 < d_v - d_h \\le 32 \\implies (3\\hat{x} + W)/4$; $-32 \\le d_v - d_h < -8 \\implies (3\\hat{x} + N)/4$.',
          '$|d_v - d_h| \\le 8 \\implies \\hat{x} = (W + N)/2 + (NE - NW)/4$.',
        ],
        result: 'Transitions smoothly across seven regions from crisp edge copying to isotropic 2-D interpolation.',
      },
    },
    quickRevisionNotes: [
      'Always sketch the 7-pixel causal neighborhood (`NN, NNE` / `NW, N, NE` / `WW, W, X`) in CALIC exam answers.',
      'Explain Binary Mode ($\\le 2$ local intensities) and the 4 Continuous-Tone stages (GAP, Context Feedback, Sign Flipping, Arithmetic Coding).',
      'Memorize $d_h, d_v$ formulas and thresholds `80`, `32`, `8`.',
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
        'JPEG-LS (ISO/IEC 14495-1), built around HP Labs’ LOCO-I (Low Complexity Lossless Compression for Images) algorithm, is the international standard for lossless and near-lossless continuous-tone image compression.',
      purpose:
        'While CALIC achieves slightly tighter compression, its 7-neighbor context tables and arithmetic coder require substantial computation. JPEG-LS achieves nearly identical compression ratios using only 4 causal neighbors and fast Golomb–Rice coding.',
      whyInCompression:
        'JPEG-LS powers medical imaging (DICOM), space telemetry, and embedded vision pipelines where real-time speed and low memory footprint are just as important as high compression.',
      beginnerAnalogy:
        'If CALIC is a heavy luxury car tuned with seven sensors, JPEG-LS is a nimble Formula car achieving 98% of the speed using a clever three-value median edge switch and bit-shift Golomb–Rice coding.',
    },
    definitions: [
      {
        term: 'JPEG-LS (LOCO-I)',
        definition:
          'JPEG-LS is the ISO/IEC standard for lossless and near-lossless image compression based on the LOCO-I algorithm. It integrates a four-neighbor context check switching between Regular Mode and Run Mode, a non-linear Median Edge Detection (MED) predictor, bias-canceling context modeling, and adaptive Golomb–Rice entropy coding.',
        keywords: ['LOCO-I', 'ISO standard', 'MED predictor', 'Golomb-Rice'],
      },
      {
        term: 'Median Edge Detection (MED) Predictor',
        definition:
          'The Median Edge Detection predictor is JPEG-LS’s non-linear spatial predictor computed from three causal neighbors $a = W$, $b = N$, and $c = NW$. Equivalent to $\\text{median}(a, b, a + b - c)$, it automatically selects the vertical edge value $a$, horizontal edge value $b$, or smooth planar estimate $a + b - c$ without threshold tuning.',
        keywords: ['median(a, b, a+b-c)', 'edge detection', 'threshold-free', 'W, N, NW'],
      },
      {
        term: 'Run Mode (JPEG-LS)',
        definition:
          'Run Mode is an auxiliary compression mode in JPEG-LS entered whenever the three local pixel gradients ($D_1 = d - b$, $D_2 = b - c$, $D_3 = c - a$) are all zero, indicating a completely flat constant region. Instead of coding pixels one by one, it run-length encodes consecutive pixels matching $a$ using fast run-interruption Golomb coding.',
        keywords: ['flat region', 'zero gradients', 'run-length coding', 'mode switching'],
      },
    ],
    theory: [
      {
        heading: 'Four-Stage Working Architecture of JPEG-LS',
        paragraphs: [
          'JPEG-LS predicts and encodes each pixel $x$ using a compact four-neighbor causal template: $a = W$ (left), $b = N$ (above), $c = NW$ (top-left), and $d = NE$ (top-right). At every pixel, it begins by computing three local differences: $D_1 = d - b$, $D_2 = b - c$, and $D_3 = c - a$.',
          'If all three differences equal zero (or lie within the near-lossless tolerance), the local patch is completely flat, so JPEG-LS switches into Run Mode to encode an entire run of identical pixels at less than one bit per pixel. Otherwise, JPEG-LS operates in Regular Mode using three lightweight stages: MED prediction, context bias correction, and adaptive Golomb–Rice coding.',
        ],
        bullets: [
          '1. Mode Selection (Run vs. Regular Mode): Evaluates gradients $D_1 = d - b$, $D_2 = b - c$, and $D_3 = c - a$. Zero gradients trigger Run Mode; non-zero gradients run Regular Mode.',
          '2. Median Edge Detection (MED) Predictor: Computes initial prediction $\\hat{x} = \\text{median}(a, b, a+b-c)$, switching automatically between $a$, $b$, and planar $a+b-c$ along horizontal or vertical edges.',
          '3. Context Modeling and Bias Correction: Quantizes $(D_1, D_2, D_3)$ into $365$ symmetric contexts $Q$, adds adaptive running bias correction $C[Q]$ to refine $\\hat{x}$, and computes residual $\\varepsilon = x - \\hat{x}$ (folding sign if needed).',
          '4. Golomb–Rice Entropy Coding: Maps signed residual $\\varepsilon$ to a non-negative integer $M(\\varepsilon) \\ge 0$ and selects the optimal Golomb power-of-two parameter $k = \\lceil \\log_2(A[Q] / N[Q]) \\rceil$ directly from accumulated error magnitude $A[Q]$ and count $N[Q]$.',
        ],
      },
      {
        heading: 'Comparison: Old JPEG vs. CALIC vs. JPEG-LS',
        paragraphs: [
          'Evaluating the three lossless image compression standards side-by-side highlights how JPEG-LS achieves nearly optimal compression at minimal computational cost.',
        ],
        table: {
          headers: ['Feature', 'Old JPEG Lossless', 'CALIC', 'JPEG-LS (LOCO-I)'],
          rows: [
            ['Predictor', 'Static linear (Modes 1–7)', 'Non-linear GAP ($7$ neighbors)', 'Non-linear MED ($3$ neighbors + `NE`)'],
            ['Flat-Region Mode', 'None', 'Binary Mode ($\\le 2$ local values)', 'Run Mode ($D_1 = D_2 = D_3 = 0$)'],
            ['Entropy Coder', 'Huffman or Arithmetic', 'Adaptive Arithmetic Coding', 'Adaptive Golomb–Rice Coding'],
            ['Computational Complexity', 'Low', 'High (many contexts + arithmetic)', 'Very Low (division-free bit shifts)'],
            ['Compression Ratio', 'Lowest (~2:1 baseline)', 'Highest (best overall lossless)', 'Within 1–3% of CALIC'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'JPEG-LS Median Edge Detector (MED) Predictor',
        latex: '\\hat{x} = \\begin{cases} \\min(a, b), & \\text{if } c \\ge \\max(a, b) \\\\ \\max(a, b), & \\text{if } c \\le \\min(a, b) \\\\ a + b - c, & \\text{otherwise} \\end{cases}',
        variables: [
          { symbol: 'a', meaning: 'West (left) neighbor $W$' },
          { symbol: 'b', meaning: 'North (above) neighbor $N$' },
          { symbol: 'c', meaning: 'North-West (diagonal) neighbor $NW$' },
        ],
        meaning:
          'Equivalent to $\\text{median}(a, b, a+b-c)$; automatically selects horizontal edge $a$, vertical edge $b$, or planar ramp $a+b-c$.',
        example: {
          problem: 'Suppose $a = 120$, $b = 25$, and $c = 24$ (horizontal edge above $X$). Compute the MED prediction $\\hat{x}$.',
          steps: [
            'Compute $\\min(a, b) = \\min(120, 25) = 25$ and $\\max(a, b) = 120$.',
            'Since $c = 24 \\le \\min(a, b) = 25$, the second branch triggers: $\\hat{x} = \\max(a, b) = 120$.',
          ],
          result: '$\\hat{x} = 120$, cleanly predicting the horizontal boundary pixel $a$ without blurring with $b = 25$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Always write the 3-branch MED formula ($\\text{median}(a, b, a+b-c)$) and draw the 4-neighbor template (`c, b, d` over `a, x`).',
      'Highlight Run Mode ($D_1 = D_2 = D_3 = 0$) vs. Regular Mode (MED + 365 contexts + Golomb–Rice).',
      'JPEG-LS delivers near-CALIC compression with dramatically lower complexity via Golomb–Rice coding.',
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
        'Run-Length Encoding (RLE) is a straightforward lossless data compression technique that replaces consecutive occurrences of the exact same symbol (called a run) with a single `(count, symbol)` pair.',
      purpose:
        'Files containing long stretches of identical values—such as black-and-white fax pages, flat graphic backgrounds, or post-BWT/MTF zero streams—can be compressed rapidly without statistical tables or complex arithmetic.',
      whyInCompression:
        'Directly examined in GTU Winter 2024 Q.5(a) and embedded as a building block inside CCITT Fax, BMP/PCX images, Baseline JPEG (zero-run AC coding), and `bzip2`.',
      beginnerAnalogy:
        'Rather than reading `"AAAAABBBBBBBCC"` out loud one letter at a time, you naturally summarize it as `"5 A’s, 7 B’s, 2 C’s"`.',
    },
    definitions: [
      {
        term: 'Run-Length Encoding (RLE)',
        definition:
          'Run-Length Encoding is a lossless data compression method in which contiguous sequences of identical symbols (runs) are replaced by a compact token specifying the repetition count and the single symbol value, `(run_length, symbol)`. Decoding reconstructs the original data identically by repeating each symbol the specified number of times.',
        keywords: ['consecutive identical symbols', 'run', 'count and symbol', 'lossless'],
      },
      {
        term: 'Run (Data Compression)',
        definition:
          'A run is an unbroken sequence of consecutive, identical data values or pixels appearing consecutively in a stream or scan line. In binary images containing only `0` and `1` pixels, runs strictly alternate in color, so only the run lengths themselves need to be encoded once the starting color is known.',
        keywords: ['unbroken sequence', 'identical values', 'binary alternating runs', 'run length'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle, Characteristics, and Expansion Pitfall',
        paragraphs: [
          'Run-Length Encoding scans an input sequence from start to finish with a single counter. Whenever the next byte equals the current byte, the counter increments; as soon as a different byte arrives (or the counter hits its maximum integer limit, such as $255$ in 1-byte counts), the encoder outputs `(count, symbol)` and resets the counter to `1` for the new symbol.',
          'While RLE excels on synthetic graphics, icons, fax scans, and sparse quantized transform blocks, it exhibits a well-known limitation on rapidly changing data. Because every single unrepeated character still requires both a count and a symbol (2 bytes instead of 1), alternating data such as `"ABABAB"` expands to `"1A1B1A1B1A1B"`—doubling the file size! Practical RLE formats such as PackBits avoid this $2\\times$ expansion by adding a signed control header byte that marks literal unrepeated blocks separately from repeated runs.',
        ],
        bullets: [
          'Lossless and Exact: Guarantees $100\\%$ bit-exact reconstruction of the original file.',
          'Extremely Fast and Lightweight: Runs in linear $O(n)$ time and constant $O(1)$ memory with no codebook or sliding window.',
          'Data-Dependent Compression: Achieves high compression on long runs, but causes data expansion up to $2:1$ when runs have average length $< 2$.',
          'Practical Applications: CCITT Group 3/4 Fax (with Modified Huffman), BMP/PCX/TGA bitmaps, JPEG quantized AC zero-runs, and `bzip2` zero-run coding.',
        ],
      },
    ],
    formulas: [
      {
        name: 'RLE Compression Ratio (Count + Symbol Pairs)',
        latex: 'CR_{\\text{RLE}} = \\frac{N_{\\text{chars}}}{2 \\times N_{\\text{runs}}}',
        variables: [
          { symbol: 'N_{\\text{chars}}', meaning: 'Total number of characters in the original input' },
          { symbol: 'N_{\\text{runs}}', meaning: 'Total number of consecutive runs detected' },
        ],
        meaning:
          'When each `(count, symbol)` pair takes $2$ units, RLE compresses only if average run length exceeds $2$.',
        example: {
          problem: 'Encode `WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB` ($53$ characters) using RLE.',
          steps: [
            'Identify consecutive runs: `12 W`, `1 B`, `12 W`, `3 B`, `24 W`, `1 B` ($N_{\\text{runs}} = 6$ runs).',
            'Encoded representation: `(12,W) (1,B) (12,W) (3,B) (24,W) (1,B)` (or `12W1B12W3B24W1B`).',
            'If each `(count, symbol)` pair occupies $2$ bytes: compressed size $= 6 \\times 2 = 12$ bytes.',
          ],
          result: 'Compresses $53$ bytes down to $12$ bytes ($CR = 53 / 12 = 4.42:1$).',
        },
      },
    ],
    quickRevisionNotes: [
      'Always emphasize RLE’s critical limitation: data without repeated runs can expand up to $2\\times$ in naive `(count, symbol)` RLE.',
      'For binary sources (`0` and `1`), only alternating run lengths need to be stored once the starting bit is specified.',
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
        'In lossy compression, the decompressed output $\\hat{X}$ is not identical to the original input $X$. Distortion criteria provide objective mathematical formulas—such as Mean Squared Error (MSE) and Signal-to-Noise Ratio (SNR)—as well as perceptual criteria based on human vision and hearing to measure the quality loss.',
      purpose:
        'Engineers need standardized distortion measures to compare quantizers fairly and optimize the fundamental trade-off between bit rate ($R$) and signal fidelity ($D$).',
      whyInCompression:
        'GTU Winter 2024 Q.4 OR(a) directly tests the formal definition of SNR, while MSE and SNR underpin all scalar and vector quantization analysis in Unit 6.',
      beginnerAnalogy:
        'If the original recorded music is the desired "signal" and faint background hiss left by compression is the "noise", SNR measures how many times stronger the music is than the hiss.',
    },
    definitions: [
      {
        term: 'Distortion Criteria',
        definition:
          'Distortion criteria are quantitative or perceptual metrics used in lossy compression to evaluate how closely a reconstructed signal $\\hat{X}$ matches the original input $X$. Objective difference measures such as MSE and SNR compute mathematical error power, whereas perceptual criteria incorporate sensitivity limits of the Human Visual System (HVS) and auditory perception.',
        keywords: ['lossy quality', 'fidelity', 'MSE and SNR', 'human perception'],
      },
      {
        term: 'Mean Squared Error (MSE)',
        definition:
          'Mean Squared Error is the average squared difference between original samples $x_n$ and reconstructed samples $\\hat{x}_n$, defined as $MSE = \\frac{1}{N} \\sum_{n=1}^N (x_n - \\hat{x}_n)^2$. Because it corresponds directly to quantization noise variance $\\sigma_q^2$ and is mathematically tractable, MSE is the primary distortion objective minimized by Lloyd–Max and LBG quantizers.',
        keywords: ['average squared error', 'noise variance', 'quantization error', 'tractable metric'],
      },
      {
        term: 'Signal-to-Noise Ratio (SNR)',
        definition:
          'Signal-to-Noise Ratio is a dimensionless lossy fidelity metric defined as the ratio of the average squared power (or variance $\\sigma_x^2$) of the original signal to the average squared quantization error power ($MSE = \\sigma_q^2$). Usually expressed in decibels via $\\text{SNR}_{\\text{dB}} = 10 \\log_{10}(\\sigma_x^2 / \\sigma_q^2)$, higher SNR indicates cleaner reconstruction with less distortion.',
        keywords: ['signal power', 'noise power', 'MSE', 'decibels dB'],
      },
      {
        term: 'Peak Signal-to-Noise Ratio (PSNR)',
        definition:
          'Peak Signal-to-Noise Ratio is a widely used image and video distortion metric that replaces average signal variance in the SNR numerator with the square of the maximum possible pixel intensity ($255^2$ for 8-bit images), making quality comparisons independent of whether a particular image is bright or dark.',
        keywords: ['peak intensity', '8-bit image', 'image quality', 'decibels dB'],
      },
    ],
    theory: [
      {
        heading: 'Objective Distortion vs. Human Visual and Auditory Perception',
        paragraphs: [
          'Mathematical metrics like MSE and SNR are popular because they are simple to compute and differentiate during quantizer optimization. For an $R$-bit uniform scalar quantizer operating on a well-scaled signal, adding $1$ bit per sample halves the quantization step size $\\Delta$, reduces quantization noise variance $\\Delta^2 / 12$ by a factor of $4$, and improves $\\text{SNR}_{\\text{dB}}$ by approximately $6.02\\text{ dB}$.',
          'However, simple squared error does not always align with how humans judge quality. The Human Visual System (HVS) is far more sensitive to brightness (luminance) variations and low spatial frequencies than to rapid high-frequency texture details or fine color differences—a property exploited by JPEG quantization tables. Similarly, human auditory perception exhibits frequency-dependent sensitivity and masking effects: a loud tone hides nearby quieter frequencies, allowing perceptual coders like MP3 and AAC to inject quantization noise where the ear cannot hear it, even if raw MSE appears unchanged.',
        ],
        bullets: [
          'Higher SNR / PSNR (dB): Indicates smaller distortion relative to signal strength; for 8-bit images, $30$–$40\\text{ dB}$ PSNR usually represents good visual quality.',
          '$6.02\\text{ dB}$ per Bit Rule: Each extra bit allocated per sample raises uniform quantizer SNR by roughly $6.02\\text{ dB}$.',
          'Limitation of MSE/SNR: Two compressed images with identical MSE can look vastly different to human viewers depending on whether errors appear in smooth skies or busy edges.',
        ],
      },
    ],
    formulas: [
      {
        name: 'MSE, Signal-to-Noise Ratio (SNR), and PSNR',
        latex: 'MSE = \\sigma_q^2 = \\frac{1}{N}\\sum_{n=1}^N (x_n - \\hat{x}_n)^2, \\quad \\text{SNR} = \\frac{\\sigma_x^2}{\\sigma_q^2}, \\quad \\text{SNR}_{\\text{dB}} = 10 \\log_{10}(\\text{SNR}), \\quad \\text{PSNR}_{\\text{dB}} = 10\\log_{10}\\left(\\frac{X_{\\text{peak}}^2}{MSE}\\right)',
        variables: [
          { symbol: '\\sigma_x^2', meaning: 'Average signal power or variance $\\frac{1}{N}\\sum x_n^2$' },
          { symbol: '\\sigma_q^2', meaning: 'Quantization noise power ($MSE$)' },
          { symbol: 'X_{\\text{peak}}', meaning: 'Maximum possible sample value (e.g., $255$ for 8-bit grayscale images)' },
        ],
        meaning:
          'Provides standardized linear and logarithmic decibel scales for comparing lossy reconstruction fidelity.',
        example: {
          problem: 'An original signal has average power $\\sigma_x^2 = 100$ and a quantizer produces $MSE = 0.25$. Compute SNR in linear and decibel units.',
          steps: [
            'Given: $\\sigma_x^2 = 100$, $\\sigma_q^2 = MSE = 0.25$.',
            'Linear ratio: $\\text{SNR} = 100 / 0.25 = 400$.',
            'Decibel form: $\\text{SNR}_{\\text{dB}} = 10 \\log_{10}(400) = 10 \\times 2.6021 = 26.02\\text{ dB}$.',
          ],
          result: '$\\text{SNR} = 400$ (linear), or $26.02\\text{ dB}$.',
        },
      },
    ],
    quickRevisionNotes: [
      'Always state both the ratio definition ($\\sigma_x^2 / \\sigma_q^2$) and the decibel equation ($10 \\log_{10}(\\sigma_x^2 / MSE)$) when defining SNR.',
      'Remember the rule of thumb: $+1$ bit/sample improves uniform quantizer SNR by $\\approx 6.02\\text{ dB}$.',
      'Perceptual models (HVS and auditory masking) explain why lossy JPEG and MP3 outperform pure MSE optimization visually and audibly.',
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
        'Converting continuous analog signals such as sound waves or sensor voltages into digital form requires two operations: Sampling (discretizing time or space) and Quantization (rounding continuous amplitudes into a finite discrete set of reconstruction levels).',
      purpose:
        'Because digital hardware can store only finite-precision numbers, scalar quantization partitions an infinite amplitude range into $M = 2^R$ discrete intervals so every sample can be represented in $R$ bits—introducing controlled lossy compression.',
      whyInCompression:
        'Quantization is the primary source of both bit-rate reduction and distortion in every lossy codec. Choosing uniform versus non-uniform step sizes directly governs SNR across quiet and loud signal passages.',
      beginnerAnalogy:
        'Sampling is taking a photograph of a car’s speedometer once every second; Quantization is rounding the exact needle reading (`63.47 km/h`) to the nearest `5 km/h` tick mark (`65 km/h`).',
    },
    definitions: [
      {
        term: 'Sampling',
        definition:
          'Sampling is the first step of analog-to-digital conversion in which a continuous-time or continuous-space signal $x(t)$ is measured at uniform intervals $T_s$ to produce a discrete sequence $x[n] = x(n T_s)$. When the sampling frequency satisfies the Nyquist criterion ($f_s \\ge 2 f_{\\max}$), bandlimited signals can be reconstructed exactly from their samples without aliasing.',
        keywords: ['continuous to discrete time', 'sampling period', 'Nyquist theorem', 'bandlimited'],
      },
      {
        term: 'Scalar Quantization',
        definition:
          'Scalar quantization is an irreversible many-to-one mapping $Q(x)$ that partitions a continuous range of single sample amplitudes into $M$ disjoint intervals bounded by decision thresholds $b_0, b_1, \\dots, b_M$ and assigns every amplitude within $(b_{i-1}, b_i]$ to a single representative reconstruction level $y_i$.',
        keywords: ['many-to-one mapping', 'decision boundaries', 'reconstruction levels', 'irreversible'],
      },
      {
        term: 'Uniform Quantizer (Midrise and Midtread)',
        definition:
          'A uniform quantizer is a scalar quantizer in which all interior decision intervals have an identical width (step size $\\Delta$) and reconstruction levels lie at the interval midpoints. It takes either a midtread form (which includes zero as a reconstruction level, useful for quiet passages) or a midrise form (which places a decision boundary at zero).',
        keywords: ['constant step size', 'midtread', 'midrise', 'equal intervals'],
      },
      {
        term: 'Non-Uniform Quantizer',
        definition:
          'A non-uniform quantizer is a scalar quantizer whose step sizes $\\Delta_i$ vary across the amplitude range—using narrow, closely spaced intervals where input amplitudes occur frequently or human sensitivity is high, and wider intervals in sparse outer regions. It is commonly designed via pdf-optimized Lloyd–Max optimization or companding ($\\mu$-law / A-law).',
        keywords: ['variable step size', 'pdf-optimized', 'Lloyd-Max', 'companding'],
      },
    ],
    theory: [
      {
        heading: 'The Quantization Problem and Types of Quantization',
        paragraphs: [
          'The fundamental quantization problem asks: given a continuous source with probability density $f_X(x)$ and a target budget of $M$ reconstruction levels (or $R = \\log_2 M$ bits per sample), how should we place the decision boundaries $\\{b_i\\}$ and reconstruction values $\\{y_i\\}$ so as to minimize average distortion? Any quantizer encounters two types of error: granular noise (rounding error when the input lies inside the finite quantizer range) and overload distortion (clipping error when large input peaks fall outside the outer boundaries).',
        ],
        bullets: [
          'Scalar vs. Vector Quantization: Scalar quantizers map one sample at a time; Vector quantizers map $k$-dimensional blocks jointly.',
          'Uniform vs. Non-Uniform: Uniform uses fixed step size $\\Delta$; Non-Uniform varies step sizes via pdf-optimization or companding.',
          'Static vs. Adaptive: Static quantizers keep thresholds fixed; Adaptive quantizers adjust $\\Delta$ dynamically (Forward or Backward Adaptive).',
          'Fixed-Rate vs. Entropy-Coded: Entropy-coded quantizers follow the quantizer with Huffman or Arithmetic coding.',
        ],
      },
      {
        heading: 'Uniform vs. Non-Uniform Quantization and Companding',
        paragraphs: [
          'A uniform quantizer is simple and optimal when input amplitudes are uniformly distributed. However, natural signals such as human speech or image prediction residuals have peaked distributions concentrated near zero. With a fixed step size $\\Delta$, quiet speech samples experience relatively high quantization noise (poor small-signal SNR), while rare loud peaks waste many quantization levels.',
          'Non-uniform quantization fixes this by placing fine quantization steps near zero and coarser steps at large amplitudes. One approach is pdf-optimized design (the Lloyd–Max algorithm), which iteratively solves for optimal boundaries and interval centroids given $f_X(x)$. A second, widely deployed hardware approach is Companded Quantization (used in digital telephony via $\\mu$-law in North America/Japan and A-law in Europe): the input passes through a non-linear logarithmic Compressor (expanding small amplitudes), then a simple Uniform Quantizer, and finally an inverse Expander at the receiver.',
        ],
        table: {
          headers: ['Parameter', 'Uniform Quantization', 'Non-Uniform Quantization'],
          rows: [
            ['Step Size ($\\Delta$)', 'Constant across all interior intervals', 'Variable: narrow near dense/low values, wide at extremes'],
            ['Best Suited Source', 'Uniformly distributed inputs', 'Skewed/peaked sources (speech, Laplacian residuals)'],
            ['Small-Signal SNR', 'Degrades sharply when signal amplitude is small', 'Maintains nearly uniform SNR across quiet & loud levels'],
            ['Standard Realizations', 'Midtread (has `0` level) and Midrise (no `0` level)', 'pdf-optimized (Lloyd–Max) or Companding ($\\mu$-law / A-law)'],
            ['Complexity', 'Lowest (simple scaling and rounding by $\\Delta$)', 'Higher (lookup table or nonlinear compressor/expander)'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Uniform Step Size and High-Rate Granular Noise Variance',
        latex: '\\Delta = \\frac{X_{\\max} - X_{\\min}}{M}, \\qquad \\sigma_q^2 = \\int_{-\\Delta/2}^{\\Delta/2} \\frac{e^2}{\\Delta}\\,de = \\frac{\\Delta^2}{12}',
        variables: [
          { symbol: '\\Delta', meaning: 'Uniform quantizer step size' },
          { symbol: 'M', meaning: 'Total number of quantization levels ($M = 2^R$)' },
          { symbol: '\\sigma_q^2', meaning: 'Average squared granular quantization error variance' },
        ],
        meaning:
          'Demonstrates that halving step size $\\Delta$ (by adding $1$ bit/sample) reduces quantization noise power by $4\\times$ ($+6.02\\text{ dB}$ SNR).',
      },
    ],
    quickRevisionNotes: [
      'Sampling discretizes time/space (reversible above Nyquist rate); Quantization discretizes amplitude (irreversible lossy step).',
      'Always sketch the staircase input-output transfer curve $Q(x)$ vs. $x$ for Uniform (midtread/midrise) and Non-Uniform quantizers.',
      'Companding pipeline: $\\text{Input} \\to \\text{Compressor} \\to \\text{Uniform Quantizer} \\to \\text{Channel} \\to \\text{Expander}$.',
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
        'Real-world speech, music, and sensor waveforms are non-stationary—their amplitude variance changes dramatically between quiet pauses and loud bursts. Adaptive quantization automatically adjusts the quantizer step size $\\Delta(n)$ over time to match the active signal dynamic range.',
      purpose:
        'By expanding $\\Delta$ during loud segments (preventing overload clipping) and shrinking $\\Delta$ during quiet segments (suppressing granular noise), adaptive quantization maintains high SNR without increasing bit rate.',
      whyInCompression:
        'Directly tested in GTU Winter 2023 Q.5(b) and Winter 2025 Q.5(a), where examiners expect clear block diagrams and a sharp trade-off comparison between Forward Adaptive (AQ-F) and Backward Adaptive (AQ-B) schemes.',
      beginnerAnalogy:
        'Forward Adaptive is like a photographer checking the brightness of the next scene before taking a picture and writing down the exposure setting for the viewer; Backward Adaptive checks how bright the previous photo turned out and nudges the dial automatically without sending any notes.',
    },
    definitions: [
      {
        term: 'Adaptive Quantization',
        definition:
          'Adaptive quantization is a scalar quantization strategy that dynamically scales its step size $\\Delta_n$ (or decision boundaries) to track local changes in the variance and dynamic range of a non-stationary input signal, thereby minimizing both overload clipping and granular quantization noise.',
        keywords: ['non-stationary signal', 'dynamic step size', 'variance tracking', 'SNR stability'],
      },
      {
        term: 'Forward Adaptive Quantization (AQ-F)',
        definition:
          'Forward adaptive quantization is a block-based scheme in which the encoder buffers a segment of upcoming unquantized samples, computes their true variance or peak amplitude to choose an optimal step size $\\Delta$, quantizes the block, and transmits $\\Delta$ explicitly as side information to the decoder.',
        keywords: ['lookahead buffer', 'side information', 'block variance', 'buffering delay'],
      },
      {
        term: 'Backward Adaptive Quantization (AQ-B)',
        definition:
          'Backward adaptive quantization is a real-time scheme in which both encoder and decoder independently update the step size $\\Delta_n$ strictly from previously quantized output indices or reconstructed values. Because both sides observe the exact same past outputs, no side information needs to be transmitted.',
        keywords: ['past quantized outputs', 'zero side information', 'zero delay', 'error sensitivity'],
      },
    ],
    theory: [
      {
        heading: 'Forward Adaptive (AQ-F) vs. Backward Adaptive (AQ-B) Operation',
        paragraphs: [
          'In Forward Adaptive Quantization (AQ-F), the input stream is split into short blocks of $N$ samples (for example, $128$ samples). Because the encoder holds the entire unquantized block in a buffer before coding it, it can compute the block’s exact sample variance $\\hat{\\sigma}^2$ and scale the step size proportionally ($\\Delta = c \\cdot \\hat{\\sigma}$). Both the quantized block codewords and the quantized scale factor $\\Delta$ (side information) are sent to the decoder. While AQ-F provides accurate step-size estimation and isolates channel errors to individual blocks, buffering introduces latency and side information slightly increases bit rate.',
          'In Backward Adaptive Quantization (AQ-B), buffering and side information are eliminated entirely. At time $n$, both the encoder and decoder examine only the previously emitted codeword index $l_{n-1}$ (which is already known to the decoder). Using the Jayant multiplier rule $\\Delta_n = M(|l_{n-1}|) \\cdot \\Delta_{n-1}$, if the previous sample fell in an outer near-overload bin, the step size expands immediately ($M > 1$); if it fell in an inner near-zero bin, the step size contracts ($M < 1$). While AQ-B achieves zero delay and zero side-information overhead, it lags sudden amplitude jumps slightly and is sensitive to transmission bit errors that desynchronize $\\Delta_n$ at the decoder.',
        ],
        table: {
          headers: ['Criterion', 'Forward Adaptive (AQ-F)', 'Backward Adaptive (AQ-B)'],
          rows: [
            ['Adaptation Input', 'Unquantized future input block ($x_n \\dots x_{n+B-1}$)', 'Past quantized outputs ($l_{n-1}$ or $\\hat{x}_{n-1}$)'],
            ['Side Information', 'Required (transmits $\\Delta$ once per block)', 'None required (decoder computes identical $\\Delta_n$)'],
            ['Encoding Delay', 'High buffering latency (1 full block)', 'Zero buffering delay (real-time sample-by-sample)'],
            ['Channel Error Resilience', 'Robust (errors remain confined to one block)', 'Sensitive (a single bit error desynchronizes $\\Delta_n$)'],
            ['Tracking Accuracy', 'Exact variance known before quantization', 'Slight lag during abrupt signal transients'],
          ],
        },
      },
    ],
    formulas: [
      {
        name: 'Jayant Backward Adaptive Step-Size Update',
        latex: '\\Delta_{n} = M(|l_{n-1}|) \\cdot \\Delta_{n-1}',
        variables: [
          { symbol: '\\Delta_n', meaning: 'Updated quantizer step size at sample index $n$' },
          { symbol: 'l_{n-1}', meaning: 'Previous quantized codeword index emitted at step $n-1$' },
          { symbol: 'M(|l|)', meaning: 'Jayant scale multiplier ($M < 1$ for inner levels, $M > 1$ for outer levels)' },
        ],
        meaning:
          'Allows encoder and decoder to keep step sizes perfectly synchronized without transmitting side information.',
      },
    ],
    quickRevisionNotes: [
      'Draw both block diagrams clearly: AQ-F uses a Buffer and Variance Estimator sending Side Info $\\Delta$; AQ-B feeds output index $l_n$ back through Jayant Logic.',
      'Summarize the core trade-off: AQ-F gives high accuracy and error isolation at the cost of delay and side info; AQ-B gives zero delay and zero side info at the cost of bit-error sensitivity.',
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
        'A conventional $M$-level scalar quantizer outputs fixed-length $\\log_2 M$-bit labels for every quantization bin. Entropy Coded Quantization places a lossless entropy coder (such as Huffman or Arithmetic coding) right after the quantizer so frequently visited bins consume far fewer bits than rare outer bins.',
      purpose:
        'It significantly lowers the average bit rate $R$ for the exact same quantization distortion—or equivalently achieves substantially higher SNR at the same average bit rate.',
      whyInCompression:
        'Tested in GTU Winter 2025 Q.5(b). Understanding how the Lloyd–Max quantizer behaves when combined with entropy coding—and why a simple Uniform Quantizer + Entropy Coder beats Lloyd–Max + Entropy Coding at high rates—is a cornerstone result of lossy source coding.',
      beginnerAnalogy:
        'Suppose a postal hub sorts parcels into weight bins: 90% are light envelopes near zero weight and 10% are heavy crates. Rather than printing an equally long 4-digit tracking code on every label, you slap a tiny 1-bit sticker on common envelopes and save longer codes for rare heavy crates.',
    },
    definitions: [
      {
        term: 'Entropy Coded Quantization (ECQ)',
        definition:
          'Entropy Coded Quantization is a two-stage lossy compression architecture consisting of a scalar quantizer $Q$ followed by a lossless entropy coder (Huffman or Arithmetic coding). Because quantization bin probabilities $P(i)$ are non-uniform for peaked distributions, entropy coding reduces the average transmission rate from $\\log_2 M$ down toward the quantizer output entropy $H(Y)$ without introducing any extra distortion.',
        keywords: ['quantizer plus entropy coder', 'variable-length labels', 'output entropy', 'rate reduction'],
      },
      {
        term: 'Lloyd–Max Quantizer',
        definition:
          'The Lloyd–Max quantizer is the optimal fixed-rate, pdf-optimized non-uniform scalar quantizer that minimizes Mean Squared Error for a fixed number of reconstruction levels $M$. Its parameters satisfy two necessary optimality conditions: each decision boundary $b_i$ lies midway between adjacent reconstruction levels, and each reconstruction level $y_i$ equals the conditional centroid of its interval.',
        keywords: ['pdf-optimized', 'midpoint boundary', 'interval centroid', 'fixed level count'],
      },
    ],
    theory: [
      {
        heading: 'Architecture and Why Uniform + Entropy Coding Excels',
        paragraphs: [
          'When a peaked source such as a Gaussian or Laplacian distribution (for instance, DCT coefficients in JPEG or prediction residuals in speech) passes through a scalar quantizer, samples fall overwhelmingly into the center bins near zero while outer tail bins are visited only occasionally. Assigning fixed $\\lceil \\log_2 M \\rceil$-bit integers to every bin wastes bits on the dominant middle bins. Adding a Huffman or Arithmetic coder immediately shrinks the average bit rate from $\\log_2 M$ down to the output entropy $H(Y) = -\\sum_{i=1}^M P(i) \\log_2 P(i)$.',
          'A classical theorem by Gish and Pierce (1968) reveals a surprising insight about Lloyd–Max quantization under entropy coding. The Lloyd–Max quantizer minimizes MSE under a fixed-rate constraint (fixed number of levels $M$, meaning fixed $\\log_2 M$ bits per sample). Once an entropy coder follows the quantizer, however, the real constraint is no longer the number of levels $M$, but the output entropy $H(Y)$! Under an entropy constraint at moderate-to-high rates, a simple Uniform Quantizer followed by an entropy coder strictly outperforms a Lloyd–Max quantizer followed by an entropy coder—and even adding a slightly wider center "dead-zone" around zero (used in JPEG 2000 and H.264) further spikes $P(0)$ to lower bit rates.',
        ],
        bullets: [
          'Two-Stage Pipeline: $\\text{Input } X \\rightarrow \\text{Scalar Quantizer } Q(X) \\rightarrow \\text{Index } i \\rightarrow \\text{Entropy Coder (Huffman/Arithmetic)} \\rightarrow \\text{Variable-Rate Bitstream}$.',
          'Lloyd–Max Condition 1 (Nearest Neighbor): $b_i = (y_i + y_{i+1}) / 2$.',
          'Lloyd–Max Condition 2 (Centroid): $y_i = \\mathbb{E}[X \\mid b_{i-1} < X \\le b_i] = \\frac{\\int_{b_{i-1}}^{b_i} x f_X(x)\\,dx}{\\int_{b_{i-1}}^{b_i} f_X(x)\\,dx}$.',
          'Practical Benefit: Uniform Quantization + Entropy Coding is both simpler to implement in hardware and asymptotically optimal.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Quantizer Output Entropy and Lloyd–Max Conditions',
        latex: 'R = H(Y) = -\\sum_{i=1}^{M} P(i) \\log_2 P(i), \\qquad b_i = \\frac{y_i + y_{i+1}}{2}, \\qquad y_i = \\frac{\\int_{b_{i-1}}^{b_i} x f_X(x)\\,dx}{\\int_{b_{i-1}}^{b_i} f_X(x)\\,dx}',
        variables: [
          { symbol: 'P(i)', meaning: 'Probability that input sample $X$ falls inside interval $(b_{i-1}, b_i]$' },
          { symbol: 'H(Y)', meaning: 'Achievable average bit rate after entropy coding the quantizer indices' },
          { symbol: 'b_i, y_i', meaning: 'Optimal decision boundaries and conditional centroids of the Lloyd–Max quantizer' },
        ],
        meaning:
          'Connects output entropy $H(Y)$ (governing bit rate under entropy coding) with the classical Lloyd–Max optimality equations.',
      },
    ],
    quickRevisionNotes: [
      'Always draw the 2-stage block diagram: Input -> Scalar Quantizer -> Index -> Entropy Coder (Huffman/Arithmetic).',
      'State both Lloyd–Max conditions (midpoint boundaries + interval centroids) and note the Gish–Pierce result: Uniform Quantization + Entropy Coding beats Lloyd–Max + Entropy Coding at high rates.',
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
        'Instead of quantizing one scalar sample at a time, Vector Quantization (VQ) groups $k$ consecutive samples or image pixels into a $k$-dimensional vector $\\mathbf{X} = (x_1, x_2, \\dots, x_k)$ and replaces the entire vector with the index of the closest matching representative codevector in a shared codebook.',
      purpose:
        'Shannon’s Rate-Distortion Theory proves that coding blocks of samples jointly always outperforms scalar quantization—even when samples are statistically independent—and the performance gains multiply dramatically when samples are correlated.',
      whyInCompression:
        'Vector Quantization is one of the highest-frequency topics in GTU Data Compression exams, appearing in 2023 Q.5(c), 2023 Q.5 OR(b), 2024 Q.5 OR(b), and 2025 Q.4 OR(a).',
      beginnerAnalogy:
        'Scalar quantization buys paint separately along rigid Red, Green, and Blue shelves, wasting combinations that rarely occur in nature. Vector quantization curates a custom palette of the 256 real colors actually found in a room and tags each wall patch with just one palette number.',
    },
    definitions: [
      {
        term: 'Vector Quantization (VQ)',
        definition:
          'Vector Quantization is a lossy compression mapping $Q: \\mathbb{R}^k \\to \\mathcal{C}$ that maps an input $k$-dimensional source vector $\\mathbf{X}$ to the nearest matching codevector $\\mathbf{Y}_i$ inside a finite codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ and transmits only its $\\lceil \\log_2 N \\rceil$-bit index $i$. Decoding requires only a fast table lookup to recover $\\mathbf{Y}_i$.',
        keywords: ['k-dimensional vector', 'codebook', 'codevector', 'nearest neighbor'],
      },
      {
        term: 'Codebook and Codevector',
        definition:
          'In Vector Quantization, a codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\mathbf{Y}_2, \\dots, \\mathbf{Y}_N\\}$ is an agreed lookup table of $N$ representative $k$-dimensional template vectors stored identically at both encoder and decoder. Each entry $\\mathbf{Y}_i \\in \\mathbb{R}^k$ is called a codevector or reproduction vector.',
        keywords: ['lookup table', 'representative vectors', 'shared decoder copy', 'LBG training'],
      },
      {
        term: 'Voronoi Region ($V_i$)',
        definition:
          'A Voronoi region $V_i$ is the $k$-dimensional geometric partition of vector space containing all input vectors $\\mathbf{X}$ that lie closer (in Euclidean distance) to codevector $\\mathbf{Y}_i$ than to any other codevector in the codebook $\\mathcal{C}$. Unlike rigid hyper-rectangular scalar cells, Voronoi cells form flexible convex polygons that pack $k$-dimensional space efficiently.',
        keywords: ['Voronoi cell', 'nearest-neighbor partition', 'convex polytope', 'space filling'],
      },
    ],
    theory: [
      {
        heading: 'Working Principle and Structured VQ Variants',
        paragraphs: [
          'In Vector Quantization, both encoder and decoder share an identical $N$-entry codebook $\\mathcal{C}$ trained offline using a clustering algorithm such as Linde–Buzo–Gray (LBG). The encoder groups incoming samples into $k$-dimensional vectors—for instance, $4 \\times 4$ pixel image blocks ($k = 16$). For each input vector $\\mathbf{X}$, the encoder evaluates squared Euclidean distance $d(\\mathbf{X}, \\mathbf{Y}_i) = \\|\\mathbf{X} - \\mathbf{Y}_i\\|^2$ against codebook entries, selects the closest match $i^*$, and transmits only the $\\log_2 N$-bit index $i^*$. The decoder reads $i^*$ and outputs $\\hat{\\mathbf{X}} = \\mathbf{Y}_{i^*}$ via a single array lookup.',
          'Because searching an unstructured full codebook of size $N$ costs $O(kN)$ distance operations per vector, practical systems also employ structured variants listed in the GTU syllabus: Tree-Structured Vector Quantization (TSVQ) organizes the codebook as a binary search tree so encoding drops from $O(N)$ to $O(\\log N)$ comparisons, while Structured Vector Quantization (such as lattice VQ, gain-shape VQ, or multistage VQ) constrains codebook geometry to cut both memory and search effort.',
        ],
      },
      {
        heading: 'Four Fundamental Advantages of Vector Quantization Over Scalar Quantization',
        paragraphs: [
          'Exam questions consistently ask why Vector Quantization outperforms Scalar Quantization even at the same bit rate per sample. Four core mathematical and architectural advantages explain this superiority:',
        ],
        bullets: [
          '1. Exploits Intra-Vector Correlation (Linear and Non-Linear Dependence): Adjacent pixels or consecutive speech samples are heavily correlated and cluster tightly in $k$-D space. Scalar quantization wastes many grid cells in empty off-diagonal corners, whereas VQ places codevectors strictly inside the high-density data cluster.',
          '2. Space-Filling Advantage (Better Cell Geometry): Even if source samples are completely independent, repeating a 1-D scalar quantizer across $k$ dimensions can form only rigid hyper-rectangular boxes. VQ forms flexible polygonal Voronoi cells (closer to optimal spheres/hexagons), reducing average squared distance from the cell center for a given volume.',
          '3. Achieves Fractional Bit Rates Naturally: Fixed-rate scalar quantization requires at least $1$ bit per sample ($M \\ge 2$). In VQ, choosing vector dimension $k = 16$ and codebook size $N = 256$ ($8$-bit index) immediately yields $R = 8 / 16 = 0.5$ bits per sample—easily achieving sub-1-bit compression.',
          '4. Ultra-Fast Table-Lookup Decoding: While VQ encoding requires searching the codebook, decoding is simply an $O(1)$ memory fetch `Codebook[index]`, making VQ ideal for asymmetric broadcast, embedded playback, and low-power receivers.',
        ],
        table: {
          headers: ['Feature', 'Scalar Quantization (SQ)', 'Vector Quantization (VQ)'],
          rows: [
            ['Quantization Unit', 'Single scalar value $x \\in \\mathbb{R}$', '$k$-dimensional vector $\\mathbf{X} \\in \\mathbb{R}^k$'],
            ['Cell Geometry', '1-D intervals (forms rigid $k$-D rectangles)', 'Flexible $k$-D Voronoi convex polygons'],
            ['Correlation Exploitation', 'None (quantizes each sample separately)', 'Captures linear & non-linear intra-vector dependence'],
            ['Minimum Fixed Bit Rate', '$\\ge 1$ bit/sample ($M \\ge 2$)', 'Fractional rates $(\\log_2 N)/k < 1$ bit/sample possible'],
            ['Encoder Complexity', 'Low ($O(\\log M)$ comparisons)', 'Higher ($O(kN)$ search + offline codebook training)'],
            ['Decoder Complexity', 'Fast table lookup', 'Ultra-fast $O(1)$ array lookup `Codebook[index]`'],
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
          { symbol: 'k', meaning: 'Vector dimension (number of samples grouped per vector)' },
          { symbol: 'R', meaning: 'Bit rate in bits per source sample' },
          { symbol: 'd(\\mathbf{X}, \\mathbf{Y}_i)', meaning: 'Squared Euclidean distance between input vector $\\mathbf{X}$ and codevector $\\mathbf{Y}_i$' },
        ],
        meaning:
          'Determines the achieved bit rate per sample and the distortion criterion minimized during encoding.',
      },
    ],
    algorithm: {
      name: 'Vector Quantization Encoding & Decoding Procedure',
      input: 'Source samples partitioned into $k$-D vectors $\\mathbf{X}$, shared trained codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$.',
      output: '$\\lceil \\log_2 N \\rceil$-bit codebook indices (Encoder) and reconstructed vectors $\\hat{\\mathbf{X}}$ (Decoder).',
      steps: [
        { text: 'Codebook Design (Offline): Run a clustering algorithm such as Linde–Buzo–Gray (LBG) on representative training vectors to construct the $N$-entry codebook $\\mathcal{C}$, and store identical copies at encoder and decoder.', examImportant: true },
        { text: 'Vector Formation: Group consecutive source samples (for example, $4 \\times 4$ pixel blocks) into $k$-dimensional input vectors $\\mathbf{X}$.', examImportant: true },
        { text: 'Nearest-Neighbor Search (Encoder): Compute Euclidean squared distortion $d(\\mathbf{X}, \\mathbf{Y}_i)$ for all $\\mathbf{Y}_i \\in \\mathcal{C}$ and select index $i^* = \\arg\\min_i d(\\mathbf{X}, \\mathbf{Y}_i)$.', examImportant: true },
        { text: 'Transmission: Output the $\\lceil \\log_2 N \\rceil$-bit binary index $i^*$ instead of the $k$ raw samples.', examImportant: true },
        { text: 'Table Lookup (Decoder): Receive index $i^*$ and output the stored template vector $\\hat{\\mathbf{X}} = \\mathcal{C}[i^*]$ directly.', examImportant: true },
      ],
      workedExample: {
        title: 'Image Block Vector Quantization Bit-Rate Calculation',
        steps: [
          'Partition an $8$-bit grayscale image into $4 \\times 4$ non-overlapping pixel blocks, giving vector dimension $k = 16$.',
          'Train a codebook containing $N = 256$ representative $4 \\times 4$ patch templates (requiring $\\log_2 256 = 8$ bits per index).',
          'Compute compressed bit rate: $R = \\frac{\\log_2 256}{16} = \\frac{8}{16} = 0.5$ bits per pixel.',
        ],
        result: 'Compresses an $8\\text{ bpp}$ image down to $0.5\\text{ bpp}$ ($CR = 16:1$) with instant $O(1)$ table-lookup decoding.',
      },
    },
    quickRevisionNotes: [
      'Draw the 2-D scatter diagram contrasting Scalar rectangular grids against VQ clusters along the diagonal.',
      'Memorize all four advantages: Correlation exploitation, Space-filling Voronoi geometry, Fractional bit rates, and $O(1)$ lookup decoding.',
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
        'The Linde–Buzo–Gray (LBG) algorithm, published in 1980 and also known as the Generalized Lloyd Algorithm (GLA), is an iterative clustering procedure that designs an optimal Vector Quantization codebook directly from a representative training dataset.',
      purpose:
        'In real multimedia data, analytical probability density functions $f_{\\mathbf{X}}(\\mathbf{x})$ are unknown. LBG generalizes the 1-D Lloyd–Max optimality conditions into $k$-dimensional vector space using empirical training vectors.',
      whyInCompression:
        'Tested in GTU Winter 2023 Q.5 OR(c) (7 marks) and Winter 2025 Q.5 OR(b) (4 marks, printed with typo `(LBZ)`). Examiners expect the Nearest-Neighbor and Centroid conditions, the Codebook Splitting strategy, iterative distortion convergence, and a numerical example.',
      beginnerAnalogy:
        'Imagine opening $N$ pizza delivery hubs across a city: you place initial hubs, assign every house to its closest hub, move each hub to the exact geographic center of its assigned houses, and repeat until no hub moves any further.',
    },
    definitions: [
      {
        term: 'Linde–Buzo–Gray (LBG) Algorithm',
        definition:
          'The Linde–Buzo–Gray (LBG) algorithm is an iterative training-set clustering algorithm for designing a Vector Quantization codebook. Starting from an initial codebook (often grown via splitting), it alternates between assigning training vectors to their nearest-neighbor Voronoi regions and updating each codevector to the centroid of its assigned region until relative distortion improvement falls below a threshold $\\varepsilon$.',
        keywords: ['iterative clustering', 'nearest neighbor', 'centroid update', 'convergence threshold'],
      },
      {
        term: 'Codebook Splitting (LBG Initialization)',
        definition:
          'Codebook splitting is a systematic initialization method for the LBG algorithm that avoids empty or poorly placed clusters. Beginning with a single codevector ($N = 1$) equal to the global average of all training vectors, each codevector $\\mathbf{Y}_i$ is split into two perturbed copies $\\mathbf{Y}_i(1 + \\epsilon)$ and $\\mathbf{Y}_i(1 - \\epsilon)$, doubling the codebook size ($1 \\to 2 \\to 4 \\to \\dots \\to N$) with full LBG convergence executed at each stage.',
        keywords: ['global centroid', 'perturbation epsilon', 'doubling 1->2->4', 'empty cell prevention'],
      },
    ],
    theory: [
      {
        heading: 'Two Necessary Optimality Conditions of LBG',
        paragraphs: [
          'For a codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$ and partition regions $\\{V_1, \\dots, V_N\\}$ to minimize average squared distortion across a training set $T = \\{\\mathbf{X}_1, \\dots, \\mathbf{X}_M\\}$, two conditions must hold simultaneously—exactly generalizing the 1-D Lloyd–Max conditions into $k$-dimensional space.',
        ],
        bullets: [
          '1. Nearest-Neighbor Condition (Partition Rule): Given fixed codevectors, every training vector $\\mathbf{X}_m$ must be assigned to the Voronoi region $V_i$ of its closest codevector: $\\mathbf{X}_m \\in V_i \\iff \\|\\mathbf{X}_m - \\mathbf{Y}_i\\|^2 \\le \\|\\mathbf{X}_m - \\mathbf{Y}_j\\|^2$ for all $j$.',
          '2. Centroid Condition (Update Rule): Given fixed region assignments, the optimal reconstruction vector minimizing MSE inside $V_i$ is the arithmetic mean (centroid) of all training vectors belonging to $V_i$: $\\mathbf{Y}_i^{\\text{new}} = \\frac{1}{|V_i|} \\sum_{\\mathbf{X} \\in V_i} \\mathbf{X}$.',
        ],
      },
      {
        heading: 'Why LBG Uses Codebook Splitting and Monotonic Convergence',
        paragraphs: [
          'Picking $N$ initial codevectors randomly can place some vectors in empty regions of space where zero training points fall, creating useless "dead" codevectors. LBG solves this cleanly through splitting initialization. Starting from a single vector $\\mathbf{Y}_1$ equal to the global centroid of the training set, splitting replaces each codevector $\\mathbf{Y}_i$ with two slightly offset neighbors $\\mathbf{Y}_i(1 + \\epsilon)$ and $\\mathbf{Y}_i(1 - \\epsilon)$ using a small perturbation parameter $\\epsilon$ (e.g., $0.01$ or $0.1$).',
          'After doubling the codebook size, LBG alternates between the Nearest-Neighbor assignment step and the Centroid update step. Because both steps can only decrease or preserve total squared distortion $D^{(t)}$, the distortion sequence is monotonically non-increasing and guaranteed to converge once relative change $(D^{(t-1)} - D^{(t)}) / D^{(t)} < \\varepsilon$. Splitting and refining repeat until the desired codebook size $N = 2^b$ is reached.',
        ],
      },
    ],
    formulas: [
      {
        name: 'LBG Centroid Update & Relative Distortion Stopping Criterion',
        latex: '\\mathbf{Y}_i^{(t+1)} = \\frac{1}{|V_i^{(t)}|} \\sum_{\\mathbf{X} \\in V_i^{(t)}} \\mathbf{X}, \\qquad \\frac{D^{(t-1)} - D^{(t)}}{D^{(t)}} < \\varepsilon',
        variables: [
          { symbol: 'V_i^{(t)}', meaning: 'Set of training vectors assigned to cluster $i$ at iteration $t$' },
          { symbol: 'D^{(t)}', meaning: 'Average squared distortion across the training set at iteration $t$' },
          { symbol: '\\varepsilon', meaning: 'Small convergence tolerance threshold (e.g., $0.001$)' },
        ],
        meaning:
          'Guarantees monotonic reduction of average distortion at every iteration until codebook convergence.',
      },
    ],
    algorithm: {
      name: 'Linde–Buzo–Gray (LBG) Codebook Design Algorithm with Splitting',
      input: 'Training set $T = \\{\\mathbf{X}_1, \\dots, \\mathbf{X}_M\\}$ of $k$-D vectors, target codebook size $N = 2^b$, split factor $\\epsilon$, stopping tolerance $\\varepsilon$.',
      output: 'Trained $N$-vector codebook $\\mathcal{C} = \\{\\mathbf{Y}_1, \\dots, \\mathbf{Y}_N\\}$.',
      steps: [
        { text: 'Initialize ($N_{\\text{cur}} = 1$): Compute the global centroid $\\mathbf{Y}_1 = \\frac{1}{M} \\sum_{m=1}^M \\mathbf{X}_m$ across all training vectors.', examImportant: true },
        { text: 'Split: Double the codebook size by replacing every current codevector $\\mathbf{Y}_i$ with two perturbed vectors $\\mathbf{Y}_i(1 - \\epsilon)$ and $\\mathbf{Y}_i(1 + \\epsilon)$, setting $t = 0$ and $D^{(-1)} = \\infty$.', examImportant: true },
        { text: 'Voronoi Partition (Nearest-Neighbor): Assign each training vector $\\mathbf{X}_m$ to the cluster $V_i^{(t)}$ whose codevector $\\mathbf{Y}_i^{(t)}$ minimizes Euclidean squared distance $\\|\\mathbf{X}_m - \\mathbf{Y}_i^{(t)}\\|^2$.', examImportant: true },
        { text: 'Compute Distortion: Calculate average distortion $D^{(t)} = \\frac{1}{M k} \\sum_{m=1}^M \\|\\mathbf{X}_m - Q(\\mathbf{X}_m)\\|^2$.', examImportant: true },
        { text: 'Convergence Test & Centroid Update: If $(D^{(t-1)} - D^{(t)}) / D^{(t)} \\ge \\varepsilon$, update each codevector $\\mathbf{Y}_i^{(t+1)}$ to the centroid of $V_i^{(t)}$, increment $t$, and repeat from Step 3.', examImportant: true },
        { text: 'Check Target Size: If $N_{\\text{cur}} < N$, return to Step 2 to split again; otherwise output the final converged codebook $\\mathcal{C}$.', examImportant: true },
      ],
      workedExample: {
        title: 'LBG Splitting & Clustering on 2D Points {(1,1), (1,2), (5,4), (6,5)} for N = 2',
        steps: [
          'Step 1 ($N_{\\text{cur}}=1$): Global centroid $\\mathbf{Y}_0 = \\frac{1}{4}(1+1+5+6,\\ 1+2+4+5) = (3.25, 3.0)$.',
          'Step 2 (Split with $\\epsilon = 0.1$): $\\mathbf{Y}_1 = 0.9 \\times (3.25, 3.0) = (2.925, 2.7)$ and $\\mathbf{Y}_2 = 1.1 \\times (3.25, 3.0) = (3.575, 3.3)$.',
          'Step 3 (Nearest-Neighbor Assignment): Points $(1,1)$ and $(1,2)$ are closer to $\\mathbf{Y}_1$ (assigned to $V_1$); points $(5,4)$ and $(6,5)$ are closer to $\\mathbf{Y}_2$ (assigned to $V_2$). Initial average per-component distortion $D^{(0)} = 2.7603$.',
          'Step 4 (Centroid Update): $\\mathbf{Y}_1^{\\text{new}} = \\frac{(1,1)+(1,2)}{2} = (1.0, 1.5)$ and $\\mathbf{Y}_2^{\\text{new}} = \\frac{(5,4)+(6,5)}{2} = (5.5, 4.5)$, dropping distortion sharply to $D^{(1)} = 0.1875$.',
          'Step 5 (Next Iteration): Reassigning points yields identical clusters $V_1, V_2$, so $D^{(2)} = 0.1875$ ($\\Delta D = 0 < \\varepsilon$) and the algorithm converges.',
        ],
        result: 'Optimal 2-vector codebook: $\\mathcal{C} = \\{(1.0, 1.5),\\ (5.5, 4.5)\\}$.',
      },
    },
    quickRevisionNotes: [
      'Note that GTU Winter 2025 Q.5 OR(b) accidentally prints "(LBZ)"—it refers to the Linde–Buzo–Gray (LBG) algorithm.',
      'For 7-mark answers, always include: (1) Nearest-Neighbor + Centroid conditions, (2) Codebook Splitting ($\\mathbf{Y}_i(1 \\pm \\epsilon)$), (3) Iterative algorithm steps, and (4) a worked numeric example.',
    ],
  },
];
