import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import json from "highlight.js/lib/languages/json";
import bash from "highlight.js/lib/languages/bash";

hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("bash", bash);

export function highlight(code: string, lang: string): string {
  if (lang === "bash" || lang === "sh") {
    return hljs.highlight(code, { language: "bash", ignoreIllegals: true }).value;
  }
  if (lang === "json") {
    try {
      return hljs.highlight(code, { language: "json", ignoreIllegals: true }).value;
    } catch {
      // 非法 JSON 允许按纯文本显示
    }
  }
  return hljs.highlight(code, {
    language: "typescript",
    ignoreIllegals: true,
  }).value;
}
