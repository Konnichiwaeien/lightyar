"use client";

import { useEffect, useRef } from "react";
import "./shdk-credit.css";

// Сигнатура, иконки и интервалы из blocks/site-footer темы «Дай лапу».
export function ShdkTerminal() {
  const credit = useRef<HTMLAnchorElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const link = credit.current!;
    const label = name.current!;
    const text = label.textContent!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    let timer: number | undefined;
    const type = (delay: number, interval: number) => {
      if (timer !== undefined || reduce.matches) return;
      let i = 0;
      label.textContent = "";
      const step = () => {
        label.textContent = text.slice(0, ++i);
        if (i < text.length) timer = window.setTimeout(step, interval);
        else timer = window.setTimeout(() => { timer = undefined; }, 500);
      };
      timer = window.setTimeout(step, delay);
    };
    const retype = () => type(140, 75);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      type(450, 110);
    });
    observer.observe(label);
    link.addEventListener("pointerenter", retype);
    link.addEventListener("focus", retype);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      label.textContent = text;
      link.removeEventListener("pointerenter", retype);
      link.removeEventListener("focus", retype);
    };
  }, []);

  return (
    <p className="dl-footer__credit">
      <a ref={credit} className="dl-footer__credit-link" href="https://www.shdk.dev/ru/" target="_blank" rel="noopener"
        aria-label="Разработано с любовью и кофе, сайт разработчика shdk.dev">
        <span className="dl-footer__credit-text">Разработано с
          <svg aria-hidden="true" className="dl-footer__credit-ic dl-footer__credit-ic--heart" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.2 4.6 13.9C3 12.3 2 10.6 2 8.5A5.5 5.5 0 0 1 7.5 3c1.8 0 3 .5 4.5 2 1.5-1.5 2.7-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.1-1 3.8-2.6 5.4z"/>
          </svg>и
          <span className="dl-footer__cup">
            <svg aria-hidden="true" className="dl-footer__credit-ic dl-footer__credit-ic--coffee" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9.5h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.8.9-.8 2.1 0 3M12 3.5c-.8.9-.8 2.1 0 3"/>
            </svg>
            <span className="dl-footer__steam" aria-hidden="true"><i /><i /><i /></span>
          </span>
        </span>
        <span className="dl-footer__term"><span aria-hidden="true">&gt;&nbsp;</span><span className="dl-footer__term-box"><span ref={name} className="dl-footer__term-name">shdk_</span><i className="dl-footer__caret" aria-hidden="true" /></span></span>
      </a>
    </p>
  );
}
