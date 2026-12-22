import { useMemo, useState } from "react";
import * as z from "zod";
import { highlight } from "../lib/highlight";
import CodeBlock from "./CodeBlock";
import { Reveal } from "./Root";

type Preset = {
  id: string;
  label: string;
  schema: z.ZodType;
  schemaSrc: string;
  input: string;
  typeSrc: string;
};

const PRESETS: Preset[] = [
  {
    id: "user",
    label: "用户注册",
    schema: z.object({
      username: z.string().min(3).max(20),
      email: z.email(),
      age: z.number().int().min(18).optional(),
      plan: z.enum(["free", "pro"]).default("free"),
    }),
    schemaSrc: `const User = z.object({
  username: z.string().min(3).max(20),
  email: z.email(),
  age: z.number().int().min(18).optional(),
  plan: z.enum(["free", "pro"]).default("free"),
});`,
    input: `{
  "username": "billie",
  "email": "billie@zod.dev",
  "age": 27
}`,
    typeSrc: `{
  username: string;
  email: string;
  age?: number | undefined;
  plan: "free" | "pro";
}`,
  },
  {
    id: "response",
    label: "API 响应",
    schema: z.discriminatedUnion("status", [
      z.object({
        status: z.literal("ok"),
        data: z.object({ id: z.string(), score: z.number() }),
      }),
      z.object({ status: z.literal("error"), message: z.string() }),
    ]),
    schemaSrc: `const ApiResponse = z.discriminatedUnion("status", [
  z.object({
    status: z.literal("ok"),
    data: z.object({ id: z.string(), score: z.number() }),
  }),
  z.object({
    status: z.literal("error"),
    message: z.string(),
  }),
]);`,
    input: `{
  "status": "ok",
  "data": { "id": "u_42", "score": 98.5 }
}`,
    typeSrc: `{
  status: "ok";
  data: { id: string; score: number };
} | {
  status: "error";
  message: string;
}`,
  },
  {
    id: "config",
    label: "环境配置",
    schema: z.object({
      port: z.coerce.number().int().min(1).max(65535),
      debug: z.stringbool().default(false),
      currency: z.currencyCode().default("CNY"),
    }),
    schemaSrc: `const Config = z.object({
  port: z.coerce.number().int().min(1).max(65535),
  debug: z.stringbool().default(false),
  currency: z.currencyCode().default("CNY"),
});`,
    input: `{
  "port": "3000",
  "debug": "on"
}`,
    typeSrc: `{
  port: number;
  debug: boolean;
  currency: string;
}`,
  },
  {
    id: "payment",
    label: "跨境支付",
    schema: z.object({
      iban: z.iban(),
      amount: z.number().positive().max(100000),
      currency: z.currencyCode(),
    }),
    schemaSrc: `const Payment = z.object({
  iban: z.iban(),
  amount: z.number().positive().max(100000),
  currency: z.currencyCode(),
});`,
    input: `{
  "iban": "DE89370400440532013000",
  "amount": 128.5,
  "currency": "EUR"
}`,
    typeSrc: `{
  iban: string;
  amount: number;
  currency: string;
}`,
  },
];

type Outcome =
  | { kind: "json-error"; message: string }
  | { kind: "ok"; data: unknown }
  | {
      kind: "issues";
      issues: { path: string; code: string; message: string }[];
    };

export default function Playground() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [text, setText] = useState(preset.input);

  const outcome: Outcome = useMemo(() => {
    let input: unknown;
    try {
      input = JSON.parse(text);
    } catch (e) {
      return {
        kind: "json-error",
        message: e instanceof Error ? e.message : "JSON 解析失败",
      };
    }
    const result = preset.schema.safeParse(input);
    if (result.success) return { kind: "ok", data: result.data };
    return {
      kind: "issues",
      issues: result.error.issues.map((issue) => ({
        path: issue.path.length ? issue.path.join(".") : "(根)",
        code: issue.code,
        message: issue.message,
      })),
    };
  }, [preset, text]);

  function pick(id: string) {
    const next = PRESETS.find((p) => p.id === id);
    if (!next) return;
    setPresetId(id);
    setText(next.input);
  }

  const status =
    outcome.kind === "ok"
      ? { label: "校验通过", cls: "text-ok", dot: "bg-ok", icon: "✓" }
      : outcome.kind === "issues"
        ? {
            label: `校验失败 · ${outcome.issues.length} 个问题`,
            cls: "text-err",
            dot: "bg-err",
            icon: "✕",
          }
        : {
            label: "JSON 语法错误",
            cls: "text-warn",
            dot: "bg-warn",
            icon: "!",
          };

  return (
    <section
      id="playground"
      className="relative mx-auto max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <Reveal>
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-brand-2">
          Live Playground
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[2rem] font-bold tracking-tight text-ink-strong md:text-[2.5rem]">
            在线演练场
          </h2>
          <p className="max-w-[46ch] text-[0.93rem] leading-[1.8] text-muted">
            不离开页面就能试：修改左侧 JSON，右侧立刻显示校验结果与问题详情。底层运行的就是{" "}
            <span className="font-mono text-ink-strong">zod@4.6.7</span>。
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="card mt-8 overflow-hidden">
        {/* 顶部工具条 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-panel-2 px-4 py-3">
          <span className="mr-1 flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-err/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-ok/70" />
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => pick(p.id)}
                className={`rounded-lg px-3 py-1.5 text-[0.8rem] font-medium transition-all duration-150 ${
                  p.id === presetId
                    ? "bg-gradient-to-r from-brand to-brand-2 text-white shadow-[0_6px_16px_-8px_var(--brand)]"
                    : "text-muted hover:bg-wash hover:text-ink-strong"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setText(preset.input)}
            className="ml-auto rounded-lg border border-line px-2.5 py-1.5 font-mono text-[0.7rem] text-muted transition-colors hover:border-brand/50 hover:text-ink-strong"
          >
            重置示例
          </button>
        </div>

        <div className="grid lg:grid-cols-2">
          {/* 左：schema 与输入 */}
          <div className="min-w-0 border-b border-line p-4 sm:p-5 lg:border-b-0 lg:border-r">
            <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
              01 · Schema 定义
            </p>
            <CodeBlock
              code={preset.schemaSrc}
              label={`${preset.id}.schema.ts`}
              className="my-3"
            />
            <div className="mt-4 flex items-center justify-between">
              <label
                htmlFor="playground-input"
                className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint"
              >
                02 · 输入 JSON（可编辑）
              </label>
            </div>
            <textarea
              id="playground-input"
              spellCheck={false}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="field mt-2 h-48 resize-y p-3"
            />
          </div>

          {/* 右：结果 */}
          <div className="flex min-w-0 flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                03 · 解析结果
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border border-current/20 bg-panel-2 px-2.5 py-1 font-mono text-[0.72rem] font-medium ${status.cls}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                {status.icon} {status.label}
              </span>
            </div>

            <div className="mt-3 flex-1">
              {outcome.kind === "json-error" && (
                <div className="rounded-xl border border-warn/30 bg-panel-2 p-4 text-[0.85rem] leading-relaxed text-ink">
                  <p className="font-medium text-warn">JSON 无法解析</p>
                  <p className="mt-1 break-all font-mono text-[0.76rem] text-muted">
                    {outcome.message}
                  </p>
                </div>
              )}

              {outcome.kind === "ok" && (
                <div className="overflow-hidden rounded-xl border border-ok/25 bg-ok-wash">
                  <pre className="hljs !bg-transparent !text-[0.78rem]">
                    <code
                      dangerouslySetInnerHTML={{
                        __html: highlight(
                          JSON.stringify(outcome.data, null, 2),
                          "json",
                        ),
                      }}
                    />
                  </pre>
                </div>
              )}

              {outcome.kind === "issues" && (
                <ul className="space-y-2">
                  {outcome.issues.map((issue, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-err/25 bg-err-wash px-3.5 py-3"
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem]">
                        <span className="rounded-md bg-err/15 px-1.5 py-0.5 font-semibold text-err">
                          {issue.code}
                        </span>
                        <span className="text-muted">path: {issue.path}</span>
                      </div>
                      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
                        {issue.message}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 推断类型 */}
            <div className="mt-5">
              <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                z.infer&lt;typeof Schema&gt;
              </p>
              <CodeBlock
                code={preset.typeSrc}
                label="输出类型"
                className="my-0"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
