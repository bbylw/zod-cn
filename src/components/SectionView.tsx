import { Reveal } from "./Root";
import type { Group, Section } from "../content";

export function GroupHeader({
  group,
  index,
}: {
  group: Group;
  index: number;
}) {
  return (
    <div
      id={`g-${group.id}`}
      className="scroll-mt-28 border-b border-line pb-7 pt-16 first:pt-8"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[0.7rem] tracking-[0.18em] text-brand-2">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
          {group.id}.md
        </span>
      </div>
      <h2 className="mt-3 font-display text-[1.75rem] font-bold leading-tight tracking-tight text-ink-strong md:text-[2.1rem]">
        {group.label}
      </h2>
      {group.desc && (
        <p className="mt-2 max-w-[62ch] text-[0.95rem] leading-[1.8] text-muted">
          {group.desc}
        </p>
      )}
    </div>
  );
}

export function DocSection({
  section,
  number,
}: {
  section: Section;
  number: number;
}) {
  return (
    <Reveal className="scroll-mt-28 border-b border-line pb-10 pt-10 last:border-b-0">
      <article id={section.id} className="scroll-mt-28">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-[0.72rem] text-faint">
            {String(number).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[1.32rem] font-bold tracking-tight text-ink-strong md:text-[1.5rem]">
            {section.title}
          </h3>
          {section.api && (
            <span className="rounded-full border border-brand/25 bg-wash px-2.5 py-0.5 font-mono text-[0.7rem] text-brand dark:text-brand-2">
              {section.api}
            </span>
          )}
        </div>
        <div className="prose-doc mt-1">{section.body}</div>
      </article>
    </Reveal>
  );
}
