"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { scenes, type Motion, type Scene } from "./footer-scenes";
import "./footer-stage.css";

const move = (x = 0, y = 0, angle = 0, scale = 1) =>
  `translate(${x}%,${y}%) rotate(${angle}deg) scale(${scale})`;
const rest = move();
const tracks: Record<Motion, string[]> = {
  cloud: [move(-13, 9), rest],
  rise: [move(0, 49, -10, .84), move(0, 8, -3, .98), rest],
  grow: [move(0, 8, 4, .77), move(0, 0, -1, 1.025), rest],
  watch: [move(0, 2, -4, .96), move(0, 0, 2), rest],
  step: [move(-12, 0, -3), move(-6, -4, 1), rest],
  send: [move(-138,120,-32,.56), move(-108,102,-28,.68), move(-42,65,8,.95), rest],
  route: [rest, rest],
  peek: [move(0, 48, -5), move(0, 43, -4), move(0, 16, -2), move(0, -2, 1.5), rest],
  pawLeft: [move(0,-3,8,0), move(0,-3,8,0), move(0,0,1,1.08), rest, rest],
  pawRight: [move(0,-4,-7,0), move(0,-4,-7,0), move(0,-3,-5,.15), move(0,0,-1,1.08), rest],
  seal: [move(0,0,-14,.95), move(0,0,-8), move(0,0,4,1.06), rest],
  sprout: [move(8,0,24), move(0,0,-4), rest],
  friends: [move(0, 8, 4, .94), move(0,-2,-2), rest],
  bend: [move(0, 1, -12, .89), move(0, 0, 4), move(0, 0, -2), rest],
  post: [move(-49,-116,-14,.42), move(-28,-87,8,.74), move(-10,-19,-6), rest],
  leaves: [move(-118,-32,-98), move(-59,-12,-48), move(-80,17,14), rest],
  fly: [move(-213,93,-19,.57),move(-164,31,-1,.71),move(-102,53,21,.85),move(-40,48,4,.97),rest],
  flutter: [move(63,-51,22,.72),move(23,16,-8,.89),move(-39,-28,-21),rest],
  roll: [move(188,0,202),move(63,0,67),rest],
  bounce: [move(-96,-126,-168),move(-72,-51,-126),move(-47,0,-87),move(-27,-65,-44),move(-13,-49,-20),rest],
  pounce: [move(-13,20,-7,.89),move(-10,10,-6,.94),move(-5,-3,-5,.98),rest],
  shine: [move(0,15,-42,.25), move(0,-12,8,1.18),rest],
  sleep: [move(0,0,0,.96), move(0,0,0,1.018),rest],
};

export type SceneControl = { replay?: boolean; hidden?: number[]; progress?: number };
export const sceneEvent = "sv-scene-control";
export const frameEvent = "sv-scene-frame";

// The scroll track owns the paper pieces. Only the inner cutouts move at rest.
function kittenIdle(stage: HTMLElement) {
  const poses = [
    ["rest", 850], ["plane", 1720], ["settle", 2300],
    ["stars", 1480], ["rest", 1850], ["stretch", 1350], ["settle", 2350],
  ] as const;
  let timer: number | undefined;
  function pose(index: number) {
    const [name, hold] = poses[index];
    stage.dataset.idle = name;
    timer = window.setTimeout(() => pose((index + 1) % poses.length), hold);
  }
  return (active: boolean) => {
    if (active && timer === undefined) pose(0);
    if (!active && timer !== undefined) {
      window.clearTimeout(timer);
      timer = undefined;
      delete stage.dataset.idle;
    }
  };
}

function useSceneMotion(scene: Scene) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = ref.current!;
    const parts = Array.from(stage.querySelectorAll<HTMLElement>("[data-piece]"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const duration = 1550;
    const animations = parts.flatMap((part, i) => {
      const motion = scenes[scene][i].motion;
      if (!motion) return [];
      const keyframes = motion === "route"
        ? { clipPath:["inset(0 100% 0 0)", "inset(0 80% 0 0)", "inset(0 42% 0 0)", "inset(0 0% 0 0)"] }
        : { transform: tracks[motion] };
      const effect = part.animate(keyframes, { duration, fill:"both" });
      effect.pause();
      return [effect];
    });
    const idle = scene === "hide" ? kittenIdle(stage) : undefined;
    let frame = 0;
    let visible = false;
    let replay: number | undefined;
    let last = -1;
    const syncIdle = () => idle?.(last === 1 && visible && !document.hidden && !reduced.matches);
    const setFrame = (progress: number) => {
      if (last === progress) return;
      last = progress;
      syncIdle();
      if (process.env.NODE_ENV === "development") {
        window.dispatchEvent(new CustomEvent(frameEvent, { detail:progress }));
      }
      for (const effect of animations) effect.currentTime = progress * duration;
    };
    const update = (now: number) => {
      frame = 0;
      if (reduced.matches) return setFrame(1);
      const rect = stage.getBoundingClientRect();
      // Leave space for the legal links under the stage, even on a short phone.
      const distance = Math.min(innerHeight * .74, rect.height + 52);
      const t = replay === undefined
        ? Math.min(1, Math.max(0, (innerHeight - rect.top) / distance))
        : Math.min(1, Math.max(0, (now - replay) / duration));
      setFrame(t * t * (3 - 2 * t));
      if (replay !== undefined && t < 1) frame = requestAnimationFrame(update);
      else replay = undefined;
    };
    const scroll = () => {
      if (visible && !frame && !reduced.matches) frame = requestAnimationFrame(update);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      replay = undefined;
      update(performance.now());
      syncIdle();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncIdle();
      if (visible) scroll();
    }, { rootMargin: "100px" });
    observer.observe(stage);
    const control = (event: Event) => {
      const { replay: start, hidden, progress } = (event as CustomEvent<SceneControl>).detail;
      if (hidden) parts.forEach((part,i) => { part.hidden = hidden.includes(i); });
      if (start || progress !== undefined) {
        cancelAnimationFrame(frame);
        frame = 0;
        replay = start ? performance.now() : undefined;
        if (progress !== undefined) setFrame(progress);
        else update(performance.now());
      }
    };
    refresh();
    reduced.addEventListener("change", refresh);
    if (idle) document.addEventListener("visibilitychange", syncIdle);
    window.addEventListener("scroll", scroll, { passive:true });
    window.addEventListener("resize", refresh);
    if (process.env.NODE_ENV === "development") window.addEventListener(sceneEvent, control);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      idle?.(false);
      document.removeEventListener("visibilitychange", syncIdle);
      parts.forEach(part => { part.hidden = false; });
      animations.forEach(a => a.cancel());
      reduced.removeEventListener("change", refresh);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", refresh);
      window.removeEventListener(sceneEvent, control);
    };
  }, [scene]);
  return ref;
}

// Match the eye contours of the 680 × 453 paper cutout.
function KittenEyes() {
  const id = useId();
  return (
    <svg className="kitten-eyes" viewBox="0 0 680 453" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <path d="M154 263 Q194 211 249 228 Q286 242 296 308 Q257 325 229 312 L187 296 Z
                   M521 263 Q481 211 426 228 Q389 242 377 308 Q417 325 445 312 L488 296 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`} fill="#756460">
        <path className="kitten-lid" d="M145 190 H530 V299 H497 Q441 222 385 299 H289 Q233 222 177 299 H145 Z" />
        <g className="kitten-lid kitten-cheeks">
          <path d="M145 295 H177 Q233 218 289 295 H385 Q441 218 497 295 H530 V355 H145 Z" />
          <path d="M193 277 Q233 236 273 277 M401 277 Q441 236 481 277"
            fill="none" stroke="#291c19" strokeWidth="10" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function FooterStage({ scene, thumbnail = false }: { scene: Scene; thumbnail?: boolean }) {
  const layers = scenes[scene].map(({ src, x, y, w, mask, motion }, index) => {
    const image = (
      <Image src={src} alt="" width={500} height={500} quality={90}
        loading={thumbnail ? "eager" : "lazy"}
        sizes={thumbnail ? "108px" : `(max-width:700px) ${Math.ceil(w * .85)}vw, ${Math.ceil(w * 4.5)}px`}
        style={mask ? { maskImage: `url(${mask})` } : undefined} />
    );
    return (
      <span key={scene + index} data-piece={index} data-motion={motion} data-portrait={mask ? "" : undefined}
        style={{ left:x + "%", bottom:(100 * y / 54) + "%", width:w + "%" }}>
        {motion === "peek" && !thumbnail
          ? <span className="kitten-face">{image}<KittenEyes /></span>
          : image}
      </span>
    );
  });
  if (thumbnail) return <span className="paper-stage" data-preview={scene} aria-hidden="true">{layers}</span>;
  return <AnimatedScene scene={scene}>{layers}</AnimatedScene>;
}

function AnimatedScene({ scene, children }: { scene: Scene; children: React.ReactNode }) {
  const ref = useSceneMotion(scene);
  return <div ref={ref} className="paper-stage" aria-hidden="true" data-scene={scene}>{children}</div>;
}
