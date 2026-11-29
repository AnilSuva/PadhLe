import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// =========================================================
// 4.1 PPM Context Order, Escape & Exclusion Stepper
// =========================================================
export const VisPpm: React.FC = () => {
  const [target, setTarget] = useState<'t' | 'a' | 'z'>('a');
  const [useExclusion, setUseExclusion] = useState(true);

  const ord2 = { ctx: 'he', counts: [{ sym: 'r', c: 2 }, { sym: 'n', c: 1 }], esc: 2 };
  const ord1 = { ctx: 'e', counts: [{ sym: 'r', c: 2 }, { sym: 's', c: 1 }, { sym: 'a', c: 1 }], esc: 3 };
  const ord0 = { ctx: '∅', counts: [{ sym: 't', c: 3 }, { sym: 'r', c: 2 }, { sym: 'a', c: 1 }, { sym: 'e', c: 2 }, { sym: 's', c: 1 }], esc: 5 };

  const excluded1 = useExclusion ? new Set(['r', 'n']) : new Set<string>();
  const excluded0 = useExclusion ? new Set(['r', 'n', 's', 'a']) : new Set<string>();

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">Context `"..he"`, Encode next symbol:</span>
          {(['a', 't', 'z'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setTarget(s)}
              className={`rounded-md px-2.5 py-1 font-mono font-bold ${target === s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
            >
              '{s}'
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setUseExclusion((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${useExclusion ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200' : 'border-slate-300 bg-slate-100 text-slate-700'}`}
        >
          Exclusion Principle: {useExclusion ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="grid gap-2.5 md:grid-cols-4 text-xs">
        {/* Order 2 */}
        <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-2.5 dark:border-blue-900 dark:bg-blue-950/30">
          <div className="font-bold text-blue-900 dark:text-blue-200">Order 2 ("{ord2.ctx}")</div>
          <div className="mt-1 space-y-0.5 font-mono">
            {ord2.counts.map((x) => (
              <div key={x.sym}>{x.sym}: {x.c}/5</div>
            ))}
            <div className="font-bold text-amber-700">Esc: {ord2.esc}/5 → Miss!</div>
          </div>
        </div>

        {/* Order 1 */}
        <div className={`rounded-lg border p-2.5 ${target === 'a' ? 'border-emerald-400 bg-emerald-50/70 ring-1 ring-emerald-400 dark:bg-emerald-950/30' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'}`}>
          <div className="font-bold">Order 1 ("{ord1.ctx}")</div>
          <div className="mt-1 space-y-0.5 font-mono">
            {ord1.counts.map((x) => {
              const ex = excluded1.has(x.sym);
              return (
                <div key={x.sym} className={ex ? 'line-through opacity-40' : x.sym === target ? 'font-bold text-emerald-700' : ''}>
                  {x.sym}: {ex ? 'excluded' : x.c}
                </div>
              );
            })}
            <div className="text-amber-700">
              {target === 'a'
                ? `HIT 'a' = 1/${useExclusion ? 5 : 7} (↑ prob!)`
                : `Esc → Drop to Order 0`}
            </div>
          </div>
        </div>

        {/* Order 0 */}
        <div className={`rounded-lg border p-2.5 ${target === 't' ? 'border-emerald-400 bg-emerald-50/70 ring-1 ring-emerald-400 dark:bg-emerald-950/30' : target === 'a' ? 'opacity-45 border-slate-200' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50'}`}>
          <div className="font-bold">Order 0 (Global)</div>
          <div className="mt-1 space-y-0.5 font-mono">
            {ord0.counts.map((x) => {
              const ex = excluded0.has(x.sym);
              return (
                <div key={x.sym} className={ex ? 'line-through opacity-40' : x.sym === target ? 'font-bold text-emerald-700' : ''}>
                  {x.sym}: {ex ? 'excluded' : x.c}
                </div>
              );
            })}
            <div className="text-amber-700">
              {target === 't'
                ? `HIT 't' = 3/${useExclusion ? 10 : 14}`
                : target === 'z'
                ? 'Esc → Drop to Order -1'
                : 'Not needed'}
            </div>
          </div>
        </div>

        {/* Order -1 */}
        <div className={`rounded-lg border p-2.5 ${target === 'z' ? 'border-emerald-400 bg-emerald-50/70 ring-1 ring-emerald-400 dark:bg-emerald-950/30' : 'opacity-45 border-slate-200 dark:border-slate-800'}`}>
          <div className="font-bold">Order -1 (Uniform)</div>
          <div className="mt-1 font-mono">
            {target === 'z' ? `HIT 'z' = 1/${useExclusion ? 21 : 26}` : 'Fallback only if never seen'}
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 4.2 Burrows-Wheeler Transform Matrix & Inverse Stepper
// =========================================================
export const VisBwt: React.FC = () => {
  const [word, setWord] = useState('BANANA');

  const bwtData = useMemo(() => {
    const s = (word.trim() || 'BANANA').slice(0, 10);
    const n = s.length;
    const rotations = Array.from({ length: n }, (_, i) => ({
      origIdx: i,
      row: s.slice(i) + s.slice(0, i),
    }));
    const sorted = [...rotations].sort((a, b) => (a.row < b.row ? -1 : a.row > b.row ? 1 : 0));
    const primaryIndex = sorted.findIndex((r) => r.origIdx === 0);
    const F = sorted.map((r) => r.row[0]).join('');
    const L = sorted.map((r) => r.row[n - 1]).join('');
    return { s, n, rotations, sorted, primaryIndex, F, L };
  }, [word]);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {['BANANA', 'ABRACADABRA', 'MISSISSIPPI'].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWord(w.slice(0, 10))}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold ${word === w.slice(0, 10) ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
            >
              {w.slice(0, 10)}
            </button>
          ))}
        </div>
        <input
          value={word}
          maxLength={10}
          onChange={(e) => setWord(e.target.value.toUpperCase())}
          className="w-36 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-2.5 dark:border-slate-800">
          <div className="mb-1 text-xs font-semibold text-slate-500">1. Cyclic Rotations (Unsorted)</div>
          <div className="space-y-0.5 font-mono text-xs">
            {bwtData.rotations.map((r) => (
              <div key={r.origIdx} className="flex gap-2">
                <span className="text-slate-400 w-4">{r.origIdx}:</span>
                <span>{r.row}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 p-2.5 dark:border-slate-800">
          <div className="mb-1 text-xs font-semibold text-slate-500">2. Lexicographically Sorted (F ... L)</div>
          <div className="space-y-0.5 font-mono text-xs">
            {bwtData.sorted.map((r, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 rounded px-1 ${
                  idx === bwtData.primaryIndex ? 'bg-amber-50 font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200' : ''
                }`}
              >
                <span className="text-slate-400 w-4">{idx}:</span>
                <span>
                  <span className="text-blue-600 font-bold">{r.row[0]}</span>
                  {r.row.slice(1, -1)}
                  <span className="rounded bg-emerald-100 px-1 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {r.row[r.row.length - 1]}
                  </span>
                </span>
                {idx === bwtData.primaryIndex && <span className="text-[10px] text-amber-700">← I={idx}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-emerald-50 px-3 py-2 font-mono text-xs text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
        <strong>BWT Output:</strong> L = "{bwtData.L}", Primary Index I = {bwtData.primaryIndex} (0-based)
      </div>
    </div>
  );
};

// =========================================================
// 4.3 Move-to-Front Animator
// =========================================================
export const VisMtf: React.FC = () => {
  const [str, setStr] = useState('NNBAAA');
  const [stepIdx, setStepIdx] = useState(0);

  const trace = useMemo(() => {
    const clean = str || 'NNBAAA';
    const initial = Array.from(new Set(clean.split(''))).sort();
    const list = [...initial];
    const steps: { ch: string; idx: number; before: string[]; after: string[] }[] = [];
    for (const ch of clean) {
      const before = [...list];
      const idx = list.indexOf(ch);
      list.splice(idx, 1);
      list.unshift(ch);
      steps.push({ ch, idx, before, after: [...list] });
    }
    return { initial, steps };
  }, [str]);

  const safeIdx = Math.min(stepIdx, trace.steps.length - 1);
  const cur = trace.steps[safeIdx];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {['NNBAAA', 'bananaaa'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => { setStr(preset); setStepIdx(0); }}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold ${str === preset ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
            >
              {preset}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" disabled={safeIdx === 0} onClick={() => setStepIdx((i) => i - 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs font-semibold">Step {safeIdx + 1}/{trace.steps.length}</span>
          <button type="button" disabled={safeIdx >= trace.steps.length - 1} onClick={() => setStepIdx((i) => i + 1)} className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <input
        value={str}
        maxLength={14}
        onChange={(e) => { setStr(e.target.value); setStepIdx(0); }}
        className="w-48 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
      />

      {cur && (
        <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
          <div className="rounded-lg bg-slate-100 p-2.5 dark:bg-slate-800">
            <div className="text-slate-500">Before ('{cur.ch}' at index {cur.idx})</div>
            <div className="mt-1 flex gap-1 font-mono">
              {cur.before.map((c, i) => (
                <span key={i} className={`rounded px-2 py-0.5 border ${c === cur.ch ? 'border-blue-500 bg-blue-100 font-bold text-blue-900' : 'border-slate-300 bg-white dark:bg-slate-900 dark:border-slate-700'}`}>
                  {i}:{c}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-blue-50 p-2.5 font-mono dark:bg-blue-950/40">
            <div className="text-blue-700 dark:text-blue-300">Emitted Index</div>
            <div className="text-lg font-bold text-blue-900 dark:text-blue-100">{cur.idx}</div>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
            <div className="text-emerald-700 dark:text-emerald-300">After Move-to-Front</div>
            <div className="mt-1 flex gap-1 font-mono">
              {cur.after.map((c, i) => (
                <span key={i} className={`rounded px-2 py-0.5 border ${i === 0 ? 'border-emerald-500 bg-emerald-100 font-bold text-emerald-900' : 'border-slate-300 bg-white dark:bg-slate-900 dark:border-slate-700'}`}>
                  {i}:{c}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="font-mono text-xs text-slate-600 dark:text-slate-300">
        Output Sequence: <strong>[{trace.steps.map((s) => s.idx).join(', ')}]</strong>
      </div>
    </div>
  );
};

// =========================================================
// 5.1 Old JPEG 7-Predictor Grid
// =========================================================
export const VisOldJpeg: React.FC = () => {
  const [mode, setMode] = useState(4);
  const A = 120; // West
  const B = 100; // North
  const C = 90;  // NW
  const preds: Record<number, { formula: string; val: number }> = {
    1: { formula: 'A (West)', val: A },
    2: { formula: 'B (North)', val: B },
    3: { formula: 'C (NW)', val: C },
    4: { formula: 'A + B − C', val: A + B - C },
    5: { formula: 'A + (B − C)/2', val: A + (B - C) / 2 },
    6: { formula: 'B + (A − C)/2', val: B + (A - C) / 2 },
    7: { formula: '(A + B)/2', val: (A + B) / 2 },
  };
  const actualX = 132;
  const predVal = preds[mode].val;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        {[1, 2, 3, 4, 5, 6, 7].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            Mode {m}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 items-center">
        <div className="grid grid-cols-2 gap-2 max-w-[230px] mx-auto font-mono text-xs text-center">
          <div className={`rounded-lg border p-3 ${[3, 4, 5, 6].includes(mode) ? 'border-indigo-400 bg-indigo-50 text-indigo-900 font-bold' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`}>
            C (NW)<div className="text-base">{C}</div>
          </div>
          <div className={`rounded-lg border p-3 ${[2, 4, 5, 6, 7].includes(mode) ? 'border-indigo-400 bg-indigo-50 text-indigo-900 font-bold' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`}>
            B (N)<div className="text-base">{B}</div>
          </div>
          <div className={`rounded-lg border p-3 ${[1, 4, 5, 6, 7].includes(mode) ? 'border-indigo-400 bg-indigo-50 text-indigo-900 font-bold' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`}>
            A (W)<div className="text-base">{A}</div>
          </div>
          <div className="rounded-lg border-2 border-emerald-500 bg-emerald-50 p-3 font-bold text-emerald-900">
            Target X<div className="text-base">{actualX}</div>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="text-slate-500">Mode {mode} Formula</div>
            <div className="font-mono text-base font-bold text-blue-700 dark:text-blue-300">X̂ = {preds[mode].formula}</div>
          </div>
          <div className="rounded-lg bg-emerald-50 p-3 font-mono dark:bg-emerald-950/40">
            <div>Predicted X̂ = <strong>{predVal}</strong></div>
            <div>Residual e = X − X̂ = <strong>{actualX - predVal}</strong> (Huffman-coded!)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 5.2 CALIC 7-Neighbor Stencil & GAP Simulator
// =========================================================
export const VisCalic: React.FC = () => {
  const [preset, setPreset] = useState<'horiz' | 'vert' | 'smooth'>('horiz');
  const patches = {
    horiz: { W: 120, WW: 118, N: 20, NN: 22, NW: 21, NE: 20, NNE: 21 },
    vert: { W: 20, WW: 22, N: 130, NN: 128, NW: 129, NE: 131, NNE: 130 },
    smooth: { W: 102, WW: 100, N: 104, NN: 102, NW: 101, NE: 105, NNE: 103 },
  };
  const p = patches[preset];
  const dh = Math.abs(p.W - p.WW) + Math.abs(p.N - p.NW) + Math.abs(p.NE - p.N);
  const dv = Math.abs(p.W - p.NW) + Math.abs(p.N - p.NN) + Math.abs(p.NE - p.NNE);
  const diff = dv - dh;
  let pred = (p.W + p.N) / 2 + (p.NE - p.NW) / 4;
  let branch = '|dᵥ − dₕ| ≤ 8 (Smooth Gradient)';
  if (diff > 80) {
    pred = p.W;
    branch = 'dᵥ − dₕ > 80 (Sharp Horizontal Edge ⇒ X̂ = W)';
  } else if (diff < -80) {
    pred = p.N;
    branch = 'dᵥ − dₕ < −80 (Sharp Vertical Edge ⇒ X̂ = N)';
  } else if (diff > 32) {
    pred = (pred + p.W) / 2;
    branch = '32 < dᵥ − dₕ ≤ 80 (Moderate Horizontal Edge)';
  } else if (diff < -32) {
    pred = (pred + p.N) / 2;
    branch = '−80 ≤ dᵥ − dₕ < −32 (Moderate Vertical Edge)';
  } else if (diff > 8) {
    pred = (3 * pred + p.W) / 4;
    branch = '8 < dᵥ − dₕ ≤ 32 (Weak Horizontal Edge)';
  } else if (diff < -8) {
    pred = (3 * pred + p.N) / 4;
    branch = '−32 ≤ dᵥ − dₕ < −8 (Weak Vertical Edge)';
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setPreset('horiz')} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'horiz' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
          Horizontal Edge Patch
        </button>
        <button type="button" onClick={() => setPreset('vert')} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'vert' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
          Vertical Edge Patch
        </button>
        <button type="button" onClick={() => setPreset('smooth')} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'smooth' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
          Smooth Texture Patch
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 items-center">
        {/* 4x3 causal neighborhood */}
        <div className="grid grid-cols-4 gap-1.5 max-w-[270px] mx-auto font-mono text-[11px] text-center">
          <div className="p-2 opacity-20">·</div>
          <div className="p-2 opacity-20">·</div>
          <div className="rounded border border-indigo-200 bg-indigo-50 p-2 font-bold">NN<br />{p.NN}</div>
          <div className="rounded border border-indigo-200 bg-indigo-50 p-2 font-bold">NNE<br />{p.NNE}</div>

          <div className="p-2 opacity-20">·</div>
          <div className="rounded border border-indigo-200 bg-indigo-50 p-2 font-bold">NW<br />{p.NW}</div>
          <div className="rounded border border-indigo-300 bg-indigo-100 p-2 font-bold">N<br />{p.N}</div>
          <div className="rounded border border-indigo-200 bg-indigo-50 p-2 font-bold">NE<br />{p.NE}</div>

          <div className="rounded border border-indigo-200 bg-indigo-50 p-2 font-bold">WW<br />{p.WW}</div>
          <div className="rounded border border-indigo-300 bg-indigo-100 p-2 font-bold">W<br />{p.W}</div>
          <div className="rounded border-2 border-emerald-500 bg-emerald-50 p-2 font-bold text-emerald-900">X<br />?</div>
          <div className="p-2 opacity-20">·</div>
        </div>

        <div className="space-y-2 text-xs">
          <div className="rounded-lg bg-slate-100 p-2.5 font-mono dark:bg-slate-800">
            dₕ = {dh} &nbsp;|&nbsp; dᵥ = {dv} &nbsp;|&nbsp; dᵥ − dₕ = <strong>{diff}</strong>
          </div>
          <div className="rounded-lg bg-blue-50 p-2.5 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
            <strong>Triggered Rule:</strong> {branch}
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 font-mono font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
            GAP Prediction Î = {pred.toFixed(1)}
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 5.3 JPEG-LS MED Predictor & Run/Regular Mode
// =========================================================
export const VisJpegLs: React.FC = () => {
  const [a, setA] = useState(120); // W
  const [b, setB] = useState(25);  // N
  const [c, setC] = useState(24);  // NW
  const [d, setD] = useState(25);  // NE

  const isRunMode = d - b === 0 && b - c === 0 && c - a === 0;
  let med = a + b - c;
  let rule = 'Smooth Planar: a + b − c';
  if (c >= Math.max(a, b)) {
    med = Math.min(a, b);
    rule = 'c ≥ max(a, b) ⇒ min(a, b)';
  } else if (c <= Math.min(a, b)) {
    med = Math.max(a, b);
    rule = 'c ≤ min(a, b) ⇒ max(a, b)';
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setA(120); setB(25); setC(24); setD(25); }} className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
          Horizontal Edge
        </button>
        <button type="button" onClick={() => { setA(50); setB(50); setC(50); setD(50); }} className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          Flat Region (Run Mode)
        </button>
        <button type="button" onClick={() => { setA(80); setB(90); setC(70); setD(95); }} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          Smooth Slope
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-4 text-xs">
        <label>a (W): <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full rounded border px-2 py-1 font-mono dark:bg-slate-800 dark:border-slate-700" /></label>
        <label>b (N): <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full rounded border px-2 py-1 font-mono dark:bg-slate-800 dark:border-slate-700" /></label>
        <label>c (NW): <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full rounded border px-2 py-1 font-mono dark:bg-slate-800 dark:border-slate-700" /></label>
        <label>d (NE): <input type="number" value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full rounded border px-2 py-1 font-mono dark:bg-slate-800 dark:border-slate-700" /></label>
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        <div className={`rounded-lg px-3 py-2 font-semibold ${isRunMode ? 'bg-emerald-100 text-emerald-900' : 'bg-blue-50 text-blue-900'}`}>
          Active Mode: {isRunMode ? 'RUN MODE (D₁=D₂=D₃=0)' : 'REGULAR MODE (MED + Golomb–Rice)'}
        </div>
        <div className="rounded-lg bg-slate-100 px-3 py-2 font-mono dark:bg-slate-800">
          MED Rule: <strong>{rule}</strong> ⇒ x̂ = <strong>{med}</strong>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 5.4 Run-Length Encoding Strip
// =========================================================
export const VisRle: React.FC = () => {
  const [text, setText] = useState('WWWWWWBBBBBBAAWW');

  const runs = useMemo(() => {
    const clean = text || 'A';
    const out: { ch: string; count: number }[] = [];
    for (const ch of clean) {
      if (out.length && out[out.length - 1].ch === ch) out[out.length - 1].count++;
      else out.push({ ch, count: 1 });
    }
    return { clean, out };
  }, [text]);

  const encodedStr = runs.out.map((r) => `${r.count}${r.ch}`).join('');
  const cr = runs.clean.length / Math.max(1, runs.out.length * 2);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setText('WWWWWWBBBBBBAAWW')} className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
          Long Runs (High CR)
        </button>
        <button type="button" onClick={() => setText('ABABABABAB')} className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          No Runs (Expansion Trap!)
        </button>
      </div>
      <input value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-800" />
      <div className="flex flex-wrap gap-1.5">
        {runs.out.map((r, i) => (
          <span key={i} className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
            ({r.count}, '{r.ch}')
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 text-xs">
        <span>Encoded: <strong className="font-mono">{encodedStr}</strong></span>
        <span>CR (2 units/pair): <strong className={`font-mono ${cr >= 1 ? 'text-emerald-600' : 'text-rose-600'}`}>{cr.toFixed(2)}:1 {cr < 1 ? '(Data Expanded!)' : ''}</strong></span>
      </div>
    </div>
  );
};

// =========================================================
// 6.1 SNR & MSE Calculator
// =========================================================
export const VisSnrDistortion: React.FC = () => {
  const [sigVar, setSigVar] = useState(100);
  const [mse, setMse] = useState(0.25);
  const snr = sigVar / Math.max(0.001, mse);
  const snrDb = 10 * Math.log10(snr);
  const psnrDb = 10 * Math.log10((255 * 255) / Math.max(0.001, mse));

  return (
    <div className="grid gap-3 sm:grid-cols-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 text-xs">
      <div>
        <label className="block text-slate-500 mb-1">Signal Power σₓ²</label>
        <input type="number" min={1} value={sigVar} onChange={(e) => setSigVar(Math.max(1, Number(e.target.value)))} className="w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-800" />
      </div>
      <div>
        <label className="block text-slate-500 mb-1">Noise Power (MSE σ_q²)</label>
        <input type="number" min={0.01} step={0.05} value={mse} onChange={(e) => setMse(Math.max(0.01, Number(e.target.value)))} className="w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-800" />
      </div>
      <div className="rounded-lg bg-blue-50 p-2.5 dark:bg-blue-950/40">
        <div className="text-blue-700 dark:text-blue-300">SNR (dB)</div>
        <div className="font-mono text-lg font-bold text-blue-900 dark:text-blue-100">{snrDb.toFixed(2)} dB</div>
      </div>
      <div className="rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
        <div className="text-emerald-700 dark:text-emerald-300">8-bit PSNR</div>
        <div className="font-mono text-lg font-bold text-emerald-900 dark:text-emerald-100">{psnrDb.toFixed(2)} dB</div>
      </div>
    </div>
  );
};

// =========================================================
// 6.2 Uniform vs Non-Uniform Quantizer Staircase SVG
// =========================================================
export const VisScalarQuantizer: React.FC = () => {
  const [kind, setKind] = useState<'uniform' | 'nonuniform'>('uniform');
  // 8 levels over [-1, 1]
  const boundaries =
    kind === 'uniform'
      ? [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1]
      : [-1, -0.55, -0.28, -0.12, 0, 0.12, 0.28, 0.55, 1];

  const toSvgX = (x: number) => 180 + x * 130;
  const toSvgY = (y: number) => 125 - y * 100;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Quantizer Staircase Characteristic Q(x) vs x
        </span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setKind('uniform')} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${kind === 'uniform' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'}`}>
            Uniform (Constant Δ)
          </button>
          <button type="button" onClick={() => setKind('nonuniform')} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${kind === 'nonuniform' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'}`}>
            Non-Uniform (Fine near 0)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 360 250" className="w-full max-w-md mx-auto h-auto rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
        <line x1="30" y1="125" x2="330" y2="125" stroke="#94a3b8" strokeWidth="1" />
        <line x1="180" y1="15" x2="180" y2="235" stroke="#94a3b8" strokeWidth="1" />
        <line x1={toSvgX(-1)} y1={toSvgY(-1)} x2={toSvgX(1)} y2={toSvgY(1)} stroke="#cbd5e1" strokeDasharray="4 3" strokeWidth="1" />
        {boundaries.slice(0, -1).map((b0, i) => {
          const b1 = boundaries[i + 1];
          const mid = (b0 + b1) / 2;
          const prevMid = i === 0 ? mid : (boundaries[i - 1] + b0) / 2;
          return (
            <g key={i}>
              {i > 0 && (
                <line x1={toSvgX(b0)} y1={toSvgY(prevMid)} x2={toSvgX(b0)} y2={toSvgY(mid)} stroke={kind === 'uniform' ? '#2563eb' : '#059669'} strokeWidth="2.2" />
              )}
              <line x1={toSvgX(b0)} y1={toSvgY(mid)} x2={toSvgX(b1)} y2={toSvgY(mid)} stroke={kind === 'uniform' ? '#2563eb' : '#059669'} strokeWidth="2.5" />
            </g>
          );
        })}
        <text x="322" y="138" fontSize="10" fill="#64748b">x</text>
        <text x="186" y="24" fontSize="10" fill="#64748b">Q(x)</text>
      </svg>
    </div>
  );
};

// =========================================================
// 6.3 Forward vs Backward Adaptive Block Diagrams
// =========================================================
export const VisAdaptiveQuantizer: React.FC = () => (
  <div className="grid gap-3 md:grid-cols-2">
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-2 text-xs font-bold text-blue-800 dark:text-blue-300">Forward Adaptive Quantization (AQ-F)</div>
      <svg viewBox="0 0 340 130" className="w-full h-auto">
        <defs><marker id="aq1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" /></marker></defs>
        <rect x="8" y="20" width="66" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6" />
        <text x="41" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">Buffer</text>
        <line x1="74" y1="38" x2="115" y2="38" stroke="#475569" strokeWidth="1.5" markerEnd="url(#aq1)" />
        <rect x="118" y="20" width="90" height="36" rx="6" fill="#ffffff" stroke="#3b82f6" />
        <text x="163" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Quantizer</text>
        <line x1="208" y1="38" x2="255" y2="38" stroke="#475569" strokeWidth="1.5" markerEnd="url(#aq1)" />
        <text x="295" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Codewords lₙ</text>

        <line x1="41" y1="56" x2="41" y2="94" stroke="#475569" strokeWidth="1.5" />
        <line x1="41" y1="94" x2="115" y2="94" stroke="#475569" strokeWidth="1.5" markerEnd="url(#aq1)" />
        <rect x="118" y="76" width="90" height="36" rx="6" fill="#fef3c7" stroke="#d97706" />
        <text x="163" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">Estimate Δ</text>
        <line x1="163" y1="76" x2="163" y2="58" stroke="#d97706" strokeWidth="1.5" markerEnd="url(#aq1)" />
        <line x1="208" y1="94" x2="255" y2="94" stroke="#d97706" strokeWidth="1.5" markerEnd="url(#aq1)" />
        <text x="295" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">Side Info Δ</text>
      </svg>
    </div>

    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">Backward Adaptive Quantization (AQ-B)</div>
      <svg viewBox="0 0 340 130" className="w-full h-auto">
        <defs><marker id="aq2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" /></marker></defs>
        <text x="35" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Input xₙ</text>
        <line x1="65" y1="38" x2="115" y2="38" stroke="#475569" strokeWidth="1.5" markerEnd="url(#aq2)" />
        <rect x="118" y="20" width="90" height="36" rx="6" fill="#ecfdf5" stroke="#10b981" />
        <text x="163" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">Quantizer</text>
        <line x1="208" y1="38" x2="265" y2="38" stroke="#475569" strokeWidth="1.5" markerEnd="url(#aq2)" />
        <text x="298" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">Codewords lₙ</text>

        <line x1="236" y1="38" x2="236" y2="94" stroke="#10b981" strokeWidth="1.5" />
        <line x1="236" y1="94" x2="210" y2="94" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#aq2)" />
        <rect x="108" y="76" width="100" height="36" rx="6" fill="#ffffff" stroke="#10b981" />
        <text x="158" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">Jayant Logic Δₙ</text>
        <line x1="158" y1="76" x2="158" y2="58" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#aq2)" />
        <text x="65" y="100" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#059669">Zero Side Info!</text>
      </svg>
    </div>
  </div>
);

// =========================================================
// 6.4 Entropy Coded Quantization Pipeline SVG
// =========================================================
export const VisEntropyQuantizer: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
    <svg viewBox="0 0 700 115" className="w-full h-auto">
      <defs><marker id="ecq" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#475569" /></marker></defs>
      <rect x="10" y="28" width="120" height="54" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="70" y="51" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e3a8a">Source X</text>
      <text x="70" y="68" textAnchor="middle" fontSize="10" fill="#3b82f6">Peaked PDF (Gaussian)</text>
      <line x1="130" y1="55" x2="178" y2="55" stroke="#475569" strokeWidth="1.8" markerEnd="url(#ecq)" />

      <rect x="182" y="24" width="180" height="62" rx="8" fill="#ffffff" stroke="#6366f1" strokeWidth="1.5" />
      <text x="272" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">Scalar Quantizer Q(X)</text>
      <text x="272" y="68" textAnchor="middle" fontSize="10" fill="#4f46e5">Uniform or Lloyd–Max levels</text>
      <line x1="362" y1="55" x2="418" y2="55" stroke="#475569" strokeWidth="1.8" markerEnd="url(#ecq)" />
      <text x="390" y="44" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">Index i</text>

      <rect x="422" y="24" width="265" height="62" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
      <text x="554" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">Entropy Coder (Huffman / Arithmetic)</text>
      <text x="554" y="68" textAnchor="middle" fontSize="10" fill="#047857">Rate R ≈ H(Y) &lt;&lt; log₂M bits/sample</text>
    </svg>
  </div>
);

// =========================================================
// 6.5 2D Scalar Grid vs VQ Voronoi Plot
// =========================================================
export const VisVqVsSq: React.FC = () => (
  <div className="grid gap-3 md:grid-cols-2">
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-1 text-xs font-bold text-slate-700 dark:text-slate-200">Scalar Quantizer (4×4 = 16 Rectangular Cells)</div>
      <svg viewBox="0 0 220 190" className="w-full max-w-[230px] mx-auto h-auto">
        {[40, 80, 120, 160, 200].map((v) => (
          <g key={v}>
            <line x1={v - 20} y1="15" x2={v - 20} y2="175" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="20" y1={v - 25} x2="180" y2={v - 25} stroke="#cbd5e1" strokeWidth="1" />
          </g>
        ))}
        {/* Diagonal correlated data points */}
        {[35, 50, 62, 74, 88, 100, 112, 125, 138, 152, 165].map((x, i) => (
          <circle key={i} cx={x} cy={185 - x + (i % 3 - 1) * 6} r="3" fill="#3b82f6" opacity="0.7" />
        ))}
        <text x="100" y="186" textAnchor="middle" fontSize="10" fill="#ef4444">Many empty corner cells wasted!</text>
      </svg>
    </div>

    <div className="rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">Vector Quantizer (Codevectors Follow Data!)</div>
      <svg viewBox="0 0 220 190" className="w-full max-w-[230px] mx-auto h-auto">
        {/* Voronoi diagonal cells */}
        <line x1="20" y1="175" x2="180" y2="15" stroke="#a7f3d0" strokeWidth="26" opacity="0.5" />
        {[35, 50, 62, 74, 88, 100, 112, 125, 138, 152, 165].map((x, i) => (
          <circle key={i} cx={x} cy={185 - x + (i % 3 - 1) * 6} r="3" fill="#3b82f6" opacity="0.7" />
        ))}
        {[42, 68, 95, 122, 150].map((x, i) => (
          <g key={i}>
            <rect x={x - 4} y={185 - x - 4} width="8" height="8" fill="#dc2626" rx="2" />
          </g>
        ))}
        <text x="100" y="186" textAnchor="middle" fontSize="10" fill="#059669">Red codevectors pack right along cluster!</text>
      </svg>
    </div>
  </div>
);

// =========================================================
// 6.6 LBG Clustering & Splitting Interactive Simulator
// =========================================================
export const VisLbg: React.FC = () => {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const pts = [
    { x: 35, y: 140 }, { x: 48, y: 125 }, { x: 58, y: 148 },
    { x: 145, y: 45 }, { x: 162, y: 38 }, { x: 170, y: 60 },
  ];
  const stages = [
    {
      title: 'Step 1 (N=1): Global Centroid of All Training Vectors',
      centroids: [{ x: 103, y: 93, label: 'Y₁' }],
      desc: 'Compute single average vector Y₁ over the training set.',
    },
    {
      title: 'Step 2 (Split N=2): Perturb Y₁ into Y₁(1−ε) and Y₁(1+ε)',
      centroids: [{ x: 90, y: 104, label: 'Y₁' }, { x: 116, y: 82, label: 'Y₂' }],
      desc: 'Split the single codevector slightly in opposite directions.',
    },
    {
      title: 'Step 3 (Voronoi Assign & Update): Move to Cluster Centroids',
      centroids: [{ x: 47, y: 138, label: 'Y₁*' }, { x: 159, y: 48, label: 'Y₂*' }],
      desc: 'Each point joins nearest codevector; centroids jump straight to cluster centers!',
    },
    {
      title: 'Step 4 (Converged): ΔD / D < ε — Optimal 2-Vector Codebook',
      centroids: [{ x: 47, y: 138, label: 'Y₁*' }, { x: 159, y: 48, label: 'Y₂*' }],
      desc: 'Assignments stay unchanged; distortion reaches minimum. Ready to stop or split to N=4!',
    },
  ];
  const cur = stages[stage];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        {[0, 1, 2, 3].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStage(s as 0 | 1 | 2 | 3)}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${stage === s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            LBG Phase {s + 1}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2 items-center">
        <svg viewBox="0 0 210 180" className="w-full max-w-[230px] mx-auto h-auto rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40">
          {stage >= 2 && <line x1="25" y1="20" x2="185" y2="165" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.5" />}
          {pts.map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="4.5" fill={stage >= 2 && i >= 3 ? '#10b981' : '#3b82f6'} />
          ))}
          {cur.centroids.map((c) => (
            <g key={c.label}>
              <rect x={c.x - 6} y={c.y - 6} width="12" height="12" rx="3" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
              <text x={c.x + 10} y={c.y + 4} fontSize="10.5" fontWeight="700" fill="#dc2626">{c.label}</text>
            </g>
          ))}
        </svg>

        <div className="space-y-2 text-xs">
          <div className="font-bold text-slate-900 dark:text-slate-100">{cur.title}</div>
          <p className="text-slate-600 dark:text-slate-300">{cur.desc}</p>
          <div className="text-[11px] text-slate-500">
            Blue/Green dots = Training Vectors | Red squares = Codevectors
          </div>
        </div>
      </div>
    </div>
  );
};
