import { P, Lead, Code, Note, Sub, Ul, type Section } from "./kit";

export const structureSections: Section[] = [
  {
    id: "objects",
    title: "对象",
    api: "z.object()",
    body: (
      <>
        <Lead>
          <code>z.object()</code> 是最常用的构造。默认所有属性必填，未声明的键会被剥掉，解析结果是输入的深度校验副本。
        </Lead>
        <Code
          code={`const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

type Player = z.infer<typeof Player>; // { username: string; xp: number }

Player.parse({ username: "billie", xp: 100, extra: true });
// => { username: "billie", xp: 100 }  ← extra 被剥掉`}
        />
        <Sub>未知键策略</Sub>
        <Ul
          items={[
            <><code>z.strictObject()</code> 或 <code>.strict()</code>：出现未声明的键直接报错</>,
            <><code>z.looseObject()</code> 或 <code>.loose()</code>：未声明的键原样透传</>,
            <><code>.catchall(schema)</code>：未声明的键用给定 schema 校验</>,
          ]}
        />
        <Sub>派生方法</Sub>
        <P>
          对象 schema 自带一整套派生工具，每个都返回新实例：<code>.shape</code>（属性 schema
          字典）、<code>.keyof()</code>（键名枚举）、<code>.extend()</code>、{" "}
          <code>.safeExtend()</code>、<code>.pick()</code>、<code>.omit()</code>、{" "}
          <code>.partial()</code>、<code>.exactPartial()</code>、<code>.required()</code>。
        </P>
        <Code
          code={`const Base = z.object({ name: z.string(), age: z.number() });

const WithEmail = Base.extend({ email: z.string() });
const OnlyName = Base.pick({ name: true });
const NoAge = Base.omit({ age: true });
const AllOptional = Base.partial();
const AllRequired = AllOptional.required();`}
        />
        <Note label="取舍">
          <code>.safeExtend()</code> 不允许用不兼容的 schema 覆盖已有键，且当基 schema 带细化时它是唯一安全的扩展方式。链式多次扩展时，改用 spread{" "}
          <code>.shape</code> 构造新对象开销更低。
        </Note>
        <P>
          <code>z.deepPartial(schema)</code> 可以逐层递归地把对象、数组、元组、联合、记录里的字段全部可选化；它对带细化的对象会抛错，也会把可辨识联合降级为普通联合。{" "}
          <code>.exactPartial()</code> 则严格遵循 <code>exactOptionalPropertyTypes</code>：键可缺席，但显式传入{" "}
          <code>undefined</code> 会被拒绝。
        </P>
        <Code
          code={`const Deep = z.deepPartial(Base);
Deep.parse({}); // 通过，所有层级的键都可缺席

const Exact = Base.exactPartial();
Exact.parse({ age: undefined }); // 抛出`}
        />
      </>
    ),
  },
  {
    id: "recursive",
    title: "递归对象",
    api: "getter 自引用",
    body: (
      <>
        <P>
          自引用的 schema 用一个 getter 属性表达，Zod 会惰性地解析它。互相递归的两个 schema 同样支持。
        </P>
        <Code
          code={`const Category = z.object({
  name: z.string(),
  get subcategories() {
    return z.array(Category);
  },
});

Category.parse({
  name: "food",
  subcategories: [{ name: "fruit", subcategories: [] }],
});`}
        />
        <Note>
          某些递归推断会撞上 TypeScript 的限制（报 circular reference）。给 getter 显式标注返回类型即可绕过。Zod Mini 没有惰性解析，需要显式的 memoizer。
        </Note>
      </>
    ),
  },
  {
    id: "arrays",
    title: "数组",
    api: "z.array()",
    body: (
      <>
        <P>
          <code>z.array(schema)</code> 或 <code>schema.array()</code>{" "}
          校验同类型元素的数组。<code>.unwrap()</code> 取回元素 schema。
        </P>
        <Code
          code={`z.array(z.string()).parse(["a", "b"]); // => ["a", "b"]

z.string().array().min(1);
z.array(z.number()).nonempty();
z.array(z.number()).max(5);
z.array(z.number()).length(3);`}
        />
      </>
    ),
  },
  {
    id: "tuples",
    title: "元组",
    api: "z.tuple()",
    body: (
      <>
        <P>
          <code>z.tuple()</code> 校验定长、逐位类型的数组。第二个参数是 rest 元素 schema（等价于尾部的{" "}
          <code>...rest[]</code>）；<code>.partial()</code> 允许前面的元素缺席。
        </P>
        <Code
          code={`const Player = z.tuple([z.string(), z.number()]);
Player.parse(["billie", 100]); // => ["billie", 100]

const StringArray = z.tuple([z.string()]);
const Messages = z.tuple([z.string()]).rest(z.number());
const PartialPlayer = Player.partial(); // 每位都可选`}
        />
      </>
    ),
  },
  {
    id: "records",
    title: "记录",
    api: "z.record()",
    body: (
      <>
        <P>
          <code>z.record(keySchema, valueSchema)</code> 校验键值对都符合模式的普通对象。键 schema
          必须能推断为 <code>string | number | symbol</code>。
        </P>
        <Code
          code={`const StringRecord = z.record(z.string(), z.number());
StringRecord.parse({ one: 1, two: 2 }); // 通过

const Counts = z.record(z.enum(["a", "b"]), z.number());
// 枚举/字面量键会做穷尽检查：a、b 都必须存在`}
        />
        <Ul
          items={[
            <>键为 <code>z.number()</code> 时，运行时校验的是「数字字符串」，如 <code>"42"</code></>,
            <>值 schema 带 <code>.default()</code> 或 <code>.optional()</code> 时，对应键在输入中可缺席</>,
            <><code>z.partialRecord()</code> 跳过枚举/字面量键的穷尽检查</>,
            <><code>z.looseRecord()</code> 让不匹配键原样透传，常与交集组合表达多种模式属性</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "maps-sets",
    title: "Map 与 Set",
    api: "z.map() · z.set()",
    body: (
      <>
        <P>
          <code>z.map(k, v)</code> 校验真正的 <code>Map</code> 实例并推断{" "}
          <code>Map&lt;K, V&gt;</code>；<code>z.set(schema)</code> 同理对应{" "}
          <code>Set</code>。两者共享大小约束：<code>.nonempty()</code>、{" "}
          <code>.min()</code>、<code>.max()</code>、<code>.size()</code>（Map 专用）。
        </P>
        <Code
          code={`z.map(z.string(), z.date()).parse(new Map());
z.map(z.string(), z.date()).min(1);
z.set(z.string().nonempty()).parse(new Set(["x"]));`}
        />
        <Note>
          它们校验的是 JS 的 <code>Map</code>/<code>Set</code> 对象，不是「对象形态的映射」，后者请用{" "}
          <a href="#records">z.record()</a>。
        </Note>
      </>
    ),
  },
  {
    id: "files",
    title: "文件",
    api: "z.file()",
    body: (
      <>
        <P>
          <code>z.file()</code> 校验 <code>File</code>{" "}
          实例，可按字节限制大小、按字符串或数组限制 MIME 类型。
        </P>
        <Code
          code={`z.file().min(1);                       // 至少 1 字节
z.file().max(1024 * 1024);             // 至多 1MB
z.file().mime("image/png");
z.file().mime(["image/png", "image/jpeg"]);`}
        />
      </>
    ),
  },
];
