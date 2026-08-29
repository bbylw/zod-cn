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
  sections: Section[];
};

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[68ch] text-[0.97rem] leading-[1.95] text-ink">
      {children}
    </p>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[64ch] font-serif text-[1.05rem] leading-[2] text-ink-muted">
      {children}
    </p>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-9 font-display text-[1.12rem] font-bold text-ink-strong">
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
    <aside className="my-5 max-w-[68ch] border-l-2 border-cinnabar bg-cinnabar-wash/60 px-4 py-3 text-[0.92rem] leading-[1.9] text-ink">
      <span className="mr-2 inline-block -translate-y-[1px] select-none bg-cinnabar px-1.5 py-[1px] font-serif text-2xs font-bold text-raised">
        {label}
      </span>
      {children}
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
    <ul className="my-4 max-w-[68ch] space-y-1.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-2.5 text-[0.95rem] leading-[1.9] text-ink"
        >
          <span
            aria-hidden
            className="mt-[0.85em] inline-block h-[5px] w-[5px] shrink-0 bg-cinnabar"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
