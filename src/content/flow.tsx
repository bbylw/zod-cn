import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

export const flowSections: Section[] = [
  {
    id: "refinements",
    title: "细化",
    api: ".refine() · .superRefine() · .check()",
    body: (
      <>
        <Lead>
          内建校验不够用时，细化让你写自定义校验函数。每个 schema 内部都以 check 数组的形式存储这些自定义逻辑。
        </Lead>
        <Sub>.refine()</Sub>
        <P>
          最简单的形态：接收值、返回布尔。<code>false</code> 即产生 issue。
        </P>
        <Code
          code={`const Server = z
  .object({ host: z.string(), port: z.number() })
  .refine((val) => val.port < 1024, {
    error: "端口必须小于 1024",
    path: ["port"],
  });`}
        />
        <Ul
          items={[
            <><code>error</code>：字符串，或接收 issue 上下文、返回字符串/issue 数组的函数</>,
            <><code>abort</code>：<code>true</code> 时该细化失败后不再执行后续细化</>,
            <><code>path</code>：自定义错误路径，例如 <code>["confirmPassword"]</code> 让错误挂到具体字段</>,
            <><code>when</code>：<code>(payload) =&gt; boolean</code> 条件执行；之前的校验已出现不可继续的错误时默认跳过</>,
          ]}
        />
        <Sub>.superRefine()</Sub>
        <P>
          需要一次报告多个问题时用 <code>.superRefine(fn)</code>，通过 <code>ctx.addIssue()</code>{" "}
          添加任意数量的 issue。
        </P>
        <Code
          code={`z.string().superRefine((val, ctx) => {
  if (val.length < 5) {
    ctx.addIssue({ code: "too_small", message: "太短了", minimum: 5 });
  }
  if (!/[0-9]/.test(val)) {
    ctx.addIssue({ code: "custom", message: "至少需要一个数字" });
  }
});`}
        />
        <Sub>.check() 与异步</Sub>
        <P>
          <code>.check()</code> 是更底层、更啰嗦但潜在更快的 API，可以同时携带多个细化、串流与 property
          检查。<code>async</code> 细化需要改用 <code>.parseAsync()</code> /{" "}
          <code>.safeParseAsync()</code>。
        </P>
      </>
    ),
  },
  {
    id: "transforms",
    title: "转换",
    api: ".transform() · z.preprocess()",
    body: (
      <>
        <P>
          <code>.transform(fn)</code> 在校验通过后把输出转换成另一个值，单向生效，输入类型不受限制。转换函数里可以通过{" "}
          <code>ctx.issues</code> 报告问题；返回 <code>z.NEVER</code> 可以让该分支不影响推断类型。
        </P>
        <Code
          code={`const strToFloat = z.string().transform((val) => parseFloat(val));
strToFloat.parse("3.14"); // => 3.14

const toLength = z.string().transform((val) => val.length);
type Out = z.output<typeof toLength>; // number`}
        />
        <P>
          <code>z.preprocess(fn, schema)</code> 是反方向：在 schema{" "}
          校验之前预处理输入。除非给参数标注类型，输入类型是 <code>unknown</code>。
        </P>
        <Code
          code={`const preprocessed = z.preprocess(
  (arg) => {
    return arg instanceof Date ? arg.getTime() : arg;
  },
  z.number()
);`}
        />
      </>
    ),
  },
  {
    id: "pipes",
    title: "管道",
    api: ".pipe()",
    body: (
      <>
        <P>
          <code>a.pipe(b)</code> 把两个 schema 串起来：先按 <code>a</code>{" "}
          校验并输出，结果再喂给 <code>b</code>。它主要与转换搭配，是{" "}
          <code>z.codec</code> 与 <code>z.transform</code> 之下的通用原语。
        </P>
        <Code
          code={`const MySchema = z
  .string()
  .transform((val) => val.length)
  .pipe(z.number().int().positive());`}
        />
        <Sub>z.input() 与 z.output()</Sub>
        <P>
          运行时的 <code>z.input(schema)</code> / <code>z.output(schema)</code>{" "}
          是类型工具的对应物：返回只用输入侧 / 输出侧构造的 schema。对单向转换使用{" "}
          <code>z.output()</code> 得到的是那个转换本身，不再做任何校验。
        </P>
      </>
    ),
  },
  {
    id: "codecs",
    title: "编解码",
    api: "z.codec()",
    body: (
      <>
        <Lead>
          Zod 4 引入 <code>z.codec()</code>：一个 schema{" "}
          同时描述双向转换。正向解码用 <code>.parse()</code> 或 <code>z.decode()</code>，反向编码用{" "}
          <code>z.encode()</code>，<code>z.invertCodec()</code> 可以整个反转方向。
        </Lead>
        <Code
          code={`const stringNumberCodec = z.codec(z.string(), z.number(), {
  decode: (str) => Number(str),
  encode: (num) => String(num),
});

stringNumberCodec.parse("3.14");           // => 3.14
z.encode(stringNumberCodec, 3.14);         // => "3.14"`}
        />
        <P>
          官方文档收录了一批可直接复制的实现：字符串与数字互转、ISO 时间与 Date 互转、base64 与字节数组互转、JSON
          编解码等。
        </P>
      </>
    ),
  },
  {
    id: "defaults",
    title: "默认值",
    api: ".default() · .prefault()",
    body: (
      <>
        <P>
          <code>.default(value)</code>：输入为 <code>undefined</code> 时直接返回默认值，跳过解析。默认值必须符合输出类型；传函数则每次调用重新求值。
        </P>
        <Code
          code={`const Player = z.object({
  username: z.string().default("billie"),
  xp: z.number().default(0),
});
Player.parse({}); // => { username: "billie", xp: 0 }`}
        />
        <P>
          <code>.prefault(value)</code> 的区别：输入为 <code>undefined</code> 时先填入默认值，再照常执行完整解析。默认值必须符合输入类型，适合与会修改数据的变换（如{" "}
          <code>.trim()</code>）搭配。
        </P>
        <Code
          code={`const Shout = z.string().trim().toUpperCase().prefault("  hello  ");
Shout.parse(undefined); // => "HELLO"（prefault 填值后仍经过后续处理）`}
        />
      </>
    ),
  },
  {
    id: "catch",
    title: "兜底",
    api: ".catch()",
    body: (
      <>
        <P>
          <code>.catch(value)</code> 在校验失败时返回兜底值而不抛错。传函数时接收{" "}
          <code>{"{ error }"}</code>（ZodError 实例），每次失败都会重新执行。
        </P>
        <Code
          code={`const num = z.number().catch(42);
num.parse("hello"); // => 42

const numWithCtx = z.number().catch((ctx) => {
  ctx.error; // ZodError 实例
  return ctx.issues.length;
});
numWithCtx.parse("hello"); // => 1`}
        />
        <Note label="4.6">
          传常量对象或数组时，兜底值现在会在每次失败解析时浅拷贝一份，与{" "}
          <code>.default()</code> 一致，避免一次解析的修改污染后续结果。
        </Note>
      </>
    ),
  },
];
