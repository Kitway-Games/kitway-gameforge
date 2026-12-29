import React from 'react';

interface MarkdownViewProps {
  content: string;
  omitFirstH1?: boolean;
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let part = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-${part++}`}
          className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[12px] text-teal-200"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-${part++}`} className="font-semibold text-slate-100">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('[')) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        const href = m[2];
        const safeExternal = /^https?:\/\//i.test(href);
        if (safeExternal) {
          nodes.push(
            <a
              key={`${keyPrefix}-${part++}`}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-teal-300 underline decoration-teal-500/40 underline-offset-2 hover:text-teal-200"
            >
              {m[1]}
            </a>,
          );
        } else {
          nodes.push(
            <span key={`${keyPrefix}-${part++}`} className="font-mono text-[12px] text-slate-300">
              {m[1]} ({href})
            </span>,
          );
        }
      } else {
        nodes.push(token);
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function MarkdownView({ content, omitFirstH1 = false }: MarkdownViewProps) {
  // Strip optional YAML frontmatter block for cleaner reading
  let body = content;
  if (body.startsWith('---\n')) {
    const end = body.indexOf('\n---\n', 4);
    if (end !== -1) {
      body = body.slice(end + 5);
    }
  }
  if (omitFirstH1) {
    body = body.replace(/^\s*#\s+[^\n]+\n+/, '');
  }

  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push(
        <pre
          key={blockKey++}
          className="my-3 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-[12px] leading-relaxed text-slate-200"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && /^\|?[\s:|-]+\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(parseRow(lines[i]));
        i++;
      }
      elements.push(
        <div key={blockKey++} className="my-3 overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-300">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="border-b border-slate-800 px-3 py-2 font-semibold">
                    {renderInline(h, `th-${blockKey}-${idx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/60 text-slate-300">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-900/40">
                  {r.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 align-top">
                      {renderInline(cell, `td-${blockKey}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const cls =
        level === 1
          ? 'mt-2 mb-3 text-xl font-semibold text-slate-50 tracking-tight'
          : level === 2
            ? 'mt-5 mb-2 border-b border-slate-800 pb-1.5 text-base font-semibold text-slate-100'
            : 'mt-4 mb-1.5 text-sm font-semibold text-slate-200';
      elements.push(
        <div key={blockKey++} className={cls}>
          {renderInline(text, `h-${blockKey}`)}
        </div>,
      );
      i++;
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={blockKey++} className="my-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `li-${blockKey}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol key={blockKey++} className="my-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ol-${blockKey}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      elements.push(
        <blockquote
          key={blockKey++}
          className="my-3 rounded-md border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-sm text-slate-300"
        >
          {renderInline(quoteLines.join(' '), `bq-${blockKey}`)}
        </blockquote>,
      );
      continue;
    }

    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('>') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    elements.push(
      <p key={blockKey++} className="my-2 text-sm leading-relaxed text-slate-300">
        {renderInline(paraLines.join(' '), `p-${blockKey}`)}
      </p>,
    );
  }

  return <div className="max-w-none">{elements}</div>;
}
