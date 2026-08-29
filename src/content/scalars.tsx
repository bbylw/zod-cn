import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

export const scalarSections: Section[] = [
  {
    id: "primitives",
    title: "原始类型",
    api: "z.string() · z.number() · z.boolean()",
    body: (
      <>
        <Lead>
          所有原始类型都有一一对应的 Zod 构造器。校验原始值本身时直接调用；链式方法（详见后续章节）在它们之上继续叠加约束。
        </Lead>
        <Code
          code={`z.string();
z.number();
z.bigint();
z.boolean();
z.symbol();
z.undefined();
z.null();`}
        />
        <Sub>类型转换 Coercion</Sub>
        <P>
          现实数据常带「错误的类型」，比如表单会把一切字段变成字符串。<code>z.coerce.*</code>{" "}
          系列会先尝试把输入转换为目标类型，再执行校验。
        </P>
        <Code
          code={`const str = z.string();
str.parse(42); // => 抛出 invalid_type

const coercedStr = z.coerce.string();
coercedStr.parse(42); // => "42"

z.coerce.number().parse("3.14");  // => 3.14
z.coerce.boolean().parse("true"); // => true
z.coerce.bigint().parse("42");    // => 42n`}
        />
        <P>
          转换规则就是 JavaScript 内建的 <code>String()</code>、<code>Number()</code>、{" "}
          <code>BigInt()</code> 构造行为。转换失败（得到 <code>NaN</code>）依然会报错。
        </P>
        <Note label="收窄输入">
          给 coerce 变体传泛型可以收窄输入类型：<code>z.coerce.number&lt;number&gt;()</code>{" "}
          会让 <code>z.input&lt;typeof B&gt;</code> 解析为 <code>number</code> 而非{" "}
          <code>unknown</code>。
        </Note>
      </>
    ),
  },
  {
    id: "numbers",
    title: "数字",
    api: "z.number()",
    body: (
      <>
        <P>
          <code>z.number()</code> 默认只接受有限数字，<code>NaN</code>、{" "}
          <code>Infinity</code>、<code>-Infinity</code> 都会失败。
        </P>
        <Code
          code={`z.number().parse(3.14); // => 3.14
z.number().parse(NaN);  // => 抛出 invalid_type`}
        />
        <P>链式校验方法覆盖常见的区间与整除需求：</P>
        <Ul
          items={[
            <><code>.gt(7)</code> 与 <code>.gte(7)</code>：大于、大于等于（后者别名 <code>.min(7)</code>）</>,
            <><code>.lt(77)</code> 与 <code>.lte(77)</code>：小于、小于等于（后者别名 <code>.max(77)</code>）</>,
            <><code>.int()</code>：必须是整数；<code>.multipleOf(10)</code>：必须能被整除</>,
            <><code>.positive()</code> / <code>.nonnegative()</code> / <code>.negative()</code> / <code>.nonpositive()</code>：与零比较的快捷写法</>,
          ]}
        />
        <P>
          需要专门校验 <code>NaN</code> 本身时用 <code>z.nan()</code>。
        </P>
      </>
    ),
  },
  {
    id: "integers",
    title: "整数",
    api: "z.int()",
    body: (
      <>
        <P>
          <code>z.int()</code> 是 <code>z.number().int()</code>{" "}
          的便捷写法，校验安全整数区间。32 位整数用 <code>z.int32()</code>。
        </P>
        <Code
          code={`z.int().parse(42);    // => 42
z.int().parse(42.5);  // => 抛出 invalid_type

z.int32().parse(2 ** 32); // => 抛出（超出 int32 范围）`}
        />
      </>
    ),
  },
  {
    id: "bigints",
    title: "BigInt",
    api: "z.bigint()",
    body: (
      <>
        <P>
          <code>z.bigint()</code> 校验 <code>BigInt</code>{" "}
          值，链式约束与数字一致，只是参数需要 <code>n</code> 后缀字面量。
        </P>
        <Code
          code={`z.bigint().parse(123n);
z.bigint().gt(0n);
z.bigint().lte(99n);
z.bigint().positive();
z.bigint().multipleOf(10n);`}
        />
      </>
    ),
  },
  {
    id: "booleans",
    title: "布尔值",
    api: "z.boolean()",
    body: (
      <>
        <P>
          <code>z.boolean()</code> 只接受 <code>true</code> 与 <code>false</code>
          。它不接受 <code>0</code>、<code>"true"</code> 这类「看起来像布尔」的值；要处理它们请用{" "}
          <a href="#stringbools">stringbool</a> 或 <a href="#primitives">coercion</a>。
        </P>
        <Code
          code={`z.boolean().parse(true);   // => true
z.boolean().parse("true"); // => 抛出 invalid_type`}
        />
      </>
    ),
  },
  {
    id: "dates",
    title: "日期",
    api: "z.date()",
    body: (
      <>
        <P>
          <code>z.date()</code> 只接受 <code>Date</code>{" "}
          实例。字符串形态的 ISO 时间请看<a href="#string-formats">字符串格式</a>。
        </P>
        <Code
          code={`z.date().parse(new Date()); // => Date 实例

const deadline = z.date({ error: "最后期限格式不对" });
deadline.min(new Date("2026-01-01"), "不能早于 2026 年");
deadline.max(new Date("2027-01-01"));`}
        />
        <Note>
          构造时传 <code>{"{ error }"}</code> 可定制该 schema 的错误消息；{" "}
          <code>.min()</code> / <code>.max()</code> 的第二个参数定制各自约束的消息。
        </Note>
      </>
    ),
  },
];
