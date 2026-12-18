import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const folder = resolve(process.argv[2] || "tmp/icon-review");
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  for (const width of [1440, 390, 320, 768, 1024, 1280]) {
    const mobile = width < 861;
    const page = await browser.newPage({
      viewport: { width, height: width === 320 ? 640 : 900 },
      hasTouch: mobile, isMobile: mobile,
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", e => errors.push(e.message));
    // Inspect clipboard contents without replacing anything on the user's system.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {value: {writeText: async value => { window.snippet = value; }}});
    });
    await page.goto("http://127.0.0.1:3000/design-system/icons", {timeout: 40000,waitUntil:"domcontentloaded"});
    await page.evaluate(() => document.fonts.ready);
    const el = s => page.locator(s);
    const snap = name => page.screenshot({path:resolve(folder, width+"-"+name+".png")});
    const tiles = el(".ic-grid button");
    await el(".ic-search input").waitFor();
    await page.waitForTimeout(1000);
    assert.equal(await tiles.count(),144);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await snap("start");
    if (mobile) {
      await el('[title="FoodIcon"]').tap();
      await el(".ic-mobile button").tap();
      await el("dialog[open]").waitFor();
      assert.equal(await el(".ic-selected h2").textContent(),"Корм");
      await el(".ic-next").tap();
      assert.equal(await el(".ic-selected h2").textContent(),"Новый дом");
      await page.keyboard.press("ArrowLeft");
      await el(".ic-examples button").first().tap();
      await page.waitForTimeout(250);
      await snap("preview");
      assert(await page.evaluate(() => {
        const d = document.querySelector("dialog");
        return d.scrollWidth <= d.clientWidth;
      }));
      await page.keyboard.press("Escape");
      assert(await page.evaluate(() => document.activeElement.matches(".ic-mobile button")));
    }
    if (width === 1440) {
      const bad = await tiles.evaluateAll(buttons => buttons.filter(b => {
        b.dataset.svPlaying = "";
        const active = b.getAnimations({subtree:true}).some(a => a.animationName?.startsWith("sv-"));
        delete b.dataset.svPlaying;
        return !active;
      }).map(b => b.title));
      assert.deepEqual(bad, []);
      const btn = el(".ic-examples button").first();
      await btn.hover();
      await page.waitForTimeout(110);
      await snap("hover");
      await page.mouse.down();
      await page.waitForTimeout(100);
      await snap("pressed");
      await page.mouse.up();
      await page.mouse.move(2,2);
      await page.waitForTimeout(950);
      await snap("return");
      await page.waitForTimeout(450);
      assert.equal(await btn.evaluate(b => b.getAnimations({subtree:true}).length),0);
      await el(".ic-sources button").nth(2).click();
      assert.equal(await tiles.count(),90);
      assert.equal(await el(".ic-selected span").textContent(),"Lucide");
      await el(".ic-search input").fill("HeartHandshake");
      assert.equal(await tiles.count(),1);
      await tiles.first().focus();
      await page.keyboard.press("Enter");
      await el(".ic-swatches button").last().click();
      for (const n of [16,20,24,32]) {
        await el(".ic-sizes button").getByText(String(n),{exact:true}).click();
        assert.equal(await el(".ic-grid svg").first().getAttribute("width"),String(n));
      }
      await el(".ic-copy").click();
      assert.match(await page.evaluate(() => window.snippet),/import .*HeartHandshakeIcon.*icons\/ui.*\n\n<HeartHandshakeIcon size=\{32\} \/>/);
      await el("#ic-text").fill("Стать волонтёром");
      assert.equal(await el(".ic-examples .sv-label").first().textContent(),"Стать волонтёром");
      await snap("dark");
      await el(".ic-search input").fill("яяяяяя");
      await el(".ic-empty button").click();
      await el(".ic-sources button").nth(1).click();
      assert.equal(await tiles.count(),54);
      await el(".ic-search input").fill("лапа");
      await el('[title="PetsIcon"]').click();
      await page.emulateMedia({reducedMotion:"reduce"});
      await page.waitForFunction(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      for (const demo of await el(".ic-examples button").all()) {
        await demo.click();
        assert.deepEqual(await demo.evaluate(b => b.getAnimations({subtree:true}).map(a => ({
          name: a.animationName || a.transitionProperty, target: a.effect.target.tagName, state: a.playState,
        }))), []);
      }
    }
    await page.evaluate(() => window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"}));
    await page.waitForTimeout(220);
    await snap("end");
    await page.close();
    console.log("OK",width);
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
