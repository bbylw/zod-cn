import useTheme from "../lib/useTheme";
import { ReadingProgress } from "./motion";

export default function Masthead() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center gap-x-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/zod-logo.svg"
            alt=""
            className="h-[27px] w-[27px]"
          />
          <span className="font-display text-[1.35rem] font-black leading-none tracking-tight text-ink-strong">
            Zod
          </span>
        </a>

        <nav aria-label="主要栏目" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-7 text-[0.92rem] text-ink-muted">
            <li>
              <a href="#what-is-zod" className="transition-colors hover:text-cinnabar">
                导读
              </a>
            </li>
            <li>
              <a href="#g-scalars" className="transition-colors hover:text-cinnabar">
                API 参考
              </a>
            </li>
            <li>
              <a href="#resources" className="transition-colors hover:text-cinnabar">
                资源
              </a>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-6">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到纸色主题" : "切换到墨色主题"}
            className="grid h-9 w-9 place-items-center border border-rule bg-raised font-serif text-[0.95rem] text-ink transition-colors duration-200 hover:border-cinnabar hover:text-cinnabar active:translate-y-[1px]"
          >
            {theme === "dark" ? "昼" : "夜"}
          </button>
          <a
            href="https://github.com/colinhacks/zod"
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center border border-rule bg-raised px-3 font-mono text-2xs uppercase tracking-[0.12em] text-ink-muted transition-colors duration-200 hover:border-cinnabar hover:text-cinnabar active:translate-y-[1px] sm:flex"
          >
            GitHub
          </a>
        </div>
      </div>
      <ReadingProgress />
    </header>
  );
}
