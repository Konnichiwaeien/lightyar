"use client";

import { useSyncExternalStore } from "react";
import { footers } from "../sections/footer-scenes";

export const lettering = {
  story: "Курсив",
  round: "Плотный",
  script: "От руки",
  book: "Книжный",
  lower: "Строчные",
  caps: "Прописные",
} as const;
export const inks = { honey: "Медовый", graphite: "Графит", amber: "Янтарный" } as const;
export const lights = { trail: "Росчерк", dawn: "Лучи", star: "Искра", plain: "Без луча" } as const;
export { footers } from "../sections/footer-scenes";
export const fileStyles = { rows: "Строки", links: "Ссылки", list: "Список" } as const;

type Preview = {
  files: keyof typeof fileStyles;
  face: keyof typeof lettering;
  light: keyof typeof lights;
  ink: keyof typeof inks;
  footer: keyof typeof footers;
};
const defaults: Preview = { face: "script", ink: "honey", light: "trail", footer: "hide", files: "list" };
const key = "sv-brand-preview-v4";
let current: Preview | undefined;

function getPreview() {
  if (process.env.NODE_ENV !== "development") return defaults;
  if (!current) {
    current = defaults;
    try {
      const stored = sessionStorage.getItem(key);
      const previous = stored ?? sessionStorage.getItem("sv-brand-preview-v3");
      const raw = previous ?? sessionStorage.getItem("sv-brand-preview-v2");
      if (raw) {
        const { face, ink, light, footer, files } = JSON.parse(raw);
        if (Object.hasOwn(lights, light) && Object.hasOwn(lettering, face) && Object.hasOwn(inks, ink)) {
          current = {
            face, ink, light,
            footer: previous && Object.hasOwn(footers, footer) ? footer : defaults.footer,
            files: stored && Object.hasOwn(fileStyles, files) ? files : defaults.files,
          };
        }
      }
    } catch { /* The preview also works without storage. */ }
  }
  return current;
}

function subscribe(update: () => void) {
  if (process.env.NODE_ENV !== "development") return () => {};
  window.addEventListener(key, update);
  return () => window.removeEventListener(key, update);
}

export function useBrandPreview() {
  return useSyncExternalStore(subscribe, getPreview, () => defaults);
}

export function previewBrand(change: Partial<Preview>) {
  current = { ...getPreview(), ...change };
  try { sessionStorage.setItem(key, JSON.stringify(current)); } catch { /* Keep in memory. */ }
  window.dispatchEvent(new Event(key));
}
