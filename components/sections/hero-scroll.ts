const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number, from: number, to: number) {
  const x = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

export function bindPoster(cover: HTMLElement) {
  const team = cover.nextElementSibling;
  if (!(team instanceof HTMLElement) || team.id !== "about") return;
  const intro = team.querySelector<HTMLElement>(".team-intro");
  const heading = intro?.querySelector("h2");
  const counters = team.querySelector<HTMLElement>(".about-stats");
  const board = cover.querySelector<HTMLElement>(".hero-friends");
  if (!intro || !heading || !board || !counters || counters.children.length !== 3) return;
  const title = cover.querySelector<HTMLElement>(".hero-title");
  const name = title?.querySelector("h1");
  const stroke = name?.querySelector("svg");
  const phrase = heading.lastElementChild;
  if (!title || !name || !stroke || !phrase) return;
  let strokeY = 0, strokeEnd = 0, strokeRatio = 1;
  const motion = matchMedia("(prefers-reduced-motion: reduce), (orientation: landscape) and (max-height: 570px) and (min-width: 550px)");
  const pieces = Array.from(board.querySelectorAll<HTMLElement>(".friend,.friends-sun,.bouquet"));
  let top = 0, height = 0, width = 0, horizon = 0, landing = 0, garden = 0;
  let frame = 0, last = -1, boardWidth = 0, boardHeight = 0, flightX = 0, flightY = 0;
  let placements: Array<(t: number, line: number) => void> = [];
  const set = (key: string, value: number | string) => cover.style.setProperty("--" + key, String(value));

  const reset = () => {
    cover.removeAttribute("data-story");
    cover.removeAttribute("data-moving");
    cover.removeAttribute("data-turned");
    for (const piece of pieces) piece.style.removeProperty("transform");
    last = -1;
  };

  // Measure only on layout changes. All transforms start at the foot of the
  // cutout except the dogs, which scale from the tips of their ears.
  const measure = () => {
    if (motion.matches) return reset();
    cover.setAttribute("data-story", "");
    const rect = cover.getBoundingClientRect();
    top = rect.top + window.scrollY;
    height = rect.height;
    width = rect.width;
    const w = board.offsetWidth, h = board.offsetHeight;
    boardWidth = w;
    boardHeight = h;
    const base = h * .76;
    horizon = board.offsetTop + base;
    const mobile = window.innerWidth <= 700;
    const gridBox = counters.getBoundingClientRect();
    const gridCSS = getComputedStyle(counters);
    const gap = parseFloat(gridCSS.rowGap);
    const dogHeight = parseFloat(gridCSS.paddingTop) - gap;
    landing = gridBox.top - rect.top - height + parseFloat(gridCSS.paddingTop) - gap;
    const headBottom = heading.offsetTop + heading.offsetHeight + intro.parentElement!.getBoundingClientRect().top - rect.top - height;
    const ink = getComputedStyle(stroke);
    strokeY = title.offsetTop + name.offsetTop + name.offsetHeight - parseFloat(ink.bottom) - parseFloat(ink.height) / 2;
    strokeEnd = headBottom + (mobile ? 5 : 8);
    strokeRatio = phrase.getBoundingClientRect().width / parseFloat(ink.width);
    const catWidth = mobile ? width * .177 : Math.min(164, window.innerWidth * .12);
    garden = headBottom + (mobile ? 1 : 7);
    const catX = Math.min((width - catWidth) * .49, gridBox.width * (mobile ? .422 : .408));
    const dx = gridBox.width / 3;
    // The butterfly flies from the sun to the gap between the two left ears.
    flightX = -(w * (mobile ? .112 : .15) + dx * .5);
    flightY = h * (mobile ? .60 : .64) - dogHeight * .74;
    placements = pieces.map(el => {
      const cls = el.classList;
      const dog = cls.contains("poster-dog");
      const sun = cls.contains("friends-sun");
      const flowers = cls.contains("bouquet");
      const middle = cls.contains("friend-kapral");
      const side = middle ? 0 : (cls.contains("friend-husky") || cls.contains("friend-ginger") || cls.contains("bouquet-left")) ? -1 : 1;
      const sx = el.offsetLeft + el.offsetWidth / 2 - w / 2;
      const sy = el.offsetTop + (dog ? 0 : el.offsetHeight) - base;
      const size = el.offsetWidth;
      const cutHeight = el.offsetHeight * (middle ? .76 : 1);
      const endX = dog ? side * dx : side * (catX + catWidth * (flowers ? (mobile ? -.30 : -.42) : sun ? 0 : 0));
      const inset = mobile && dog && !middle ? h * .286 : 0;
      const endScale = dog
        ? Math.min(dogHeight * (middle ? .96 : 1) / cutHeight, dx * (middle ? 1.04 : .84) / size)
        : catWidth * (flowers ? (mobile ? .54 : .61) : sun ? (mobile ? 1.43 : 1.51) : 1) / size;
      return (t, line) => {
        if (dog) {
          const spread = ease(t, middle ? .12 : .055, middle ? .69 : .595);
          const arc = Math.sin(spread * Math.PI);
          const x = (endX - sx) * spread + side * arc * (mobile ? -width * .008 : Math.min(width * .038, 55));
          const scale = mix(1, endScale, spread);
          // On two-row phone posters the rear portraits tuck down before
          // the cats cross their path, then rise into their new positions.
          const dip = mobile && !middle ? h * .365 * ease(t, .018, .125) * (1 - ease(t, .15, .252)) : 0;
          const visible = -sy - inset * ease(t, .02, .26);
          const y = -sy - mix(visible, cutHeight, ease(t, .23, .435)) * scale + arc * h * .021 + dip;
          el.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
          return;
        }
        const lift = ease(t, .05, .49);
        const travel = sun ? ease(t, .04, .392) : flowers ? ease(t, .06, .52) : lift;
        const arc = Math.sin(Math.PI * travel);
        const x = (endX - sx) * travel + side * arc * (sun ? -width * .025 : mobile ? -4 : flowers ? 55 : width * .026);
        const scale = mix(1, endScale, travel) * (flowers ? 1 - .25 * arc : 1);
        const shelf = (garden - line) * lift;
        const y = shelf - sy * lift + (flowers ? catWidth * (mobile ? .095 : .11) * lift + catWidth * .078 * arc : sun ? -arc * height * .096 - catWidth * .35 * lift : 0);
        if (sun) set("sun-clip", ((y - shelf) / scale - h * .12 * lift) + "px");
        const angle = side * arc * (flowers ? 24 : sun ? 0 : 2);
        el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${angle}deg) scale(${scale})`;
      };
    });
    last = -1;
    draw();
  };

  // One viewport of native scroll. After assembly the artwork stays in
  // document coordinates, including when a link jumps past the entire scene.
  const draw = () => {
    frame = 0;
    if (!height || motion.matches) return;
    const t = Math.min(1, Math.max(0, (window.scrollY - top) / height));
    if (t === last) return;
    last = t;
    cover.toggleAttribute("data-moving", t > .035);
    cover.toggleAttribute("data-turned", t >= .15);
    const opening = ease(t, .015, .30);
    set("opening", opening);
    const spread = ease(t, .13, .695);
    const line = mix(horizon - height * t * .47, landing, ease(t, .035, .675));
    set("bank-y", (line - horizon + height * t) + "px");
    // Keep the title's painted stroke alive as its lettering scrolls away.
    const write = ease(t, .025, .48);
    const rise = -.26 * height * opening;
    const pen = mix(strokeY - t * height * .48, strokeEnd, write);
    const dy = pen - strokeY + t * height - rise;
    const bow = Math.sin(Math.PI * write);
    set("motto", 1 - ease(t, .003, .064));
    set("ink-left", (ease(t,.035,.16) * (1 - ease(t,.195,.29)) * 100) + "%");
    set("ink-right", ((1 - ease(t,.295,.46)) * ease(t,.195,.29) * 100) + "%");
    set("name-y", rise + "px");
    set("swash", `translate3d(${-width * .066 * bow}px,${dy}px,0) rotate(${-6 * bow}deg) scale(${mix(1,strokeRatio,write) - .22 * bow},${mix(1, .6, write)})`);
    set("sky", 1 - ease(t, .18, .435));
    set("cover", 1 - ease(t, .055, .27));
    set("controls", 1 - ease(t, .02, .165));
    // The cats separate first. Hide the common sheets only when each
    // individual portrait has a backing, then expose its curved lower edge.
    const cats = ease(t, .04, .235);
    const dogs = ease(t, .184, .395);
    set("cat-turn", cats);
    set("cat-round", 50 * cats + "%");
    set("dog-turn", dogs);
    set("dog-round", 50 * dogs + "%");
    set("sprout", ease(t, .32, .62));
    set("bank-clip", (24 - 52 * ease(t, .30, .49)) + "%");
    set("hills", 1 - ease(t, .225, .425));
    set("unfold", ease(t, .035, .46));
    set("paper", 1 - ease(t, .272, .402));
    set("lower", ease(t, .12, .29));
    set("back-x", -230 * Math.sin(Math.PI * spread) + "px");
    set("front-x", 255 * Math.sin(Math.PI * spread) + "px");
    set("back-w", mix(1, Math.min(2.2, width / boardWidth * 1.18), spread));
    set("back-h", mix(1, width < 701 ? .47 : .61, spread));
    set("front-w", mix(1, Math.min(2.2, width / boardWidth * 1.22), spread));
    set("front-h", mix(1, .54, spread));
    const flight = ease(t, .06, .555);
    set("flutter-x", flightX * flight + "px");
    set("flutter-y", (flightY * flight - Math.sin(Math.PI * flight) * boardHeight * .18) + "px");
    set("flight-scale", 1 - .25 * flight);
    team.style.setProperty("--offset", (t - 1) * height + "px");
    team.style.setProperty("--title", String(ease(t, .335, .49)));
    team.style.setProperty("--description", String(ease(t, .485, .658)));
    team.style.setProperty("--numbers", String(ease(t, .58, .77)));
    for (const place of placements) place(t, line);
  };

  const queue = () => {
    if (frame || motion.matches || (last === 1 && window.scrollY >= top + height)) return;
    frame = requestAnimationFrame(draw);
  };
  const observer = new ResizeObserver(measure);
  for (const el of [cover, board, intro, counters, team]) observer.observe(el);
  motion.addEventListener("change", measure);
  window.addEventListener("scroll", queue, { passive: true });
  measure();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    motion.removeEventListener("change", measure);
    window.removeEventListener("scroll", queue);
    reset();
  };
}
