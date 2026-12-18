"use client";

import { ArrowUpRightIcon as ArrowUpRight } from "@/components/icons/ui";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FinancialSummary } from "@/lib/reports/normalize-report";
import { useMotionPreference } from "./use-motion-preference";

/** Узкий экран: сцена не липнет, а проигрывается, пока секция идёт через экран. */
const COMPACT = "(max-width: 860px), (max-height: 690px)";
const subscribeCompact = (onChange: () => void) => {
  const media = window.matchMedia(COMPACT);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const useCompact = () => useSyncExternalStore(subscribeCompact, () => window.matchMedia(COMPACT).matches, () => false);

const rub = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = (value: number) => `${rub.format(value)} ₽`;

/** Откуда и когда падает каждая монета: доля ширины миски и окно прокрутки. */
const COINS = Array.from({ length: 7 }, (_, index) => ({
  left: 25 + ((index * 37) % 15),
  tilt: -160 + ((index * 53) % 320),
  start: 0.06 + index * 0.09,
}));

function Coin({ progress, left, tilt, start }: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"]; left: number; tilt: number; start: number;
}) {
  // Две монеты отскакивают от поднятой лапы. Координаты в процентах
  // от всего макета сцены сохраняют контакт при изменении размера.
  const paw = start === COINS[0].start || start === COINS[5].start;
  const end = start + .21;
  const phases = [start, start + .12, start + .15, end];
  const y = useTransform(progress, phases, paw ? ["-36%", "49%", "41%", "72%"] : ["-50%", "19%", "36%", "72%"]);
  const x = useTransform(progress, phases, (paw ? [48, 54, 46, left] : [left - 3, left - 1, left, left]).map(v => v + "%"));
  const rotate = useTransform(progress, [start, end], [tilt, 0]);
  const opacity = useTransform(progress, [start, start + .02, end - .02, end], [0, 1, 1, 0]);
  return <motion.span className="reports-coin-flight" style={{ x, y, opacity }}>
    <motion.span className="reports-till-coin" style={{ rotate }} />
  </motion.span>;
}

type TillProps = { years: number[]; finance: FinancialSummary; hasDocuments: boolean };

export function DonationTill(props: TillProps) {
  const still = useMotionPreference();
  const compact = useCompact();
  return <TillScene key={compact ? "compact" : "wide"} compact={compact} still={still} {...props} />;
}

function TillScene({ years, finance, hasDocuments, compact, still }: TillProps & { compact: boolean; still: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // На широком экране прогресс идёт по липкой сцене, на узком по проходу
  // секции через экран: от входа снизу до ухода вверх.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: compact ? ["start 85%", "center 42%"] : ["start start", "end end"],
  });

  const { income, closingBalance, targetExpenses, bankFees, operatingExpenses } = finance;
  // Прогресс управляет только реквизитом. Все суммы всегда соответствуют документам.
  const fill = useTransform(scrollYProgress, [.24, .28, .36, .44, .54, .62, .7, .82],
    ["115%", "77%", "74%", "55%", "53%", "28%", "25%", "0%"]);
  const incline = useTransform(scrollYProgress, [0, .17, .24, .57, .65, .95], [3, -1, 0, -1, 0, 1]);
  if (income === undefined || !years.length) return null;
  const live = mounted && !still;

  return (
    <section className="reports-till" ref={sectionRef} data-still={live ? "false" : "true"} aria-labelledby="till-title">
      <div className="reports-till-sticky">
        <div className="reports-wrap reports-till-stage">
          <div className="reports-till-copy">
            <h2 id="till-title">
              Каждый рубль <span className="reports-mark">на счету</span>
            </h2>
            <p className="reports-till-sum">
              <span>{years.length === 1 ? `За ${years[0]} год` : `За ${years.join(", ")} годы`} на счёт приюта поступило</span>
              <b className="reports-num">{money(income)}</b>
            </p>
            <p className="till-explanation">
              {bankFees !== undefined && <>Комиссия банка составила <strong>{money(bankFees)}</strong>. </>}
              {targetExpenses === 0 ? "Целевых расходов не было. " : targetExpenses !== undefined && <>На целевые программы потратили <strong>{money(targetExpenses)}</strong>. </>}
              {operatingExpenses !== undefined && <>Административные расходы составили <strong>{money(operatingExpenses)}</strong>. </>}
              {closingBalance !== undefined && <>На 31 декабря {years.at(-1)} года на счёте осталось <strong>{money(closingBalance)}</strong>.</>}
            </p>
            <a className="reports-year-cta" href={years.length === 1 ? `/reports/${years[0]}${hasDocuments ? "#dokumenty" : ""}` : "#arhiv"}>
              {years.length === 1 ? `${hasDocuments ? "Документы" : "Отчёт"} за ${years[0]} год` : "Отчёты по годам"}
              <span className="reports-year-cta-ico" aria-hidden="true"><ArrowUpRight className="reports-pic" /></span>
            </a>
          </div>

          <div className="reports-till-scene" aria-hidden="true">
            <span className="till-ground" />
            <span className="till-supplies" />
            <motion.div className="reports-till-watch" style={{ rotate: live ? incline : 0 }}>
              <Image src="/reports/studio/dzhek-coin.webp" alt="" width={1110} height={1417} unoptimized />
            </motion.div>
            {live && income > 0 ? COINS.map((coin) => <Coin key={coin.start} progress={scrollYProgress} {...coin} />) : null}
            <div className="reports-till-bowl">
              {income > 0 && <motion.span className="reports-till-fill" style={{ y: live ? fill : 0 }} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
