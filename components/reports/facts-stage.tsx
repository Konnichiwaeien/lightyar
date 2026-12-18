"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

export function FactsStage({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const [index, setIndex] = useState(0);

  // Разные пороги при движении вниз и вверх исключают повторный запуск
  // при небольшом откате тачпада. Один индекс ведёт обе ленты.
  useMotionValueEvent(scrollYProgress, "change", progress => {
    const next = progress > .72 ? 2 : progress < .24 ? 0
      : index === 0 && progress < .3 ? 0
      : index === 2 && progress > .66 ? 2 : 1;
    if (next !== index) setIndex(next);
  });

  return (
    <section ref={section} className="shelter-facts" data-index={index} aria-labelledby="curious-title">
      <div className="reports-wrap facts-stage">{children}</div>
    </section>
  );
}
