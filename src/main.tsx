// Zod 中文文档 · 类型蓝图
// Latin 展示/正文用 Space Grotesk Variable，CJK 落到思源黑体 Noto Sans SC，
// 代码用 JetBrains Mono Variable。
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/500.css";
import "@fontsource/noto-sans-sc/700.css";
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
