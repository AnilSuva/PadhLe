import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

// 1.1 Compression Metrics + Lossless vs Lossy Diagram
export const VisCompressionMetrics: React.FC = () => {
  const [origSize, setOrigSize] = useState(1024);
  const [compSize, setCompSize] = useState(256);
  const [mode, setMode] = useState<'lossless' | 'lossy'>('lossless');

  const cr = compSize > 0 ? origSize / compSize : 0;
  const saving = origSize > 0 ? ((origSize - compSize) / origSize) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Architecture SVG */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Interactive Architecture Comparison
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('lossless')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                mode === 'lossless'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Lossless (X = X&#770;)
            </button>
            <button
              type="button"
              onClick={() => setMode('lossy')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                mode === 'lossy'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Lossy (X&#770; &asymp; X)
            </button>
          </div>
        </div>

        <svg viewBox="0 0 760 135" className="w-full h-auto">
          <defs>
            <marker id="arr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
          </defs>
          {/* Input */}
          <rect x="12" y="34" width="110" height="56" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="67" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">Original Data</text>
          <text x="67" y="76" textAnchor="middle" fontSize="11" fill="#3b82f6">X (N bits)</text>

          <line x1="122" y1="62" x2="162" y2="62" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr1)" />

          {/* Encoder */}
          <rect
            x="166"
            y="24"
            width="175"
            height="76"
            rx="10"
            fill={mode === 'lossless' ? '#ecfdf5' : '#fffbeb'}
            stroke={mode === 'lossless' ? '#10b981' : '#f59e0b'}
            strokeWidth="1.5"
          />
          <text x="253" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={mode === 'lossless' ? '#065f46' : '#92400e'}>
            {mode === 'lossless' ? 'Model + Entropy Coder' : 'Transform + Quantizer + Coder'}
          </text>
          <text x="253" y="67" textAnchor="middle" fontSize="10.5" fill="#475569">
            {mode === 'lossless' ? 'Removes redundancy only' : 'Drops irrelevancy + redundancy'}
          </text>
          <text x="253" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={mode === 'lossless' ? '#059669' : '#d97706'}>
            {mode === 'lossless' ? '100% Reversible' : 'Irreversible Quantization'}
          </text>

          <line x1="341" y1="62" x2="385" y2="62" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr1)" />

          {/* Bitstream */}
          <rect x="389" y="38" width="110" height="48" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="444" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">Compressed</text>
          <text x="444" y="75" textAnchor="middle" fontSize="10.5" fill="#64748b">
            {mode === 'lossless' ? 'CR ~ 2:1 to 4:1' : 'CR ~ 10:1 to 50:1'}
          </text>

          <line x1="499" y1="62" x2="539" y2="62" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr1)" />

          {/* Decoder */}
          <rect x="543" y="34" width="90" height="56" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          <text x="588" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Decoder</text>
          <text x="588" y="76" textAnchor="middle" fontSize="10.5" fill="#64748b">Inverse Map</text>

          <line x1="633" y1="62" x2="665" y2="62" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arr1)" />

          {/* Output */}
          <rect
            x="669"
            y="34"
            width="80"
            height="56"
            rx="10"
            fill={mode === 'lossless' ? '#eff6ff' : '#fef2f2'}
            stroke={mode === 'lossless' ? '#3b82f6' : '#ef4444'}
            strokeWidth="1.5"
          />
          <text x="709" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Output</text>
          <text x="709" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill={mode === 'lossless' ? '#1d4ed8' : '#b91c1c'}>
            {mode === 'lossless' ? 'X̂ = X' : 'X̂ ≈ X'}
          </text>
        </svg>
      </div>

      {/* Live Metrics Calculator */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label className="block text-xs font-medium text-slate-500">Original Size (KB)</label>
          <input
            type="number"
            min={1}
            value={origSize}
            onChange={(e) => setOrigSize(Math.max(1, Number(e.target.value)))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm font-mono dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500">Compressed Size (KB)</label>
          <input
            type="number"
            min={1}
            value={compSize}
            onChange={(e) => setCompSize(Math.max(1, Number(e.target.value)))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm font-mono dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        <div className="rounded-lg bg-blue-50/80 p-2.5 dark:bg-blue-950/40">
          <div className="text-xs text-blue-700 dark:text-blue-300">Compression Ratio (CR)</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-blue-900 dark:text-blue-100">
            {cr.toFixed(2)} : 1
          </div>
        </div>
        <div className="rounded-lg bg-emerald-50/80 p-2.5 dark:bg-emerald-950/40">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Space Saving</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-emerald-900 dark:text-emerald-100">
            {saving.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
};

// 1.2 Modeling and Coding Pipeline
export const VisModelingCoding: React.FC = () => {
  const [stage, setStage] = useState<'model' | 'coder'>('model');
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Click a stage to inspect its responsibility
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStage('model')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              stage === 'model' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
            }`}
          >
            1. Modeling Stage
          </button>
          <button
            type="button"
            onClick={() => setStage('coder')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              stage === 'coder' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
            }`}
          >
            2. Coding Stage
          </button>
        </div>
      </div>

      <svg viewBox="0 0 740 165" className="w-full h-auto">
        <defs>
          <marker id="arrMC" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
          </marker>
        </defs>
        <rect x="10" y="50" width="95" height="54" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="57" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">Source</text>
        <text x="57" y="90" textAnchor="middle" fontSize="10" fill="#64748b">x₁, x₂, ..., xₙ</text>

        <line x1="105" y1="77" x2="145" y2="77" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrMC)" />

        <g onClick={() => setStage('model')} className="cursor-pointer">
          <rect
            x="149"
            y="30"
            width="180"
            height="94"
            rx="12"
            fill={stage === 'model' ? '#e0e7ff' : '#ffffff'}
            stroke="#4f46e5"
            strokeWidth={stage === 'model' ? '2.5' : '1.5'}
          />
          <text x="239" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312e81">MODELING</text>
          <text x="239" y="74" textAnchor="middle" fontSize="10.5" fill="#4338ca">Extracts structure &amp; context</text>
          <text x="239" y="92" textAnchor="middle" fontSize="10.5" fill="#4338ca">Estimates P(xᵢ | context)</text>
          <text x="239" y="110" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6366f1">Markov / PPM / Predictor</text>
        </g>

        <line x1="329" y1="77" x2="395" y2="77" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrMC)" />
        <text x="362" y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">P(xᵢ) / eᵢ</text>

        <g onClick={() => setStage('coder')} className="cursor-pointer">
          <rect
            x="399"
            y="30"
            width="180"
            height="94"
            rx="12"
            fill={stage === 'coder' ? '#d1fae5' : '#ffffff'}
            stroke="#059669"
            strokeWidth={stage === 'coder' ? '2.5' : '1.5'}
          />
          <text x="489" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b">CODING</text>
          <text x="489" y="74" textAnchor="middle" fontSize="10.5" fill="#047857">Assigns shortest binary bits</text>
          <text x="489" y="92" textAnchor="middle" fontSize="10.5" fill="#047857">High P → short bits; Low P → long</text>
          <text x="489" y="110" textAnchor="middle" fontSize="10" fontWeight="600" fill="#10b981">Huffman / Arithmetic / Golomb</text>
        </g>

        <line x1="579" y1="77" x2="620" y2="77" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrMC)" />

        <rect x="624" y="50" width="104" height="54" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
        <text x="676" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Bitstream</text>
        <text x="676" y="90" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#475569">01101001...</text>
      </svg>

      <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
        {stage === 'model' ? (
          <span>
            <strong className="text-indigo-600 dark:text-indigo-400">Modeling (Domain-Specific):</strong> Discovers redundancy—e.g. predicts next pixel from neighbors or builds Markov context probabilities—actively <strong>reducing the effective entropy</strong> of the data.
          </span>
        ) : (
          <span>
            <strong className="text-emerald-600 dark:text-emerald-400">Coding (Domain-Independent):</strong> Takes probabilities from the model and packs symbols into near-entropy bitstreams using Huffman trees or Arithmetic intervals.
          </span>
        )}
      </div>
    </div>
  );
};

// 1.3 Entropy & Self-Information Calculator
export const VisEntropyCalc: React.FC = () => {
  const [input, setInput] = useState('1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10');
  const [tokenMode, setTokenMode] = useState<'space' | 'char'>('space');

  const stats = useMemo(() => {
    const tokens =
      tokenMode === 'space'
        ? input.trim().split(/\s+/).filter(Boolean)
        : input.replace(/\s+/g, '').split('');
    const total = tokens.length;
    const counts = new Map<string, number>();
    for (const t of tokens) counts.set(t, (counts.get(t) || 0) + 1);
    const rows = Array.from(counts.entries()).map(([sym, count]) => {
      const p = count / total;
      const selfInfo = -Math.log2(p);
      const contrib = p * selfInfo;
      return { sym, count, p, selfInfo, contrib };
    });
    const entropy = rows.reduce((s, r) => s + r.contrib, 0);
    return { total, rows, entropy };
  }, [input, tokenMode]);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTokenMode('space');
              setInput('1 2 3 2 3 4 5 4 5 6 7 8 9 8 9 10');
            }}
            className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
          >
            Preset: 2024 Q.1(b)
          </button>
          <button
            type="button"
            onClick={() => {
              setTokenMode('char');
              setInput('ABRACADABRA');
            }}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            Preset: ABRACADABRA
          </button>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-slate-500">Split by:</span>
          <button
            type="button"
            onClick={() => setTokenMode('space')}
            className={`rounded px-2 py-0.5 font-medium ${tokenMode === 'space' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800'}`}
          >
            Tokens
          </button>
          <button
            type="button"
            onClick={() => setTokenMode('char')}
            className={`rounded px-2 py-0.5 font-medium ${tokenMode === 'char' ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800'}`}
          >
            Chars
          </button>
        </div>
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter tokens or text..."
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-indigo-50 p-3 dark:bg-indigo-950/40">
          <div className="text-xs text-indigo-700 dark:text-indigo-300">First-Order Entropy H(S)</div>
          <div className="font-mono text-xl font-bold text-indigo-900 dark:text-indigo-100">
            {stats.entropy.toFixed(4)} bits/sym
          </div>
        </div>
        <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
          <div className="text-xs text-slate-500">Total Symbols (N)</div>
          <div className="font-mono text-xl font-bold">{stats.total}</div>
        </div>
        <div className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/40">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Min Theoretical Total Bits</div>
          <div className="font-mono text-xl font-bold text-emerald-900 dark:text-emerald-100">
            {(stats.entropy * stats.total).toFixed(2)} bits
          </div>
        </div>
      </div>

      <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-3 py-2">Symbol</th>
              <th className="px-3 py-2">Count</th>
              <th className="px-3 py-2">p_i</th>
              <th className="px-3 py-2">-log2(p_i)</th>
              <th className="px-3 py-2">p_i * (-log2 p_i)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800">
            {stats.rows.map((r) => (
              <tr key={r.sym}>
                <td className="px-3 py-1.5 font-semibold">{r.sym}</td>
                <td className="px-3 py-1.5">{r.count}</td>
                <td className="px-3 py-1.5">{r.p.toFixed(4)}</td>
                <td className="px-3 py-1.5">{r.selfInfo.toFixed(3)}</td>
                <td className="px-3 py-1.5 text-indigo-600 dark:text-indigo-400">{r.contrib.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 1.4 Markov Model State Diagram
export const VisMarkovModel: React.FC = () => {
  const [pWW, setPWW] = useState(0.95);
  const [pBB, setPBB] = useState(0.8);

  const pBW = 1 - pWW;
  const pWB = 1 - pBB;
  // Stationary distribution: pi_W * pBW = pi_B * pWB
  const denom = pBW + pWB || 1;
  const piW = pWB / denom;
  const piB = pBW / denom;

  const hBin = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
  const hZero = hBin(piW);
  const hMarkov = piW * hBin(pWW) + piB * hBin(pBB);

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="grid gap-4 md:grid-cols-2 items-center">
        <svg viewBox="0 0 380 180" className="w-full h-auto rounded-lg bg-white p-2 border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
          <defs>
            <marker id="arrMk" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#475569" />
            </marker>
          </defs>
          {/* Self loops */}
          <path d="M 75 68 C 40 20, 125 20, 105 64" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrMk)" />
          <text x="82" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
            P(W|W) = {pWW.toFixed(2)}
          </text>

          <path d="M 275 64 C 255 20, 340 20, 305 68" fill="none" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arrMk)" />
          <text x="295" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
            P(B|B) = {pBB.toFixed(2)}
          </text>

          {/* Cross transitions */}
          <path d="M 122 86 Q 190 55 256 86" fill="none" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrMk)" />
          <text x="190" y="64" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            P(B|W) = {pBW.toFixed(2)}
          </text>

          <path d="M 256 112 Q 190 145 122 112" fill="none" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrMk)" />
          <text x="190" y="143" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            P(W|B) = {pWB.toFixed(2)}
          </text>

          {/* State circles */}
          <circle cx="92" cy="98" r="32" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
          <text x="92" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">State W</text>
          <text x="92" y="111" textAnchor="middle" fontSize="10" fill="#3b82f6">π={piW.toFixed(2)}</text>

          <circle cx="288" cy="98" r="32" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <text x="288" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">State B</text>
          <text x="288" y="111" textAnchor="middle" fontSize="10" fill="#cbd5e1">π={piB.toFixed(2)}</text>
        </svg>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-medium">
              <span>Stay White P(W|W)</span>
              <span className="font-mono">{pWW.toFixed(2)}</span>
            </div>
            <input type="range" min="0.5" max="0.99" step="0.01" value={pWW} onChange={(e) => setPWW(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium">
              <span>Stay Black P(B|B)</span>
              <span className="font-mono">{pBB.toFixed(2)}</span>
            </div>
            <input type="range" min="0.5" max="0.99" step="0.01" value={pBB} onChange={(e) => setPBB(Number(e.target.value))} className="w-full" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-800">
              <div className="text-[11px] text-slate-500">Zero-Order H₀</div>
              <div className="font-mono text-base font-bold">{hZero.toFixed(3)} bpp</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 dark:border-emerald-900 dark:bg-emerald-950/40">
              <div className="text-[11px] text-emerald-700 dark:text-emerald-300">1st-Order Markov</div>
              <div className="font-mono text-base font-bold text-emerald-800 dark:text-emerald-200">{hMarkov.toFixed(3)} bpp</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 1.5 UDC & Prefix Code Tree + Sardinas-Patterson Checker
function analyzeCode(rawCodes: string[]) {
  const codes = Array.from(new Set(rawCodes.map((c) => c.trim()).filter((c) => /^[01]+$/.test(c))));
  const prefixPairs: [string, string][] = [];
  for (let i = 0; i < codes.length; i++) {
    for (let j = 0; j < codes.length; j++) {
      if (i !== j && codes[j].startsWith(codes[i])) {
        prefixPairs.push([codes[i], codes[j]]);
      }
    }
  }
  const isPrefix = prefixPairs.length === 0;

  // Sardinas-Patterson
  const cset = new Set(codes);
  const sets: string[][] = [];
  const s1 = new Set<string>();
  for (const a of codes) {
    for (const b of codes) {
      if (a !== b && b.startsWith(a)) s1.add(b.slice(a.length));
    }
  }
  sets.push(Array.from(s1));
  const seenSignatures = new Set<string>([Array.from(s1).sort().join(',')]);
  let isUDC = true;
  let current = s1;
  let guard = 0;
  while (current.size > 0 && guard < 15) {
    guard++;
    if (Array.from(current).some((d) => cset.has(d) || d === '')) {
      isUDC = false;
      break;
    }
    const nxt = new Set<string>();
    for (const d of current) {
      for (const c of codes) {
        if (c === d) {
          nxt.add('');
        } else if (c.startsWith(d)) {
          nxt.add(c.slice(d.length));
        } else if (d.startsWith(c)) {
          nxt.add(d.slice(c.length));
        }
      }
    }
    sets.push(Array.from(nxt));
    if (Array.from(nxt).some((d) => cset.has(d) || d === '')) {
      isUDC = false;
      break;
    }
    const sig = Array.from(nxt).sort().join(',');
    if (seenSignatures.has(sig)) break;
    seenSignatures.add(sig);
    current = nxt;
  }

  // BFS shortest ambiguity witness if not UDC
  let witness: string | null = null;
  if (!isUDC) {
    const queue: { rem: string; s1: string[]; s2: string[] }[] = [];
    for (const a of codes) {
      for (const b of codes) {
        if (a !== b && b.startsWith(a)) {
          queue.push({ rem: b.slice(a.length), s1: [a], s2: [b] });
        }
      }
    }
    const visited = new Set<string>();
    let steps = 0;
    while (queue.length > 0 && steps < 1500) {
      steps++;
      const cur = queue.shift()!;
      if (cur.rem === '') {
        witness = `${cur.s1.join(' + ')} = ${cur.s2.join(' + ')} (both = "${cur.s1.join('')}")`;
        break;
      }
      const key = `${cur.rem}`;
      if (visited.has(key)) continue;
      visited.add(key);
      for (const c of codes) {
        if (c === cur.rem) {
          const left = [...cur.s1, c];
          const right = cur.s2;
          witness = `${left.join(' + ')} = ${right.join(' + ')} (both = "${left.join('')}")`;
          break;
        } else if (cur.rem.startsWith(c)) {
          queue.push({ rem: cur.rem.slice(c.length), s1: [...cur.s1, c], s2: cur.s2 });
        } else if (c.startsWith(cur.rem)) {
          queue.push({ rem: c.slice(cur.rem.length), s1: cur.s2, s2: [...cur.s1, c] });
        }
      }
      if (witness) break;
    }
  }

  const kraftSum = codes.reduce((acc, c) => acc + Math.pow(2, -c.length), 0);
  return { codes, isPrefix, isUDC, prefixPairs, sets, witness, kraftSum };
}

const UDC_PRESETS = [
  { label: '2024 (1)', codes: '0, 10, 101, 111' },
  { label: '2024 (2)', codes: '0, 01, 001, 00011' },
  { label: '2024 (3)', codes: '1, 01, 001, 0001' },
  { label: '2024 (4)', codes: '11, 010, 101, 0110' },
  { label: '2024 (5)', codes: '0, 11, 101, 1110' },
  { label: '2025 (a)', codes: '0, 01, 11, 111' },
  { label: '2025 (b)', codes: '0, 01, 110, 111' },
  { label: '2025 (c)', codes: '0, 10, 110, 111' },
  { label: '2025 (d)', codes: '1, 10, 110, 111' },
  { label: 'Non-Prefix UDC', codes: '0, 01, 011' },
];

export const VisUdcPrefix: React.FC = () => {
  const [codeInput, setCodeInput] = useState('0, 11, 101, 1110');
  const res = useMemo(() => analyzeCode(codeInput.split(/[\s,]+/)), [codeInput]);

  // Build visual binary tree up to max depth 4
  const treeNodes = useMemo(() => {
    const map = new Map<string, { path: string; isCodeword: boolean; hasDescendant: boolean }>();
    map.set('', { path: '', isCodeword: false, hasDescendant: res.codes.length > 0 });
    for (const cw of res.codes) {
      let p = '';
      for (let i = 0; i < cw.length; i++) {
        p += cw[i];
        const prev = map.get(p);
        map.set(p, {
          path: p,
          isCodeword: (prev?.isCodeword ?? false) || i === cw.length - 1,
          hasDescendant: (prev?.hasDescendant ?? false) || i < cw.length - 1,
        });
      }
    }
    return map;
  }, [res.codes]);

  const maxDepth = Math.min(4, Math.max(1, ...res.codes.map((c) => c.length)));

  const renderTreeNodes = () => {
    const elements: React.ReactNode[] = [];
    const width = 620;
    const levelH = 44;

    const drawNode = (path: string, x: number, y: number, span: number) => {
      const info = treeNodes.get(path);
      if (!info) return;
      const depth = path.length;
      if (depth < maxDepth) {
        const leftPath = path + '0';
        const rightPath = path + '1';
        if (treeNodes.has(leftPath)) {
          const lx = x - span / 2;
          const ly = y + levelH;
          elements.push(
            <g key={`e-${leftPath}`}>
              <line x1={x} y1={y} x2={lx} y2={ly} stroke="#94a3b8" strokeWidth="1.8" />
              <text x={(x + lx) / 2 - 8} y={(y + ly) / 2} fontSize="10" fontWeight="700" fill="#475569">0</text>
            </g>
          );
          drawNode(leftPath, lx, ly, span / 2);
        }
        if (treeNodes.has(rightPath)) {
          const rx = x + span / 2;
          const ry = y + levelH;
          elements.push(
            <g key={`e-${rightPath}`}>
              <line x1={x} y1={y} x2={rx} y2={ry} stroke="#94a3b8" strokeWidth="1.8" />
              <text x={(x + rx) / 2 + 6} y={(y + ry) / 2} fontSize="10" fontWeight="700" fill="#475569">1</text>
            </g>
          );
          drawNode(rightPath, rx, ry, span / 2);
        }
      }
      const collision = info.isCodeword && info.hasDescendant;
      const fill = collision ? '#fef2f2' : info.isCodeword ? '#dcfce7' : '#f8fafc';
      const stroke = collision ? '#ef4444' : info.isCodeword ? '#16a34a' : '#94a3b8';
      elements.push(
        <g key={`n-${path || 'root'}`}>
          <circle cx={x} cy={y} r={info.isCodeword ? 14 : 9} fill={fill} stroke={stroke} strokeWidth="2" />
          {info.isCodeword && (
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill={collision ? '#b91c1c' : '#15803d'}>
              {path}
            </text>
          )}
        </g>
      );
    };

    drawNode('', width / 2, 22, 150);
    return elements;
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        {UDC_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setCodeInput(p.codes)}
            className={`rounded-md px-2 py-1 text-xs font-medium transition ${
              codeInput === p.codes
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <input
        value={codeInput}
        onChange={(e) => setCodeInput(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
        placeholder="Comma-separated binary codewords, e.g. 0, 10, 110, 111"
      />

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="mb-1 text-xs font-semibold text-slate-500">Binary Code Tree (Red = Prefix Violation)</div>
          <svg viewBox="0 0 620 215" className="w-full h-auto">
            {renderTreeNodes()}
          </svg>
        </div>

        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div className={`flex items-center gap-2 rounded-lg border p-2.5 ${res.isPrefix ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200'}`}>
              {res.isPrefix ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
              <div>
                <div className="text-[11px] opacity-75">Prefix Code?</div>
                <div className="text-sm font-bold">{res.isPrefix ? 'YES (Leaf-Only)' : 'NO'}</div>
              </div>
            </div>
            <div className={`flex items-center gap-2 rounded-lg border p-2.5 ${res.isUDC ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200'}`}>
              {res.isUDC ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
              <div>
                <div className="text-[11px] opacity-75">Uniquely Decodable?</div>
                <div className="text-sm font-bold">{res.isUDC ? 'YES (UDC)' : 'NO (Ambiguous)'}</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/60 space-y-1.5">
            <div>
              <strong>Kraft Sum:</strong> <span className="font-mono">{res.kraftSum.toFixed(4)}</span>{' '}
              {res.kraftSum <= 1 ? '(<= 1 satisfied)' : '(> 1 violated!)'}
            </div>
            <div>
              <strong>Sardinas–Patterson Sets:</strong>
              <div className="mt-1 space-y-0.5 font-mono text-[11px]">
                {res.sets.map((s, idx) => (
                  <div key={idx}>
                    S{idx + 1} = {'{'}
                    {s.length ? s.join(', ') : '∅'}
                    {'}'}
                  </div>
                ))}
              </div>
            </div>
            {res.witness && (
              <div className="rounded bg-rose-100/80 px-2 py-1.5 font-mono text-[11px] text-rose-900 dark:bg-rose-950 dark:text-rose-200">
                <strong>Collision Witness:</strong> {res.witness}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


