"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownIcon as ArrowDown } from "@/components/icons/ui";
import { useMotionPreference } from "./use-motion-preference";

// Снимки из архива приюта. В каждом парном кадре руки и лапы остаются вместе.
function ShelterPoster() {
  return (
    <div className="shelter-poster">
      <span className="poster-canopy" aria-hidden="true" />
      <div className="poster-hills" aria-hidden="true" />
      <svg className="poster-skyline" preserveAspectRatio="none" viewBox="0 0 1600 960" fill="none" aria-hidden="true">
        <g className="poster-plane">
          <path className="poster-trail" pathLength="1" stroke="#f8a00b" strokeWidth="4" strokeLinecap="round" d="M-20 240C110 254 204 124 126 148S178 310 376 183"/>
          <path fill="#f59e0b" d="M367 177C373 161 387 159 406 157L396 189 387 175 375 186Z" />
          <path stroke="#fff9ee" strokeWidth="3" strokeLinecap="round" d="M404 158L384 172" />
        </g>
        <path className="poster-heart" transform="translate(44,-5)" pathLength="1" stroke="#e97336" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" d="M1161 343C1131 308 1076 287 1102 266C1116 255 1141 273 1148 290C1140 235 1191 209 1190 256C1189 278 1163 305 1161 334" />
        <g fill="#ffb115">
          <path d="M494 283q0 23 23 26-21 1-24 26-3-24-23-26 20-3 24-26M1233 167q3 21 20 24-18 2-20 23-3-21-19-23 16-2 19-24"/>
        </g>
      </svg>
      <div className="poster-pair poster-stroke">
        <Image src="/reports/portraits/belly.jpg" alt="Волонтёр гладит белую собаку, которая перевернулась на спину." width={1814} height={1381} loading="eager" unoptimized />
      </div>
      <div className="poster-pair poster-hug">
        <Image src="/reports/studio/embrace.jpg" alt="Собака положила лапы на плечи волонтёра и прижалась к его щеке."
          width={1168} height={1697} loading="eager" fetchPriority="high" unoptimized />
      </div>
      <div className="poster-friends">
        <Image className="friend-smile" src="/reports/portraits/smile.jpg" alt="Улыбающийся рыжий пёс" width={1700} height={2560} loading="eager" unoptimized />
        <Image className="friend-sunny" src="/reports/portraits/sunny.jpg" alt="Светлая собака с голубыми глазами" width={2021} height={1700} loading="eager" unoptimized />
        <Image className="friend-panda" src="/reports/portraits/panda.jpg" alt="Чёрно-белый пёс" width={2020} height={2020} loading="eager" unoptimized />
        <span className="field-daisies" aria-hidden="true" />
        <span className="field-grass" aria-hidden="true" />
        <span className="field-ball" aria-hidden="true" />
        <Image className="friend-kitten" src="/reports/portraits/kitten.jpg" alt="Бело-рыжий котёнок положил лапу на полосатый мяч" width={1786} height={2560} loading="eager" unoptimized />
        <span className="field-thyme" aria-hidden="true" />
        <span className="field-butterfly" aria-hidden="true"><i /></span>
      </div>
      <svg className="poster-marks" preserveAspectRatio="none" viewBox="0 0 1600 960" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path stroke="#33281d" strokeWidth="6" d="M432 381l21-37m-1 61q22-18 47-20m-37 47 26 1M1027 490l-3-29m27 30 16-41m11 55 25-18"/>
        <path stroke="#ed7331" strokeWidth="6" transform="translate(-65,-95)" d="M568 610C524 605 496 580 514 571Q530 559 546 580C522 544 566 527 565 568L568 603"/>
      </svg>
    </div>
  );
}

export function ReportScene({ annual = false, children, links, back }: {
  annual?: boolean;
  children: ReactNode;
  links: ReactNode;
  back?: ReactNode;
}) {
  const still = useMotionPreference();
  return (
    <section className="reports-cover" data-static={still}>
      <div className="reports-stage">
        {back}
        {annual && <>
          <div className="reports-sky" aria-hidden="true">
            <span className="autumn-drift" /><span className="autumn-drift autumn-drift-far" />
            <span className="reports-sun"><i /></span>
          </div>
          <div className="reports-meadow" aria-hidden="true">
            <span className="reports-horizon" /><span className="reports-west" /><span className="reports-east" />
          </div>
        </>}
        <div className="reports-cover-inner">
          <div className="reports-cover-copy">
            {children}
            <div className="reports-cover-links">{links}</div>
          </div>
          {annual ? <div className="reports-desk">
            <span aria-hidden="true" className="leaf-trail" />
            <Image className="reports-portrait" src="/reports/studio/bobbi-autumn.webp" alt="Бобби прижал лапой конверт и тянется языком к кленовому листу на носу" width={1774} height={887}
              loading="eager" fetchPriority="high" unoptimized />
          </div> : <ShelterPoster />}
        </div>
        {annual && <span className="reports-near" aria-hidden="true" />}
        <div className="reports-edge" aria-hidden="true" />
      </div>
    </section>
  );
}

export function ReportsHero({ hasDocuments }: { hasDocuments: boolean }) {
  return (
    <ReportScene
      links={<>
        <a href="#arhiv">Отчёты по годам<ArrowDown size={18} aria-hidden="true" /></a>
        {hasDocuments && <a href="#dokumenty">Документы<ArrowDown size={16} aria-hidden="true" /></a>}
      </>}
    >
      <h1><em>Отчёты</em></h1>
      <p>Кто попал в приют, кто уже нашёл семью и сколько денег поступило в фонд.</p>
    </ReportScene>
  );
}
