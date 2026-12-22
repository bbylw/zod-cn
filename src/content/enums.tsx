import { P, Lead, Code, Note, Sub, type Section } from "./kit";

export const enumSections: Section[] = [
  {
    id: "literals",
    title: "文字量",
    api: "z.literal()",
    body: (
      <>
        <Lead>
          <code>z.literal()</code> 只放行一个（或一组）精确的字面量值，字符串、数字、bigint、布尔皆可。
        </Lead>
        <Code
          code={`z.literal("tuna").parse("tuna");   // => "tuna"
z.literal(12).parse(12);            // => 12
z.literal(2n).parse(2n);            // => 2n
z.literal(true).parse(true);        // => true`}
        />
        <P>
          传数组即成为「多值文字量」，等价于这些字面量的联合。<code>.values</code>{" "}
          属性暴露允许值的 <code>Set</code>。
        </P>
        <Code
          code={`const color = z.literal(["red", "green", "blue"]);
color.parse("green");    // => "green"
color.values;            // Set { "red", "green", "blue" }`}
        />
        <Note>
          校验 <code>null</code> / <code>undefined</code> / <code>void</code>{" "}
          请直接使用 <code>z.null()</code>、<code>z.undefined()</code>、{" "}
          <code>z.void()</code>。
        </Note>
      </>
    ),
  },
  {
    id: "enums",
    title: "枚举",
    api: "z.enum()",
    body: (
      <>
        <P>
          <code>z.enum()</code> 接受字符串值数组，也接受 <code>as const</code>{" "}
          数组与对象字面量，还能直接吃 TypeScript 的 <code>enum</code>（此时 TS{" "}
          <code>enum</code> 的数值成员同样支持）。
        </P>
        <Code
          code={`const Fish = z.enum(["Salmon", "Tuna", "Trout"]);
type Fish = z.infer<typeof Fish>; // "Salmon" | "Tuna" | "Trout"

Fish.parse("Tuna");       // => "Tuna"
Fish.enum;                // { Salmon: "Salmon", Tuna: "Tuna", ... }`}
        />
        <Sub>.exclude() 与 .extract()</Sub>
        <P>
          从既有枚举派生子集：<code>.exclude()</code> 去掉某些值，{" "}
          <code>.extract()</code> 只保留某些值，都返回新的枚举 schema。
        </P>
        <Code
          code={`const TwoFish = Fish.exclude(["Salmon"]);
// 枚举 "Tuna" | "Trout"

const OneFish = Fish.extract(["Salmon"]);
// 枚举 "Salmon"`}
        />
        <Note>
          旧版 <code>z.nativeEnum()</code> 已弃用，把 TS <code>enum</code> 直接交给{" "}
          <code>z.enum()</code> 即可。数值 enum 的 <code>.options</code> 自 4.6 起不再包含反向映射值。
        </Note>
      </>
    ),
  },
  {
    id: "stringbools",
    title: "字符串布尔",
    api: "z.stringbool()",
    body: (
      <>
        <P>
          环境变量、查询参数、表单字段里，布尔值常常以字符串形态出现。<code>z.stringbool()</code>{" "}
          把一组约定的「真值字符串」与「假值字符串」映射为真正的 <code>boolean</code>。
        </P>
        <Code
          code={`z.stringbool().parse("true");  // => true
z.stringbool().parse("off");   // => false
z.stringbool().parse("y");     // => true`}
        />
        <P>
          默认集合：truthy 为 <code>"true" "1" "yes" "on" "y" "enabled"</code>，falsy 为{" "}
          <code>"false" "0" "no" "off" "n" "disabled"</code>，默认大小写不敏感。可用{" "}
          <code>{"{ truthy, falsy, case: \"sensitive\" }"}</code> 自定义。
        </P>
      </>
    ),
  },
];
