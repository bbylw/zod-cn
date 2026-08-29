/* 新标识验收：多尺寸/双底色展示 + 站点刊头实拍 */
import { createRequire } from "node:module";
const require = createRequire("C:/Users/bbylw/Desktop/net/scripts/logo-showcase.mjs");
const { chromium } = require(
  "C:/Users/bbylw/AppData/Local/npm-cache/_npx/2bf7f25197c22677/node_modules/playwright",
);

const OUT = "C:/Users/bbylw/Desktop/net/shots";
const browser = await chromium.launch({ channel: "chrome" });

/* 1. 展示板：纸/墨两底 × 96/48/32/16 */
const page = await browser.newPage({
  viewport: { width: 1000, height: 640 },
  deviceScaleFactor: 2,
});
await page.setContent(`
  <body style="margin:0;font-family:Georgia,serif">
    <div style="display:grid;grid-template-columns:1fr 1fr;height:640px">
      <div style="background:#ece3d0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px">
        <div style="display:flex;align-items:flex-end;gap:24px">
          <img src="http://localhost:5173/zod-logo.svg" width="128" height="128">
          <img src="http://localhost:5173/zod-logo.svg" width="48" height="48">
          <img src="http://localhost:5173/zod-logo.svg" width="32" height="32">
          <img src="http://localhost:5173/zod-logo.svg" width="16" height="16">
        </div>
        <div style="color:#211d17;font-size:15px">纸底 · 128 / 48 / 32 / 16</div>
      </div>
      <div style="background:#16130d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px">
        <div style="display:flex;align-items:flex-end;gap:24px">
          <img src="http://localhost:5173/zod-logo.svg" width="128" height="128">
          <img src="http://localhost:5173/zod-logo.svg" width="48" height="48">
          <img src="http://localhost:5173/zod-logo.svg" width="32" height="32">
          <img src="http://localhost:5173/zod-logo.svg" width="16" height="16">
        </div>
        <div style="color:#e7ddc7;font-size:15px">墨底 · 128 / 48 / 32 / 16</div>
      </div>
    </div>
  </body>`);
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/08-logo-showcase.png` });
console.log("shot: 08-logo-showcase");
await page.close();

/* 2. 站点刊头实拍（明/暗） */
for (const [name, dark] of [
  ["09-masthead-light", false],
  ["10-masthead-dark", true],
]) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: dark ? "dark" : "light",
  });
  const p = await ctx.newPage();
  await p.addInitScript(
    (d) => localStorage.setItem("zod-cn-theme", d ? "dark" : "light"),
    dark,
  );
  await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: 0, y: 0, width: 1440, height: 64 } });
  console.log("shot:", name);
  await ctx.close();
}

await browser.close();
