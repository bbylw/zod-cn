import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import CodeBlock from "./CodeBlock";

const installSnippet = `import * as z from "zod";

const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

// 不受信任的数据，进去
const input: unknown = { username: "billie", xp: 100 };

// 强类型、已校验的数据，出来
const data = Player.parse(input);
console.log(data.username); // 类型安全`;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const rise = (delay: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText("npm install zod");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 忽略 */
    }
  }

  return (
    <section className="relative mx-auto max-w-[1380px] px-4 pb-20 pt-14 sm:px-6 md:pt-20">
      <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 xl:col-span-6">
          <motion.p
            {...(rise(0) ?? {})}
            className="font-mono text-2xs uppercase tracking-[0.24em] text-ink-faint"
          >
            Zod v4 · API 文档 · 中文整理本
          </motion.p>

          <motion.h1
            {...(rise(0.08) ?? {})}
            className="mt-4 font-display text-[2.05rem] font-black leading-[1.14] tracking-tight text-ink-strong md:text-6xl"
          >
            以 TypeScript 为先
            <br />
            的 <span className="text-cinnabar">schema</span> 校验库
          </motion.h1>

          <motion.p
            {...(rise(0.16) ?? {})}
            className="mt-5 max-w-[42ch] font-serif text-[1.05rem] leading-[1.95] text-ink-muted md:text-[1.1rem]"
          >
            定义 schema，解析数据。运行时校验与静态类型推断，一次同时到手。
          </motion.p>

          <motion.div
            {...(rise(0.24) ?? {})}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#what-is-zod"
              className="inline-flex h-12 items-center bg-cinnabar px-7 font-display text-[1rem] font-bold text-raised shadow-[0_10px_24px_-14px_var(--cinnabar)] transition-all duration-200 hover:bg-cinnabar-deep hover:shadow-[0_14px_28px_-14px_var(--cinnabar)] active:translate-y-[1px]"
            >
              开始阅读
            </a>
            <button
              type="button"
              onClick={copyInstall}
              className="inline-flex h-12 items-center gap-3 border border-rule bg-raised px-5 font-mono text-[0.85rem] text-ink transition-colors duration-200 hover:border-cinnabar active:translate-y-[1px]"
            >
              <span className="select-none text-cinnabar" aria-hidden>
                $
              </span>
              npm install zod
              <span className="font-mono text-2xs text-ink-faint">
                {copied ? "已复制" : "复制"}
              </span>
            </button>
          </motion.div>
        </div>

        <motion.div
          {...(rise(0.2) ?? {})}
          className="relative min-w-0 lg:col-span-5 xl:col-span-6"
        >
          <span
            aria-hidden
            className="vertical-tag absolute -left-12 top-1 hidden font-serif text-[0.8rem] font-bold text-ink-faint xl:block"
          >
            校验即类型
          </span>
          <div className="rotate-[0.6deg]">
            <CodeBlock code={installSnippet} label="usage.ts" />
          </div>
          <span
            aria-hidden
            className="seal absolute -bottom-6 right-6 select-none text-[1.15rem]"
          >
            校
          </span>
        </motion.div>
      </div>
    </section>
  );
}
