import { Reveal } from "./motion";
import type { Group, Section } from "../content";

export function GroupHeader({ group }: { group: Group }) {
  return (
    <div
      id={`g-${group.id}`}
      className="scroll-mt-28 flex items-baseline gap-4 pt-20"
    >
      <span aria-hidden className="inline-block h-8 w-[10px] shrink-0 bg-cinnabar" />
      <h2 className="font-display text-[1.9rem] font-black leading-none text-ink-strong md:text-[2.35rem]">
        {group.label}
      </h2>
      <span
        aria-hidden
        className="hairline mb-1 hidden flex-1 sm:block"
        style={{
          background:
            "linear-gradient(90deg, var(--rule) 0%, var(--rule) 60%, transparent)",
        }}
      />
    </div>
  );
}

export function DocSection({ section }: { section: Section }) {
  return (
    <Reveal className="scroll-mt-28 border-b border-rule-soft pt-12 pb-10 last:border-b-0">
      <article id={section.id} className="scroll-mt-28">
        <h3 className="font-display text-[1.45rem] font-black text-ink-strong md:text-[1.7rem]">
          {section.title}
        </h3>
        {section.api && (
          <p className="mt-1.5 font-mono text-[0.8rem] tracking-tight text-ink-faint">
            {section.api}
          </p>
        )}
        <div className="prose-doc">{section.body}</div>
      </article>
    </Reveal>
  );
}
