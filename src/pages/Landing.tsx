import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import CodeBlock from "../components/CodeBlock";
import Playground from "../components/Playground";
import Footer from "../components/Footer";
import { FadeIn, Reveal } from "../components/Root";
import { DOCS_VERSION, UPSTREAM_REPO } from "../lib/router";

const HERO_CODE = `import * as z from "zod";

const Player = z.object({
  username: z.string().min(3),
  xp: z.number().int().nonnegative(),
});

// 来路不明的输入……
const input: unknown = { username: "billie", xp: 100 };

// ……进去，强类型、已校验的数据出来
const player = Player.parse(input);
//    ^? { username: string; xp: number }`;

const INSTALL_CMD = "npm install zod";

const STATS = [
  { value: "2kb", label: "核心包 gzip 体积" },
  { value: "0", label: "外部依赖" },
  { value: "35×", label: "编译后校验提速" },
  { value: `v${DOCS_VERSION}`, label: "已同步上游版本" },
];

/* ---------- 图标 ---------- */
function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    bolt: <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" strokeLinejoin="round" />,
    shield: (
      <>
        <path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6L12 3Z" strokeLinejoin="round" />
        <path d="m8.8 12 2.3 2.3 4.2-4.4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" strokeLinejoin="round" />
        <path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" strokeLinejoin="round" />
      </>
    ),
    braces: (
      <>
        <path d="M8.5 4C6.5 4 6 5.3 6 7v2.2c0 1.5-.7 2.3-2 2.8 1.3.5 2 1.3 2 2.8V18c0 1.7.5 3 2.5 3M15.5 4c2 0 2.5 1.3 2.5 3v2.2c0 1.5.7 2.3 2 2.8-1.3.5-2 1.3-2 2.8V18c0 1.7-.5 3-2.5 3" strokeLinecap="round" />
      </>
    ),
    swap: (
      <>
        <path d="M4 8h15m0 0-3.5-3.5M19 8l-3.5 3.5M20 16H5m0 0 3.5-3.5M5 16l3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    cube: (
      <>
        <path d="m12 2.8 8 4.4v9.6l-8 4.4-8-4.4V7.2l8-4.4Z" strokeLinejoin="round" />
        <path d="M4.3 7.4 12 11.8l7.7-4.4M12 11.8V21" strokeLinejoin="round" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3.2 12h17.6M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </>
    ),
    link: (
      <>
        <path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3" strokeLinecap="round" />
        <path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3" strokeLinecap="round" />
      </>
    ),
  };
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 忽略 */
    }
  }

  return (
    <section className="relative overflow-hidden">
      {/* 背景层 */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blueprint mask-fade-b absolute inset-0 opacity-60" />
        <div className="absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full bg-brand/25 blur-[130px]" />
        <div className="absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-brand-2/20 blur-[130px]" />
        <div className="absolute bottom-[-160px] left-1/3 h-[360px] w-[360px] rounded-full bg-brand-3/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-x-12 gap-y-14 px-5 pb-16 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1.06fr_0.94fr]">
        <div className="min-w-0">
          <FadeIn>
            <a
              href="#/docs/release-4-6"
              className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 py-1.5 pl-2.5 pr-3.5 text-[0.78rem] text-muted backdrop-blur transition-colors hover:border-brand/50 hover:text-ink-strong"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-brand-2" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-2" />
              </span>
              Zod {DOCS_VERSION} 已发布
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </FadeIn>

          <FadeIn delay={0.06}>
            <h1 className="mt-6 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink-strong min-[380px]:text-[2.65rem] sm:text-[3.3rem] md:text-[3.9rem]">
              把不确定的数据，
              <br />
              <span className="grad-text">变成确定的类型。</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.12}>
            <p className="mt-5 max-w-[46ch] text-pretty text-[1.02rem] leading-[1.85] text-muted md:text-[1.08rem]">
              定义一次 schema，同时得到运行时校验与静态类型推断。零依赖、可提前编译，从表单到 API
              边界，一套模型管到底。
            </p>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#/docs/what-is-zod" className="btn-primary">
                开始阅读
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#playground" className="btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
                在线演练
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.24}>
            <button
              type="button"
              onClick={copy}
              title="点击复制安装命令"
              className="group mt-6 inline-flex h-11 items-center gap-2.5 rounded-xl border border-line bg-panel/70 px-4 font-mono text-[0.82rem] text-ink backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 active:translate-y-0"
              aria-label="复制安装命令"
            >
              <span className="text-brand-2">$</span>
              <span>{INSTALL_CMD}</span>
              <span
                aria-live="polite"
                className={`ml-1 text-[0.7rem] transition-colors ${
                  copied
                    ? "text-ok"
                    : "text-faint group-hover:text-brand-2"
                }`}
              >
                {copied ? "已复制 ✓" : "复制"}
              </span>
            </button>
          </FadeIn>

          <FadeIn delay={0.3}>
            <dl className="mt-10 grid max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-panel/85 px-3.5 py-3 backdrop-blur">
                  <dt className="font-display text-xl font-bold tabular-nums tracking-tight text-ink-strong">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[0.7rem] leading-snug text-muted">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {/* 右：代码卡片组合 */}
        <FadeIn delay={0.16} y={30} className="relative mb-8 min-w-0">
          <div aria-hidden className="dot-grid absolute -inset-6 -z-10 opacity-50" />
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-br from-brand/25 via-brand-2/10 to-brand-3/20 blur-3xl"
          />
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="rotate-[0.5deg]">
              <CodeBlock code={HERO_CODE} label="player.ts" className="my-0" />
            </div>

            <div className="glass absolute right-1 -top-11 flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-[0.76rem] font-medium text-ink-strong shadow-[var(--shadow-float)] sm:-right-5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-ok/15 text-[0.7rem] text-ok">
                ✓
              </span>
              safeParse 通过
              <span className="font-mono text-[0.68rem] text-faint">0 issues</span>
            </div>

            <div className="glass absolute -bottom-14 left-3 rounded-xl border border-line px-3.5 py-2.5 shadow-[var(--shadow-float)] sm:-left-4">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-faint">
                inferred type
              </p>
              <p className="mt-1 font-mono text-[0.76rem] leading-relaxed text-ink-strong">
                {"{ username: string; xp: number }"}
              </p>
            </div>

            <div className="glass absolute -bottom-12 right-3 hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[0.68rem] text-muted shadow-[var(--shadow-float)] sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-2" />
              z.compile() ready
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
function Features() {
  const bars = [
    { label: "大型对象数组", value: 9, text: "9×" },
    { label: "20 键对象", value: 9, text: "9×" },
    { label: "嵌套对象", value: 4.5, text: "4.5×" },
    { label: "中位数", value: 2.4, text: "2.4×" },
    { label: "单个 z.string()", value: 0.4, text: "1×" },
  ];

  return (
    <section
      id="features"
      className="relative mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-brand-2">
            Why Zod
          </p>
          <h2 className="mt-2 font-display text-[1.75rem] font-bold leading-tight tracking-tight text-ink-strong sm:max-w-[18ch] sm:text-[2rem] md:text-[2.5rem]">
            小体积，强类型，<br className="sm:hidden" />快校验。
          </h2>
          <p className="mt-3 max-w-[58ch] text-pretty text-[0.96rem] leading-[1.85] text-muted">
            从 4.0 的完全重写到 4.6 的 AOT 编译与布尔快检，Zod
            一直在把「校验」变成几乎零成本的默认选项。
          </p>
        </div>
        <a href="#/docs/what-is-zod" className="btn-ghost !h-10 shrink-0 !text-[0.86rem]">
          阅读文档
          <span aria-hidden>→</span>
        </a>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-6">
        {/* AOT 编译 */}
        <Reveal className="lg:col-span-3" delay={0.02}>
          <div className="card card-hover h-full p-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile">
                <Icon name="bolt" />
              </span>
              <div>
                <h3 className="font-display text-[1.1rem] font-bold text-ink-strong">
                  AOT 编译 <span className="font-mono text-[0.78rem] font-normal text-brand-2">z.compile()</span>
                </h3>
                <p className="text-[0.82rem] text-faint">Zod 4.5 旗舰特性</p>
              </div>
            </div>
            <p className="mt-4 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              在进程内把 schema 编译成快速通道。有效输入走编译路径，无效输入回退到普通解析器，错误报告完全一致。
            </p>
            <div className="mt-5 space-y-2.5">
              {bars.map((b) => (
                <div key={b.label} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-right text-[0.72rem] text-muted">
                    {b.label}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-panel-2 ring-1 ring-inset ring-line">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 transition-[width] duration-700"
                      style={{ width: `${(b.value / 9) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 font-mono text-[0.72rem] font-medium tabular-nums text-ink-strong">
                    {b.text}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[0.68rem] text-faint">
              55 个 schema 基准测试 · 解析速度提升
            </p>
          </div>
        </Reveal>

        {/* validate */}
        <Reveal className="lg:col-span-3" delay={0.06}>
          <div className="card card-hover relative flex h-full flex-col overflow-hidden p-6">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-2/20 blur-3xl"
            />
            <div className="relative flex items-center gap-3">
              <span className="icon-tile">
                <Icon name="shield" />
              </span>
              <div>
                <h3 className="font-display text-[1.1rem] font-bold text-ink-strong">
                  布尔快检 <span className="font-mono text-[0.78rem] font-normal text-brand-2">.validate()</span>
                </h3>
                <p className="text-[0.82rem] text-faint">Zod 4.6 新增</p>
              </div>
            </div>
            <div className="relative mt-5 flex items-end gap-4">
              <span className="grad-text font-display text-[3.6rem] font-bold leading-none tracking-tight">
                35×
              </span>
              <p className="pb-1.5 max-w-[22ch] text-[0.85rem] leading-[1.7] text-muted">
                已编译 schema 上，比{" "}
                <span className="font-mono text-ink-strong">safeParse().success</span>{" "}
                更快地拒绝无效输入。
              </p>
            </div>
            <p className="relative mt-4 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              不构造结果对象，也不聚合完整错误；遇到第一个问题就短路。返回类型是输入类型的类型守卫，还能直接收窄变量。
            </p>
            <div className="relative mt-auto flex flex-wrap gap-2 pt-5">
              {["未编译 5.9×", "短路返回", "validateAsync()", "类型收窄"].map(
                (t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </Reveal>

        {/* 类型推断 */}
        <Reveal className="lg:col-span-2" delay={0.02}>
          <div className="card card-hover flex h-full flex-col p-6">
            <span className="icon-tile">
              <Icon name="braces" />
            </span>
            <h3 className="mt-4 font-display text-[1.08rem] font-bold text-ink-strong">
              静态类型推断
            </h3>
            <p className="mt-2 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              一份 schema 同时是运行时校验器与 TypeScript
              类型来源，不再手写两份并担心它们走样。
            </p>
            <div className="mt-auto pt-4">
              <code className="block overflow-x-auto rounded-lg border border-line bg-panel-2 px-3 py-2 font-mono text-[0.74rem] text-brand-2">
                type Player = z.infer&lt;typeof Player&gt;
              </code>
            </div>
          </div>
        </Reveal>

        {/* 零依赖 */}
        <Reveal className="lg:col-span-2" delay={0.06}>
          <div className="card card-hover flex h-full flex-col p-6">
            <span className="icon-tile">
              <Icon name="cube" />
            </span>
            <h3 className="mt-4 font-display text-[1.08rem] font-bold text-ink-strong">
              零依赖 · 2kb 核心
            </h3>
            <p className="mt-2 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              没有外部依赖，同时支持 Node.js、浏览器、边缘运行时与 Deno /
              Bun。核心包 gzip 后仅约 2kb。
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {["Node.js", "Browser", "Workers", "Deno", "Bun"].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 双向转换 */}
        <Reveal className="lg:col-span-2" delay={0.1}>
          <div className="card card-hover flex h-full flex-col p-6">
            <span className="icon-tile">
              <Icon name="swap" />
            </span>
            <h3 className="mt-4 font-display text-[1.08rem] font-bold text-ink-strong">
              JSON Schema 双向转换
            </h3>
            <p className="mt-2 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              <span className="font-mono text-[0.8rem] text-brand-2">toJSONSchema()</span>{" "}
              导出标准 JSON Schema；
              <span className="font-mono text-[0.8rem] text-brand-2">fromJSONSchema()</span>{" "}
              在 4.6 补齐了 6 个校验关键字。
            </p>
            <p className="mt-auto pt-4 font-mono text-[0.7rem] text-faint">
              minProperties · uniqueItems · contains
            </p>
          </div>
        </Reveal>

        {/* Zod Mini */}
        <Reveal className="lg:col-span-2" delay={0.02}>
          <div className="card card-hover flex h-full flex-col p-6">
            <span className="icon-tile">
              <Icon name="layers" />
            </span>
            <h3 className="mt-4 font-display text-[1.08rem] font-bold text-ink-strong">
              Zod Mini 独立包
            </h3>
            <p className="mt-2 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              函数式 API、对 tree-shaking 更友好。自 4.5 起以{" "}
              <span className="font-mono text-[0.8rem] text-brand-2">@zod/mini</span>{" "}
              独立发布，与主包同步发版。
            </p>
            <div className="mt-auto pt-4">
              <code className="block overflow-x-auto rounded-lg border border-line bg-panel-2 px-3 py-2 font-mono text-[0.74rem] text-brand-2">
                import * as z from "@zod/mini"
              </code>
            </div>
          </div>
        </Reveal>

        {/* 本地化 */}
        <Reveal className="lg:col-span-2" delay={0.06}>
          <div className="card card-hover flex h-full flex-col p-6">
            <span className="icon-tile">
              <Icon name="globe" />
            </span>
            <h3 className="mt-4 font-display text-[1.08rem] font-bold text-ink-strong">
              多语言错误信息
            </h3>
            <p className="mt-2 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              内建语言包覆盖数十种语言，4.6 新增塔吉克语。也可以用统一的自定义错误函数完全接管文案。
            </p>
            <div className="mt-auto pt-4">
              <code className="block overflow-x-auto rounded-lg border border-line bg-panel-2 px-3 py-2 font-mono text-[0.74rem] text-brand-2">
                z.config(z.locales.zhCN())
              </code>
            </div>
          </div>
        </Reveal>

        {/* 生态 */}
        <Reveal className="lg:col-span-4" delay={0.1}>
          <div className="card card-hover flex h-full flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile">
                <Icon name="link" />
              </span>
              <div>
                <h3 className="font-display text-[1.1rem] font-bold text-ink-strong">
                  丰富的生态
                </h3>
                <p className="text-[0.82rem] text-faint">从表单到后端框架，处处可见</p>
              </div>
            </div>
            <p className="mt-4 text-pretty text-[0.9rem] leading-[1.8] text-muted">
              Zod 已是 TypeScript 生态里事实上的 schema 标准：路由校验、表单、ORM
              配置、AI 结构化输出，都能直接接入。
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {[
                "React Hook Form",
                "Hono",
                "tRPC",
                "Drizzle ORM",
                "TanStack",
                "Next.js",
                "Astro",
                "Nuxt",
                "Zod Mini",
              ].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Latest 4.6 ---------- */
const LATEST = [
  {
    tag: "4.6.0",
    title: ".validate() 布尔快检",
    desc: "不建结果、不聚合错误，短路返回；配合 z.compile() 在无效输入上最高提速 35 倍。",
    href: "#/docs/validate",
  },
  {
    tag: "4.6.0",
    title: "z.instanceof().properties()",
    desc: "只校验实例的指定属性，输入原样返回，原型链和方法都保留。",
    href: "#/docs/instanceof",
  },
  {
    tag: "4.6.0",
    title: "z.iban()",
    desc: "电子格式 IBAN，带 ISO 7064 MOD 97-10 校验和。",
    href: "#/docs/string-formats",
  },
  {
    tag: "4.6.4",
    title: "z.currencyCode()",
    desc: "基于 ISO 4217 货币代码表，支持 CNY、EUR 等三位代码。",
    href: "#/docs/string-formats",
  },
  {
    tag: "4.6.0",
    title: "z.withParser()",
    desc: "为禁止 new Function 的 CSP 环境安装外部生成的解析器。",
    href: "#/docs/with-parser",
  },
  {
    tag: "4.6.0",
    title: "JSON Schema 补齐",
    desc: "fromJSONSchema() 新增 minProperties、uniqueItems、contains 等 6 个关键字。",
    href: "#/docs/from-json-schema",
  },
];

function Latest() {
  return (
    <section
      id="latest"
      className="relative border-y border-line bg-canvas-2/60 py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="blueprint absolute inset-0 opacity-30" />
      </div>
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-brand-2">
              Changelog
            </p>
            <h2 className="mt-2 text-balance font-display text-[2rem] font-bold tracking-tight text-ink-strong md:text-[2.5rem]">
              已同步 Zod 4.6 全部更新
            </h2>
            <p className="mt-3 max-w-[60ch] text-pretty text-[0.96rem] leading-[1.85] text-muted">
              上游每次发布，我们都会补齐对应文档与示例。下面是 4.6 系列最值得上手的几项能力。
            </p>
          </div>
          <a
            href="#/docs/release-4-6"
            className="btn-ghost !h-10 !text-[0.86rem]"
          >
            查看完整更新日志
            <span aria-hidden>→</span>
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST.map((item, i) => (
            <Reveal key={item.title} delay={0.03 * i}>
              <a
                href={item.href}
                className="card card-hover group flex h-full flex-col p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-wash px-2.5 py-1 font-mono text-[0.68rem] text-brand dark:text-brand-2">
                    v{item.tag}
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-[0.68rem] tabular-nums text-faint"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-[1.04rem] font-bold text-ink-strong transition-colors group-hover:text-brand dark:group-hover:text-brand-2">
                  {item.title}
                </h3>
                <p className="mt-2 text-pretty text-[0.88rem] leading-[1.75] text-muted">
                  {item.desc}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[0.8rem] font-medium text-brand dark:text-brand-2">
                  阅读文档
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 末尾 CTA ---------- */
function CtaBand() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-20 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-[26px] border border-line bg-panel p-8 md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/15 via-transparent to-brand-2/15"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-2/25 blur-3xl"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-brand-2">
              Get started
            </p>
            <h2 className="mt-2.5 max-w-[22ch] text-balance font-display text-[1.8rem] font-bold leading-tight tracking-tight text-ink-strong md:text-[2.2rem]">
              现在，把第一行 schema 写出来。
            </h2>
            <p className="mt-3 max-w-[52ch] text-pretty text-[0.95rem] leading-[1.8] text-muted">
              从「什么是 Zod」开始，十分钟读完上手所需的一切；也可以直接去演练场动手改 JSON。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#/docs/what-is-zod" className="btn-primary">
              进入文档
            </a>
            <a
              href={UPSTREAM_REPO}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              GitHub 仓库 ↗
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Landing() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Features />
      <Playground />
      <Latest />
      <CtaBand />
      <Footer />
    </main>
  );
}
