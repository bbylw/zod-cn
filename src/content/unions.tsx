import { P, Lead, Code, Note, type Section } from "./kit";

export const unionSections: Section[] = [
  {
    id: "unions",
    title: "联合",
    api: "z.union()",
    body: (
      <>
        <Lead>
          <code>z.union([...])</code> 按顺序尝试每个选项，第一个成功的即返回。<code>.options</code>{" "}
          属性暴露选项数组。
        </Lead>
        <Code
          code={`const stringOrNumber = z.union([z.string(), z.number()]);
stringOrNumber.parse("foo"); // => "foo"
stringOrNumber.parse(14);    // => 14`}
        />
      </>
    ),
  },
  {
    id: "xor",
    title: "异或联合",
    api: "z.xor()",
    body: (
      <>
        <P>
          <code>z.xor([...])</code> 与 union 相似，但要求恰好匹配一个选项。匹配多个时失败，issue 里带{" "}
          <code>{"{ inclusive: false, matches: [0, 2] }"}</code>{" "}
          指明哪几项命中。
        </P>
        <Code
          code={`z.xor([z.string(), z.union([z.string(), z.boolean()])]).parse("hello");
// => 抛出：两个选项都匹配`}
        />
        <Note>
          对象选项常因「剥离未知键」而互相都能匹配，记得给更窄的分支加 <code>.strict()</code>。
        </Note>
      </>
    ),
  },
  {
    id: "discriminated-unions",
    title: "可辨识联合",
    api: "z.discriminatedUnion()",
    body: (
      <>
        <P>
          当每个选项都带一个唯一的字面量「标签」字段时，用{" "}
          <code>z.discriminatedUnion(key, [...])</code>。解析器按标签直接跳到对应分支，比 union 的顺序试探更快，错误信息也更聚焦。
        </P>
        <Code
          code={`const Response = z.discriminatedUnion("status", [
  z.object({ status: z.literal("success"), data: z.string() }),
  z.object({ status: z.literal("error"), message: z.string() }),
]);

Response.parse({ status: "success", data: "yay" }); // => 走第一个分支`}
        />
        <P>
          选项必须是对象 schema，标签值必须是 <code>z.literal()</code>、<code>z.enum()</code>、{" "}
          <code>z.null()</code> 或 <code>z.undefined()</code>。可辨识联合可以嵌套。
        </P>
      </>
    ),
  },
  {
    id: "intersections",
    title: "交叉",
    api: "z.intersection()",
    body: (
      <>
        <P>
          <code>z.intersection(a, b)</code> 要求输入同时通过两个 schema，结果取两边的交集。两个都是对象时，未知键策略遵循更严格的一边。
        </P>
        <Code
          code={`const A = z.object({ a: z.string() });
const B = z.object({ b: z.number() });
const C = z.intersection(A, B);
C.parse({ a: "hello", b: 42 }); // => { a: "hello", b: 42 }`}
        />
        <Note>
          合并对象通常有更简单的路：<code>.extend()</code> 能保留 pick/omit 等全部对象方法，交叉类型做不到。
        </Note>
      </>
    ),
  },
];
