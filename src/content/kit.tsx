import type { ReactNode } from "react";
import CodeBlock from "../components/CodeBlock";

export type Section = {
  id: string;
  title: string;
  api?: string;
  body: ReactNode;
};

export type Group = {
  id: string;
  label: string;
  desc?: string;
  sections: Section[];
};

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[72ch] text-[0.95rem] leading-[1.92] text-ink">
      {children}
    </p>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[70ch] text-[1.02rem] leading-[1.9] text-muted">
      {children}
    </p>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-9 flex items-center gap-2.5 font-display text-[1.04rem] font-bold text-ink-strong">
      <span
        aria-hidden
        className="inline-block h-4 w-1 rounded-full bg-gradient-to-b from-brand-2 to-brand"
      />
      {children}
    </h4>
  );
}

export function Note({
  label = "注",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-6 flex max-w-[72ch] gap-3 rounded-xl border border-brand/20 bg-wash p-4 text-[0.9rem] leading-[1.85] text-ink">
      <span className="mt-0.5 inline-flex h-fit shrink-0 items-center rounded-md bg-gradient-to-br from-brand to-brand-2 px-1.5 py-0.5 font-mono text-[0.66rem] font-bold text-on-brand">
        {label}
      </span>
      <div className="min-w-0">{children}</div>
    </aside>
  );
}

export function Code({
  code,
  lang,
  label,
}: {
  code: string;
  lang?: "typescript" | "json" | "bash";
  label?: string;
}) {
  return <CodeBlock code={code} lang={lang} label={label} />;
}

export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul className="my-5 max-w-[72ch] space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-3 text-[0.93rem] leading-[1.85] text-ink"
        >
          <span
            aria-hidden
            className="mt-[0.72em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-brand-2 to-brand shadow-[0_0_8px_var(--brand)]"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
