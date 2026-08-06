# Mobile Responsive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep the Dark Territory page fully inside phone viewports from 320 to 430 pixels without losing its current visual character.

**Architecture:** Preserve the existing React structure and solve the bug in the mobile CSS breakpoint. Add a real-browser regression audit that measures document width and key content bounds, then deploy the same static export to GitHub Pages.

**Tech Stack:** React 19, Vinext, CSS, Node test runner, Playwright, GitHub Pages

## Global Constraints

- Support viewport widths 320, 360, 375, 390, and 430 pixels.
- Preserve Cormorant SC, the dark/yellow palette, hero imagery, ticker, links, and scroll-header behavior.
- Do not use horizontal clipping as the primary fix.
- Do not reduce existing mobile tap-target heights.

---

### Task 1: Browser overflow regression

**Files:**
- Create: `tests/mobile-layout-audit.mjs`

**Interfaces:**
- Consumes: `MOBILE_AUDIT_URL` environment variable, defaulting to `http://127.0.0.1:3000/`.
- Produces: a zero exit code only when the document and key content selectors fit all five viewport widths.

- [ ] **Step 1: Write the failing browser audit**

```js
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || "playwright");

const url = process.env.MOBILE_AUDIT_URL || "http://127.0.0.1:3000/";
const candidates = [
  process.env.CHROMIUM_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
].filter(Boolean);
const executablePath = candidates.find(existsSync);
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const page = await browser.newPage();

try {
  for (const width of [320, 360, 375, 390, 430]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(url, { waitUntil: "networkidle" });
    const result = await page.evaluate(() => {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-revealed"));
      const viewport = document.documentElement.clientWidth;
      const selectors = [".display-title", ".work-card", ".work-card__bottom", ".contacts__body", ".contacts__actions"];
      const offenders = selectors.flatMap((selector) => [...document.querySelectorAll(selector)].flatMap((element) => {
        const rect = element.getBoundingClientRect();
        return rect.left < -1 || rect.right > viewport + 1 ? [`${selector}: ${Math.round(rect.left)}..${Math.round(rect.right)}`] : [];
      }));
      return { viewport, scrollWidth: document.documentElement.scrollWidth, offenders };
    });
    assert.ok(result.scrollWidth <= result.viewport + 1, `${width}px document width ${result.scrollWidth} exceeds ${result.viewport}`);
    assert.deepEqual(result.offenders, [], `${width}px overflowing blocks: ${result.offenders.join(", ")}`);
  }
} finally {
  await browser.close();
}
```

- [ ] **Step 2: Verify the audit fails on the current public page**

Run: `$env:MOBILE_AUDIT_URL='https://alexskibiditoilet7-coder.github.io/dark-territory/'; node tests/mobile-layout-audit.mjs`

Expected: FAIL at 320–430 pixels with the document wider than its viewport.

### Task 2: Mobile layout correction

**Files:**
- Modify: `app/globals.css:462-504`
- Test: `tests/mobile-layout-audit.mjs`

**Interfaces:**
- Consumes: the existing class names and the 700-pixel breakpoint.
- Produces: mobile grid and flex items that shrink to the shell width while retaining the desktop layout above 700 pixels.

- [ ] **Step 1: Implement the minimal CSS correction**

```css
html, body { max-width: 100%; overflow-x: clip; }

@media (max-width: 700px) {
  .intro__grid > *, .section-heading > *, .work-card,
  .work-card__bottom > *, .manifesto > *,
  .contacts__body, .contacts__body > * { min-width: 0; }

  .display-title { font-size: clamp(46px, 15.5vw, 66px); overflow-wrap: anywhere; }
  .work-card__bottom { flex-direction: column; align-items: flex-start; gap: 14px; }
  .work-card__bottom > span, .work-card h3 { width: 100%; max-width: 100%; }
  .work-card h3 { text-align: left; font-size: clamp(30px, 10vw, 38px); overflow-wrap: anywhere; }
  .display-title--quote { font-size: clamp(44px, 14vw, 64px); }
  .display-title--contact { font-size: clamp(50px, 14.5vw, 64px); }
}
```

- [ ] **Step 2: Build and run the local server**

Run: `pnpm exec vinext build`, then `pnpm exec vinext start` with `WRANGLER_LOG_PATH=.wrangler/wrangler.log` set in the environment.

- [ ] **Step 3: Verify the browser audit passes locally**

Run: `$env:MOBILE_AUDIT_URL='http://127.0.0.1:3000/'; node tests/mobile-layout-audit.mjs`

Expected: PASS at 320, 360, 375, 390, and 430 pixels.

- [ ] **Step 4: Run the existing rendered-page suite**

Run: `node --test tests/rendered-html.test.mjs`

Expected: 4 tests pass and 0 fail.

### Task 3: Publish and verify

**Files:**
- Modify: generated `gh-pages` branch only

**Interfaces:**
- Consumes: `scripts/export-github-pages.mjs` and the validated production build.
- Produces: the updated public page at `https://alexskibiditoilet7-coder.github.io/dark-territory/`.

- [ ] **Step 1: Commit and push the validated source**

Commit the CSS, test, dependency, spec, and plan changes to `main`, then push `main`.

- [ ] **Step 2: Export and publish the static site**

Run `node scripts/export-github-pages.mjs`, commit the generated `site/` contents to the `gh-pages` branch, and force-push that branch.

- [ ] **Step 3: Verify production**

Run the browser audit with `MOBILE_AUDIT_URL=https://alexskibiditoilet7-coder.github.io/dark-territory/` and verify all five phone widths pass.
