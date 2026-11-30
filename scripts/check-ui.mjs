// Final UI checks: mobile menu opens, reduced motion shows everything immediately.
// node scripts/check-ui.mjs [baseUrl] [outDir]
import puppeteer from "puppeteer-core";

const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? ".";
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });

// 1. mobile menu
let page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.goto(base + "/", { waitUntil: "networkidle0" });
await page.click('button[aria-controls="mobile-menu"]');
await new Promise((r) => setTimeout(r, 400));
const links = await page.$$eval("#mobile-menu a", (as) => as.map((a) => a.textContent.trim()));
console.log("mobile menu links:", links.join(" | "));
await page.screenshot({ path: `${out}/menu-390.png` });
await page.close();

// 2. reduced motion: headline words and portraits must be visible with no animation offset
page = await browser.newPage();
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.setViewport({ width: 1440, height: 900 });
await page.goto(base + "/", { waitUntil: "networkidle0" });
const state = await page.evaluate(() => {
  const words = [...document.querySelectorAll("[data-hero=line]")];
  const moved = words.filter((w) => getComputedStyle(w).transform !== "none").length;
  const hidden = [...document.querySelectorAll("[data-hero]")].filter((e) => getComputedStyle(e).opacity !== "1").length;
  const clipped = [...document.querySelectorAll("[data-hero=print]")].filter((e) => getComputedStyle(e).clipPath !== "none").length;
  return { words: words.length, moved, hidden, clipped, lenis: document.documentElement.classList.contains("lenis") };
});
console.log("reduced motion:", JSON.stringify(state));
await page.screenshot({ path: `${out}/reduced-1440.png` });
await browser.close();
