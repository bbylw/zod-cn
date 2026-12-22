import { DOCS_VERSION, UPSTREAM_REPO } from "../lib/router";

const LINKS = [
  {
    title: "文档",
    items: [
      { label: "快速开始", href: "#/docs/what-is-zod" },
      { label: "4.6 新特性", href: "#/docs/release-4-6" },
      { label: "在线演练场", href: "#/playground" },
      { label: "从 JSON Schema 导入", href: "#/docs/from-json-schema" },
    ],
  },
  {
    title: "官方资源",
    items: [
      { label: "英文原版文档", href: "https://zod.dev/api" },
      { label: "GitHub 仓库", href: UPSTREAM_REPO },
      { label: "npm 页面", href: "https://www.npmjs.com/package/zod" },
      { label: "Zod 4.6 发布说明", href: "https://zod.dev/blog/zod-4-6" },
    ],
  },
  {
    title: "社区",
    items: [
      { label: "Discord", href: "https://discord.gg/RcG33DQJdf" },
      { label: "Bluesky", href: "https://bsky.app/profile/zod.dev" },
      { label: "X / Twitter", href: "https://x.com/colinhacks" },
      { label: "回到顶部", href: "#top" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="resources"
      className="relative mt-20 overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-72 max-w-3xl rounded-full bg-brand/20 blur-[110px]"
      />
      <div
        aria-hidden
        className="blueprint pointer-events-none absolute inset-0 opacity-20 mask-fade-b"
      />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-x-12 gap-y-10 px-5 py-14 sm:px-8 md:grid-cols-[1.8fr_1fr_1fr_1fr]">
        <div>
          <a href="#/" className="inline-flex items-center gap-2.5">
            <img src="/zod-logo.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-[1.25rem] font-bold tracking-tight text-ink-strong">
              Zod
            </span>
          </a>
          <p className="mt-4 max-w-[50ch] text-pretty text-[0.88rem] leading-[1.85] text-muted">
            内容整理自 zod.dev 官方文档，同步上游{" "}
            <span className="font-mono text-ink-strong">v{DOCS_VERSION}</span>
            。Zod 由 Colin McDonnell 与社区创作，以 MIT 协议发布。
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-faint">
            schema in. types out.
          </p>
        </div>

        {LINKS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-display text-[0.92rem] font-bold text-ink-strong">
              {col.title}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[0.88rem] text-muted">
              {col.items.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <a
                      className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-brand-2"
                      href={item.href}
                      {...(external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {item.label}
                      {external && (
                        <span aria-hidden className="text-[0.7rem] text-faint">
                          ↗
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>
      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-5 font-mono text-[0.7rem] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Zod · 仅作学习交流</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ok" />
            上游版本 v{DOCS_VERSION} · 已同步
          </span>
        </div>
      </div>
    </footer>
  );
}
