import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

export const startSections: Section[] = [
  {
    id: "what-is-zod",
    title: "什么是 Zod",
    api: "zod",
    body: (
      <>
        <Lead>
          Zod 是一个以 TypeScript 为先的校验库。你先声明数据的形状（schema），再用它解析来路不明的数据，拿到的结果既经过运行时校验，又是静态推导出的强类型。
        </Lead>
        <Code
          code={`import * as z from "zod";

const User = z.object({
  name: z.string(),
});

// 一些不受信任的数据……
const input = {
  /* 内容 */
};

// 解析结果是经过校验且类型安全的！
const data = User.parse(input);

// 所以可以放心使用 :)
console.log(data.name);`}
        />
        <Sub>特性</Sub>
        <Ul
          items={[
            <>零外部依赖</>,
            <>同时支持 Node.js 与所有现代浏览器</>,
            <>极小体积：核心包仅 <code>2kb</code>（gzip 压缩后）</>,
            <>不可变 API：方法总是返回新的实例</>,
            <>简洁的接口，同时适用于 TypeScript 和纯 JavaScript</>,
            <>内置 JSON Schema 双向转换，另有丰富生态</>,
            <>AOT 编译 <code>z.compile()</code> 与布尔快检 <code>.validate()</code>（4.5 / 4.6 新增）</>,
            <>独立轻量版本 <code>@zod/mini</code>，与主包同步发版</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "install",
    title: "安装与定义 schema",
    api: "npm install zod",
    body: (
      <>
        <P>
          用你喜欢的包管理器安装。本文其余示例均基于{" "}
          <code>zod@^4.6.7</code>，并以 <code>import * as z from "zod"</code>{" "}
          为前提。
        </P>
        <Code
          lang="bash"
          label="install"
          code={`npm install zod@^4.6.7\n# 或\nbun add zod@^4.6.7\n\n# 只需要函数式、极致体积的版本？\nnpm install @zod/mini`}
        />
        <Note label="版本">
          当前上游最新稳定版为 <code>4.6.7</code>（2026-10-12）。本站文档与示例已同步至该版本。
        </Note>
        <P>
          在开始解析之前，你需要先定义一个 schema。为便于说明，我们全程使用一个简单的「玩家」对象
          schema。
        </P>
        <Code
          code={`import * as z from "zod";

const Player = z.object({
  username: z.string(),
  xp: z.number(),
});`}
        />
      </>
    ),
  },
  {
    id: "parsing",
    title: "解析数据",
    api: "schema.parse(data)",
    body: (
      <>
        <P>
          对任意 Zod schema，使用 <code>.parse()</code> 校验输入。输入有效时，Zod
          返回输入的一个强类型<em>深拷贝</em>。
        </P>
        <Code
          code={`Player.parse({ username: "billie", xp: 100 });
// => 返回 { username: "billie", xp: 100 }`}
        />
        <Note>
          如果 schema 使用了异步 API（例如 <code>async</code>{" "}
          细化或转换），需要改用 <code>.parseAsync()</code>。
        </Note>
        <Code
          code={`const schema = z.string().refine(async (val) => val.length <= 8);

await schema.parseAsync("hello");
// => "hello"`}
        />
      </>
    ),
  },
  {
    id: "errors",
    title: "处理错误",
    api: "ZodError · safeParse()",
    body: (
      <>
        <P>
          校验失败时，<code>.parse()</code> 会抛出一个 <code>ZodError</code>{" "}
          实例，其 <code>issues</code> 数组携带每一项校验问题的细节（期望类型、错误码、路径、消息）。
        </P>
        <Code
          code={`try {
  Player.parse({ username: 42, xp: "100" });
} catch (err) {
  if (err instanceof z.ZodError) {
    err.issues;
    /* [
      { expected: 'string', code: 'invalid_type',
        path: ['username'], message: 'Invalid input: expected string' },
      { expected: 'number', code: 'invalid_type',
        path: ['xp'], message: 'Invalid input: expected number' }
    ] */
  }
}`}
        />
        <P>
          不想写 <code>try/catch</code>？使用 <code>.safeParse()</code>。它返回一个普通结果对象，要么含
          <code>data</code>，要么含 <code>error</code>，是一个可辨识联合，分支处理非常顺手。
        </P>
        <Code
          code={`const result = Player.safeParse({ username: 42, xp: "100" });
if (!result.success) {
  result.error; // ZodError 实例
} else {
  result.data; // { username: string; xp: number }
}`}
        />
        <Note>
          异步 schema 同样有对应的 <code>.safeParseAsync()</code>。
        </Note>
        <Sub>只需要知道「对不对」</Sub>
        <P>
          如果不需要解析结果，只要一个布尔答案，用 <code>.validate()</code>：它不构造结果对象，也不聚合{" "}
          <code>ZodError</code>，遇到第一个问题就短路。详见{" "}
          <a href="#validate">布尔快检</a>。
        </P>
        <Code
          code={`if (Player.validate(data)) {
  data.username; // 类型已收窄为 string
}`}
        />
        <Note label="4.6">
          <code>safeParse()</code> 的 <code>error</code> 现在是惰性构造的，错误映射（全局、语言包、单 schema 的{" "}
          <code>error</code>）会在首次读取 <code>result.error</code> 时运行，而不是在解析时。
        </Note>
      </>
    ),
  },
  {
    id: "inference",
    title: "类型推断",
    api: "z.infer · z.input · z.output",
    body: (
      <>
        <P>
          Zod 会从 schema 定义推导出静态类型，用 <code>z.infer&lt;typeof Schema&gt;</code>{" "}
          提取即可在类型层复用。
        </P>
        <Code
          code={`const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

type Player = z.infer<typeof Player>;

const player: Player = { username: "billie", xp: 100 };`}
        />
        <P>
          当输入类型与输出类型不一致时（例如含 <code>.transform()</code>），可以分别提取：
        </P>
        <Code
          code={`const mySchema = z.string().transform((val) => val.length);

type MySchemaIn = z.input<typeof mySchema>;   // string
type MySchemaOut = z.output<typeof mySchema>; // number，等价于 z.infer`}
        />
      </>
    ),
  },
  {
    id: "aot",
    title: "AOT 编译",
    api: "z.compile(schema)",
    body: (
      <>
        <P>
          对于高频校验路径，<code>z.compile(schema)</code> 返回一个带「提前编译快速通道」的 schema
          副本。有效输入走编译通道；无效输入回退到普通解析器，错误报告完全一致。
        </P>
        <Code
          code={`const CompiledPlayer = z.compile(Player);

CompiledPlayer.parse({ username: "billie", xp: 100 });`}
        />
        <P>
          在包含 55 个 schema 的基准测试中，性能提升的中位数为 2.4 倍：大型对象数组约 9 倍，20 个键的对象约
          9 倍，嵌套对象约 4.5 倍；单独的 <code>z.string()</code>{" "}
          没有提升，因为编译消除的是逐节点的分发与内存分配。
        </P>
        <P>要在导入后对所有新建 schema 全局开启编译：</P>
        <Code code={`import "zod/compile"; // 放在定义 schema 的模块之前`} />
        <Ul
          items={[
            <>编译使用 <code>new Function</code>。设置 <code>z.config({"{ jitless: true }"})</code>（例如 CSP 环境）时全局模式自动禁用；直接调用 <code>z.compile()</code> 是显式主动开启</>,
            <>带异步细化或转换的 schema 无法编译，<code>z.compile()</code> 会原样返回并继续使用普通解析器；传 <code>{"{ strict: true }"}</code> 可改为抛出 <code>ZodCompileAsyncError</code> / <code>ZodCompileUnsupportedError</code></>,
            <>输入无效时，细化与转换可能执行两次（快速通道一次、回退一次）</>,
            <>从已编译 schema 派生新 schema（<code>.refine()</code>、<code>.extend()</code> 等）得到的是未编译 schema，请对最终 schema 编译</>,
          ]}
        />
        <P>
          严格 CSP 环境禁止 <code>new Function</code>？可以先用外部工具生成解析器，再用{" "}
          <a href="#with-parser">z.withParser()</a> 安装进 schema。
        </P>
      </>
    ),
  },
  {
    id: "validate",
    title: "布尔快检",
    api: "schema.validate() · z.validate()",
    body: (
      <>
        <Lead>
          Zod 4.6 新增的 <code>.validate()</code> 只回答「输入是否有效」。它不构造结果对象，不聚合完整问题列表，遇到第一个失败就短路返回，所以拒绝无效输入非常便宜。
        </Lead>
        <Code
          code={`const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

if (Player.validate(data)) {
  data.username; // 收窄后的类型
}

// 独立函数形式，适用于 Zod Mini 与 Zod Core
z.validate(z.string(), "hi"); // true
z.validate(z.string(), 42);   // false`}
        />
        <Ul
          items={[
            <>返回类型是输入类型的类型守卫：<code>if (Player.validate(data))</code> 之后可直接访问字段</>,
            <>未编译 schema 上比 <code>.safeParse().success</code> 最多快 5.9 倍</>,
            <>配合 <code>z.compile()</code>，无效输入路径比 <code>.safeParse().success</code> 最多快 35 倍</>,
            <>含异步细化或转换的 schema 请使用 <code>.validateAsync()</code> / <code>z.validateAsync()</code></>,
            <>需要解析后的数据或完整错误时，仍应使用 <code>.parse()</code> / <code>.safeParse()</code></>,
          ]}
        />
      </>
    ),
  },
];
