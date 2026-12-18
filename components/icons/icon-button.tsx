"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { IconAction } from "./icon-action";

const timers = new WeakMap<HTMLElement, number>();

/** Keep the drawing moving after a short tap. Replay without restarting the button transition. */
export function playIcon(target: HTMLElement, trigger: "hover" | "press" = "press") {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (trigger === "hover" && target.hasAttribute("data-sv-playing")) return;
  target.dataset.svPlaying = trigger;
  for (const effect of target.getAnimations({ subtree: true })) {
    if (effect instanceof CSSAnimation && effect.animationName.startsWith("sv-")) {
      effect.currentTime = 0;
      effect.play();
    }
  }
  window.clearTimeout(timers.get(target));
  timers.set(target, window.setTimeout(() => {
    delete target.dataset.svPlaying;
    timers.delete(target);
  }, 820));
}

// Finish the gesture even when the pointer leaves before the last keyframe.
export function onIconEnter(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType === "mouse") playIcon(event.currentTarget, "hover");
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  variant?: "gold" | "outline" | "ink" | "plain" | "round";
};

export function IconButton({ icon, children, variant = "gold", className = "", onClick, ...rest }: Props) {
  return (
    <button type="button" className={`sv-button ${className}`} data-variant={variant} data-sv-action=""
      {...rest} onClick={(event) => {
        playIcon(event.currentTarget);
        onClick?.(event);
      }}>
      <IconAction icon={icon}>{children}</IconAction>
    </button>
  );
}
