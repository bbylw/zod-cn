/* 无头截图验收：明/暗 × 首页/正文 × 桌面/移动 */
import { createRequire } from "node:module";
const require = createRequire(
  "C:/Users/bbylw/Desktop/net/scripts/shots.mjs",
);
const path =
  process.env.PW_PATH ||
  "C:/Users/bbylw/AppData/Local/npm-cache/_npx/2bf7f25197c22677/node_modules/playwright";
const { chromium } = require(path);

const BASE = "http://localhost:4173/";
const OUT = "C:/Users/bbylw/Desktop/net/shots";

const browser = await chromium.launch({ channel: "chrome" });

async function shot(name, { width = 1440, height = 900, hash = "", dark = false, mob = false }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: mob ? 2 : 1,
    colorScheme: dark ? "dark" : "light",
  });
  const page = await ctx.newPage();
  await page.addInitScript((d) => {
    if (d) localStorage.setItem("zod-cn-theme", "dark");
    else localStorage.setItem("zod-cn-theme", "light");
  }, dark);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  if (hash) {
    await page.evaluate((h) => {
      document.documentElement.style.scrollBehavior = "auto";
      document.getElementById(h)?.scrollIntoView({ block: "start" });
    }, hash);
    await page.waitForTimeout(400);
  }
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await ctx.close();
  console.log("shot:", name);
}

await shot("01-hero-light", {});
await shot("02-hero-dark", { dark: true });
await shot("03-api-light", { hash: "primitives" });
await shot("04-strings-dark", { hash: "string-formats", dark: true });
await shot("05-objects-light", { hash: "objects" });
await shot("06-mobile-hero", { width: 390, height: 844, hash: "", mob: true });
await shot("07-mobile-flow-dark", { width: 390, height: 844, hash: "refinements", dark: true, mob: true });

await browser.close();
