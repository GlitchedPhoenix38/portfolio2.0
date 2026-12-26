/** Independent static GitHub Pages browser QA (no runtime dependencies added).
 * GITHUB_PAGES=true npm run build
 * PLAYWRIGHT_MODULE=/absolute/path/to/playwright-core CHROME_PATH=/path/to/chromium \
 * QA_OUTPUT=/tmp/portfolio-qa node tests/atlas-portfolio-qa.mjs
 */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright-core");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.output/public");
const output = path.resolve(process.env.QA_OUTPUT || "/tmp/portfolio-qa");
const base = "/portfolioabdullah/";
assert(existsSync(path.join(root, "index.html")), "Run the GitHub Pages build first");
mkdirSync(output, { recursive: true });
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain",
};
// Strict subdirectory serving: wrong root-relative asset URLs must fail, never receive an HTML fallback.
const server = createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;
  if (!pathname.startsWith(base)) {
    res.writeHead(404).end("Outside deployed base");
    return;
  }
  const relative = decodeURIComponent(pathname.slice(base.length)) || "index.html";
  const filename = path.resolve(root, relative);
  if (
    !filename.startsWith(root + path.sep) ||
    !existsSync(filename) ||
    !statSync(filename).isFile()
  ) {
    res.writeHead(404).end("Not found");
    return;
  }
  const size = statSync(filename).size;
  const headers = {
    "Content-Type": types[path.extname(filename)] || "application/octet-stream",
    "Accept-Ranges": "bytes",
  };
  const match = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (match) {
    const start = Number(match[1]);
    const end = Math.min(size - 1, match[2] ? Number(match[2]) : size - 1);
    if (start > end || start >= size) {
      res.writeHead(416, { ...headers, "Content-Range": `bytes */${size}` }).end();
      return;
    }
    res.writeHead(206, {
      ...headers,
      "Content-Length": end - start + 1,
      "Content-Range": `bytes ${start}-${end}/${size}`,
    });
    if (req.method === "HEAD") res.end();
    else createReadStream(filename, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { ...headers, "Content-Length": size });
    if (req.method === "HEAD") res.end();
    else createReadStream(filename).pipe(res);
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/tmp/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--no-zygote"],
});
const report = [];
const labels = [
  ["work", "Work"],
  ["about", "About"],
  ["stack", "Stack"],
  ["lab", "Lab"],
  ["contact", "Contact"],
];
const configs = [
  { label: "desktop", viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" },
  {
    label: "mobile390",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  },
  {
    label: "mobile375-reduced",
    viewport: { width: 375, height: 667 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  },
];
const short = (x) => x.slice(0, 500);
for (const { label, ...configuration } of configs) {
  const context = await browser.newContext(configuration);
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const result = {
    label,
    failures: [],
    observations: {},
    pageErrors: [],
    localFailures: [],
    cancelled: [],
    externalFailures: [],
    consoleErrors: [],
  };
  report.push(result);
  const check = async (name, fn) => {
    try {
      await fn();
      console.log(`${label}: PASS ${name}`);
    } catch (error) {
      result.failures.push({ name, message: short(String(error)) });
      console.error(`${label}: FAIL ${name}: ${short(String(error))}`);
    }
  };
  page.on("pageerror", (error) => result.pageErrors.push(short(String(error))));
  page.on("console", (message) => {
    if (message.type() === "error") result.consoleErrors.push(short(message.text()));
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      (response.url().startsWith(origin) ? result.localFailures : result.externalFailures).push(
        `${response.status()} ${response.url()}`,
      );
  });
  page.on("requestfailed", (request) => {
    const item = `${request.failure()?.errorText} ${request.url()}`;
    if (item.includes("ERR_ABORTED")) result.cancelled.push(item);
    else
      (request.url().startsWith(origin) ? result.localFailures : result.externalFailures).push(
        item,
      );
  });
  await page.addInitScript(() => {
    window.__qaLongTasks = [];
    if (window.PerformanceObserver?.supportedEntryTypes.includes("longtask")) {
      const observer = new PerformanceObserver((list) =>
        window.__qaLongTasks.push(...list.getEntries().map((entry) => Math.round(entry.duration))),
      );
      observer.observe({ type: "longtask", buffered: true });
    }
  });
  try {
    await check("SSR / hydration-ready page at production base", async () => {
      const response = await page.goto(`${origin}${base}`, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200);
      await page.waitForSelector("main h1");
      await page.waitForTimeout(4000); // Includes existing 3s introduction if enabled.
      const headings = await page.locator("main h1").allTextContents();
      assert(
        headings.some((h) => /Abdullah.*Ansari/is.test(h)),
        headings.join(" | "),
      );
      for (const id of ["top", ...labels.map(([id]) => id)])
        assert.equal(await page.locator(`#${id}`).count(), 1, `missing/duplicate #${id}`);
      await page.screenshot({
        path: path.join(output, `${label}-home.jpg`),
        type: "jpeg",
        quality: 80,
      });
    });
    const snapshot = () =>
      page.evaluate(() => {
        const element = document.querySelector("[data-hero-sequence]");
        const canvas = document.querySelector(".hero-sequence__canvas");
        return {
          y: Math.round(scrollY),
          frame: element?.dataset.heroFrame,
          drawn: element?.dataset.heroDrawn,
          exact: element?.dataset.heroExact,
          ready: element?.dataset.ready,
          reduced: element?.dataset.reduced,
          canvas: canvas ? [canvas.width, canvas.height] : null,
        };
      });
    const moveTo = async (id) => {
      await page.locator(`#${id}`).evaluate((el) =>
        window.scrollTo({
          top: el.getBoundingClientRect().top + scrollY - 100,
          behavior: "instant",
        }),
      );
      await page.waitForTimeout(350);
    };
    await check("hero scroll / exact frame or reduced-motion static fallback", async () => {
      const first = await snapshot();
      await moveTo("work");
      const atWork = await snapshot();
      const autoplay = page.locator(".hero-sequence__autoplay");
      const autoplayAtWork = (await autoplay.count()) ? await autoplay.isVisible() : false;
      result.observations.autoplayAtWork = autoplayAtWork;
      if (process.env.QA_REQUIRE_DEPTH === "1")
        assert.equal(autoplayAtWork, false, "hero journey CTA visible over Work");
      await moveTo("lab");
      if (configuration.reducedMotion !== "reduce")
        await page.waitForFunction(
          () => document.querySelector("[data-hero-sequence]")?.dataset.heroExact === "true",
          { timeout: 10000 },
        );
      const atLab = await snapshot();
      result.observations.hero = { first, atWork, atLab };
      if (configuration.reducedMotion === "reduce") {
        assert.equal(atLab.reduced, "true");
        assert(!atLab.drawn, `reduced motion drew frame ${atLab.drawn}`);
      } else {
        assert.equal(first.ready, "true");
        assert(Number(atLab.frame) > Number(first.frame));
        assert.equal(atLab.exact, "true");
        assert.equal(atLab.frame, atLab.drawn);
      }
    });
    await check("section navigation / active anchor", async () => {
      const isMobile = configuration.isMobile;
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      for (const [id, title] of labels) {
        if (isMobile) {
          const toggle = page.getByRole("button", { name: /open navigation/i });
          await toggle.click();
          await page
            .getByRole("navigation", { name: /phone navigation/i })
            .getByRole("link", { name: title, exact: true })
            .click();
          await toggle.waitFor({ state: "visible" });
        } else {
          await page
            .getByRole("navigation", { name: /main navigation/i })
            .getByRole("link", { name: title, exact: true })
            .click();
        }
        await page.waitForFunction(
          (id) =>
            Math.abs(document.querySelector(`#${id}`).getBoundingClientRect().top) < innerHeight,
          id,
        );
        await page.waitForTimeout(400);
        assert.equal(new URL(page.url()).hash, `#${id}`);
        // Short final section may not reach the standard scroll-spy offset.
        if (id !== "contact" && !isMobile)
          await page.waitForFunction(
            (id) =>
              document
                .querySelector(`.desktop-nav a[href="#${id}"]`)
                ?.getAttribute("aria-current") === "location",
            id,
            { timeout: 3000 },
          );
      }
    });
    await check(
      "project notes keyboard opening, focus trap, Escape / focus restoration",
      async () => {
        await moveTo("work");
        const trigger = page.getByRole("button", { name: /engineering notes for/i }).first();
        await trigger.scrollIntoViewIfNeeded();
        await trigger.focus();
        await page.keyboard.press("Enter");
        const dialog = page.getByRole("dialog");
        await dialog.waitFor();
        assert(
          (await dialog.getByRole("heading", { name: /zayro/i }).count()) ||
            (await dialog.locator("h2").count()),
        );
        assert(await dialog.getByRole("link", { name: /repository/i }).count());
        await page.screenshot({
          path: path.join(output, `${label}-dialog.jpg`),
          type: "jpeg",
          quality: 80,
        });
        for (let i = 0; i < 8; i++) {
          await page.keyboard.press("Tab");
          assert(
            await dialog.evaluate((el) => el.contains(document.activeElement)),
            "focus escaped dialogue",
          );
        }
        const next = dialog.getByRole("button", { name: /next project/i });
        if (await next.count()) {
          await next.click();
          assert(await dialog.locator("h2").textContent());
        }
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        assert(await trigger.evaluate((el) => document.activeElement === el), "focus not restored");
      },
    );
    await check("stack tabs keyboard navigation and filtered panel", async () => {
      await moveTo("stack");
      const tablist = page.getByRole("tablist", { name: /technology categories/i });
      const tabs = tablist.getByRole("tab");
      assert((await tabs.count()) >= 3);
      const panel = page.locator("#stack").getByRole("tabpanel");
      const initial = await panel.textContent();
      await tabs.first().focus();
      await page.keyboard.press("ArrowRight");
      assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
      assert(await tabs.nth(1).evaluate((el) => document.activeElement === el));
      assert.notEqual(await panel.textContent(), initial);
      await page.keyboard.press("End");
      assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
      await page.keyboard.press("Home");
      assert.equal(await tabs.first().getAttribute("aria-selected"), "true");
    });
    await check("recent project feature: public links and responsive cards", async () => {
      const recent = page.locator(".recent-work");
      if (!(await recent.count())) {
        assert.notEqual(process.env.QA_REQUIRE_RECENT, "1", "recent work section missing");
        result.observations.recentWork = "not present (baseline)";
        return;
      }
      await recent.scrollIntoViewIfNeeded();
      assert.equal(await recent.getByRole("heading", { name: "In the studio now." }).count(), 1);
      const cards = recent.locator(".recent-work__project");
      assert.equal(await cards.count(), 3);
      const titles = ["The Grand Heist", "Empire Exchange", "Merge Defend"];
      for (const title of titles)
        assert.equal(await recent.getByRole("heading", { name: title, exact: true }).count(), 1);
      const publicLinks = {
        "The Grand Heist: Open playtest": "https://money-heist-nu.vercel.app/",
        "The Grand Heist: Source": "https://github.com/GlitchedPhoenix38/money-heist",
        "Empire Exchange: Source": "https://github.com/GlitchedPhoenix38/empire_exchange",
        "Merge Defend: Browser game": "https://merge-defend-game.vercel.app/",
        "Merge Defend: Website": "https://merge-and-defend-website.vercel.app/",
      };
      assert.equal(
        await recent.getByRole("link").count(),
        Object.keys(publicLinks).length,
        "unexpected or private link in recent work",
      );
      for (const [name, href] of Object.entries(publicLinks)) {
        const link = recent.getByRole("link", { name, exact: true });
        assert.equal(await link.getAttribute("href"), href);
        if ((await link.getAttribute("target")) === "_blank")
          assert.match((await link.getAttribute("rel")) || "", /noopener|noreferrer/);
        await link.scrollIntoViewIfNeeded();
        await link.focus();
        assert(await link.evaluate((el) => document.activeElement === el));
        const box = await link.boundingBox();
        assert(
          box &&
            box.height >= 43 &&
            box.x >= -1 &&
            box.x + box.width <= configuration.viewport.width + 1,
          `unusable link ${name}`,
        );
      }
      const geometry = await cards.evaluateAll((elements) =>
        elements.map((el) => {
          const b = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {
            left: b.left,
            right: b.right,
            width: b.width,
            animation: style.animationName,
            transform: style.transform,
          };
        }),
      );
      assert(
        geometry.every(
          (g) => g.left >= -1 && g.right <= configuration.viewport.width + 1 && g.width > 0,
        ),
        "RecentWork cards overflow",
      );
      if (configuration.reducedMotion === "reduce")
        assert(
          geometry.every((g) => g.animation === "none" && g.transform === "none"),
          "RecentWork animated under reduced motion",
        );
      result.observations.recentWork = { titles, publicLinks, geometry };
      await recent.evaluate((el) =>
        window.scrollTo({
          top: el.getBoundingClientRect().top + scrollY - 100,
          behavior: "instant",
        }),
      );
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(output, `${label}-recent.jpg`),
        type: "jpeg",
        quality: 80,
      });
    });
    await check("interactive architecture exhibit (when present)", async () => {
      const depth = page.locator(".project-depth");
      if (!(await depth.count())) {
        assert.notEqual(process.env.QA_REQUIRE_DEPTH, "1", "interactive exhibit missing");
        result.observations.depth = "not present (baseline)";
        return;
      }
      await depth.scrollIntoViewIfNeeded();
      const tabs = depth.getByRole("tablist", { name: /project workflows/i }).getByRole("tab");
      const group = depth.getByRole("group", { name: /workflow stages/i });
      const stages = group.getByRole("button");
      const detail = depth.locator("[aria-live=polite]");
      assert((await tabs.count()) >= 6, "expected six project workflows");
      await tabs.first().focus();
      await page.keyboard.press("ArrowDown");
      assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
      assert(await tabs.nth(1).evaluate((el) => document.activeElement === el));
      assert.equal(await stages.count(), 4);
      const initial = await detail.textContent();
      await stages.nth(2).click();
      assert.equal(await stages.nth(2).getAttribute("aria-pressed"), "true");
      assert.notEqual(await detail.textContent(), initial);
      await tabs.last().click();
      assert.equal(await stages.first().getAttribute("aria-pressed"), "true");
      assert(await depth.getByRole("link", { name: /read the source/i }).getAttribute("href"));
      const board = depth.locator(".project-depth__board");
      const scene = depth.locator(".project-depth__scene");
      const staticTransform = await board.evaluate((el) => getComputedStyle(el).transform);
      if (configuration.reducedMotion === "reduce") assert.equal(staticTransform, "none");
      if (!configuration.isMobile && configuration.reducedMotion !== "reduce") {
        await scene.scrollIntoViewIfNeeded();
        const rect = await scene.boundingBox();
        await page.mouse.move(rect.x + rect.width * 0.75, rect.y + rect.height * 0.7);
        await page.waitForTimeout(300);
        const rotated = await board.evaluate((el) => ({
          x: el.style.getPropertyValue("--pd-rx"),
          y: el.style.getPropertyValue("--pd-ry"),
        }));
        assert(rotated.x || rotated.y, "desktop pointer depth did not respond");
        result.observations.depthPointer = rotated;
        await page.mouse.move(2, 2);
        await page.waitForTimeout(400);
        assert.equal(
          await board.evaluate((el) => el.style.getPropertyValue("--pd-rx")),
          "",
          "pointer depth did not reset",
        );
      }
      result.observations.depth = {
        projects: await tabs.count(),
        stages: await stages.count(),
        staticTransform,
      };
      await scene.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: path.join(output, `${label}-depth.jpg`),
        type: "jpeg",
        quality: 80,
      });
    });
    await check("responsive no document overflow and section screenshots", async () => {
      const overflow = [];
      for (const [id] of labels) {
        await moveTo(id);
        const dimensions = await page.evaluate(() => ({
          viewport: innerWidth,
          document: document.documentElement.scrollWidth,
          body: document.body.scrollWidth,
        }));
        if (
          dimensions.document > dimensions.viewport + 1 ||
          dimensions.body > dimensions.viewport + 1
        )
          overflow.push({ id, ...dimensions });
        await page.screenshot({
          path: path.join(output, `${label}-${id}.jpg`),
          type: "jpeg",
          quality: 76,
        });
      }
      result.observations.overflow = overflow;
      assert.deepEqual(overflow, []);
    });
    await check("contact links and motion preferences", async () => {
      await moveTo("contact");
      assert(await page.locator('#contact a[href*="github.com"]').count());
      const video = await page
        .locator("#contact video")
        .evaluate((el) => ({
          paused: el.paused,
          display: getComputedStyle(el).display,
          muted: el.muted,
          readyState: el.readyState,
        }))
        .catch(() => null);
      result.observations.contactVideo = video;
      if (video) {
        assert(video.muted, "decorative video must be muted");
        if (process.env.QA_REQUIRE_DEPTH === "1" && configuration.reducedMotion !== "reduce") {
          await moveTo("top");
          await page.waitForFunction(
            () => document.querySelector("#contact video")?.paused === true,
            null,
            { timeout: 5000 },
          );
          result.observations.offscreenVideoPaused = true;
        }
        if (configuration.reducedMotion === "reduce")
          assert(video.paused, "decorative video plays with reduced motion enabled");
      }
    });
    result.observations.performance = await page.evaluate(() => {
      const resources = performance.getEntriesByType("resource");
      const hero = resources.filter((e) => /hero-frames\/frame_\d+\.jpg/.test(e.name));
      return {
        resourceCount: resources.length,
        heroTransfers: hero.length,
        heroTransferBytes: hero.reduce((total, x) => total + x.transferSize, 0),
        longTaskCount: window.__qaLongTasks.length,
        longestTaskMs: Math.max(0, ...window.__qaLongTasks),
      };
    });
    await check("no page errors, hydration errors, or broken local requests", async () => {
      assert.deepEqual(result.pageErrors, []);
      assert.deepEqual(result.localFailures, []);
      assert.deepEqual(
        result.consoleErrors.filter((message) =>
          /hydration|Hydrated|Minified React error|did not match/i.test(message),
        ),
        [],
      );
    });
  } finally {
    await context.close();
  }
}
await browser.close();
await new Promise((resolve) => server.close(resolve));
writeFileSync(path.join(output, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (report.some((result) => result.failures.length)) process.exitCode = 1;
