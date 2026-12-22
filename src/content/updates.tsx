import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

const RELEASES = [
  { v: "4.6.7", date: "2026-10-12", note: "当前最新稳定版" },
  { v: "4.6.6", date: "2026-10-11", note: "清理历史提交并重新发布" },
  { v: "4.6.4", date: "2026-09-13", note: "新增 z.currencyCode()、z.url() 拒绝提速约 50 倍" },
  { v: "4.6.1", date: "2026-09-09", note: "新增塔吉克语语言包" },
  { v: "4.6.0", date: "2026-09-09", note: ".validate()、z.iban()、.properties()、withParser" },
  { v: "4.5.0", date: "2026-08-28", note: "AOT 编译 z.compile()、内存占用降低 9 倍" },
];

export const updateSections: Section[] = [
  {
    id: "release-4-6",
    title: "Zod 4.6 更新一览",
    api: "v4.6.7 · 2026-10-12",
    body: (
      <>
        <Lead>
          Zod 4.6 系列聚焦「更便宜的快路径」：布尔校验 <code>.validate()</code>{" "}
          不再构造错误对象，AOT 编译与小型运行时修复让它更快、更省内存。下面是 4.6 全部要点，均已在本站文档中补充示例。
        </Lead>
        <div className="my-6 grid gap-2 sm:grid-cols-2">
          {RELEASES.map((r) => (
            <div
              key={r.v}
              className="flex items-start gap-3 rounded-xl border border-line bg-panel-2 px-3.5 py-3"
            >
              <span className="mt-0.5 shrink-0 rounded-md bg-wash px-1.5 py-0.5 font-mono text-[0.7rem] font-bold text-brand dark:text-brand-2">
                v{r.v}
              </span>
              <div className="min-w-0">
                <p className="text-[0.86rem] leading-snug text-ink-strong">
                  {r.note}
                </p>
                <p className="mt-0.5 font-mono text-[0.68rem] text-faint">
                  {r.date}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Sub>新增能力</Sub>
        <Ul
          items={[
            <><a href="#validate"><code>.validate()</code> / <code>.validateAsync()</code></a>：纯布尔校验，无效输入短路；已编译 schema 上最多快 35 倍</>,
            <><a href="#instanceof-properties"><code>z.instanceof().properties()</code></a>：就地校验实例的指定属性，保留原型与方法</>,
            <><a href="#string-formats"><code>z.iban()</code></a>：电子格式 IBAN，带 ISO 7064 MOD 97-10 校验和</>,
            <><a href="#string-formats"><code>z.currencyCode()</code></a>（4.6.4）：基于 ISO 4217 货币代码表</>,
            <><a href="#from-json-schema"><code>z.fromJSONSchema()</code></a>：新增 <code>minProperties</code> / <code>maxProperties</code>、<code>uniqueItems</code>、<code>contains</code> / <code>minContains</code> / <code>maxContains</code></>,
            <><a href="#with-parser"><code>z.withParser()</code></a>：安装外部生成的解析器，适用于禁止 <code>new Function</code> 的环境</>,
            <><code>@zod/mini</code>：Zod Mini 成为独立包，自 4.5 起与 <code>zod</code> 同步发版</>,
            <>新增塔吉克语语言包 <code>z.locales.tg()</code>（4.6.1）</>,
          ]}
        />
        <Sub>性能与兼容</Sub>
        <Ul
          items={[
            <>CommonJS 导出改为普通属性并冻结，<code>require</code> 下编译 schema 的 <code>z.validate()</code> 约快 3 倍</>,
            <>裸 <code>z.url()</code> 改用 <code>URL.canParse()</code>，拒绝无效 URL 约快 50 倍（4.6.4）</>,
            <>递归 schema 解析状态全程弱引用，修复 4.5 的内存驻留回归</>,
            <><code>safeParse()</code> 的错误改为首次读取时构造，错误映射的触发时机随之推迟</>,
          ]}
        />
        <Note label="安全">
          4.6.6 说明：9 月 21 日曾有六个恶意提交借助泄露的 git 凭据推入 <code>main</code>，当天已在
          #6620 回滚并从历史移除。这些提交从未发布到 npm。请始终从 npm 安装正式版本。
        </Note>
      </>
    ),
  },
  {
    id: "migration-notes",
    title: "4.6 行为变更",
    api: "升级注意",
    body: (
      <>
        <P>
          从 4.5 升级到 4.6 通常无需改代码。以下行为变化可能影响依赖旧细节的逻辑，逐一确认即可。
        </P>
        <Sub>safeParse 的错误变为惰性</Sub>
        <Code
          code={`const result = schema.safeParse(12);

// 4.6：错误映射在首次读取 result.error 时才运行
z.config(z.locales.fr());
result.error.issues[0].message; // 4.6 为法语，4.5 为英语`}
        />
        <P>
          有副作用的错误映射，如果没有任何代码读取 <code>result.error</code>，就不会执行。
          <code>.parse()</code> 抛错的路径不受影响。
        </P>
        <Sub>z.emoji() 拒绝纯组件字符串</Sub>
        <P>
          之前 <code>"123"</code>、<code>"#"</code>、单独的肤色修饰符或零宽连接符都能通过，现在必须至少包含一个图形符号、区域指示符或键帽。
        </P>
        <Sub>数值 TypeScript enum 的 .options</Sub>
        <P>
          数值 enum 的反向映射不再混入 <code>z.enum(Country).options</code>，
          <code>enum Country {"{ UK, Germany, France }"}</code> 的选项现在只有{" "}
          <code>[0, 1, 2]</code>。
        </P>
        <Sub>JSON Schema 约束按合取折叠</Sub>
        <Code
          code={`// 4.5：格式检查会覆盖先前约束
z.toJSONSchema(z.number().min(0).max(23).int());
// 4.5 → { minimum: -9007199254740991, maximum: 9007199254740991 }
// 4.6 → { minimum: 0, maximum: 23 }`}
        />
        <P>
          链式约束在导出的 JSON Schema 中不再互相覆盖：多次 <code>multipleOf()</code>、{" "}
          <code>.min(8).length(5)</code> 等都会得到更严格的结果。运行时解析在旧版本里本来就正确。
        </P>
        <Sub>其他细节</Sub>
        <Ul
          items={[
            <><code>z.base64()</code> / <code>z.base64url()</code> 的运行时正则改为线性字符集，长度与填充由代码检查，避免超大输入导致正则栈溢出</>,
            <><code>z.email()</code> 去掉了两个正则前瞻，规则改为结构化表达，接受的地址集合不变，有效地址校验约快 2 倍</>,
            <>八个元数据成员（<code>.format</code>、<code>.minLength</code> 等）改为首次读取时才生成</>,
            <><code>z.templateLiteral()</code> 中的邮箱不再对其余片段应用「禁止连续点」规则</>,
          ]}
        />
      </>
    ),
  },
];
