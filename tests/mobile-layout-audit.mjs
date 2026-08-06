import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const playwrightModule = process.env.PLAYWRIGHT_MODULE_PATH || "playwright";
const { chromium } = require(playwrightModule);

const url = process.env.MOBILE_AUDIT_URL || "http://127.0.0.1:3000/";
const executableCandidates = [
  process.env.CHROMIUM_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
].filter(Boolean);
const executablePath = executableCandidates.find(existsSync);
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});
const page = await browser.newPage();

try {
  for (const width of [320, 360, 375, 390, 430]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-revealed"));
    });

    const result = await page.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const selectors = [
        ".display-title",
        ".work-card",
        ".work-card__bottom",
        ".contacts__body",
        ".contacts__actions",
      ];
      const offenders = selectors.flatMap((selector) =>
        [...document.querySelectorAll(selector)].flatMap((element) => {
          const rect = element.getBoundingClientRect();
          return rect.left < -1 || rect.right > viewport + 1
            ? [`${selector}: ${Math.round(rect.left)}..${Math.round(rect.right)}`]
            : [];
        }),
      );

      return {
        viewport,
        scrollWidth: document.documentElement.scrollWidth,
        offenders,
      };
    });

    assert.ok(
      result.scrollWidth <= result.viewport + 1,
      `${width}px document width ${result.scrollWidth} exceeds ${result.viewport}`,
    );
    assert.deepEqual(
      result.offenders,
      [],
      `${width}px overflowing blocks: ${result.offenders.join(", ")}`,
    );
    console.log(`PASS ${width}px`);
  }
} finally {
  await browser.close();
}
