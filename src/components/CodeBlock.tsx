import { useMemo, useState } from "react";
import { highlight } from "../lib/highlight";

type CodeBlockProps = {
  code: string;
  lang?: "typescript" | "json" | "bash";
  label?: string;
};

export default function CodeBlock({
  code,
  lang = "typescript",
  label,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(code.trim(), lang), [code, lang]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 剪贴板不可用时静默降级 */
    }
  }

  return (
    <figure className="my-5 code-surface overflow-hidden shadow-[var(--shadow-card)]">
      <figcaption className="flex items-center justify-between border-b border-rule px-3.5 py-1.5">
        <span className="flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-ink-faint">
          <span aria-hidden className="inline-block h-[7px] w-[7px] bg-cinnabar" />
          {label ?? (lang === "bash" ? "shell" : lang)}
        </span>
        <button
          type="button"
          onClick={copy}
          className="rounded-[3px] border border-rule px-2 py-0.5 font-mono text-2xs text-ink-muted transition-colors duration-200 hover:border-cinnabar hover:text-cinnabar active:translate-y-[1px]"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </figcaption>
      <pre className="hljs">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
