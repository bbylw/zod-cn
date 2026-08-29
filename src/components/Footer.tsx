export default function Footer() {
  return (
    <footer id="resources" className="mt-24 border-t border-rule bg-sunken">
      <div className="mx-auto grid max-w-[1380px] gap-x-12 gap-y-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/zod-logo.svg"
              alt=""
              className="h-7 w-7"
            />
            <span className="font-display text-[1.25rem] font-black text-ink-strong">
              Zod
            </span>
          </div>
          <p className="mt-4 max-w-[46ch] text-[0.9rem] leading-[1.9] text-ink-muted">
            本站译文整理自 zod.dev 官方 API
            文档，采用「墨纸·朱砂」刊物版式，仅作学习交流用途。Zod 由 Colin McDonnell
            与社区创作，以 MIT 协议发布。
          </p>
        </div>

        <nav aria-label="官方资源">
          <p className="font-display text-[1rem] font-bold text-ink-strong">官方资源</p>
          <ul className="mt-3 space-y-2 text-[0.9rem] text-ink-muted">
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://zod.dev/api" target="_blank" rel="noreferrer">
                英文原版文档
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://github.com/colinhacks/zod" target="_blank" rel="noreferrer">
                GitHub 仓库
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://www.npmjs.com/package/zod" target="_blank" rel="noreferrer">
                npm 页面
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="社区">
          <p className="font-display text-[1rem] font-bold text-ink-strong">社区</p>
          <ul className="mt-3 space-y-2 text-[0.9rem] text-ink-muted">
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://discord.gg/RcG33DQJdf" target="_blank" rel="noreferrer">
                Discord
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://bsky.app/profile/zod.dev" target="_blank" rel="noreferrer">
                Bluesky
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="#top">
                回到顶部
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="rule-band" aria-hidden />
    </footer>
  );
}
