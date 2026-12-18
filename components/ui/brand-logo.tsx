"use client";

import Image from "next/image";
import { useBrandPreview, type lettering, type lights } from "./brand-preview";
import "./brand-logo.css";

type Light = keyof typeof lights;

// The same view box as the lettering. The accents follow its baseline and the breve over й.
function WordLight({ light }: { light: Light }) {
  if (light === "plain") return null;
  return (
    <svg className="word-light" viewBox="0 0 214 51" aria-hidden="true" fill="currentColor">
      {light === "trail" && <>
        <path className="word-swoop" d="M25 57C68 47 153 47 196 54Q204 55 194 55C139 52 62 55 27 62Q20 63 25 57Z" />
        <path className="word-glint" d="M192 38Q194 51 206 53Q194 55 192 68Q190 55 178 53Q190 51 192 38" />
      </>}
      {light === "dawn" && (
        <g className="word-rays" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4.3">
          <path d="M8 3 2-5" />
          <path d="M19-3 18-13" />
          <path d="M31-4 36-11" />
        </g>
      )}
      {light === "star" && <>
        <path className="word-star" d="M205-13C207 0 209 3 220 5 209 7 207 10 205 23 203 10 201 7 190 5 201 3 203 0 205-13Z" />
        <path className="word-satellite" d="M222 11Q223 18 230 19Q223 20 222 27Q221 20 214 19Q221 18 222 11" />
      </>}
    </svg>
  );
}

export function BrandLogo({ face, light }: { face?: keyof typeof lettering; light?: Light }) {
  const preview = useBrandPreview();
  const style = face ?? preview.face;
  return (
    <span className="shelter-wordmark" data-brand-logo data-face={style} data-ink={preview.ink}>
      <Image src="/logo.png" width={54} height={54} unoptimized alt="" />
      <span>Светлый</span>
      {style === "script" && <WordLight light={light ?? preview.light} />}
    </span>
  );
}
