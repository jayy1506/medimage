"use client";

import React, { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import katex from "katex";
import { CodeBlock } from "./CodeBlock";
import MermaidDiagram from "@/components/diagrams/MermaidDiagram";

interface MarkdownRendererProps {
  content: string;
}

type Segment =
  | { type: "markdown"; value: string }
  | { type: "block_math"; value: string };

function splitBlockMath(input: string): Segment[] {
  if (!input) return [];
  // Normalize \[...\] to $$...$$ and \(...\) to $...$
  const normalized = input
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => `\n$$\n${m.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => `$${m.trim()}$`);

  const segments: Segment[] = [];
  const blockRegex = /\$\$([\s\S]+?)\$\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "markdown", value: normalized.slice(lastIndex, match.index) });
    }
    segments.push({ type: "block_math", value: match[1].trim() });
    lastIndex = blockRegex.lastIndex;
  }

  if (lastIndex < normalized.length) {
    segments.push({ type: "markdown", value: normalized.slice(lastIndex) });
  }

  return segments;
}

function renderInlineMathText(text: string): React.ReactNode {
  const inlineRegex = /(?<!\\)\$([^\$\n\r]+?)\$/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = inlineRegex.exec(text)) !== null) {
    const expr = match[1].trim();
    // Skip plain currency like $30 or $100.50 unless it has math symbols/letters
    if (/^\d+(\.\d+)?$/.test(expr)) {
      continue;
    }

    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    try {
      const html = katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
      });
      parts.push(
        <span
          key={`math-${keyIdx++}`}
          className="inline-block align-baseline mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } catch {
      parts.push(`$${expr}$`);
    }

    lastIndex = inlineRegex.lastIndex;
  }

  if (parts.length === 0) return text;
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function transformChildren(children: React.ReactNode): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (typeof child === "string") {
      return renderInlineMathText(child);
    }
    if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.props?.children) {
      return React.cloneElement(child, {
        ...child.props,
        children: transformChildren(child.props.children),
      });
    }
    return child;
  });
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const segments = useMemo(() => splitBlockMath(content), [content]);

  return (
    <div className="prose prose-sm max-w-none text-[var(--lexi-text)] leading-relaxed break-words">
      {segments.map((seg, idx) => {
        if (seg.type === "block_math") {
          try {
            const html = katex.renderToString(seg.value, {
              displayMode: true,
              throwOnError: false,
            });
            return (
              <div
                key={`bm-${idx}`}
                className="my-3 overflow-x-auto text-center py-1"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return (
              <pre key={`bm-${idx}`} className="my-2 p-2 rounded bg-slate-100 text-xs font-mono">
                {seg.value}
              </pre>
            );
          }
        }

        return (
          <ReactMarkdown
            key={`md-${idx}`}
            remarkPlugins={[remarkGfm]}
            components={{
              code({ inline, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || "");
                const lang = match ? match[1].toLowerCase() : "";
                const stringContent = String(children).replace(/\n$/, "");

                if (!inline && lang === "mermaid") {
                  return (
                    <div className="my-3 rounded-xl border border-slate-200 bg-white p-3 overflow-x-auto">
                      <MermaidDiagram id={`lexi-mermaid-${idx}`} code={stringContent} title="Interactive Visual Diagram" />
                    </div>
                  );
                }

                if (!inline && (lang || stringContent.includes("\n"))) {
                  return (
                    <CodeBlock language={lang || undefined}>
                      {stringContent}
                    </CodeBlock>
                  );
                }

                return (
                  <code
                    className="px-1.5 py-0.5 rounded text-xs font-mono bg-[var(--lexi-border)]/60 text-[var(--lexi-text)] font-semibold"
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
              table({ children }) {
                return (
                  <div className="my-3 overflow-x-auto rounded-lg border border-[var(--lexi-border)]">
                    <table className="min-w-full divide-y divide-[var(--lexi-border)] text-xs text-left">
                      {children}
                    </table>
                  </div>
                );
              },
              th({ children }) {
                return (
                  <th className="px-3 py-2 bg-[var(--lexi-surface-2)] font-semibold text-[var(--lexi-text)]">
                    {transformChildren(children)}
                  </th>
                );
              },
              td({ children }) {
                return (
                  <td className="px-3 py-2 border-t border-[var(--lexi-border)]/50 text-[var(--lexi-text)]">
                    {transformChildren(children)}
                  </td>
                );
              },
              a({ href, children }) {
                return (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--lexi-primary)] hover:underline font-medium"
                  >
                    {children}
                  </a>
                );
              },
              p({ children }) {
                return <p className="mb-2.5 last:mb-0">{transformChildren(children)}</p>;
              },
              li({ children }) {
                return <li>{transformChildren(children)}</li>;
              },
              h1({ children }) {
                return <h1 className="text-lg font-extrabold text-slate-900 mt-4 mb-2">{transformChildren(children)}</h1>;
              },
              h2({ children }) {
                return <h2 className="text-base font-bold text-slate-900 mt-3.5 mb-1.5">{transformChildren(children)}</h2>;
              },
              h3({ children }) {
                return <h3 className="text-sm font-bold text-slate-800 mt-3 mb-1">{transformChildren(children)}</h3>;
              },
              strong({ children }) {
                return <strong className="font-bold text-slate-900">{transformChildren(children)}</strong>;
              },
              ul({ children }) {
                return <ul className="list-disc pl-5 my-2 space-y-1">{children}</ul>;
              },
              ol({ children }) {
                return <ol className="list-decimal pl-5 my-2 space-y-1">{children}</ol>;
              },
              img({ src, alt }) {
                return (
                  <img
                    src={src || ""}
                    alt={alt || "Diagram"}
                    className="my-3 max-w-full rounded-xl border border-slate-200 shadow-xs"
                  />
                );
              },
            }}
          >
            {seg.value}
          </ReactMarkdown>
        );
      })}
    </div>
  );
};
