import { P, Lead, Code, Note, type Section } from "./kit";

export const modifierSections: Section[] = [
  {
    id: "optional",
    title: "可选值",
    api: "z.optional() · .optional()",
    body: (
      <>
        <Lead>
          把任意 schema 包成「可为 undefined」的版本，两种方式等价。返回{" "}
          <code>ZodOptional</code>，用 <code>.unwrap()</code> 取回内层 schema。
        </Lead>
        <Code
          code={`const a = z.string().optional();
const b = z.optional(z.string());

a.parse("hi");       // => "hi"
a.parse(undefined);  // => undefined
a.unwrap();          // 回到 z.string()`}
        />
        <Note>
          作为对象属性时，可选意味着这个键可以缺席；缺省解析结果为 <code>undefined</code>。
        </Note>
      </>
    ),
  },
  {
    id: "exact-optional",
    title: "严格可选",
    api: "z.exactOptional()",
    body: (
      <>
        <P>
          <code>z.exactOptional()</code> 对应 TypeScript 的{" "}
          <code>exactOptionalPropertyTypes</code> 语义：键可以不存在，但显式传入{" "}
          <code>undefined</code> 会被拒绝。
        </P>
        <Code
          code={`const s = z.object({ name: z.exactOptional(z.string()) });

s.parse({});                 // => 通过
s.parse({ name: "billie" }); // => 通过
s.parse({ name: undefined }); // => 抛出`}
        />
      </>
    ),
  },
  {
    id: "nullable",
    title: "可空值",
    api: "z.nullable() · nullish",
    body: (
      <>
        <P>
          <code>z.nullable(schema)</code>（或 <code>.nullable()</code>）允许{" "}
          <code>null</code>；<code>z.nullish(schema)</code> 则同时允许{" "}
          <code>null</code> 与 <code>undefined</code>，即 optional 加 nullable。
        </P>
        <Code
          code={`z.string().nullable().parse(null);   // => null
z.string().nullish().parse(null);    // => null
z.string().nullish().parse(undefined); // => undefined`}
        />
      </>
    ),
  },
  {
    id: "any-unknown-never",
    title: "any / unknown / never",
    api: "z.any() · z.unknown() · z.never()",
    body: (
      <>
        <P>
          <code>z.any()</code> 与 <code>z.unknown()</code>{" "}
          放行一切输入，区别只在推断出的静态类型（<code>any</code> 与{" "}
          <code>unknown</code>）。注意：作为对象属性时二者都要求键必须存在，除非再包{" "}
          <code>.optional()</code>。<code>z.never()</code> 则相反，任何输入都失败，常用于兜住不该出现的分支。
        </P>
        <Code
          code={`z.any().parse("anything");     // => "anything"
z.unknown().parse({ a: 1 });   // => { a: 1 }
z.never().parse(1);            // => 永远抛出`}
        />
      </>
    ),
  },
  {
    id: "void-nan-symbol",
    title: "零散类型",
    api: "z.void() · z.nan() · z.symbol()",
    body: (
      <>
        <P>
          剩下的几个小类型：<code>z.void()</code> 校验 <code>undefined</code>（可与{" "}
          <code>.nullable()</code> 组合），<code>z.nan()</code>{" "}
          专门校验 <code>NaN</code>，<code>z.symbol()</code> 校验{" "}
          <code>Symbol</code>。它们使用频率不高，放在一起备查。
        </P>
        <Code
          code={`z.void().parse(undefined); // => undefined
z.nan().parse(NaN);        // => NaN
z.symbol().parse(Symbol("id")); // => Symbol(id)`}
        />
      </>
    ),
  },
];
