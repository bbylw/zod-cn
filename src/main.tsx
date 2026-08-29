// 墨纸·朱砂 · 设计基座
// 字体：Latin 用 Fraunces Variable（无 CJK 字形时自动落到思源宋体），
// 中文正文/标题用 Noto Serif SC，代码用 JetBrains Mono Variable。
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource/noto-serif-sc/400.css";
import "@fontsource/noto-serif-sc/500.css";
import "@fontsource/noto-serif-sc/700.css";
import "@fontsource/noto-serif-sc/900.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./styles/site.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
