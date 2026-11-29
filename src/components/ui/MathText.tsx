import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  latex,
  displayMode = true,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders prose containing inline $...$ or display $$...$$ LaTeX as well as **bold** and `code`.
 */
export const RichText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = useMemo(() => {
    // Match code spans (`...`) first so literal $ inside code is never parsed as math,
    // then block math ($$...$$) and inline math ($...$).
    const tokens: { type: 'text' | 'code' | 'inline-math' | 'block-math'; value: string }[] = [];
    const regex = /(`[^`]+`|\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('`')) {
        tokens.push({ type: 'code', value: raw.slice(1, -1) });
      } else if (raw.startsWith('$$')) {
        tokens.push({ type: 'block-math', value: raw.slice(2, -2).trim() });
      } else {
        tokens.push({ type: 'inline-math', value: raw.slice(1, -1).trim() });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  const renderStyledText = (segment: string, keyPrefix: string) => {
    // Handle **bold**
    const subParts = segment.split(/(\*\*[^*]+\*\*)/g);
    return subParts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`${keyPrefix}-${i}`} className="font-semibold text-slate-900 dark:text-slate-100">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>;
    });
  };

  return (
    <span className={className}>
      {parts.map((tok, idx) => {
        if (tok.type === 'code') {
          return (
            <code
              key={idx}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300"
            >
              {tok.value}
            </code>
          );
        }
        if (tok.type === 'block-math') {
          return <MathBlock key={idx} latex={tok.value} displayMode={true} className="block my-2" />;
        }
        if (tok.type === 'inline-math') {
          return <MathBlock key={idx} latex={tok.value} displayMode={false} />;
        }
        return <React.Fragment key={idx}>{renderStyledText(tok.value, `t${idx}`)}</React.Fragment>;
      })}
    </span>
  );
};
