import fs from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");
const readIfPresent = (path) => {
  try {
    return read(path);
  } catch (error) {
    if (error?.code === "ENOENT") return "";
    throw error;
  }
};

const logo = readIfPresent("./brand-logo.tsx");
const homeHeader = read("../home/home-header.tsx");
const innerHeader = read("../layout/inner-header.tsx");
const darkInnerHeader = read("../layout/dark-inner-header.tsx");
const menuOverlay = read("../layout/menu-overlay.tsx");
const menuButton = read("./menu-button.tsx");
const footer = read("../sections/footer.tsx");

const headerCss = read("../layout/site-header.css");
const credit = read("./shdk-terminal.tsx");

test("all three entry points use the same fixed header and home mark", () => {
  assert.match(logo, /shelter-wordmark/);
  assert.match(logo, /Светлый/);
  assert.match(logo, /src="\/logo\.png"/);
  assert.match(logo, /className="word-light"[\s\S]*?aria-hidden="true"/);
  const logoCss = read("./brand-logo.css");
  assert.match(logoCss, /font:italic/);
  assert.match(logoCss, /wordmark-script\.svg/);
  assert.doesNotMatch(logoCss, /#b75506|span::before/);
  assert.match(logo, /data-brand-logo/);
  for (const source of [homeHeader, innerHeader, darkInnerHeader]) {
    assert.match(source, /<SiteHeader/);
    assert.doesNotMatch(source, /mix-blend-difference/);
  }
  assert.match(menuOverlay, /<BrandLogo/);
  assert.match(headerCss, /\.site-bar\s*\{\s*position: fixed/);
  assert.match(headerCss, /\.is-scrolled/);
  assert.match(menuOverlay, /className="site-help" href="\/#donate"[\s\S]*?<HelpAction \/>/);
  assert.match(menuOverlay, /label: "Питомцы", href: "\/pets"/);
  assert.doesNotMatch(menuOverlay, /site-pets|<Heart /);
  const cta = read("../icons/help-action.tsx");
  assert.match(cta, /<span>Помочь<\/span>/);
  assert.match(cta, /design = "cat"/);
  assert.match(cta, /className="cat-smile"/);
  assert.match(cta, /className="ink-trace"/);
  assert.match(cta, /className="ink-heart"/);
  assert.doesNotMatch(menuOverlay, /useHelpPreview/);
  assert.match(menuOverlay, /Icon: PetsIcon/);
  assert.doesNotMatch(footer, /<nav|<dialog|showModal|aria-haspopup|useLenis/);
  assert.match(footer, /<FooterStage scene=\{artwork\}/);
  assert.match(footer, /aria-expanded=\{panel === id\}/);
  assert.match(footer, /aria-controls=\{"files-" \+ id\}/);
  assert.match(footer, /id="files-docs" inert=\{panel !== "docs"\}/);
  assert.match(footer, /id="files-req" inert=\{panel !== "req"\}/);
  assert.match(footer, /event.key === "Escape"/);
  assert.match(footer, /focus\(\{ preventScroll: true \}\)/);
  assert.match(footer, /navigator\.clipboard\.writeText/);
  assert.match(footer, /href=\{doc.href\} download/);
  assert.match(read("./brand-preview.ts"), /footer: "hide", files: "list"/);
  assert.doesNotMatch(footer, /scrollIntoView|scrollTo\(/);
  assert.doesNotMatch(logoCss, /text-stroke/);
});

test("mobile menu is a native dialog with a keyboard accessible trigger", () => {
  assert.match(menuButton, /aria-expanded=\{expanded\}/);
  assert.match(menuButton, /aria-controls="site-menu"/);
  assert.match(menuOverlay, /dialog.showModal\(\)/);
  assert.match(menuOverlay, /id="site-menu"/);
  assert.match(menuOverlay, /aria-current/);
  assert.match(menuOverlay, /lenis.stop\(\)/);
  assert.match(menuOverlay, /lenis.start\(\)/);
});

test("navigation and footer controls have hover, focus, active and reduced-motion feedback", () => {
  for (const token of [":hover", ":focus-visible", ":active", "prefers-reduced-motion: reduce"]) {
    assert.ok(headerCss.includes(token), token);
  }
  const footerCss = read("../sections/footer.css");
  for (const token of [":hover", ":focus-visible", ":active", "prefers-reduced-motion: reduce"]) {
    assert.ok(footerCss.includes(token), token);
  }
  assert.match(footerCss, /\.file-actions, \.file-pages, \.file-pages > div\s*\{\s*grid-area:1\/1/);
  assert.match(footerCss, /\.file-pages \[inert\][^}]*visibility:hidden/);
});

test("developer signature keeps the original address, steam and typewriter", () => {
  assert.match(credit, /https:\/\/www\.shdk\.dev\/ru\//);
  assert.match(credit, /dl-footer__steam/);
  assert.match(credit, /shdk_/);
  assert.match(credit, /prefers-reduced-motion/);
});

test("footer scenes use independent layers, local pet photos and paper characters", async () => {
  const { scenes, photoScenes, paperScenes } = await import("../sections/footer-scenes.ts");
  assert.equal(Object.keys(photoScenes).length, 5);
  assert.equal(Object.keys(paperScenes).length, 5);
  for (const [id, pieces] of Object.entries(scenes)) {
    assert.ok(pieces.filter(part => part.motion).length >= 3, id);
    if (id in photoScenes) {
      assert.ok(pieces.some(part => /^\/(?:pets\/cutout-|reports\/(?:pets|portraits)\/)/.test(part.src)), id);
    } else {
      assert.ok(pieces.some(part => part.src === `/footer/paper/${id}.webp`), id);
    }
    for (const { src, mask } of pieces) {
      for (const path of [src, mask].filter(Boolean)) {
        assert.ok(fs.existsSync(new URL("../../public" + path, import.meta.url)), path);
      }
    }
  }
});
