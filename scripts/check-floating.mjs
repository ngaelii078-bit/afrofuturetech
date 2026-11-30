// Checks the floating WhatsApp + AI assistant buttons at desktop and phone width:
// both visible, WhatsApp link right, chat opens, a question gets an answer (or the
// contact fallback when no API key is set), Esc closes, no sideways scroll.
// node scripts/check-floating.mjs [baseUrl] [outDir]
import puppeteer from "puppeteer-core";

const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? ".";
const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const results = [];
for (const [name, w, h, mobile] of [
  ["desktop", 1440, 900, false],
  ["phone", 390, 844, true],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  await page.goto(base + "/", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 800));
  const wa = await page.$eval('a[aria-label="Chat with us on WhatsApp"]', (a) => {
    const r = a.getBoundingClientRect();
    return { href: a.href, target: a.target, x: r.x, y: r.y, w: r.width, h: r.height };
  });
  const ai = await page.$eval('button[aria-label="Open the chat assistant"]', (b) => b.getBoundingClientRect().toJSON());
  await page.screenshot({ path: `${out}/floating-${name}-closed.png` });

  await page.click('button[aria-label="Open the chat assistant"]');
  await page.waitForSelector('[role="dialog"]');
  await new Promise((r) => setTimeout(r, 500));
  const focused = await page.evaluate(() => document.activeElement?.id);
  await page.screenshot({ path: `${out}/floating-${name}-open.png` });

  // ask a suggested question and wait for the reply to finish
  await page.click("[role=dialog] [data-suggestion]");
  await page.waitForFunction(
    () => {
      const d = document.querySelector('[role="dialog"]');
      const typing = d?.querySelector('[aria-label="Typing"]');
      return d && !typing && d.querySelectorAll('[data-msg="assistant"]').length >= 2;
    },
    { timeout: 60000 }
  );
  await new Promise((r) => setTimeout(r, 3000)); // let the answer finish typing
  const reply = await page.$$eval('[role="dialog"] [data-msg="assistant"]', (els) => els[els.length - 1].innerText);
  await page.screenshot({ path: `${out}/floating-${name}-reply.png` });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.keyboard.press("Escape");
  const closed = await page.$('[role="dialog"]').then((d) => d === null);
  results.push({ name, wa, ai: { x: ai.x, y: ai.y, w: ai.width, h: ai.height }, focused, reply: reply.slice(0, 200), overflow, closedOnEsc: closed });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(results, null, 2));
