// Screenshots pages at desktop and mobile using the installed Chrome.
// node scripts/shoot.mjs [baseUrl] [outDir] [path1 path2 ...] [--full]
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const full = args.includes("--full");
const wide = args.includes("--wide");
const rest = args.filter((a) => a !== "--full" && a !== "--wide");
const base = rest[0] ?? "http://localhost:3000";
const out = rest[1] ?? "./.shots";
const paths = rest.slice(2).length ? rest.slice(2) : ["/"];
await mkdir(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--hide-scrollbars"],
});
const views = [
  { name: "1440", width: 1440, height: 900, mobile: false },
  { name: "390", width: 390, height: 844, mobile: true },
];
if (wide) views.unshift({ name: "1920", width: 1920, height: 1080, mobile: false });
for (const p of paths) {
  for (const v of views) {
    const page = await browser.newPage();
    await page.setViewport({ width: v.width, height: v.height, deviceScaleFactor: 1, isMobile: v.mobile, hasTouch: v.mobile });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(base + p, { waitUntil: "networkidle0", timeout: 120000 });
    await new Promise((r) => setTimeout(r, 2200));
    if (full) {
      // walk down so scroll reveals fire, then back up
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await new Promise((r) => setTimeout(r, 900));
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const slug = (p === "/" ? "home" : p.replace(/\//g, "_").replace(/^_/, "")) + "-" + v.name + (full ? "-full" : "");
    const file = path.join(out, slug + ".png");
    await page.screenshot({ path: file, fullPage: full });
    console.log(file, overflow > 0 ? `HORIZONTAL OVERFLOW ${overflow}px` : "", errors.length ? "ERRORS: " + errors.join(" | ") : "");
    await page.close();
  }
}
await browser.close();
