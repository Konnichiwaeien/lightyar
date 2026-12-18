import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("The team and statistics come before one responsive documentary panorama", async () => {
  const [source, css] = await Promise.all([
    read("./about-section.tsx"),
    read("../../app/globals.css"),
  ]);

  assert.doesNotMatch(source, /ABOUT_MOMENTS|about-moments|moment-[123]\.jpg/);
  assert.match(source, /src=\{imageUrl \|\| "\/about\/panorama\.jpg"\}/);
  assert.match(source, /alt="Команда «Светлого» на прогулке с собаками"/);
  assert.match(source, /<h2[\s\S]*?about-stats[\s\S]*?about-panorama/);
  assert.equal(source.match(/<Image\b/g)?.length, 1);
  assert.match(css, /\.about-panorama\s*\{[^}]*aspect-ratio: 24 \/ 17/);
  assert.match(css, /@media \(min-width: 48rem\)[\s\S]*?\.about-panorama\s*\{[^}]*aspect-ratio: 12 \/ 5/);
  assert.match(source, /sizes="\(max-width: 768px\) 100vw, \(max-width: 1200px\) 90vw, 1200px"/);
});

test("The poster carries its five portraits and paper layers into the team section", async () => {
  const [cover, paper, about, css] = await Promise.all([
    read("./hero-section.tsx"), read("./hero-paper.tsx"), read("./about-section.tsx"), read("./hero-section.css"),
  ]);
  assert.doesNotMatch(cover + paper + about, /home-plane|home-post|home-trail|team-print|data-arrival/);
  for (const pet of ["husky", "panda", "ginger", "tabby"]) {
    assert.ok(cover.includes('<Portrait pet="' + pet + '"'));
  }
  assert.doesNotMatch(css, /drop-shadow|white-outline|hero-edge\.svg/);
  assert.match(cover, /<PaperHem \/>/);
  assert.match(paper, /hem-honey[\s\S]*hem-cream[\s\S]*hem-ivory/);
  assert.match(paper, /portrait-back[\s\S]*portrait-front/);
  const scroll = await read("./hero-scroll.ts");
  assert.match(cover, /paused \? undefined : bindPoster/);
  assert.match(scroll, /prefers-reduced-motion: reduce/);
  assert.match(scroll, /\.team-intro/);
  assert.match(scroll, /\.about-stats/);
  assert.match(cover, /friends-row[\s\S]*friend-kapral[\s\S]*friends-paper[\s\S]*friends-garden/);
  assert.match(css, /\.hero-section\[data-story\] \+ \.about-section/);
  assert.match(css, /data-paused="true"[\s\S]*animation: none/);
});

test("Donation and volunteer scenes use responsive Next images", async () => {
  const [donationPet, volunteer] = await Promise.all([
    read("../donations/donation-pet.tsx"),
    read("./volunteer-section.tsx"),
  ]);

  assert.match(donationPet, /import Image from "next\/image"/);
  assert.match(donationPet, /donation-pet__image/);
  assert.match(donationPet, /sizes="\(max-width: 767px\) 94vw/);

  assert.match(volunteer, /import Image from "next\/image"/);
  assert.ok(volunteer.includes('src={imageUrl || "/about/panorama.jpg"}'));
  assert.ok(volunteer.includes('alt=""'));
  assert.ok(volunteer.includes('sizes="100vw"'));
  assert.match(volunteer, /className="volunteer-scene/);
  assert.match(volunteer, /md:object-\[50%_48%\]/);
  assert.match(volunteer, /className="volunteer-editorial/);
  assert.match(volunteer, /className="volunteer-action-panel/);
  assert.equal((volunteer.match(/className="volunteer-role"/g) || []).length, 1);
  assert.match(volunteer, /VOLUNTEER_ROLES\.map/);
  assert.match(volunteer, /Footprints/);
  assert.match(volunteer, /Camera/);
  assert.match(volunteer, /HouseHeart/);
});

test("Pages and footer omit the repeating paper overlay", async () => {
  const sources = [
    "../../app/globals.css", "../../app/error.tsx", "../../app/not-found.tsx",
    "../home/color-transition-wrapper.tsx", "./footer.css",
    ...["chapters", "report-paper", "reports", "season", "story"].map(name => `../reports/${name}.css`),
  ];
  for (const file of sources) {
    assert.doesNotMatch(await read(file), /film-grain|paper-grain/, file);
  }
});

test("Mobile media stays lightweight while the requested compact orbit keeps moving", async () => {
  const [hero, ring, css] = await Promise.all([
    read("./hero-section.tsx"),
    read("./rescued-ring.tsx"),
    read("./hero-section.css"),
  ]);

  assert.doesNotMatch(hero, /<video|\.mp4|allowVideo/);
  assert.match(hero, /<Image[\s\S]*?sizes=[\s\S]*?loading="eager" fetchPriority="high"/);
  assert.match(hero, /IntersectionObserver/);
  assert.match(hero, /visibilitychange/);
  assert.match(css, /hero-friends\.webp/);
  assert.match(css, /data-hero-active="false"[\s\S]*?animation-play-state: paused/);

  assert.match(ring, /ringVisible\s*=\s*useInView\(sectionRef/);
  assert.match(ring, /pauseOrbit=\{still\s*\|\|\s*!ringVisible\}/);
  assert.doesNotMatch(ring, /pauseOrbit=\{[^}]*compact/);

  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*?animation: none/);
});
