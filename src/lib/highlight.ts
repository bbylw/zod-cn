import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import json from "highlight.js/lib/languages/json";
import bash from "highlight.js/lib/languages/bash";

hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("bash", bash);

export function highlight(code: string, lang: string): string {
  if (lang === "bash" || lang === "sh") {
    return hljs.highlight(code, { language: "bash" }).value;
  }
  // ts 代码块里夹注释示例常见，typescript 语法足够覆盖
  return hljs.highlight(code, { language: "typescript" }).value;
}
