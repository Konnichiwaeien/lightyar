"use client";

import { useEffect, useSyncExternalStore } from "react";
import { onIconEnter } from "@/components/icons/icon-button";
import Image from "next/image";
import { ArrowUpRightIcon as ArrowUpRight, MessageCircleIcon as MessageCircle } from "@/components/icons/ui";
import { CameraIcon as Camera, WalkIcon as Footprints, KennelIcon as HouseHeart } from "@/components/icons/brand";
import { motion } from "framer-motion";
import { Walk, Embrace } from "./volunteer-art";
import "./volunteer-section.css";

const VOLUNTEER_ROLES = [
  {
    icon: Footprints,
    title: "Выгул",
    description: "Погулять и пообщаться с собаками недалеко от Ярославля",
  },
  {
    icon: Camera,
    title: "Фото и посты",
    description: "Снять питомца и помочь рассказать о нём",
  },
  {
    icon: HouseHeart,
    title: "Передержка",
    description: "Дать животному временный дом и спокойный быт",
  },
] as const;

// Preview links are local to development. Direct visits open the walk.
function subscribePreview(notify: () => void) {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
}

function preview() {
  if (process.env.NODE_ENV !== "development") return "walk";
  const variant = new URLSearchParams(location.search).get("volunteer");
  return variant === "hug" || variant === "panorama" ? variant : "walk";
}

// The sections above the preview can change height after hydration.
function useVolunteerAnchor() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development" || location.hash !== "#volunteer" ||
        !new URLSearchParams(location.search).has("volunteer")) return;
    const target = document.getElementById("volunteer");
    const main = target?.closest("main");
    if (!target || !main) return;

    const controller = new AbortController();
    const observer = new ResizeObserver(align);
    let timer: number;
    function stop() {
      controller.abort();
      observer.disconnect();
      window.clearTimeout(timer);
    }
    function align() {
      if (controller.signal.aborted || location.hash !== "#volunteer") return stop();
      target?.scrollIntoView({ behavior: "instant" });
    }
    function onLoad() {
      align();
      timer = window.setTimeout(() => {
        align();
        stop();
      }, 1600);
    }

    observer.observe(main);
    for (const event of ["pointerdown", "wheel", "touchstart", "keydown", "hashchange"]) {
      window.addEventListener(event, stop, { passive: true, signal: controller.signal });
    }
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { signal: controller.signal });
    return stop;
  }, []);
}

export function VolunteerSection({ imageUrl }: { imageUrl?: string }) {
  const view = useSyncExternalStore(subscribePreview, preview, () => "walk");
  useVolunteerAnchor();

  return (
    <section className="volunteer-section" data-layout={view} id="volunteer" aria-labelledby="volunteer-title">
      <div className="volunteer-editorial">
        <header className="volunteer-copy">
          <h2 id="volunteer-title">Приходите <em>помогать</em></h2>
          {view === "panorama" && (
            <p>Можно приехать погулять с собаками, помочь с фото и постами или взять животное на передержку.</p>
          )}
        </header>

        {view === "panorama" && (
          <figure className="volunteer-scene">
            <Image className="object-cover object-[50%_50%] md:object-[50%_48%]"
              src={imageUrl || "/about/panorama.jpg"} alt="" fill sizes="100vw" />
          </figure>
        )}
        {view === "walk" && <Walk />}
        {view === "hug" && <Embrace />}

        <aside className="volunteer-action-panel" aria-label="Как можно помочь">
          <ol>
            {VOLUNTEER_ROLES.map(({ title, description, icon: RoleIcon }, index) => (
              <motion.li className="volunteer-role" data-sv-action="" onPointerEnter={onIconEnter}
                key={title} initial={false} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}>
                {view === "panorama" && (
                  <span className="volunteer-role__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="volunteer-role__icon" aria-hidden="true"><RoleIcon size={30} strokeWidth={1.65} /></span>
                <div className="volunteer-role__copy">
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <a data-sv-action="" onPointerEnter={onIconEnter} href="https://vk.com/im?sel=-228082117" target="_blank" rel="noopener noreferrer">
            <span><MessageCircle size={18} aria-hidden="true" /> Написать в приют в ВК</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  );
}
