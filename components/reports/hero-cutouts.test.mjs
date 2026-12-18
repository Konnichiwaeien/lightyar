import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { audit, LIMITS, verdict } from "../../scripts/audit-cutout.mjs";

/**
 * Приёмка вырезок обложки по стандарту из docs/pet-cutout-standard.md.
 *
 * Отбирали их на глаз и трижды подряд поставили на страницу плохие: срезанный
 * хвост, оторванную лапу, прилипший кусок забора. Теперь планка посчитана,
 * и негодная вырезка не доедет до страницы молча.
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, "../../public/reports/pets");
const hero = fs.readFileSync(path.join(here, "reports-hero.tsx"), "utf8");

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webp")).sort();

test("в обложке есть вырезки", () => {
  assert.ok(files.length >= 3, `вырезок ${files.length}, нужно хотя бы три`);
});

for (const file of files) {
  test(`вырезка ${file} проходит стандарт`, async () => {
    const row = await audit(path.join(dir, file));
    const fails = verdict(row);
    assert.deepEqual(
      fails,
      [],
      `${file}: ${fails.join(", ")}. Пороги в docs/pet-cutout-standard.md, замер: ${JSON.stringify(row)}`,
    );
  });
}

test("сцены отчётов имеют прозрачный фон, высокое разрешение и исходные портреты", async () => {
  const scenes = fs.readFileSync(path.join(here, "year-scenes.tsx"), "utf8");
  const sources = [...(hero + scenes).matchAll(/\/reports\/studio\/([a-z0-9-]+)-scene\.webp/g)].map((m) => m[1]).sort();
  assert.deepEqual(sources, ["taya"]);
  const { default: sharp } = await import("sharp");
  assert.match(hero, /bobbi-autumn\.webp/);
  const bobbi = await sharp(path.join(dir, "../studio/bobbi-autumn.webp")).metadata();
  assert.ok(bobbi.hasAlpha && bobbi.width >= 1700 && bobbi.width === bobbi.height * 2);
  assert.ok(files.includes("bobbi.webp"));
  assert.doesNotMatch(hero, /folder\.webp|gerda-scene\.webp|mira-dzhin-photo\.webp/);
  assert.match(hero, /embrace\.jpg"[^>]+width=\{1168\} height=\{1697\} loading="eager" fetchPriority="high" unoptimized/);
  const original = fs.readFileSync(path.join(dir, "../studio/embrace.jpg"));
  assert.equal(createHash("sha256").update(original).digest("hex"),
    "6dff87eb7eb67c31edfb386e366c9ec79c292f868b908dab59c052ed8fe95a61",
    "Обложка должна использовать исходный снимок из альбома приюта");
  assert.doesNotMatch(hero, /frisbee|photographer|open-gate/);
  for (const name of sources) {
    assert.ok(files.includes(name + ".webp"));
    const scene = await sharp(path.join(dir, "../studio", name + "-scene.webp")).metadata();
    assert.equal(scene.hasAlpha, true);
    assert.ok(scene.width >= 1536 && scene.height >= (name === "taya" ? 880 : 1024));
  }
  assert.match(hero, /className="reports-portrait"[^>]+unoptimized/);
});

test("в постере пять дополнительных архивных снимков и отдельные маски", async () => {
  const { default: sharp } = await import("sharp");
  const centers = { belly: [[266,131],[443,295]], smile: [[221,265]], sunny: [[195,146]], panda: [[207,155]], kitten: [[185,300]] };
  const sources = {
    belly: "3c61fe5596fe80d8d3f8f6b26391657127d8bf832acc2ff0025d545a7310606f",
    smile: "31efba85e63240395cd244c58b3d42be5ded8c343c7122acc407464d0bc9ffd0",
    sunny: "638dab83dd31f90a8a52979af0b77e4d082f444bccc4e42ce06ff12fd46e7240",
    panda: "d2fc5e3c07bfe6023d8c9079816c2e9ede808b82501f7a57662a7c7876a9e3dc",
    kitten: "4bd1ad1a1dddae3a139475d9b2675a9683b8c4552a516c2bd088a4ea0259d57c",
  };
  const style = fs.readFileSync(path.join(here, "season.css"), "utf8");
  for (const [name, hash] of Object.entries(sources)) {
    assert.ok(hero.includes("/reports/portraits/" + name + ".jpg"));
    assert.ok(style.includes("/reports/portraits/" + name + ".svg"));
    // Проверяем содержимое каждой маски. При обрыве контура браузер
    // может показать лишь узкую полоску, хотя исходный JPEG загрузился.
    const mask = sharp(path.join(dir, "../portraits/" + name + ".svg"));
    const { data, info } = await mask.ensureAlpha().extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
    for (const [x, y] of centers[name]) assert.ok(data[y * info.width + x] > 250, name);
    const original = fs.readFileSync(path.join(dir, "../portraits/" + name + ".jpg"));
    assert.equal(createHash("sha256").update(original).digest("hex"), hash);
  }
});

test("все слои прогулки имеют исходные пропорции и прозрачный внешний край", async () => {
  const { default: sharp } = await import("sharp");
  for (const [file, width, height, component] of [
    ["silviya-mail", 1254, 1254, "curious-stats.tsx"],
    ["shelter-play", 1539, 1022, "curious-stats.tsx"],
    ["shelter-grove", 1610, 977, "story.css"],
    ["shelter-field", 1774, 887, "reports.css"],
    ["shelter-walk", 2500, 1440, "report-archive.tsx"],
  ]) {
    const name = `${file}.webp`;
    const source = fs.readFileSync(path.join(here, component), "utf8");
    assert.ok(source.includes("/reports/studio/" + name), name);
    const image = sharp(path.join(dir, "../studio", name));
    const meta = await image.metadata();
    assert.deepEqual([meta.width, meta.height, meta.hasAlpha], [width, height, true], name);
    const alpha = await image.extractChannel("alpha").raw().toBuffer();
    const lastRow = (height - 1) * width;
    for (let x = 0; x < width; x++) {
      assert.ok(Math.max(alpha[x], alpha[lastRow + x]) < 32, name + " x=" + x);
    }
    for (let y = 0; y < height; y++) {
      assert.ok(Math.max(alpha[y * width], alpha[(y + 1) * width - 1]) < 32, name + " y=" + y);
    }
  }
});

test("пороги стандарта не ослаблены незаметно", () => {
  // Планка снята с Капрала. Если её опустить, отсев перестанет работать,
  // поэтому числа продублированы здесь и в документе.
  assert.deepEqual(LIMITS, {
    срез: 40,
    куски: 1,
    вуаль: 3,
    рост: 1400,
    резкость: 4,
    плотность: 30,
    плита: 20,
    осанка: 1.2,
    симметрия: 50,
  });
});
