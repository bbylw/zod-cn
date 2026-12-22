import { P, Lead, Code, Note, Sub, type Section } from "./kit";

function FormatTile({
  name,
  api,
  children,
}: {
  name: string;
  api: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-rule bg-raised/50 p-4 transition-colors duration-300 hover:border-cinnabar">
      <p className="font-display text-[1.02rem] font-bold text-ink-strong">
        {name}
      </p>
      <p className="mt-0.5 font-mono text-[0.76rem] text-cinnabar">{api}</p>
      <p className="mt-2 text-[0.88rem] leading-[1.8] text-ink-muted">
        {children}
      </p>
    </div>
  );
}

export const stringSections: Section[] = [
  {
    id: "strings",
    title: "字符串",
    api: "z.string()",
    body: (
      <>
        <Lead>
          基础的 <code>z.string()</code> 之上可以链式叠加长度与内容校验，以及几个纯变换方法。
        </Lead>
        <Sub>校验</Sub>
        <Code
          code={`z.string().max(5);
z.string().min(5);
z.string().length(5);
z.string().nonempty();
z.string().regex(/^[a-z]+$/);
z.string().startsWith("hello");
z.string().endsWith("!");
z.string().includes("middle");
z.string().uppercase();
z.string().lowercase();`}
        />
        <Note>
          长度按 Unicode 码点计算而非 UTF-16 单元，一个 BMP 之外的 emoji（如表情符号）算作 1。
        </Note>
        <Sub>变换</Sub>
        <P>
          下列方法改变输出的字符串本身，校验通过后自动应用：<code>.trim()</code>、{" "}
          <code>.toLowerCase()</code>、<code>.toUpperCase()</code>、{" "}
          <code>.normalize()</code>（默认 NFC，可传 <code>.normalize("NFD")</code> 等）。
        </P>
        <Code
          code={`const handle = z.string().trim().toLowerCase();
handle.parse("  Billie "); // => "billie"`}
        />
      </>
    ),
  },
  {
    id: "string-formats",
    title: "字符串格式",
    api: "z.email() · z.uuid() · z.url() …",
    body: (
      <>
        <Lead>
          Zod 内置一批语义字符串格式，均为顶级构造器，可继续叠加 <code>.min()</code>、{" "}
          <code>.regex()</code> 等字符串链式方法。失败时产生 <code>invalid_format</code>{" "}
          类型的 issue，其中 <code>format</code> 字段标明具体格式。
        </Lead>
        <div className="my-6 grid grid-cols-1 gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          <FormatTile name="邮箱" api="z.email()">
            默认用一套宽松可用的正则；传 <code>{"{ pattern }"}</code>{" "}
            换自定义正则，内建预设暴露在 <code>z.regexes</code>。
          </FormatTile>
          <FormatTile name="UUID" api="z.uuid()">
            校验 UUID；<code>{"{ version: 4 }"}</code> 限定版本（v1 至 v8）。不严格、允许
            UUID 风格字符串用 <code>z.guid()</code>。
          </FormatTile>
          <FormatTile name="URL" api="z.url()">
            基于 WHATWG 标准；<code>z.httpUrl()</code> 限定 http/https，可传{" "}
            <code>{"{ hostname, protocol, normalize }"}</code>。
          </FormatTile>
          <FormatTile name="电话" api="z.e164()">
            E.164 国际格式：以 <code>+</code> 开头，7 到 15 位数字。
          </FormatTile>
          <FormatTile name="ISO 日期时间" api="z.iso.datetime()">
            <code>{"{ offset, local, precision }"}</code>{" "}
            分别控制时区偏移、是否允许不带时区、小数秒位数。另有{" "}
            <code>z.iso.date()</code> 与 <code>z.iso.time()</code>。
          </FormatTile>
          <FormatTile name="IP 地址" api="z.ipv4() · z.ipv6()">
            校验 IPv4 / IPv6；CIDR 网段用 <code>z.cidrv4()</code> 与{" "}
            <code>z.cidrv6()</code>。
          </FormatTile>
          <FormatTile name="MAC 地址" api="z.mac()">
            默认接受常见分隔符，<code>{'{ delimiter: ":" }'}</code> 限定分隔符。
          </FormatTile>
          <FormatTile name="信用卡" api="z.creditCard()">
            12 到 19 位数字并通过 Luhn 校验。
          </FormatTile>
          <FormatTile name="IBAN" api="z.iban()">
            电子格式 IBAN，并校验 ISO 7064 MOD 97-10 校验和（4.6 新增）。
          </FormatTile>
          <FormatTile name="货币代码" api="z.currencyCode()">
            ISO 4217 三位货币代码，如 <code>"CNY"</code>、<code>"EUR"</code>（4.6.4 新增）。
          </FormatTile>
          <FormatTile name="JWT" api="z.jwt()">
            校验 JSON Web Token 结构，<code>{"{ alg }"}</code> 限定算法字段。
          </FormatTile>
          <FormatTile name="哈希" api='z.hash("sha256")'>
            支持 sha 系列与 md5 等；<code>{"{ enc }"}</code> 指定 hex、base64、
            base64url 编码（默认 hex）。
          </FormatTile>
          <FormatTile name="Base64" api="z.base64()">
            校验标准 Base64 字符串，可与 <code>z.string()</code>{" "}
            链式方法叠加大小限制。
          </FormatTile>
          <FormatTile name="自定义格式" api="z.stringFormat(name, fn)">
            传入名字与校验函数（或正则），产出一个带 <code>format</code> 字段的{" "}
            <code>invalid_format</code> issue。
          </FormatTile>
        </div>
        <Code
          code={`z.email().parse("billie@example.com"); // => 通过
z.url().parse("https://zod.dev");       // => 通过

z.iso.datetime({ offset: true }).parse("2026-08-29T12:00:00+08:00");
z.uuid({ version: 4 }).parse("8a5c3f2e-1b4d-4c6e-9f0a-2b3c4d5e6f70");

// 4.6 新增：IBAN 与货币代码
z.iban().parse("DE89370400440532013000"); // => 通过
z.iban().parse("DE89370400440532013001"); // => 抛出：校验和错误
z.currencyCode().parse("CNY");            // => "CNY"`}
        />
        <Note label="4.6">
          <code>z.url()</code> 改用 <code>URL.canParse()</code> 后拒绝无效地址约快 50 倍；{" "}
          <code>z.emoji()</code> 现在拒绝 <code>"123"</code> 这类纯组件字符串；{" "}
          <code>z.email()</code> 的正则去掉了前瞻但接受范围不变。
        </Note>
      </>
    ),
  },
  {
    id: "template-literals",
    title: "模板字面量",
    api: "z.templateLiteral()",
    body: (
      <>
        <P>
          <code>z.templateLiteral()</code>{" "}
          与 TypeScript 的模板字面量类型对应。参数是一个「片段」数组：字符串字面量原样匹配，其余位置放任意可推断为{" "}
          <code>string | number | bigint | boolean | null | undefined</code> 的 schema。
        </P>
        <Code
          code={`const schema = z.templateLiteral(["hello, ", z.string(), "!"]);

schema.parse("hello, world!"); // => 通过
schema.parse("hello, !");      // => 通过（空字符串也算 string）
schema.parse("hi, world!");    // => 抛出
type T = z.infer<typeof schema>; // \`hello, \${string}!\``}
        />
      </>
    ),
  },
];
