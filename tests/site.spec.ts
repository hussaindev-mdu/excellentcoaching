import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { courses, coursePath } from "../app/content/courses";
import { pages, prerenderPaths } from "../app/content/paths";

const relative = (path: string) => "./" + path.slice(1);
const legacy: Record<string, string> = JSON.parse(readFileSync("scripts/legacy-redirects.json", "utf8"));
const chromeErrors = new WeakMap<object, string[]>();

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  chromeErrors.set(page, errors);
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" && !message.text().includes("404 (Not Found)")) errors.push(message.text());
  });
  page.on("response", response => {
    if (response.status() >= 400 && (response.request().resourceType() !== "document" || !response.request().isNavigationRequest())) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.route("https://www.google.com/maps?**", route => route.fulfill({ body: "<html lang='en'><title>Map fixture</title></html>", contentType: "text/html" }));
});

test.afterEach(async ({ page }) => {
  expect(chromeErrors.get(page)).toEqual([]);
});

for (const path of prerenderPaths) {
  test(`direct and refresh ${path}`, async ({ page, request }) => {
    const key = path as keyof typeof pages;
    const course = courses.find(item => coursePath(item.slug) === path);
    const expected = course?.name || (path === "/" ? "Build Your Future. Achieve Your Dream." : pages[key][0]);
    const raw = await request.get(relative(path));
    expect(raw.status()).toBe(200);
    const html = await raw.text();
    expect(html).toContain("<h1");
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('application/ld+json');
    expect(html).not.toContain("/__spa-fallback");
    const demo = new URL(process.env.SITE_URL || "https://www.execellentcoaching.com").hostname.endsWith(".github.io");
    expect(html.includes('name="robots" content="noindex"')).toBe(demo || path === "/404/");
    await page.goto(relative(path));
    await expect(page.locator("h1")).toHaveText(new RegExp(expected.replaceAll(".", "\\." ).replace(". Achieve", ".\\s*Achieve"), "i"));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(path + "$"));
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".header-inner .logo")).toHaveJSProperty("complete", true);
    expect(await page.locator(".header-inner .logo").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  });
}

test("keyboard navigation, all course links and 404 recovery", async ({ page }) => {
  await page.goto("./");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const menu = nav.locator("summary");
  for (const course of courses) {
    await menu.focus();
    await menu.press("Enter");
    const link = nav.getByRole("link", { name: course.name, exact: true });
    await link.focus();
    await link.press("Enter");
    await expect(page.locator("h1")).toHaveText(course.name);
    await expect(page.locator("h1")).toBeFocused();
  }
  for (const name of ["About", "Faculty", "Results", "Contact"]) {
    const link = nav.getByRole("link", { name, exact: true });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(page.locator("h1")).toBeFocused();
  }
  const footer = page.getByRole("navigation", { name: "Footer navigation" });
  for (const name of ["Admission", "Privacy"]) {
    await footer.getByRole("link", { name }).click();
    await expect(page.locator("h1")).toHaveText(name);
  }
  await menu.click();
  await nav.getByRole("link", { name: "All courses" }).click();
  await expect(page.locator("h1")).toHaveText("Courses");

  const missing = await page.goto("./courses/unknown/deep/");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "See courses" }).click();
  await expect(page.locator("h1")).toHaveText("Courses");
});

for (const [url, path] of Object.entries(legacy)) {
  test(`legacy ${url}`, async ({ page, baseURL }) => {
    await page.goto("./" + url);
    await expect(page).toHaveURL(new URL(relative(path), baseURL).href);
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("literal index filenames resolve to their directory URLs", async ({ page, baseURL }) => {
  for (const path of ["./", "./courses/neet/"]) {
    await page.goto(path + "index.html");
    await expect(page).toHaveURL(new URL(path, baseURL).href);
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("TNPSC group links and mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Courses", exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await page.getByRole("link", { name: /^TNPSC/ }).click();
  await page.getByRole("link", { name: "Group II / IIA" }).click();
  await expect(page.locator("#group-ii-iia")).toBeFocused();
  await expect(page.getByRole("navigation", { name: "Quick contact" })).toBeVisible();
  await page.locator("form").scrollIntoViewIfNeeded();
  await expect(page.getByRole("navigation", { name: "Quick contact" })).not.toBeVisible();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(page.getByRole("navigation", { name: "Quick contact" })).not.toBeVisible();
});

const heroViewports = [
  [360, 640, "mobile"], [390, 844, "mobile"], [820, 1180, "mobile"],
  [1024, 768, "desktop"], [1366, 768, "desktop"], [1440, 900, "desktop"],
  [1920, 1080, "desktop"],
] as const;

for (const [width, height, variant] of heroViewports) {
  test(`hero layout at ${width}x${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const videoFiles = new Set<string>();
    const posterFiles = new Set<string>();
    page.on("request", request => {
      const file = new URL(request.url()).pathname.split("/").at(-1)!;
      if (file.endsWith(".mp4")) videoFiles.add(file);
      if (file.endsWith("-poster.webp")) posterFiles.add(file);
    });

    await page.goto("./");
    const hero = page.locator(".hero");
    const video = hero.locator("video");
    const control = hero.getByRole("button", { name: "Pause hero video" });
    await expect(video).toHaveCount(1);
    await expect(control).toBeVisible({ timeout: 10000 });
    await expect(video).toHaveJSProperty("loop", true);
    await expect(video).toHaveJSProperty("muted", true);
    await expect(video).toHaveJSProperty("paused", false);
    await page.evaluate(() => document.fonts.ready);

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect((await hero.boundingBox())?.height).toBeGreaterThanOrEqual(height);
    const heading = await hero.getByRole("heading", { level: 1 }).boundingBox();
    expect(heading!.x).toBeGreaterThan(0);
    expect(heading!.x + heading!.width).toBeLessThan(width);
    const demo = hero.getByRole("link", { name: "Book a free demo" });
    await demo.click({ trial: true });
    await control.click({ trial: true });
    const button = await demo.boundingBox();
    const playback = await control.boundingBox();
    expect(playback!.y).toBeGreaterThan(button!.y + button!.height);
    expect([...videoFiles]).toEqual([variant === "mobile" ? "hero-mobile-720.mp4" : `hero-${variant}.mp4`]);
    expect([...posterFiles]).toEqual([`hero-${variant}-poster.webp`]);

    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: info.outputPath(`hero-${width}.png`) });
  });
}

for (const [width, height] of [[390, 844], [1440, 900]] as const) {
  test(`hero loops and respects pause at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("./");
    const video = page.locator(".hero video");
    const pause = page.getByRole("button", { name: "Pause hero video" });
    const play = page.getByRole("button", { name: "Play hero video" });
    const header = page.locator(".site-header");
    await expect(pause).toBeVisible({ timeout: 10000 });
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

    await video.evaluate((clip: HTMLVideoElement) => { clip.currentTime = clip.duration - 0.25; });
    await expect.poll(() => video.evaluate((clip: HTMLVideoElement) => clip.currentTime)).toBeLessThan(2);
    await expect(video).toHaveJSProperty("ended", false);

    await page.evaluate(() => scrollTo(0, innerHeight + 100));
    await expect(video).toHaveJSProperty("paused", true);
    await expect(header).toHaveCSS("background-color", "rgb(11, 18, 30)");
    await page.evaluate(() => scrollTo(0, 0));
    await expect(video).toHaveJSProperty("paused", false);

    await pause.click();
    await expect(video).toHaveJSProperty("paused", true);
    await page.evaluate(() => scrollTo(0, innerHeight + 100));
    await expect(header).toHaveCSS("background-color", "rgb(11, 18, 30)");
    await page.evaluate(() => scrollTo(0, 0));
    await expect(play).toBeVisible();
    await expect(video).toHaveJSProperty("paused", true);
    await play.click();
    await expect(video).toHaveJSProperty("paused", false);
  });
}

test("hero swaps source in tablet orientation and keeps a manual pause", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const video = page.locator(".hero video");
  const pause = page.getByRole("button", { name: "Pause hero video" });
  const play = page.getByRole("button", { name: "Play hero video" });
  await expect(video).toHaveAttribute("src", /hero-mobile-720\.mp4$/);
  await pause.click();
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(video).toHaveCount(1);
  await expect(video).toHaveAttribute("src", /hero-desktop\.mp4$/);
  await expect(video).toHaveJSProperty("paused", true);
  await play.click();
  await expect(video).toHaveJSProperty("paused", false);
});

test("reduced motion keeps the matching hero poster without loading a video", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  const downloads: string[] = [];
  page.on("request", request => { if (request.url().endsWith(".mp4")) downloads.push(request.url()); });
  await page.goto("./");
  const poster = page.locator(".hero img");
  await expect(poster).toHaveJSProperty("naturalWidth", 1080);
  await expect(page.locator(".hero video")).toHaveCount(0);
  expect(downloads).toEqual([]);
});

test("autoplay rejection keeps the first poster", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () => {
      document.documentElement.dataset.heroPlayAttempted = "true";
      return Promise.reject(new DOMException("Blocked", "NotAllowedError"));
    };
  });
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-hero-play-attempted", "true");
  await expect(page.locator(".hero img")).toHaveAttribute("src", /hero-desktop-poster\.webp$/);
  await expect(page.locator(".hero video")).toHaveCount(0);
});

test("data saver avoids loading video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: Object.assign(new EventTarget(), { saveData: true }) }));
  const downloads: string[] = [];
  page.on("request", request => { if (request.url().endsWith(".mp4")) downloads.push(request.url()); });
  await page.goto("./");
  await expect(page.locator(".hero img")).toHaveAttribute("src", /hero-desktop-poster\.webp$/);
  await expect(page.locator(".hero video")).toHaveCount(0);
  expect(downloads).toEqual([]);
});

for (const [path, kind] of [["/", "Free demo"], ["/courses/neet/", "Free demo"], ["/contact/", "Course"], ["/admission/", "Admission"]] as const) {
  test(`validates and opens WhatsApp from ${path}`, async ({ page, context }) => {
    const outbound: string[] = [];
    await context.route("https://wa.me/**", route => {
      outbound.push(route.request().url());
      return route.fulfill({ contentType: "text/html", body: "<h1>WhatsApp draft fixture</h1>" });
    });
    await page.goto(relative(path));
    const form = page.locator("form");
    await form.getByLabel("Student name").fill("Demo Student");
    await form.getByLabel("Mobile number").fill("1234567890");
    if (path === "/courses/neet/") await expect(form.getByRole("combobox", { name: "Course *", exact: true })).toHaveValue("NEET");
    else await form.getByRole("combobox", { name: "Course *", exact: true }).selectOption("NEET");
    if (kind === "Admission") {
      await form.getByLabel("Parent or guardian name").fill("Demo Parent");
      await form.getByLabel("Current qualification").selectOption("12th Standard");
      await form.getByLabel("Preferred batch").selectOption("Weekend");
      await form.getByLabel("Learning mode").selectOption("Hybrid");
    }
    if (kind !== "Free demo") await form.getByLabel("Message").fill("Please share batch details. & Thanks!");
    if (kind === "Course") await form.getByLabel("Email").fill("demo@example.com");
    const submit = form.getByRole("button", { name: "Continue to WhatsApp" });
    await submit.click();
    await expect(form.getByText("Enter a valid 10-digit Indian mobile number", { exact: false })).toBeVisible();
    expect(outbound).toEqual([]);
    await form.getByLabel("Mobile number").fill(kind === "Course" ? "9876543210" : "+91 98765-43210");
    const popupPromise = page.waitForEvent("popup");
    await submit.click();
    await expect(form.getByRole("status")).toContainText("Press send there to finish your enquiry.");
    const popup = await popupPromise;
    await expect(popup.getByRole("heading")).toHaveText("WhatsApp draft fixture");
    expect(outbound).toHaveLength(1);
    const opened = new URL(outbound[0]);
    expect(opened.origin + opened.pathname).toBe("https://wa.me/919940700701");
    const draft = opened.searchParams.get("text");
    expect(draft).toContain(`${kind} enquiry\nStudent name: Demo Student\nMobile number: +91 9876543210\nCourse: NEET`);
    if (kind !== "Free demo") expect(draft).toContain("Message: Please share batch details. & Thanks!");
    if (kind === "Course") expect(draft).toContain("Email: demo@example.com");
    if (kind === "Admission") expect(draft).toContain("Parent or guardian name: Demo Parent\nCurrent qualification: 12th Standard\nPreferred batch: Weekend\nLearning mode: Hybrid");
  });
}

test("enquiry has a safe no-script fallback", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("./#demo");
  await expect(page.getByRole("button", { name: "Continue to WhatsApp" })).toBeDisabled();
  await expect(page.getByRole("link", { name: "open WhatsApp", exact: true })).toHaveAttribute("href", "https://wa.me/919940700701");
  await context.close();
});

test("accessibility scan of main templates", async ({ page }) => {
  for (const path of ["/", "/courses/neet/", "/faculty/", "/results/", "/contact/", "/admission/", "/404/"]) {
    await page.goto(relative(path));
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) })), path).toEqual([]);
  }
});

test("sitemap and robots use configured public URLs", async ({ request }) => {
  const sitemap = await (await request.get("./sitemap.xml")).text();
  const robots = await (await request.get("./robots.txt")).text();
  const site = (process.env.SITE_URL || "https://www.execellentcoaching.com").replace(/\/$/, "");
  expect(robots).toContain(`Sitemap: ${site}/sitemap.xml`);
  for (const path of prerenderPaths.filter(path => path !== "/404/")) expect(sitemap).toContain(`<loc>${site}${path}</loc>`);
});
