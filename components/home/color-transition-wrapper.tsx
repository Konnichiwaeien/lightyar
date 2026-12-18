"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HomeStreamRefresh } from "./home-stream-refresh";

interface Props {
  /** Sections rendered before campaigns */
  lightZone: ReactNode;
  /** The section that triggers the color transition (campaigns) */
  darkZoneTrigger: ReactNode;
  /** Sections rendered after campaigns */
  darkZone: ReactNode;
}

export function ColorTransitionWrapper({ lightZone, darkZoneTrigger, darkZone }: Props) {
  const darkZoneRef = useRef(null);
  const { scrollYProgress: colorProgress } = useScroll({
    target: darkZoneRef,
    offset: ["start end", "start center"],
  });
  const bgColor = useTransform(colorProgress, [0, 1], ["#e8e4dc", "#f4efe5"]);
  const textColor = useTransform(colorProgress, [0, 1], ["#1c1c1c", "#28231d"]);

  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      style={{ backgroundColor: bgColor, color: textColor }}
      className="relative min-h-screen overflow-x-clip pt-0 font-sans outline-none"
    >
      <HomeStreamRefresh />

      {/* ═══ Light zone ═══ */}
      {lightZone}

      {/* ═══ Warm paper background at the start of campaigns ═══ */}
      <div ref={darkZoneRef} className="relative">
        {darkZoneTrigger}
      </div>
      {darkZone}
    </motion.main>
  );
}
