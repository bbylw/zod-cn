import { GROUPS } from "../content";

export default function Sidebar({ active }: { active: string }) {
  return (
    <nav
      aria-label="文档目录"
      className="hidden shrink-0 lg:block"
    >
      <p className="mb-3 font-mono text-2xs uppercase tracking-[0.2em] text-ink-faint">
        目录
      </p>
      <ul className="space-y-5">
        {GROUPS.map((g) => (
          <li key={g.id}>
            <a
              href={`#g-${g.id}`}
              className="font-display text-[0.95rem] font-bold text-ink-strong decoration-cinnabar decoration-2 underline-offset-4 hover:underline"
            >
              {g.label}
            </a>
            <ul className="mt-1.5 border-l border-rule pl-3">
              {g.sections.map((s) => {
                const isActive = active === s.id;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative block py-[3px] text-[0.86rem] leading-snug transition-colors duration-200 ${
                        isActive
                          ? "text-cinnabar"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden
                          className="absolute -left-[13px] top-1/2 h-[calc(100%-6px)] w-[2px] -translate-y-1/2 bg-cinnabar"
                        />
                      )}
                      {s.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* 移动端：分组名的横向滚动胶囊 */
export function GroupChips() {
  return (
    <div className="scrollbar-none -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
      {GROUPS.map((g) => (
        <a
          key={g.id}
          href={`#g-${g.id}`}
          className="shrink-0 whitespace-nowrap border border-rule bg-raised px-3.5 py-1.5 font-display text-[0.85rem] font-bold text-ink transition-colors duration-200 active:scale-[0.98]"
        >
          {g.label}
        </a>
      ))}
    </div>
  );
}
