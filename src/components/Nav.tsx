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

  return (
    <header className="glass sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-5 sm:px-8">
        <a href="#/" className="group flex items-center gap-2.5">
          <img
            src="/zod-logo.svg"
            alt=""
            className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
          />
          <span className="font-display text-[1.3rem] font-bold leading-none tracking-tight text-ink-strong">
            Zod
          </span>
          <span className="hidden rounded-full border border-line bg-panel-2 px-2 py-0.5 font-mono text-[0.64rem] text-muted sm:inline-block">
            中文
          </span>
        </a>

        <nav aria-label="主要导航" className="ml-6 hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const isActive =
              link.match === "landing"
                ? route.view === "landing" && !route.anchor
                : link.match === "docs"
                  ? route.view === "docs" &&
                    !["release-4-6", "migration-notes"].includes(
                      route.anchor ?? "",
                    )
                  : link.match === "latest"
                    ? route.view === "docs" &&
                      ["release-4-6", "migration-notes"].includes(
                        route.anchor ?? "",
                      )
                    : false;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-1.5 text-[0.9rem] transition-colors duration-150 ${
                  isActive
                    ? "text-ink-strong"
                    : "text-muted hover:text-ink-strong"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-gradient-to-r from-brand-2 to-brand"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-panel-2 px-2.5 py-1 font-mono text-[0.68rem] text-muted lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            v{DOCS_VERSION}
          </span>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-colors duration-150 hover:border-brand/50 hover:text-brand-2"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href={UPSTREAM_REPO}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-panel-2 px-3 text-[0.82rem] font-medium text-ink-strong transition-colors duration-150 hover:border-brand/50 sm:flex"
          >
            <StarIcon />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="打开菜单"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel-2 text-muted md:hidden"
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
          aria-label="移动端导航"
          className="border-t border-line bg-panel px-5 py-3 md:hidden"
        >
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[0.95rem] text-ink transition-colors hover:bg-wash hover:text-ink-strong"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={UPSTREAM_REPO}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg px-3 py-2 text-[0.95rem] text-muted"
              >
                GitHub 仓库 ↗
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
