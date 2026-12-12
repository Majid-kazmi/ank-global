import React from 'react';

/**
 * Renders the simple markdown used in article content:
 * "### " headings, "- " bullet lists, "1. " numbered lists,
 * **bold**, _italic_ (whole line) and plain paragraphs.
 */
function inline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={`${keyPrefix}-${i}`} className="font-semibold text-[#090A0C]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>
    )
  );
}

export default function ArticleBody({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let list: { type: 'ul' | 'ol'; items: string[] } | null = null;

  const flushList = () => {
    if (!list) return;
    const k = `list-${blocks.length}`;
    const items = list.items.map((it, i) => (
      <li key={`${k}-${i}`} className="pl-1">
        {inline(it, `${k}-${i}`)}
      </li>
    ));
    blocks.push(
      list.type === 'ul' ? (
        <ul key={k} className="list-disc pl-5 space-y-2 marker:text-crimson-600">
          {items}
        </ul>
      ) : (
        <ol key={k} className="list-decimal pl-5 space-y-2 marker:text-crimson-600 marker:font-semibold">
          {items}
        </ol>
      )
    );
    list = null;
  };

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    const bullet = line.match(/^- (.*)/);
    const numbered = line.match(/^\d+\.\s+(.*)/);

    if (bullet || numbered) {
      const type = bullet ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push((bullet || numbered)![1]);
      return;
    }

    flushList();
    if (!line) return;

    if (line.startsWith('### ')) {
      blocks.push(
        <h2 key={idx} className="text-xl sm:text-2xl font-display font-bold text-[#090A0C] pt-4 !mb-0">
          {line.slice(4)}
        </h2>
      );
    } else if (line.startsWith('_') && line.endsWith('_')) {
      blocks.push(
        <p key={idx} className="text-sm italic text-slate-500 border-t border-slate-200 pt-5">
          {line.slice(1, -1)}
        </p>
      );
    } else {
      blocks.push(<p key={idx}>{inline(line, `p-${idx}`)}</p>);
    }
  });
  flushList();

  return <div className="space-y-5">{blocks}</div>;
}
