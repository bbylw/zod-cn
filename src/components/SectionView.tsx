import { Reveal } from "./Root";
import type { Group, Section } from "../content";

function LinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M10 13a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 5.6M14 11a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4L13 18.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
      className="group scroll-mt-28 border-b border-line pb-7 pt-16 first:pt-8"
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
      <h2 className="mt-3 flex flex-wrap items-center gap-2.5 font-display text-[1.75rem] font-bold leading-tight tracking-tight text-ink-strong md:text-[2.1rem]">
        {group.label}
        <a
          href={`#/docs/g-${group.id}`}
          aria-label={`链接到分组：${group.label}`}
          className="grid h-7 w-7 place-items-center rounded-lg text-faint opacity-0 transition-all hover:bg-wash hover:text-brand-2 focus-visible:opacity-100 group-hover:opacity-100"
        >
          <LinkIcon />
        </a>
      </h2>
      {group.desc && (
        <p className="mt-2 max-w-[62ch] text-pretty text-[0.95rem] leading-[1.8] text-muted">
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
      <article id={section.id} className="group/section scroll-mt-28">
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
          <a
            href={`#/docs/${section.id}`}
            aria-label={`链接到本节：${section.title}`}
            title="复制本节链接"
            className="grid h-7 w-7 place-items-center rounded-lg text-faint opacity-0 transition-all hover:bg-wash hover:text-brand-2 focus-visible:opacity-100 group-hover/section:opacity-100"
          >
            <LinkIcon />
          </a>
        </div>
        <div className="prose-doc mt-1">{section.body}</div>
      </article>
    </Reveal>
  );
}
