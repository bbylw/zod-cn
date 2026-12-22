import { isValidElement, useMemo, useState, type ReactNode } from "react";
import { GROUPS } from "../content";

/* 把章节正文（含代码示例）摊平成可搜索文本 */
function flatten(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flatten).join(" ");
  if (isValidElement(node)) {
    const props = node.props as {
      children?: ReactNode;
      code?: string;
      label?: string;
      items?: ReactNode[];
    };
    return [
      props.code,
      props.label,
      ...(props.items ? props.items.map(flatten) : []),
      flatten(props.children),
    ]
      .filter(Boolean)
      .join(" ");
  }
  return "";
}

const SEARCH_INDEX = new Map(
  GROUPS.flatMap((g) =>
    g.sections.map(
      (s) =>
        [
          s.id,
          `${g.label} ${s.title} ${s.api ?? ""} ${flatten(s.body)}`.toLowerCase(),
        ] as const,
    ),
  ),
);

export default function Sidebar({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate?: () => void;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      sections: g.sections.filter(
        (s) =>
          (SEARCH_INDEX.get(s.id) ?? "").includes(q) ||
          g.label.toLowerCase().includes(q),
      ),
    })).filter((g) => g.sections.length > 0);
  }, [query]);

  return (
    <nav aria-label="文档目录" className="pb-10">
      <label className="relative block">
        <span className="sr-only">搜索文档</span>
        <svg
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-faint"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="m16 16 4.5 4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索章节 / API…"
          className="h-9 w-full rounded-lg border border-line bg-panel-2 pl-9 pr-3 text-[0.82rem] text-ink-strong placeholder:text-faint focus:border-brand focus:outline-none"
        />
      </label>

      <div className="mt-5 space-y-5">
        {filtered.length === 0 && (
          <p className="px-1 text-[0.82rem] leading-relaxed text-faint">
            没有匹配的章节。试试 <span className="font-mono">validate</span> 或{" "}
            <span className="font-mono">iban</span>。
          </p>
        )}
        {filtered.map((g) => (
          <div key={g.id}>
            <p className="px-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-faint">
              {g.label}
            </p>
            <ul className="mt-1.5 space-y-0.5 border-l border-line pl-0">
              {g.sections.map((s) => {
                const isActive = active === s.id;
                return (
                  <li key={s.id}>
                    <a
                      href={`#/docs/${s.id}`}
                      onClick={onNavigate}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative -ml-px block border-l-2 py-1.5 pl-3.5 pr-2 text-[0.84rem] leading-snug transition-all duration-150 ${
                        isActive
                          ? "border-brand-2 font-medium text-ink-strong"
                          : "border-transparent text-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden
                          className="absolute inset-y-0 -left-[2px] w-[2px] rounded-full bg-gradient-to-b from-brand-2 to-brand shadow-[0_0_10px_var(--brand)]"
                        />
                      )}
                      {s.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

/* 移动端：分组跳转胶囊 */
export function GroupChips({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  return (
    <div className="scrollbar-none -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
      {GROUPS.map((g) => (
        <a
          key={g.id}
          href={`#/docs/g-${g.id}`}
          onClick={onNavigate}
          className="shrink-0 whitespace-nowrap rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-[0.72rem] text-muted transition-colors hover:border-brand/50 hover:text-ink-strong"
        >
          {g.label}
        </a>
      ))}
    </div>
  );
}
