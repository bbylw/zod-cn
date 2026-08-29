<p align="center">
  <img src="https://raw.githubusercontent.com/colinhacks/zod/main/logo.svg" width="200px" align="center" alt="Zod logo" />
  <h1 align="center">Zod</h1>
  <p align="center">
    以 TypeScript 为先的 schema 校验库，并支持静态类型推断
    <br/>
    by <a href="https://x.com/colinhacks">@colinhacks</a>
  </p>
</p>
<br/>

<p align="center">
<a href="https://github.com/colinhacks/zod/actions?query=branch%3Amain"><img src="https://github.com/colinhacks/zod/actions/workflows/test.yml/badge.svg?event=push&branch=main" alt="Zod CI 状态" /></a>
<a href="https://opensource.org/licenses/MIT" rel="nofollow"><img src="https://img.shields.io/github/license/colinhacks/zod" alt="许可证"></a>
<a href="https://www.npmjs.com/package/zod" rel="nofollow"><img src="https://img.shields.io/npm/dw/zod.svg" alt="npm"></a>
<a href="https://discord.gg/KaSRdyX2vc" rel="nofollow"><img src="https://img.shields.io/discord/893487829802418277?label=Discord&logo=discord&logoColor=white" alt="Discord 服务器"></a>
<a href="https://github.com/colinhacks/zod" rel="nofollow"><img src="https://img.shields.io/github/stars/colinhacks/zod" alt="Stars"></a>
</p>

<div align="center">
  <a href="https://zod.dev/api">文档</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://discord.gg/RcG33DQJdf">Discord</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://twitter.com/colinhacks">𝕏</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://bsky.app/profile/zod.dev">Bluesky</a>
  <br />
</div>

<br/>
<br/>

### [阅读文档 →](https://zod.dev/api)

<br/>
<br/>

## 什么是 Zod？

Zod 是一个以 TypeScript 为先的校验库。定义一个 schema，然后用它来解析数据。你将获得一个强类型、已校验的结果。

```ts
import * as z from "zod";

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
console.log(data.name);
```

<br/>

## 特性

- 零外部依赖
- 同时支持 Node.js 与所有现代浏览器
- 极小体积：核心包仅 `2kb`（gzip 压缩后）
- 不可变 API：方法总是返回新的实例
- 简洁的接口
- 同时适用于 TypeScript 和纯 JavaScript
- 内置 JSON Schema 转换
- 丰富的生态

<br/>

## 安装

```sh
npm install zod
```

<br/>

## 基本用法

在开始之前，你需要先定义一个 schema。为便于说明，我们将使用一个简单对象 schema。

```ts
import * as z from "zod";

const Player = z.object({
  username: z.string(),
  xp: z.number(),
});
```

### 解析数据

对于任意 Zod schema，使用 `.parse` 来验证输入。如果输入有效，Zod 会返回输入的一个强类型 _深拷贝_。

```ts
Player.parse({ username: "billie", xp: 100 });
// => 返回 { username: "billie", xp: 100 }
```

**注意** —— 如果你的 schema 使用了某些异步 API，例如 `async` [refinements（细化）](https://zod.dev/api#refinements) 或 [transforms（转换）](https://zod.dev/api#transforms)，则需要改用 `.parseAsync()` 方法。

```ts
const schema = z.string().refine(async (val) => val.length <= 8);

await schema.parseAsync("hello");
// => "hello"
```

### AOT 编译

对于高频校验路径，`z.compile(schema)` 会返回一个带有「提前编译快速通道」的 schema 副本。有效的输入走编译通道；无效输入回退到普通解析器，从而保证错误报告完全一致。

在包含 55 个 schema 的基准测试中，性能提升的中位数为 **2.4 倍**，且提升幅度随每个解析所执行的工作量而增大：大型对象数组约为 9 倍，20 个键的对象约为 9 倍，嵌套对象约为 4.5 倍，而单独的 `z.string()` 则没有提升 —— 因为编译消除了逐节点的分发与内存分配，而单个 `typeof` 本就没有可消除的部分。

```ts
const CompiledPlayer = z.compile(Player);

CompiledPlayer.parse({ username: "billie", xp: 100 });
```

要在导入后对所有新建的 schema 全局开启编译，可使用：

```ts
import "zod/compile"; // 放在定义 schema 的模块之前
```

需要注意：

- 编译使用 `new Function`。当设置 `z.config({ jitless: true })`（例如 CSP 环境）时，全局模式会自动禁用；直接调用 `z.compile()` 则是显式的主动开启。
- 带有异步细化或转换的 schema 无法被编译，少数其他构造同样不行。这并非错误：`z.compile()` 会原样返回该 schema，并继续使用普通解析器，与全局模式的做法一致。可传入 `{ strict: true }` 来改为抛出 `ZodCompileAsyncError` / `ZodCompileUnsupportedError`。
- 在输入无效时，细化与转换可能会执行两次（先走快速通道，再走回退）。
- 从已编译的 schema 派生出新 schema（`.refine()`、`.extend()` 等）会返回一个未编译的 schema —— 请对最终的 schema 进行编译。

详见 [`compile` 文档](https://zod.dev/compile)。

### 处理错误

当校验失败时，`.parse()` 方法会抛出一个 `ZodError` 实例，其中包含关于校验问题的详细信息。

```ts
try {
  Player.parse({ username: 42, xp: "100" });
} catch (err) {
  if (err instanceof z.ZodError) {
    err.issues;
    /* [
      {
        expected: 'string',
        code: 'invalid_type',
        path: [ 'username' ],
        message: 'Invalid input: expected string'
      },
      {
        expected: 'number',
        code: 'invalid_type',
        path: [ 'xp' ],
        message: 'Invalid input: expected number'
      }
    ] */
  }
}
```

为避免使用 `try/catch` 代码块，你可以使用 `.safeParse()` 方法，它会返回一个普通的结果对象，其中要么包含成功解析的数据，要么包含 `ZodError`。结果类型是一个 [可辨识联合（discriminated union）](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)，因此你可以方便地处理两种情况。

```ts
const result = Player.safeParse({ username: 42, xp: "100" });
if (!result.success) {
  result.error; // ZodError 实例
} else {
  result.data; // { username: string; xp: number }
}
```

**注意** —— 如果你的 schema 使用了某些异步 API，例如 `async` [refinements（细化）](https://zod.dev/api#refinements) 或 [transforms（转换）](https://zod.dev/api#transforms)，则需要改用 `.safeParseAsync()` 方法。

```ts
const schema = z.string().refine(async (val) => val.length <= 8);

await schema.safeParseAsync("hello");
// => { success: true; data: "hello" }
```

### 类型推断

Zod 会从你的 schema 定义中推断出一个静态类型。你可以使用 `z.infer<>` 工具提取这个类型，并随意使用。

```ts
const Player = z.object({
  username: z.string(),
  xp: z.number(),
});

// 提取推断出的类型
type Player = z.infer<typeof Player>;

// 在代码中使用它
const player: Player = { username: "billie", xp: 100 };
```

在某些情况下，schema 的输入类型与输出类型可能会不同。例如，`.transform()` API 可以将输入从一种类型转换为另一种类型。在这些情况下，你可以分别提取输入类型和输出类型：

```ts
const mySchema = z.string().transform((val) => val.length);

type MySchemaIn = z.input<typeof mySchema>;
// => string

type MySchemaOut = z.output<typeof mySchema>; // 等价于 z.infer<typeof mySchema>
// number
```
