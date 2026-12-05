import React from 'react';

export function RichText({ text, accentClassName, accentAs: AccentTag = 'span' }) {
  if (typeof text !== 'string') return text;

  return text.split('\n').map((line, lineIdx) => (
    <React.Fragment key={lineIdx}>
      {lineIdx > 0 && <br />}
      {line
        .split(/(\*\*[^*]+?\*\*|\*[^*]+?\*|\[\[[^\]]+?\]\]|\[[^\]]+?\]\([^)]+?\))/g)
        .map((part, partIdx) => {
          if (/^\*\*[^*]+\*\*$/.test(part)) {
            return <strong key={partIdx}>{part.slice(2, -2)}</strong>;
          }
          if (/^\*[^*]+\*$/.test(part)) {
            return <em key={partIdx}>{part.slice(1, -1)}</em>;
          }
          const accentMatch = part.match(/^\[\[([^\]]+)\]\]$/);
          if (accentMatch) {
            return (
              <AccentTag key={partIdx} className={accentClassName}>
                {accentMatch[1]}
              </AccentTag>
            );
          }
          const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (linkMatch) {
            const [, label, href] = linkMatch;
            return /^https?:\/\//.test(href) ? (
              <a key={partIdx} href={href} className="rich-link" target="_blank" rel="noreferrer">
                {label}
              </a>
            ) : (
              <a key={partIdx} href={href} className="rich-link">
                {label}
              </a>
            );
          }
          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
    </React.Fragment>
  ));
}
