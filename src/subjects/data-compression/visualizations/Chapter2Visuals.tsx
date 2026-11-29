import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

// =========================================================
// 2.1 Huffman & Minimum-Variance Tree Builder
// =========================================================
interface HNode {
  id: string;
  label: string;
  prob: number;
  height: number;
  isComposite: boolean;
  left?: HNode;
  right?: HNode;
  code?: string;
}

function buildHuffman(
  items: { label: string; prob: number }[],
  minVariance: boolean
): { root: HNode | null; codes: { label: string; prob: number; code: string }[] } {
  if (items.length === 0) return { root: null, codes: [] };
  let nodes: HNode[] = items.map((it, idx) => ({
    id: `leaf-${idx}`,
    label: it.label,
    prob: it.prob,
    height: 0,
    isComposite: false,
  }));
  let uid = 0;
  while (nodes.length > 1) {
    nodes.sort((a, b) => {
      const diff = a.prob - b.prob;
      if (Math.abs(diff) > 1e-9) return diff;
      // Smaller prob pops first. For Minimum Variance, composite nodes sit HIGHER (larger prob/end of asc list)
      // so single nodes pop first! For non-min-var, composite pops first.
      if (minVariance) {
        if (a.isComposite !== b.isComposite) return a.isComposite ? 1 : -1;
        return a.height - b.height;
      } else {
        if (a.isComposite !== b.isComposite) return a.isComposite ? -1 : 1;
        return b.height - a.height;
      }
    });
    const small1 = nodes.shift()!;
    const small2 = nodes.shift()!;
    const parent: HNode = {
      id: `int-${uid++}`,
      label: `${(small1.prob + small2.prob).toFixed(2)}`,
      prob: small1.prob + small2.prob,
      height: Math.max(small1.height, small2.height) + 1,
      isComposite: true,
      left: small2.prob >= small1.prob ? small2 : small1,
      right: small2.prob >= small1.prob ? small1 : small2,
    };
    nodes.push(parent);
  }
  const root = nodes[0];
  const codes: { label: string; prob: number; code: string }[] = [];
  const walk = (n: HNode, prefix: string) => {
    n.code = prefix;
    if (!n.left && !n.right) {
      codes.push({ label: n.label, prob: n.prob, code: prefix || '0' });
    } else {
      if (n.left) walk(n.left, prefix + '0');
      if (n.right) walk(n.right, prefix + '1');
    }
  };
  walk(root, '');
  codes.sort((a, b) => b.prob - a.prob);
  return { root, codes };
}

function layoutBinaryTree(root: HNode | null) {
  if (!root) return { nodes: [], edges: [], width: 640, height: 260 };
  const leafCount = (n: HNode): number => (!n.left && !n.right ? 1 : (n.left ? leafCount(n.left) : 0) + (n.right ? leafCount(n.right) : 0));
  const maxDepth = (n: HNode): number => (!n.left && !n.right ? 0 : 1 + Math.max(n.left ? maxDepth(n.left) : 0, n.right ? maxDepth(n.right) : 0));
  const totalLeaves = leafCount(root);
  const depth = maxDepth(root);
  const width = Math.max(600, totalLeaves * 92);
  const height = Math.max(220, (depth + 1) * 56 + 44);

  const positioned: { node: HNode; x: number; y: number }[] = [];
  const edges: { x1: number; y1: number; x2: number; y2: number; bit: '0' | '1' }[] = [];
  let cursor = 0;

  const assign = (n: HNode, d: number): number => {
    const y = 32 + d * 56;
    if (!n.left && !n.right) {
      const x = 48 + cursor * ((width - 96) / Math.max(1, totalLeaves - 1));
      cursor++;
      positioned.push({ node: n, x, y });
      return x;
    }
    const lx = n.left ? assign(n.left, d + 1) : 0;
    const rx = n.right ? assign(n.right, d + 1) : lx;
    const x = (lx + rx) / 2;
    positioned.push({ node: n, x, y });
    if (n.left) edges.push({ x1: x, y1: y, x2: lx, y2: 32 + (d + 1) * 56, bit: '0' });
    if (n.right) edges.push({ x1: x, y1: y, x2: rx, y2: 32 + (d + 1) * 56, bit: '1' });
    return x;
  };
  assign(root, 0);
  return { nodes: positioned, edges, width, height };
}

const HUFFMAN_PRESETS = [
  {
    name: '2025 Q.1(c) (6 symbols)',
    items: [
      { label: 'a1', prob: 0.35 },
      { label: 'a2', prob: 0.20 },
      { label: 'a3', prob: 0.15 },
      { label: 'a4', prob: 0.15 },
      { label: 'a5', prob: 0.10 },
      { label: 'a6', prob: 0.05 },
    ],
  },
  {
    name: 'Min-Variance Tie Demo',
    items: [
      { label: 'a1', prob: 0.40 },
      { label: 'a2', prob: 0.20 },
      { label: 'a3', prob: 0.20 },
      { label: 'a4', prob: 0.10 },
      { label: 'a5', prob: 0.10 },
    ],
  },
  {
    name: 'Uniform-ish 4 Symbols',
    items: [
      { label: 'A', prob: 0.40 },
      { label: 'B', prob: 0.30 },
      { label: 'C', prob: 0.20 },
      { label: 'D', prob: 0.10 },
    ],
  },
];

export const VisHuffmanTree: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [minVar, setMinVar] = useState(true);
  const items = HUFFMAN_PRESETS[presetIdx].items;

  const { root, codes } = useMemo(() => buildHuffman(items, minVar), [items, minVar]);
  const layout = useMemo(() => layoutBinaryTree(root), [root]);

  const entropy = items.reduce((s, it) => s - it.prob * Math.log2(it.prob), 0);
  const avgLen = codes.reduce((s, c) => s + c.prob * c.code.length, 0);
  const variance = codes.reduce((s, c) => s + c.prob * Math.pow(c.code.length - avgLen, 2), 0);

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {HUFFMAN_PRESETS.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                presetIdx === idx
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMinVar((v) => !v)}
          className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
            minVar
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          Tie-Break: {minVar ? 'Minimum Variance (Merged Highest)' : 'Standard (Merged Lowest)'}
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-950/40">
        <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="w-full min-w-[480px] h-auto">
          {layout.edges.map((e, i) => (
            <g key={i}>
              <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#94a3b8" strokeWidth="1.8" />
              <circle cx={(e.x1 + e.x2) / 2} cy={(e.y1 + e.y2) / 2} r="9" fill={e.bit === '0' ? '#dbeafe' : '#fef3c7'} />
              <text
                x={(e.x1 + e.x2) / 2}
                y={(e.y1 + e.y2) / 2 + 3.5}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={e.bit === '0' ? '#1d4ed8' : '#b45309'}
              >
                {e.bit}
              </text>
            </g>
          ))}
          {layout.nodes.map(({ node, x, y }) => {
            const isLeaf = !node.left && !node.right;
            return (
              <g key={node.id}>
                <rect
                  x={x - (isLeaf ? 30 : 22)}
                  y={y - 16}
                  width={isLeaf ? 60 : 44}
                  height={32}
                  rx={isLeaf ? 8 : 16}
                  fill={isLeaf ? '#eff6ff' : '#ffffff'}
                  stroke={isLeaf ? '#2563eb' : '#64748b'}
                  strokeWidth={isLeaf ? '2' : '1.5'}
                />
                <text x={x} y={y - 1} textAnchor="middle" fontSize="11" fontWeight="700" fill={isLeaf ? '#1e3a8a' : '#334155'}>
                  {isLeaf ? `${node.label} (${node.prob.toFixed(2)})` : node.prob.toFixed(2)}
                </text>
                {isLeaf && (
                  <text x={x} y={y + 11} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#059669">
                    {node.code}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 overflow-hidden dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-3 py-1.5">Symbol</th>
                <th className="px-3 py-1.5">Prob pᵢ</th>
                <th className="px-3 py-1.5">Codeword</th>
                <th className="px-3 py-1.5">Length lᵢ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800">
              {codes.map((c) => (
                <tr key={c.label}>
                  <td className="px-3 py-1 font-semibold">{c.label}</td>
                  <td className="px-3 py-1">{c.prob.toFixed(2)}</td>
                  <td className="px-3 py-1 text-blue-600 dark:text-blue-400 font-bold">{c.code}</td>
                  <td className="px-3 py-1">{c.code.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-3 gap-2 content-start">
          <div className="rounded-lg bg-slate-100 p-2.5 dark:bg-slate-800">
            <div className="text-[11px] text-slate-500">Entropy H(S)</div>
            <div className="font-mono text-base font-bold">{entropy.toFixed(4)}</div>
          </div>
          <div className="rounded-lg bg-blue-50 p-2.5 dark:bg-blue-950/40">
            <div className="text-[11px] text-blue-700 dark:text-blue-300">Expected L̄</div>
            <div className="font-mono text-base font-bold text-blue-900 dark:text-blue-100">{avgLen.toFixed(4)}</div>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
            <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Variance σ²</div>
            <div className="font-mono text-base font-bold text-emerald-900 dark:text-emerald-100">{variance.toFixed(4)}</div>
          </div>
          <div className="col-span-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
            Toggle <strong>Minimum Variance</strong> above to see how tie-breaking preserves the same optimal <strong>L̄ = {avgLen.toFixed(2)}</strong> while minimizing codeword length spread <strong>σ²</strong>!
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 2.2 Adaptive Huffman (FGK) Step-by-Step Tree Animator
// =========================================================
interface FgkSnapNode {
  num: number;
  weight: number;
  sym: string | null;
  left?: FgkSnapNode;
  right?: FgkSnapNode;
}
interface FgkStep {
  step: number;
  char: string;
  isNew: boolean;
  emitted: string;
  swaps: string[];
  tree: FgkSnapNode;
}

function buildFgkTrace(str: string): FgkStep[] {
  const clean = str.toLowerCase().replace(/[^a-z]/g, '') || 'aardvark';
  const e = 4;
  const r = 10;
  const fixedCode = (ch: string) => {
    const k = ch.charCodeAt(0) - 97 + 1;
    if (k <= 2 * r) return (k - 1).toString(2).padStart(e + 1, '0');
    return (k - r - 1).toString(2).padStart(e, '0');
  };

  interface LiveNode {
    num: number;
    weight: number;
    sym: string | null;
    parent: LiveNode | null;
    left: LiveNode | null;
    right: LiveNode | null;
  }

  let nyt: LiveNode = { num: 51, weight: 0, sym: 'NYT', parent: null, left: null, right: null };
  const root = nyt;
  const seen = new Map<string, LiveNode>();
  const all: LiveNode[] = [nyt];

  const getPath = (n: LiveNode) => {
    const bits: string[] = [];
    let c: LiveNode | null = n;
    while (c && c.parent) {
      bits.push(c.parent.left === c ? '0' : '1');
      c = c.parent;
    }
    return bits.reverse().join('');
  };

  const cloneSnap = (n: LiveNode): FgkSnapNode => ({
    num: n.num,
    weight: n.weight,
    sym: n.sym,
    left: n.left ? cloneSnap(n.left) : undefined,
    right: n.right ? cloneSnap(n.right) : undefined,
  });

  const steps: FgkStep[] = [];
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const isNew = !seen.has(ch);
    const emitted = isNew
      ? `${getPath(nyt) ? getPath(nyt) + ' + ' : ''}${fixedCode(ch)}`
      : getPath(seen.get(ch)!);

    const swaps: string[] = [];
    let cur: LiveNode | null = null;
    if (isNew) {
      const oldNyt = nyt;
      const newNyt: LiveNode = { num: oldNyt.num - 2, weight: 0, sym: 'NYT', parent: oldNyt, left: null, right: null };
      const leaf: LiveNode = { num: oldNyt.num - 1, weight: 1, sym: ch, parent: oldNyt, left: null, right: null };
      oldNyt.sym = null;
      oldNyt.left = newNyt;
      oldNyt.right = leaf;
      oldNyt.weight = 1;
      nyt = newNyt;
      seen.set(ch, leaf);
      all.push(newNyt, leaf);
      cur = oldNyt.parent;
    } else {
      cur = seen.get(ch)!;
    }

    while (cur !== null) {
      const cands = all.filter((n) => n.weight === cur!.weight && n.num > cur!.num && n !== cur!.parent);
      if (cands.length > 0) {
        const hi = cands.reduce((a, b) => (a.num > b.num ? a : b));
        swaps.push(`Swap #${cur.num}(${cur.sym || 'int'}) ↔ #${hi.num}(${hi.sym || 'int'}) [w=${cur.weight}]`);
        const pa = cur.parent;
        const pb = hi.parent;
        if (pa === pb && pa) {
          const tmp = pa.left;
          pa.left = pa.right;
          pa.right = tmp;
        } else {
          if (pa) {
            if (pa.left === cur) pa.left = hi;
            else pa.right = hi;
          }
          if (pb) {
            if (pb.left === hi) pb.left = cur;
            else pb.right = cur;
          }
          cur.parent = pb;
          hi.parent = pa;
        }
        const tmpNum = cur.num;
        cur.num = hi.num;
        hi.num = tmpNum;
      }
      cur.weight += 1;
      cur = cur.parent;
    }

    steps.push({
      step: i + 1,
      char: ch,
      isNew,
      emitted,
      swaps,
      tree: cloneSnap(root),
    });
  }
  return steps;
}

export const VisAdaptiveHuffman: React.FC = () => {
  const [text, setText] = useState('aardvark');
  const trace = useMemo(() => buildFgkTrace(text), [text]);
  const [idx, setIdx] = useState(0);
  const safeIdx = Math.min(idx, Math.max(0, trace.length - 1));
  const current = trace[safeIdx];

  // Layout FGK snap tree
  const layout = useMemo(() => {
    if (!current) return { nodes: [], edges: [], w: 560, h: 220 };
    const countL = (n: FgkSnapNode): number => (!n.left && !n.right ? 1 : (n.left ? countL(n.left) : 0) + (n.right ? countL(n.right) : 0));
    const maxD = (n: FgkSnapNode): number => (!n.left && !n.right ? 0 : 1 + Math.max(n.left ? maxD(n.left) : 0, n.right ? maxD(n.right) : 0));
    const leaves = countL(current.tree);
    const depth = maxD(current.tree);
    const w = Math.max(560, leaves * 88);
    const h = Math.max(210, (depth + 1) * 58 + 38);
    const nodes: { n: FgkSnapNode; x: number; y: number }[] = [];
    const edges: { x1: number; y1: number; x2: number; y2: number; bit: string }[] = [];
    let cursor = 0;
    const walk = (n: FgkSnapNode, d: number): number => {
      const y = 30 + d * 58;
      if (!n.left && !n.right) {
        const x = 48 + (leaves === 1 ? (w - 96) / 2 : cursor * ((w - 96) / (leaves - 1)));
        cursor++;
        nodes.push({ n, x, y });
        return x;
      }
      const lx = n.left ? walk(n.left, d + 1) : 0;
      const rx = n.right ? walk(n.right, d + 1) : lx;
      const x = (lx + rx) / 2;
      nodes.push({ n, x, y });
      if (n.left) edges.push({ x1: x, y1: y, x2: lx, y2: 30 + (d + 1) * 58, bit: '0' });
      if (n.right) edges.push({ x1: x, y1: y, x2: rx, y2: 30 + (d + 1) * 58, bit: '1' });
      return x;
    };
    walk(current.tree, 0);
    return { nodes, edges, w, h };
  }, [current]);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setText('aardvark');
              setIdx(0);
            }}
            className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
          >
            Preset: aardvark (2024 OR)
          </button>
          <button
            type="button"
            onClick={() => {
              setText('abca');
              setIdx(0);
            }}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            Preset: abca (2025)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40 dark:border-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs font-semibold px-2">
            Step {safeIdx + 1} / {trace.length}
          </span>
          <button
            type="button"
            disabled={safeIdx >= trace.length - 1}
            onClick={() => setIdx((i) => Math.min(trace.length - 1, i + 1))}
            className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40 dark:border-slate-700"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-800 dark:border-slate-700"
            title="Reset to Step 1"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={text}
          maxLength={14}
          onChange={(e) => {
            setText(e.target.value);
            setIdx(0);
          }}
          placeholder="Letters a-z..."
          className="w-44 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <div className="flex flex-wrap gap-1">
          {trace.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={`h-7 min-w-7 rounded px-2 font-mono text-xs font-bold transition ${
                i === safeIdx
                  ? 'bg-blue-600 text-white shadow-xs'
                  : i < safeIdx
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {s.char}
            </button>
          ))}
        </div>
      </div>

      {current && (
        <>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg bg-slate-100 p-2.5 dark:bg-slate-800">
              <span className="text-slate-500">Incoming Symbol:</span>{' '}
              <span className="font-mono font-bold text-base">'{current.char}'</span>{' '}
              <span className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${current.isNew ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                {current.isNew ? 'NEW (via NYT)' : 'EXISTING'}
              </span>
            </div>
            <div className="rounded-lg bg-blue-50 p-2.5 dark:bg-blue-950/40">
              <span className="text-blue-700 dark:text-blue-300">Emitted Bits:</span>{' '}
              <span className="font-mono font-bold text-blue-900 dark:text-blue-100">{current.emitted}</span>
            </div>
            <div className="rounded-lg bg-amber-50 p-2.5 dark:bg-amber-950/40">
              <span className="text-amber-700 dark:text-amber-300">Sibling Swaps:</span>{' '}
              <span className="font-mono font-semibold text-amber-900 dark:text-amber-100">
                {current.swaps.length ? current.swaps.join('; ') : 'None needed'}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-950/40">
            <svg viewBox={`0 0 ${layout.w} ${layout.h}`} className="w-full min-w-[460px] h-auto">
              {layout.edges.map((e, i) => (
                <g key={i}>
                  <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#94a3b8" strokeWidth="1.8" />
                  <text x={(e.x1 + e.x2) / 2 + (e.bit === '0' ? -9 : 7)} y={(e.y1 + e.y2) / 2} fontSize="10" fontWeight="700" fill="#475569">
                    {e.bit}
                  </text>
                </g>
              ))}
              {layout.nodes.map(({ n, x, y }) => {
                const isNyt = n.sym === 'NYT';
                const isLeaf = !n.left && !n.right;
                return (
                  <g key={n.num}>
                    <rect
                      x={x - 32}
                      y={y - 16}
                      width="64"
                      height="32"
                      rx={isLeaf ? 8 : 16}
                      fill={isNyt ? '#fef3c7' : isLeaf ? '#eff6ff' : '#ffffff'}
                      stroke={isNyt ? '#d97706' : isLeaf ? '#2563eb' : '#64748b'}
                      strokeWidth="1.8"
                    />
                    <text x={x} y={y - 1} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isNyt ? '#92400e' : isLeaf ? '#1e3a8a' : '#334155'}>
                      {n.sym ? `${n.sym}` : 'node'}
                    </text>
                    <text x={x} y={y + 11} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#475569">
                      #{n.num} w={n.weight}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </>
      )}
    </div>
  );
};

// =========================================================
// 2.3 & 2.4 Golomb & Rice Code Visualizer
// =========================================================
export const VisGolombRice: React.FC = () => {
  const [m, setM] = useState(9);
  const [nVal, setNVal] = useState(8);

  const c = Math.ceil(Math.log2(m));
  const t = Math.pow(2, c) - m;
  const isPowerOf2 = (m & (m - 1)) === 0;

  const encodeGolomb = (n: number) => {
    const q = Math.floor(n / m);
    const r = n % m;
    const unary = '1'.repeat(q) + '0';
    let remBits = '';
    if (c === 0) remBits = '';
    else if (r < t) remBits = r.toString(2).padStart(c - 1, '0');
    else remBits = (r + t).toString(2).padStart(c, '0');
    return { n, q, r, unary, remBits, total: unary + remBits };
  };

  const single = encodeGolomb(nVal);
  const sampleRange = m === 9 ? [8, 9, 10, 11, 12, 13] : Array.from({ length: 10 }, (_, i) => i);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setM(9); setNVal(10); }}
            className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300"
          >
            2023 Q.2 OR: m=9 (n=8..13)
          </button>
          <button
            type="button"
            onClick={() => { setM(7); setNVal(4); }}
            className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300"
          >
            2025 Q.2(a): m=7 (n=0..9)
          </button>
          <button
            type="button"
            onClick={() => { setM(4); setNVal(13); }}
            className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
          >
            Rice Mode: m=4 (k=2)
          </button>
        </div>
        {isPowerOf2 && (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            Power of 2 (m = 2^{Math.log2(m)}) ⇒ Exact Rice Code!
          </span>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <div className="flex justify-between text-xs font-medium">
            <span>Parameter m = {m}</span>
            <span className="font-mono text-slate-500">c = ⌈log₂({m})⌉ = {c}, t = 2^{c}−{m} = {t}</span>
          </div>
          <input type="range" min={2} max={16} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium">
            <span>Integer to Encode n = {nVal}</span>
            <span className="font-mono text-slate-500">q = {single.q}, r = {single.r}</span>
          </div>
          <input type="range" min={0} max={25} value={nVal} onChange={(e) => setNVal(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      {/* Visual Bit Split */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Bit Decomposition for n = {nVal}:</span>
        <div className="flex items-center font-mono text-sm font-bold">
          <span className="rounded-l-md bg-amber-100 px-2.5 py-1 text-amber-900 border border-amber-300" title="Unary Quotient q">
            {single.unary}
          </span>
          <span className="rounded-r-md bg-blue-100 px-2.5 py-1 text-blue-900 border border-l-0 border-blue-300" title="Truncated Binary Remainder r">
            {single.remBits || '∅'}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          (<span className="text-amber-700 font-semibold">Unary q={single.q}</span> +{' '}
          <span className="text-blue-700 font-semibold">
            {single.r < t ? `${c - 1}-bit bin(${single.r})` : `${c}-bit bin(${single.r}+${t}=${single.r + t})`}
          </span>)
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr>
              <th className="px-2.5 py-1.5">n</th>
              <th className="px-2.5 py-1.5">q</th>
              <th className="px-2.5 py-1.5">Unary</th>
              <th className="px-2.5 py-1.5">r</th>
              <th className="px-2.5 py-1.5">Remainder</th>
              <th className="px-2.5 py-1.5">Golomb/Rice Code</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800">
            {sampleRange.map((num) => {
              const row = encodeGolomb(num);
              return (
                <tr key={num} className={num === nVal ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''}>
                  <td className="px-2.5 py-1 font-bold">{row.n}</td>
                  <td className="px-2.5 py-1">{row.q}</td>
                  <td className="px-2.5 py-1 text-amber-700 dark:text-amber-300">{row.unary}</td>
                  <td className="px-2.5 py-1">{row.r}</td>
                  <td className="px-2.5 py-1 text-blue-700 dark:text-blue-300">{row.remBits}</td>
                  <td className="px-2.5 py-1 font-bold">{row.total}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// =========================================================
// 2.5 Tunstall Codebook Expansion Visualizer
// =========================================================
export const VisTunstallTree: React.FC = () => {
  const [step, setStep] = useState<0 | 1 | 2>(2);
  const stepsData = [
    {
      title: 'Step 0 (Initial): 3 Leaves (A=0.70, B=0.20, C=0.10)',
      leaves: [
        { phrase: 'A', prob: 0.70, code: '000' },
        { phrase: 'B', prob: 0.20, code: '001' },
        { phrase: 'C', prob: 0.10, code: '010' },
      ],
      expanded: 'None yet',
    },
    {
      title: 'Step 1: Expand Highest Leaf "A (0.70)" → 5 Leaves',
      leaves: [
        { phrase: 'AA', prob: 0.49, code: '000' },
        { phrase: 'B', prob: 0.20, code: '001' },
        { phrase: 'AB', prob: 0.14, code: '010' },
        { phrase: 'C', prob: 0.10, code: '011' },
        { phrase: 'AC', prob: 0.07, code: '100' },
      ],
      expanded: 'A (0.70)',
    },
    {
      title: 'Step 2 (Final for 3-bit, ≤8 leaves): Expand "AA (0.49)" → 7 Leaves',
      leaves: [
        { phrase: 'AAA', prob: 0.343, code: '000' },
        { phrase: 'B', prob: 0.200, code: '001' },
        { phrase: 'AB', prob: 0.140, code: '010' },
        { phrase: 'C', prob: 0.100, code: '011' },
        { phrase: 'AAB', prob: 0.098, code: '100' },
        { phrase: 'AC', prob: 0.070, code: '101' },
        { phrase: 'AAC', prob: 0.049, code: '110' },
      ],
      expanded: 'AA (0.49)',
    },
  ];
  const cur = stepsData[step];
  const avgPhraseLen = cur.leaves.reduce((s, l) => s + l.prob * l.phrase.length, 0);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Alphabet {'{A: 0.7, B: 0.2, C: 0.1}'}, Fixed Width n = 3 bits (Max 2³ = 8 leaves)
        </span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s as 0 | 1 | 2)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                step === s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Iteration {s}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
        <div className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">{cur.title}</div>
        <div className="flex flex-wrap gap-2">
          {cur.leaves.map((l) => (
            <div key={l.phrase} className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-center shadow-2xs dark:border-blue-900 dark:bg-slate-900">
              <div className="font-mono text-sm font-bold text-blue-700 dark:text-blue-300">{l.phrase}</div>
              <div className="text-[11px] text-slate-500">P = {l.prob.toFixed(3)}</div>
              <div className="mt-1 rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {l.code}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
        <span>Expected Phrase Length: <strong className="font-mono">{avgPhraseLen.toFixed(2)} symbols/codeword</strong></span>
        <span>Rate: <strong className="font-mono">{(3 / avgPhraseLen).toFixed(3)} bits/symbol</strong></span>
      </div>
    </div>
  );
};

// =========================================================
// 2.6 Applications of Huffman Coding Diagram
// =========================================================
export const VisHuffmanApps: React.FC = () => {
  const [tab, setTab] = useState<'text' | 'image' | 'audio'>('text');
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex flex-wrap gap-2">
        {(['text', 'image', 'audio'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
              tab === t ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
            }`}
          >
            {t === 'image' ? 'Lossless Image Compression' : t === 'text' ? 'Text Compression' : 'Audio Compression (MP3/AAC)'}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 720 118" className="w-full h-auto">
        <defs>
          <marker id="arrHApp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
          </marker>
        </defs>
        <rect x="12" y="26" width="145" height="62" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="84" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
          {tab === 'text' ? 'Raw Text / Bytes' : tab === 'image' ? 'Raw Image Pixels' : 'PCM Audio Signal'}
        </text>
        <text x="84" y="70" textAnchor="middle" fontSize="10" fill="#3b82f6">
          {tab === 'text' ? 'Skewed ASCII chars' : tab === 'image' ? 'Correlated neighbors' : 'Time-domain waveform'}
        </text>

        <line x1="157" y1="57" x2="205" y2="57" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrHApp)" />

        <rect x="209" y="26" width="215" height="62" rx="10" fill="#ffffff" stroke="#6366f1" strokeWidth="1.5" />
        <text x="316" y="51" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">
          {tab === 'text' ? 'LZ77 Match / BWT+MTF' : tab === 'image' ? 'Spatial Predictor (N,W,NW)' : 'MDCT + Psychoacoustic Quant.'}
        </text>
        <text x="316" y="70" textAnchor="middle" fontSize="10" fill="#4f46e5">
          {tab === 'text' ? 'Produces skewed tokens/runs' : tab === 'image' ? 'Residuals e = X − X̂ near 0' : 'Sparse quantized spectral lines'}
        </text>

        <line x1="424" y1="57" x2="472" y2="57" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrHApp)" />

        <rect x="476" y="22" width="232" height="70" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
        <text x="592" y="49" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
          {tab === 'audio' ? 'Multi-Table Huffman (32/12)' : 'Canonical / Modified Huffman'}
        </text>
        <text x="592" y="68" textAnchor="middle" fontSize="10" fill="#047857">
          {tab === 'text' ? 'ZIP, gzip, bzip2, pack' : tab === 'image' ? 'Old JPEG, PNG, CCITT Fax' : 'MP3 & AAC Bitstream'}
        </text>
      </svg>
    </div>
  );
};

// =========================================================
// 2.7 Arithmetic Coding Interval Zoom & Tag Decoder
// =========================================================
interface ArithStep {
  step: number;
  sym: string;
  low: number;
  high: number;
  range: number;
  scaled?: number;
}

export const VisArithmeticCoding: React.FC = () => {
  const [preset, setPreset] = useState<'bacba' | 'abcabd' | 'decode2025'>('bacba');

  const data = useMemo(() => {
    const cdfMap =
      preset === 'bacba'
        ? [
            { sym: 'A', p: 0.5, c0: 0.0, c1: 0.5 },
            { sym: 'B', p: 0.3, c0: 0.5, c1: 0.8 },
            { sym: 'C', p: 0.2, c0: 0.8, c1: 1.0 },
          ]
        : [
            { sym: 'A', p: 0.4, c0: 0.0, c1: 0.4 },
            { sym: 'B', p: 0.3, c0: 0.4, c1: 0.7 },
            { sym: 'C', p: 0.2, c0: 0.7, c1: 0.9 },
            { sym: 'D', p: 0.1, c0: 0.9, c1: 1.0 },
          ];

    const steps: ArithStep[] = [];
    let l = 0;
    let u = 1;
    if (preset === 'decode2025') {
      const tag = 0.128192;
      for (let i = 0; i < 6; i++) {
        const r = u - l;
        const scaled = (tag - l) / r;
        const found = cdfMap.find((x) => scaled >= x.c0 - 1e-12 && scaled < x.c1 - 1e-12) || cdfMap[0];
        const nl = l + r * found.c0;
        const nu = l + r * found.c1;
        steps.push({ step: i + 1, sym: found.sym, low: nl, high: nu, range: r, scaled });
        l = nl;
        u = nu;
      }
      return { cdfMap, steps, finalTag: tag, word: steps.map((s) => s.sym).join(''), mode: 'decode' as const };
    } else {
      const str = preset === 'bacba' ? 'BACBA' : 'ABCABD';
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        const found = cdfMap.find((x) => x.sym === ch)!;
        const r = u - l;
        const nl = l + r * found.c0;
        const nu = l + r * found.c1;
        steps.push({ step: i + 1, sym: ch, low: nl, high: nu, range: r });
        l = nl;
        u = nu;
      }
      return { cdfMap, steps, finalTag: (l + u) / 2, word: str, mode: 'encode' as const };
    }
  }, [preset]);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setPreset('bacba')}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'bacba' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          2023 Q.2(c): Encode "BACBA"
        </button>
        <button
          type="button"
          onClick={() => setPreset('decode2025')}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'decode2025' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          2025 Q.3(c): Decode Tag 0.128192
        </button>
        <button
          type="button"
          onClick={() => setPreset('abcabd')}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${preset === 'abcabd' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          2025 Q.3 OR(c): Encode "ABCABD"
        </button>
      </div>

      {/* Nested Interval Zoom Bars */}
      <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex flex-wrap justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span>Interval Subdivision Zoom ({data.mode === 'decode' ? `Tag = ${data.finalTag}` : `String = "${data.word}"`})</span>
          <span className="font-mono text-emerald-700 dark:text-emerald-300">
            Result: {data.mode === 'decode' ? `"${data.word}"` : `Tag = ${data.finalTag.toFixed(6)}`}
          </span>
        </div>

        <div className="space-y-1.5">
          {data.steps.map((st, idx) => {
            const prevL = idx === 0 ? 0 : data.steps[idx - 1].low;
            const prevH = idx === 0 ? 1 : data.steps[idx - 1].high;
            const span = prevH - prevL;
            const leftPct = ((st.low - prevL) / span) * 100;
            const widthPct = ((st.high - st.low) / span) * 100;
            return (
              <div key={st.step} className="grid grid-cols-[95px_1fr_175px] items-center gap-2 text-xs">
                <div className="font-mono font-bold text-slate-700 dark:text-slate-200">
                  Step {st.step}: <span className="text-blue-600 dark:text-blue-400">{st.sym}</span>
                </div>
                <div className="relative h-6 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  {data.cdfMap.map((c) => (
                    <div
                      key={c.sym}
                      style={{ left: `${c.c0 * 100}%`, width: `${c.p * 100}%` }}
                      className="absolute top-0 bottom-0 border-r border-white/60 flex items-center justify-center text-[10px] font-mono text-slate-500"
                    >
                      {c.sym}
                    </div>
                  ))}
                  <div
                    style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 2)}%` }}
                    className="absolute top-0.5 bottom-0.5 rounded bg-blue-600/80 ring-2 ring-blue-300 flex items-center justify-center text-[10px] font-bold text-white"
                  >
                    {st.sym}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-right text-slate-600 dark:text-slate-300">
                  [{st.low.toFixed(5)}, {st.high.toFixed(5)})
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 2.8 Huffman vs Arithmetic Efficiency Visual
// =========================================================
export const VisHuffmanVsArithmetic: React.FC = () => {
  const [p0, setP0] = useState(0.95);
  const p1 = 1 - p0;
  const entropy = -p0 * Math.log2(p0) - p1 * Math.log2(p1);
  const huffmanSingle = 1.0; // 2-symbol prefix code always takes 1 bit/symbol!
  const arithEst = entropy + 0.01;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="flex justify-between text-xs font-semibold">
          <span>Binary Source Skewness: P(0) = {p0.toFixed(2)}, P(1) = {p1.toFixed(2)}</span>
          <span className="font-mono text-blue-600">Entropy H = {entropy.toFixed(3)} bits/sym</span>
        </div>
        <input type="range" min={0.5} max={0.99} step={0.01} value={p0} onChange={(e) => setP0(Number(e.target.value))} className="w-full mt-1" />
      </div>

      <div className="space-y-2 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span>Single-Symbol Huffman Coding (min 1 bit/sym floor)</span>
            <span className="font-mono font-bold text-rose-600">{huffmanSingle.toFixed(3)} bits/sym</span>
          </div>
          <div className="h-5 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div style={{ width: '100%' }} className="h-full bg-rose-500/80" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>Arithmetic Coding (fractional bits per symbol)</span>
            <span className="font-mono font-bold text-emerald-600">{arithEst.toFixed(3)} bits/sym</span>
          </div>
          <div className="h-5 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div style={{ width: `${Math.min(100, arithEst * 100)}%` }} className="h-full bg-emerald-500/85 transition-all" />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>Shannon Entropy Bound H(S)</span>
            <span className="font-mono font-bold text-blue-600">{entropy.toFixed(3)} bits/sym</span>
          </div>
          <div className="h-5 w-full rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div style={{ width: `${Math.min(100, entropy * 100)}%` }} className="h-full bg-blue-500/85 transition-all" />
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">
        When P(0) = 0.95, single-symbol Huffman requires <strong>{(1 / entropy).toFixed(1)}×</strong> more bits than entropy, whereas Arithmetic Coding hugs the Shannon limit closely!
      </p>
    </div>
  );
};
