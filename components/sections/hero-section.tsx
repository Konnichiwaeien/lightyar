"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { PlayIcon, PauseIcon } from "@/components/icons/ui";
import { DonateIcon as HeartHandshake, PetsIcon as PawPrint } from "@/components/icons/brand";
import { onIconEnter } from "@/components/icons/icon-button";
import { bindPoster } from "./hero-scroll";
import { PaperSun, PaperFrame, PaperHem, Posy, Bouquet, PaperSky, PaperGarden, PaperFlight, Tracks } from "./hero-paper";
import "./hero-section.css";

function Portrait({ pet }: { pet: "ginger" | "tabby" | "panda" | "husky" }) {
  const cat = pet === "ginger" || pet === "tabby";
  return (
    <div className={`friend friend-${pet} ${cat ? "poster-cat" : "poster-dog"}`}>
      <PaperFrame />
      <div className="friend-in" data-depth={cat ? 6 : -5}>
        <div className="friend-face"><i className="friend-photo" /></div>
      </div>
      {!cat && <Posy />}
    </div>
  );
}

function Friends() {
  // Both masks share one responsive image. The ear pivots where it meets the head.
  const portrait = (
    <Image src="/reports/studio/kapral-paws.webp" alt="" width={1254} height={1254}
      sizes="(max-width: 700px) 57vw, (max-width: 1520px) 31vw, 472px" loading="eager" fetchPriority="high" />
  );
  return (
    <figure className="hero-friends" role="img" aria-label="Капрал, две собаки и два кота на фоне бумажного солнца.">
      <div className="friends-sun"><PaperSun /></div>
      <div className="friends-row">
        <div className="friends-back" data-depth="-10"><PaperSky /></div>
        <Portrait pet="husky" />
        <Portrait pet="panda" />
        <div className="friend friend-kapral poster-dog">
          <PaperFrame />
          <div className="friend-in" data-depth="10">
            <div className="friend-face">
              <div className="kapral-base">{portrait}</div>
              <div className="kapral-ear">{portrait}</div>
            </div>
          </div>
          <Posy />
        </div>
      </div>
      <Portrait pet="ginger" />
      <Portrait pet="tabby" />
      <div className="friends-paper" />
      <PaperHem />
      <div className="friends-garden" data-depth="14">
        <PaperGarden />
        <Bouquet side="left" />
        <Bouquet side="right" />
      </div>
      <PaperFlight />
    </figure>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const release = paused ? undefined : bindPoster(section);
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const layers = section.querySelectorAll<HTMLElement>("[data-depth]");
    let frame = 0;
    let visible = true;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      layers.forEach(layer => layer.style.removeProperty("translate"));
    };
    const sync = () => {
      const active = visible && !document.hidden && !paused;
      section.dataset.heroActive = String(active);
      if (!active || !fine.matches) reset();
    };
    const move = (event: PointerEvent) => {
      if (!visible || paused || section.hasAttribute("data-moving") || !fine.matches || event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = event.clientX / window.innerWidth * 2 - 1;
        const y = event.clientY / window.innerHeight * 2 - 1;
        layers.forEach(layer => {
          const depth = Number(layer.dataset.depth);
          layer.style.translate = `${x * depth}px ${y * depth * .34}px`;
        });
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section.querySelector('.hero-friends') ?? section);
    sync();
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset);
    fine.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      release?.();
      observer.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      fine.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      reset();
    };
  }, [paused]);

  return (
    <section ref={sectionRef} className="hero-section" aria-labelledby="shelter-heading" data-paused={paused}>
      <Tracks />
      <div className="hero-title">
        <p>Помогаем бездомным животным · Ярославль</p>
        <h1 id="shelter-heading">Светлый
          <svg aria-hidden="true" viewBox="0 0 600 48" preserveAspectRatio="none">
            <path pathLength="1" d="M12 37Q228 -1 586 20" fill="none" stroke="#ffb31c" strokeWidth="19" />
          </svg>
        </h1>
        <p>Лечим, любим, ищем дом</p>
      </div>
      <Friends />
      <div className="hero-actions">
        <a href="#donate" className="hero-action hero-action--primary" data-sv-action="" onPointerEnter={onIconEnter}>
          <HeartHandshake className="hero-action__icon" size={23} strokeWidth={1.75} aria-hidden="true" />
          Помочь сейчас
        </a>
        <a href="#pets" className="hero-action hero-action--secondary" data-sv-action="" onPointerEnter={onIconEnter}>
          <PawPrint className="hero-action__icon" size={23} strokeWidth={1.75} aria-hidden="true" />
          Найти друга
        </a>
      </div>
      <button type="button" className="hero-motion" aria-label={paused ? "Возобновить анимацию" : "Приостановить анимацию"}
        onClick={() => setPaused(value => !value)}>
        {paused ? <PlayIcon size={18} aria-hidden="true" /> : <PauseIcon size={18} aria-hidden="true" />}
      </button>
      <CustomCursor />
    </section>
  );
}
