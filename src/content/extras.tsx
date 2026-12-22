import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

export const extraSections: Section[] = [
  {
    id: "instanceof",
    title: "实例检查",
    api: "z.instanceof() · z.property()",
    body: (
      <>
        <P>
          <code>z.instanceof(Cls)</code> 校验某个类的实例，对 <code>RegExp</code>、{" "}
          <code>URL</code>、<code>Error</code> 等内建类同样有效。
        </P>
        <Code
          code={`class Test { hello() {} }
z.instanceof(Test).parse(new Test()); // 通过

z.instanceof(RegExp).parse(/hi/); // 通过`}
        />
        <P>
          <code>z.property(key, schema)</code>（在 <code>.check()</code>{" "}
          内使用）可以校验值上某个属性的派生数据；<code>z.properties()</code>{" "}
          一次声明多个属性检查。
        </P>
        <Code
          code={`// 字符串的 .length 属性不得超过 5
const Short = z.string().check(z.property("length", z.number().max(5)));
Short.parse("hello");  // 通过
Short.parse("hello!"); // 抛出`}
        />
        <Sub>在实例上就地校验属性</Sub>
        <P>
          Zod 4.6 为 <code>z.instanceof()</code> 增加了 <code>.properties()</code> 方法：只校验实例的指定属性，
          输入原样返回，原型链和方法都保留。这正是 <code>z.object()</code> 做不到的——它会返回一个普通对象。
        </P>
        <Code
          code={`const okResponse = z.instanceof(Response).properties({
  ok: z.literal(true),
  status: z.number().min(200).max(299),
});

const res = await fetch("/api/user");
okResponse.parse(res) === res; // => true，原型仍在`}
        />
        <Note label="4.6.3">
          独立导出的 <code>z.properties()</code> schema 在 4.6.3 中移除；请使用{" "}
          <code>z.instanceof().properties()</code> 方法，或 <code>.check(...z.properties({'{...}'}))</code>。
        </Note>
      </>
    ),
  },
  {
    id: "with-parser",
    title: "外部解析器",
    api: "z.withParser(schema, parser)",
    body: (
      <>
        <Lead>
          <code>z.compile()</code> 用 <code>new Function</code> 生成快速通道，但严格的 CSP 策略会禁止它。{" "}
          <code>z.withParser()</code> 是独立的安装器：接收在构建时或由原生编译器生成的解析器，并把它按同样的契约装进 schema。
        </Lead>
        <Code
          code={`const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

// isPlayer 由构建步骤生成
declare function isPlayer(input: unknown): input is Player;

const Fast = z.withParser(Player, (input) =>
  isPlayer(input)
    ? { username: input.username, xp: input.xp }
    : z.INVALID
);`}
        />
        <Ul
          items={[
            <>提供的解析器接管全部结果：成功时必须返回与 schema 相同的输出（上面的例子重新构建对象，因为 <code>z.object()</code> 会剥离未知键）</>,
            <>返回 <code>z.INVALID</code> 会把输入交回运行时解析器，<code>ZodError</code> 仍只由运行时产生</>,
            <>适合禁止 <code>new Function</code> 的边缘运行时、需要预编译校验器的服务端，以及原生扩展场景</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "from-json-schema",
    title: "从 JSON Schema 导入",
    api: "z.fromJSONSchema()",
    body: (
      <>
        <P>
          <code>z.toJSONSchema()</code> 把 Zod schema 导出为 JSON Schema；反向的{" "}
          <code>z.fromJSONSchema()</code> 则把 JSON Schema 转成可解析的 Zod schema。4.6 补齐了六个此前被忽略的校验关键字。
        </P>
        <Code
          code={`const schema = z.fromJSONSchema({
  type: "object",
  minProperties: 2, // 也支持 maxProperties
});
schema.parse({ a: 1 });       // 抛出：属性太少
schema.parse({ a: 1, b: 2 }); // 通过

z.fromJSONSchema({
  type: "array",
  uniqueItems: true, // 结构相等即视为重复
});

z.fromJSONSchema({
  type: "array",
  contains: { type: "number" },
  minContains: 2, // 也支持 maxContains
}).parse(["a", 2]); // 抛出：只有一个数字`}
        />
        <Note>
          属性上下界统计输入自身的键；数组去重是结构比较，<code>[{'{ a: 1 }'}, {'{ a: 1 }'}]</code>{" "}
          算重复。链式约束与格式检查在导出时现在按合取折叠，不再互相覆盖。
        </Note>
      </>
    ),
  },
  {
    id: "zod-mini",
    title: "Zod Mini",
    api: "@zod/mini",
    body: (
      <>
        <P>
          Zod Mini 是函数式的轻量版本：没有链式方法，所有校验都写成独立函数，对打包器和 tree-shaking 更友好。自 4.5 起它成为独立发布包，版本号与 <code>zod</code> 保持一致。
        </P>
        <Code
          lang="bash"
          label="install"
          code={`npm install @zod/mini`}
        />
        <Code
          code={`import * as z from "@zod/mini";

const Player = z.object({
  username: z.string().check(z.minLength(1)),
  xp: z.number().check(z.gte(0)),
});

z.validate(Player, data); // 与主包一致的布尔快检`}
        />
        <P>
          Mini 同样支持 <code>z.compile()</code>、<code>z.withParser()</code>、{" "}
          <code>z.fromJSONSchema()</code> 与 4.6 的全部格式校验器。它是独立包，不从 <code>zod/mini</code>{" "}
          路径导入新版 API 时请安装 <code>@zod/mini</code>。
        </P>
      </>
    ),
  },
  {
    id: "promises",
    title: "Promise（已弃用）",
    api: "z.promise()",
    body: (
      <>
        <P>
          <code>z.promise(schema)</code> 曾是 schema 图的一部分。如今它的有效性场景已所剩无几：官方建议先{" "}
          <code>await</code> 拿到结果，再对结果调用 <code>.parse()</code>。
        </P>
        <Code
          code={`// 旧写法（弃用）
const userSchema = z.object({
  name: z.promise(z.string()),
});

// 推荐：在解析前 await
const data = await fetchUser();
userSchema.parse(data);`}
        />
        <Note>
          新代码请避免把异步性藏进 schema；细化与转换的异步版本（<code>.refine(async ...)</code> 等）配合{" "}
          <code>.parseAsync()</code> 才是当前的异步入口。
        </Note>
      </>
    ),
  },
  {
    id: "branded",
    title: "品牌类型",
    api: ".brand()",
    body: (
      <>
        <P>
          TypeScript 是结构类型的：形状相同的两个类型互相兼容。<code>.brand()</code>{" "}
          给 schema 附加一个幻影标记，模拟名义类型（nominal typing），让「猫」和「狗」即使形状一样也不能互换。
        </P>
        <Code
          code={`const Cat = z.object({ name: z.string() }).brand<"Cat">;
const Dog = z.object({ name: z.string() }).brand<"Dog">;

type Cat = z.infer<typeof Cat>;

const petCat = (cat: Cat) => {};

petCat({ name: "biscuit" }); // 抛出：缺品牌标记
const garfield = Cat.create({ name: "garfield" });
petCat(garfield); // 通过`}
        />
        <P>
          带品牌的 schema 解析即校验；<code>Schema.create(data)</code>{" "}
          是对「已确认类型正确」的数据打品牌的快捷方式。
        </P>
      </>
    ),
  },
];
