import { useMemo, useState } from "react";
import { highlight } from "../lib/highlight";

type CodeBlockProps = {
  code: string;
  lang?: "typescript" | "json" | "bash";
  label?: string;
  className?: string;
};

export default function CodeBlock({
  code,
  lang = "typescript",
  label,
  className,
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
    <figure className={`code-surface my-5 ${className ?? ""}`}>
      <figcaption className="code-head">
        <span className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-[#ff5f7e]/80" />
            <span className="h-2 w-2 rounded-full bg-[#ffb454]/80" />
            <span className="h-2 w-2 rounded-full bg-[#3de09f]/80" />
          </span>
          <span className="ml-1">{label ?? (lang === "bash" ? "shell" : lang)}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="复制代码"
          className={`rounded-md border px-2 py-0.5 text-[0.68rem] transition-colors duration-150 active:translate-y-[1px] ${
            copied
              ? "border-ok/40 bg-ok/10 text-ok"
              : "border-white/10 bg-white/5 text-[#a9bad8] hover:border-brand-2/60 hover:text-white"
          }`}
        >
          <span aria-live="polite">{copied ? "已复制 ✓" : "复制"}</span>
        </button>
      </figcaption>
      <pre className="hljs">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
