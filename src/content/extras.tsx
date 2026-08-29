import { P, Code, Note, type Section } from "./kit";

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
          一次声明多个。
        </P>
        <Code
          code={`// 字符串的 .length 属性不得超过 5
const Short = z.string().check(z.property("length", z.number().max(5)));
Short.parse("hello");  // 通过
Short.parse("hello!"); // 抛出`}
        />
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
