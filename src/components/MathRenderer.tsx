import React from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
  inline?: boolean;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '', inline = false }) => {
  if (!content) return null;

  // Split string into text and LaTeX delimiters: $$...$$ for display math, $...$ for inline math
  const renderFormattedText = (text: string) => {
    // Replace newline characters with br or paragraph separation
    const lines = text.split('\n');

    return lines.map((line, lineIdx) => {
      // Regex to detect $$...$$ or $...$
      const regex = /(\$\$[\s\S]*?\$\$|\$[^\$]+?\$)/g;
      const parts = line.split(regex);

      return (
        <React.Fragment key={lineIdx}>
          {parts.map((part, partIdx) => {
            if (part.startsWith('$$') && part.endsWith('$$') && part.length >= 4) {
              const math = part.slice(2, -2);
              try {
                const html = katex.renderToString(math, {
                  displayMode: true,
                  throwOnError: false,
                });
                return (
                  <span
                    key={partIdx}
                    className="block my-2 overflow-x-auto text-center"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              } catch (e) {
                return <span key={partIdx} className="font-mono text-amber-700">{part}</span>;
              }
            } else if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
              const math = part.slice(1, -1);
              try {
                const html = katex.renderToString(math, {
                  displayMode: false,
                  throwOnError: false,
                });
                return (
                  <span
                    key={partIdx}
                    className="inline-math mx-0.5"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              } catch (e) {
                return <span key={partIdx} className="font-mono text-amber-700">{part}</span>;
              }
            }
            return <span key={partIdx}>{part}</span>;
          })}
          {lineIdx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <span className={`math-rendered-container leading-relaxed ${className}`}>
      {renderFormattedText(content)}
    </span>
  );
};
