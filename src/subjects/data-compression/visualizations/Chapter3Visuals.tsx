import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

// =========================================================
// 3.1 Digram Coding + Static vs Adaptive Dictionary Visual
// =========================================================
export const VisDigramDictionary: React.FC = () => {
  const [input, setInput] = useState('abracadabra');
  const dict: Record<string, string> = {
    a: '000',
    b: '001',
    c: '010',
    d: '011',
    r: '100',
    ab: '101',
    ac: '110',
    ad: '111',
  };

  const tokens = useMemo(() => {
    const clean = input.toLowerCase().replace(/[^abcdr]/g, '') || 'abracadabra';
    const out: { chunk: string; code: string; isDigram: boolean }[] = [];
    let i = 0;
    while (i < clean.length) {
      const pair = clean.slice(i, i + 2);
      if (pair.length === 2 && dict[pair]) {
        out.push({ chunk: pair, code: dict[pair], isDigram: true });
        i += 2;
      } else {
        out.push({ chunk: clean[i], code: dict[clean[i]], isDigram: false });
        i += 1;
      }
    }
    return { clean, out };
  }, [input]);

  const uncodedBits = tokens.clean.length * 3;
  const codedBits = tokens.out.length * 3;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Static 3-Bit Dictionary: {'{000:a, 001:b, 010:c, 011:d, 100:r, 101:ab, 110:ac, 111:ad}'}
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Letters a,b,c,d,r..."
          className="w-48 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
        />
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
        {tokens.out.map((t, i) => (
          <div
            key={i}
            className={`rounded-md border px-2.5 py-1.5 text-center font-mono text-xs ${
              t.isDigram
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <div className="font-bold">"{t.chunk}"</div>
            <div className="text-[10px] opacity-80">{t.code}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
        <span>Uncoded (3 bits/char): <strong className="font-mono">{uncodedBits} bits</strong></span>
        <span>Digram Coded: <strong className="font-mono text-emerald-700 dark:text-emerald-300">{codedBits} bits</strong></span>
        <span>Savings: <strong className="font-mono">{(((uncodedBits - codedBits) / uncodedBits) * 100).toFixed(1)}%</strong></span>
      </div>
    </div>
  );
};

// =========================================================
// 3.2 LZ77 Sliding Window Stepper
// =========================================================
interface Lz77Step {
  pos: number;
  search: string;
  lookahead: string;
  offset: number;
  length: number;
  nextChar: string;
}

function runLz77(text: string, searchSize: number, lookSize: number): Lz77Step[] {
  const steps: Lz77Step[] = [];
  let pos = 0;
  while (pos < text.length) {
    const startSearch = Math.max(0, pos - searchSize);
    const search = text.slice(startSearch, pos);
    const lookahead = text.slice(pos, pos + lookSize);
    let bestLen = 0;
    let bestOffset = 0;
    // Allow overlap up to lookSize - 1 so nextChar remains when possible
    const maxMatch = Math.max(0, lookahead.length - 1);
    for (let o = 1; o <= search.length; o++) {
      let l = 0;
      while (l < maxMatch && text[pos - o + l] === text[pos + l]) {
        l++;
      }
      if (l > bestLen) {
        bestLen = l;
        bestOffset = o;
      }
    }
    const nextChar = pos + bestLen < text.length ? text[pos + bestLen] : 'EOF';
    steps.push({ pos, search, lookahead, offset: bestOffset, length: bestLen, nextChar });
    pos += bestLen + 1;
  }
  return steps;
}

export const VisLz77: React.FC = () => {
  const [text, setText] = useState('abracadabra');
  const [searchSize, setSearchSize] = useState(7);
  const [lookSize, setLookSize] = useState(5);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => runLz77(text || 'abracadabra', searchSize, lookSize), [text, searchSize, lookSize]);
  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const cur = steps[safeIdx];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setText('abracadabra'); setSearchSize(7); setLookSize(5); setStepIdx(0); }}
            className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
          >
            Preset: abracadabra
          </button>
          <button
            type="button"
            onClick={() => { setText('ababcbabab'); setSearchSize(6); setLookSize(4); setStepIdx(0); }}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            Preset: ababcbabab
          </button>
          <button
            type="button"
            onClick={() => { setText('cabracadabrarrarrad'); setSearchSize(7); setLookSize(6); setStepIdx(0); }}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            Sayood Overlap Demo
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button type="button" disabled={safeIdx === 0} onClick={() => setStepIdx((i) => i - 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs font-semibold">Step {safeIdx + 1}/{steps.length}</span>
          <button type="button" disabled={safeIdx >= steps.length - 1} onClick={() => setStepIdx((i) => i + 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setStepIdx(0)} className="rounded border border-slate-200 p-1 text-slate-500 dark:border-slate-700">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div>
          <label className="block text-slate-500 mb-1">Input String</label>
          <input value={text} onChange={(e) => { setText(e.target.value); setStepIdx(0); }} className="w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono dark:border-slate-700 dark:bg-slate-800" />
        </div>
        <div>
          <label className="block text-slate-500 mb-1">Search Buffer S = {searchSize}</label>
          <input type="range" min={3} max={12} value={searchSize} onChange={(e) => { setSearchSize(Number(e.target.value)); setStepIdx(0); }} className="w-full" />
        </div>
        <div>
          <label className="block text-slate-500 mb-1">Lookahead Buffer L = {lookSize}</label>
          <input type="range" min={3} max={8} value={lookSize} onChange={(e) => { setLookSize(Number(e.target.value)); setStepIdx(0); }} className="w-full" />
        </div>
      </div>

      {cur && (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="flex flex-wrap items-center gap-1 font-mono text-sm">
            {text.split('').map((ch, i) => {
              const inSearch = i >= cur.pos - searchSize && i < cur.pos;
              const isMatchSrc = cur.offset > 0 && i >= cur.pos - cur.offset && i < cur.pos - cur.offset + cur.length;
              const inLook = i >= cur.pos && i < cur.pos + lookSize;
              const isMatchedDest = cur.length > 0 && i >= cur.pos && i < cur.pos + cur.length;
              return (
                <span
                  key={i}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded border text-xs font-bold ${
                    isMatchSrc
                      ? 'border-indigo-500 bg-indigo-100 text-indigo-900 ring-1 ring-indigo-400'
                      : isMatchedDest
                      ? 'border-emerald-500 bg-emerald-100 text-emerald-900 ring-1 ring-emerald-400'
                      : inSearch
                      ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                      : inLook
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-800'
                  }`}
                >
                  {ch}
                </span>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <span className="text-indigo-700 dark:text-indigo-300">■ Search Buffer ({cur.search || 'empty'})</span>
            <span className="text-emerald-700 dark:text-emerald-300">■ Lookahead Buffer ({cur.lookahead})</span>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
              Emitted Triple: ⟨{cur.offset}, {cur.length}, {cur.nextChar}⟩
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {steps.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStepIdx(i)}
            className={`rounded-md border px-2 py-1 font-mono text-xs transition ${
              i === safeIdx
                ? 'border-blue-500 bg-blue-600 text-white font-bold'
                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            ⟨{s.offset},{s.length},{s.nextChar}⟩
          </button>
        ))}
      </div>
    </div>
  );
};

// =========================================================
// 3.3 LZ78 & LZW Step-by-Step Encoder/Decoder
// =========================================================
interface DictTraceStep {
  step: number;
  cursorText: string;
  output: string;
  addedKey: string;
  addedVal: string;
}

function buildLz78Trace(str: string): DictTraceStep[] {
  const inv = new Map<string, number>();
  let nxt = 1;
  let i = 0;
  let step = 1;
  const out: DictTraceStep[] = [];
  while (i < str.length) {
    let w = '';
    let idx = 0;
    while (i < str.length && inv.has(w + str[i])) {
      w += str[i];
      idx = inv.get(w)!;
      i++;
    }
    if (i < str.length) {
      const ch = str[i++];
      const entry = w + ch;
      inv.set(entry, nxt);
      out.push({
        step: step++,
        cursorText: `w="${w}", next='${ch}'`,
        output: `(${idx}, ${ch})`,
        addedKey: String(nxt),
        addedVal: entry,
      });
      nxt++;
    } else {
      out.push({
        step: step++,
        cursorText: `w="${w}" (EOF)`,
        output: `(${idx}, EOF)`,
        addedKey: '—',
        addedVal: '—',
      });
    }
  }
  return out;
}

function buildLzwEncodeWabba(): DictTraceStep[] {
  const seq = 'wabba␢wabba␢wabba␢wabba␢woo␢woo␢woo';
  const dict = new Map<string, number>([
    ['␢', 1],
    ['a', 2],
    ['b', 3],
    ['o', 4],
    ['w', 5],
  ]);
  let nxt = 6;
  let w = '';
  let step = 1;
  const out: DictTraceStep[] = [];
  for (const ch of seq) {
    const wc = w + ch;
    if (dict.has(wc)) {
      w = wc;
    } else {
      const code = dict.get(w)!;
      dict.set(wc, nxt);
      out.push({
        step: step++,
        cursorText: `w="${w}", c="${ch}"`,
        output: `${code} (${w})`,
        addedKey: String(nxt),
        addedVal: wc,
      });
      nxt++;
      w = ch;
    }
  }
  if (w) {
    out.push({
      step: step++,
      cursorText: `w="${w}" (EOF)`,
      output: `${dict.get(w)} (${w})`,
      addedKey: '—',
      addedVal: '—',
    });
  }
  return out;
}

function buildLzwDecode2024(): DictTraceStep[] {
  const codes = [6, 3, 4, 5, 2, 3, 1, 6, 2, 9, 11, 16, 12, 14, 4, 20, 10, 8, 23, 13];
  const dict = new Map<number, string>([
    [1, 'a'],
    [2, '$'],
    [3, 'h'],
    [4, 'i'],
    [5, 's'],
    [6, 't'],
  ]);
  let nxt = 7;
  let prev = dict.get(codes[0])!;
  const out: DictTraceStep[] = [
    {
      step: 1,
      cursorText: `Code ${codes[0]}`,
      output: `"${prev}"`,
      addedKey: '—',
      addedVal: '(init prev)',
    },
  ];
  for (let i = 1; i < codes.length; i++) {
    const k = codes[i];
    const entry = dict.has(k) ? dict.get(k)! : prev + prev[0];
    const added = prev + entry[0];
    dict.set(nxt, added);
    out.push({
      step: i + 1,
      cursorText: `Code ${k}`,
      output: `"${entry}"`,
      addedKey: String(nxt),
      addedVal: added,
    });
    nxt++;
    prev = entry;
  }
  return out;
}

export const VisLz78Lzw: React.FC = () => {
  const [mode, setMode] = useState<'lz78-2024' | 'lzw-2023' | 'lzw-2024-dec'>('lz78-2024');
  const [stepIdx, setStepIdx] = useState(0);

  const trace = useMemo(() => {
    if (mode === 'lz78-2024') return buildLz78Trace('SATATASACITASA');
    if (mode === 'lzw-2023') return buildLzwEncodeWabba();
    return buildLzwDecode2024();
  }, [mode]);

  const safeIdx = Math.min(stepIdx, trace.length - 1);
  const active = trace[safeIdx];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setMode('lz78-2024'); setStepIdx(0); }}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${mode === 'lz78-2024' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            LZ78: SATATASACITASA (2024)
          </button>
          <button
            type="button"
            onClick={() => { setMode('lzw-2023'); setStepIdx(0); }}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${mode === 'lzw-2023' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            LZW Encode: wabba␢... (2023)
          </button>
          <button
            type="button"
            onClick={() => { setMode('lzw-2024-dec'); setStepIdx(0); }}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${mode === 'lzw-2024-dec' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            LZW Decode: 6 3 4 5... (2024)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button type="button" disabled={safeIdx === 0} onClick={() => setStepIdx((i) => i - 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs font-semibold">Step {safeIdx + 1}/{trace.length}</span>
          <button type="button" disabled={safeIdx >= trace.length - 1} onClick={() => setStepIdx((i) => i + 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {active && (
        <div className="grid gap-2 sm:grid-cols-3 text-xs">
          <div className="rounded-lg bg-slate-100 p-2.5 font-mono dark:bg-slate-800">
            <span className="text-slate-500 block text-[11px]">State</span>
            <strong>{active.cursorText}</strong>
          </div>
          <div className="rounded-lg bg-blue-50 p-2.5 font-mono dark:bg-blue-950/40">
            <span className="text-blue-700 dark:text-blue-300 block text-[11px]">Emitted Output</span>
            <strong className="text-blue-900 dark:text-blue-100">{active.output}</strong>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 font-mono dark:bg-emerald-950/40">
            <span className="text-emerald-700 dark:text-emerald-300 block text-[11px]">Dictionary Update</span>
            <strong className="text-emerald-900 dark:text-emerald-100">
              {active.addedKey !== '—' ? `[${active.addedKey}] ← "${active.addedVal}"` : 'No addition'}
            </strong>
          </div>
        </div>
      )}

      <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800">
            <tr>
              <th className="px-2.5 py-1.5">Step</th>
              <th className="px-2.5 py-1.5">Input / Match</th>
              <th className="px-2.5 py-1.5">Output</th>
              <th className="px-2.5 py-1.5">New Dict Entry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800">
            {trace.slice(0, safeIdx + 1).map((row, idx) => (
              <tr
                key={row.step}
                onClick={() => setStepIdx(idx)}
                className={`cursor-pointer ${idx === safeIdx ? 'bg-blue-50/80 font-bold dark:bg-blue-950/40' : ''}`}
              >
                <td className="px-2.5 py-1">{row.step}</td>
                <td className="px-2.5 py-1">{row.cursorText}</td>
                <td className="px-2.5 py-1 text-blue-700 dark:text-blue-300">{row.output}</td>
                <td className="px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                  {row.addedKey !== '—' ? `${row.addedKey}: ${row.addedVal}` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// =========================================================
// 3.4 Dictionary & Image Applications Format Map
// =========================================================
export const VisDictApps: React.FC = () => {
  const cards = [
    { name: 'GIF / TIFF', engine: 'LZW Dictionary', domain: 'Lossless Indexed Images & Scans' },
    { name: 'ZIP / gzip / PNG', engine: 'DEFLATE (LZ77 + Huffman)', domain: 'Archives, Web & Raster Graphics' },
    { name: 'PDF / HTTP Brotli', engine: 'LZ77 + Static/Dynamic Dict', domain: 'Documents & Web Delivery' },
    { name: 'Medical DICOM / Space', engine: 'JPEG-LS / CALIC / Rice', domain: 'Zero-Loss Diagnostics & Telemetry' },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      {cards.map((c) => (
        <div key={c.name} className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{c.name}</div>
          <div className="mt-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">{c.engine}</div>
          <div className="mt-1 text-xs text-slate-500">{c.domain}</div>
        </div>
      ))}
    </div>
  );
};
