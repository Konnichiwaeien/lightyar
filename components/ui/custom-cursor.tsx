"use client";

import { useHeroPointer } from "./cursor-context";

export function CustomCursor() {
  const ref = useHeroPointer();
  return <div ref={ref} className="hero-glow" aria-hidden="true" />;
}
