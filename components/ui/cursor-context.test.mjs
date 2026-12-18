import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const directory = path.dirname(fileURLToPath(import.meta.url));
const contextSource = fs.readFileSync(path.join(directory, "cursor-context.tsx"), "utf8");
const cursorSource = fs.readFileSync(path.join(directory, "custom-cursor.tsx"), "utf8");
const smoothScrollSource = fs.readFileSync(path.join(directory, "smooth-scroll.tsx"), "utf8");

test("tracks fine mouse pointers without touch-device false positives", () => {
  assert.match(contextSource, /any-hover:\s*hover/);
  assert.match(contextSource, /any-pointer:\s*fine/);
  assert.match(contextSource, /pointermove/);
  assert.doesNotMatch(contextSource, /ontouchstart|mousemove/);
});

test("batches cursor movement and centers without layout reads", () => {
  assert.match(contextSource, /requestAnimationFrame/);
  assert.match(contextSource, /translate\(-50%,\s*-50%\)/);
  assert.doesNotMatch(contextSource, /offsetWidth|offsetHeight/);
});

test("only the homepage hero owns the glow and native pointer override", () => {
  const hero = fs.readFileSync(path.join(directory, "../sections/hero-section.tsx"), "utf8");
  const layout = fs.readFileSync(path.join(directory, "../../app/layout.tsx"), "utf8");
  const globals = fs.readFileSync(path.join(directory, "../../app/globals.css"), "utf8");
  assert.match(hero, /<CustomCursor \/>/);
  assert.doesNotMatch(layout, /CursorProvider|CustomCursor/);
  assert.match(cursorSource, /useHeroPointer/);
  assert.match(contextSource, /hero\.addEventListener\("pointerleave", hide\)/);
  assert.doesNotMatch(contextSource, /window\.addEventListener\("pointermove"/);
  assert.match(globals, /\.hero-section:hover > \.hero-glow\[data-active\]/);
  assert.doesNotMatch(globals, /has-custom-cursor/);
});

test("keeps Lenis off touch and reduced-motion devices and out of the initial bundle", () => {
  assert.doesNotMatch(smoothScrollSource, /import\s+Lenis\s+from\s+["']lenis["']/);
  assert.match(smoothScrollSource, /import\(["']lenis["']\)/);
  assert.match(smoothScrollSource, /prefers-reduced-motion:\s*reduce/);
  assert.match(smoothScrollSource, /hover:\s*none/);
  assert.match(smoothScrollSource, /pointer:\s*coarse/);
});
