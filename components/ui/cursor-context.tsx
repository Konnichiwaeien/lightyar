"use client";

import { useEffect, useRef } from "react";

/** The hero owns the listener, including when the page moves under a still pointer. */
export function useHeroPointer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const glow = ref.current;
    const hero = glow?.closest<HTMLElement>(".hero-section");
    if (!hero || !glow) return;

    const capability = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let frame = 0;
    let x = 0;
    let y = 0;
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      glow?.removeAttribute("data-active");
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !capability.matches) return hide();
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        glow.toggleAttribute("data-active", true);
      });
    };
    hero.addEventListener("pointerenter", move);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", hide);
    hero.addEventListener("pointercancel", hide);
    capability.addEventListener("change", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      hero.removeEventListener("pointerenter", move);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", hide);
      hero.removeEventListener("pointercancel", hide);
      capability.removeEventListener("change", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);
  return ref;
}
