import { useEffect, useState } from "react";
import useTheme from "../lib/useTheme";
import { DOCS_VERSION, UPSTREAM_REPO, type Route } from "../lib/router";

const LINKS = [
  { label: "首页", href: "#/", match: "landing" },
  { label: "文档", href: "#/docs", match: "docs" },
  { label: "4.6 新特性", href: "#/docs/release-4-6", match: "latest" },
  { label: "演练场", href: "#playground", match: "playground" },
] as const;

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </svg>
  );
}

export default function Nav({ route }: { route: Route }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function isActive(match: (typeof LINKS)[number]["match"]) {
    const anchor = route.anchor ?? "";
    if (match === "landing") return route.view === "landing" && !route.anchor;
    if (match === "playground")
      return route.view === "landing" && anchor === "playground";
    if (match === "latest")
      return (
        route.view === "docs" &&
        ["release-4-6", "migration-notes"].includes(anchor)
      );
    if (match === "docs")
      return (
        route.view === "docs" &&
        !["release-4-6", "migration-notes"].includes(anchor)
      );
    return false;
  }

  return (
    <header className="glass sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-5 sm:px-8">
        <a href="#/" className="group flex items-center gap-2.5" aria-label="Zod 首页">
          <img
            src="/zod-logo.svg"
            alt=""
            className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
          />
          <span className="font-display text-[1.3rem] font-bold leading-none tracking-tight text-ink-strong">
            Zod
          </span>
        </a>

        <nav aria-label="主要导航" className="ml-6 hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active = isActive(link.match);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-[0.9rem] transition-colors duration-150 ${
                  active
                    ? "text-ink-strong"
                    : "text-muted hover:text-ink-strong"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-gradient-to-r from-brand-2 to-brand shadow-[0_0_10px_var(--brand)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="#/docs/release-4-6"
            aria-label={`当前同步 Zod ${DOCS_VERSION}，查看更新日志`}
            className="hidden items-center gap-1.5 rounded-full border border-line bg-panel-2 px-2.5 py-1 font-mono text-[0.68rem] text-muted transition-colors hover:border-brand/50 hover:text-ink-strong lg:flex"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-ok" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
            </span>
            v{DOCS_VERSION}
          </a>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            title={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-all duration-150 hover:-translate-y-px hover:border-brand/50 hover:text-brand-2 active:translate-y-0"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href={UPSTREAM_REPO}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-panel-2 px-3 text-[0.82rem] font-medium text-ink-strong transition-all duration-150 hover:-translate-y-px hover:border-brand/50 active:translate-y-0 sm:flex"
          >
            <StarIcon />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-colors hover:border-brand/50 hover:text-ink-strong md:hidden"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="移动端导航"
          className="border-t border-line bg-panel px-5 pb-4 pt-3 md:hidden"
        >
          <ul className="space-y-1">
            {LINKS.map((link) => {
              const active = isActive(link.match);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] transition-colors ${
                      active
                        ? "bg-wash font-medium text-ink-strong"
                        : "text-ink hover:bg-wash hover:text-ink-strong"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full bg-brand-2"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="pt-1">
              <a
                href={UPSTREAM_REPO}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] text-muted"
              >
                GitHub 仓库
                <span aria-hidden className="font-mono text-[0.75rem]">
                  ↗
                </span>
              </a>
            </li>
          </ul>
          <div className="mt-2 flex items-center gap-2 border-t border-line px-3 pt-3 font-mono text-[0.68rem] text-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            当前同步 v{DOCS_VERSION}
          </div>
        </nav>
      )}
    </header>
  );
}
