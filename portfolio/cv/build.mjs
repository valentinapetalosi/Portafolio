// Renders cv.html to PNG previews (2x) and cv.pdf, and warns if a page overflows.
// Usage: node portfolio/cv/build.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(join(here, "cv.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const pages = await page.$$(".page");
for (const [i, el] of pages.entries()) {
  const over = await el.evaluate((p) => p.scrollHeight - p.clientHeight);
  if (over > 0) console.warn(`page ${i + 1} overflows by ${over}px`);
  await el.screenshot({ path: join(here, `cv-page-${i + 1}.png`) });
}

await page.emulateMedia({ media: "print" });
await page.pdf({ path: join(here, "cv.pdf"), width: "816px", height: "1056px", printBackground: true });
await browser.close();
console.log(`${pages.length} pages → portfolio/cv/`);
