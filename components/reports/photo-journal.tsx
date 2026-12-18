"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon as ArrowLeft, ArrowRightIcon as ArrowRight, ArrowUpRightIcon as ArrowUpRight } from "@/components/icons/ui";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Slider } from "swiper";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { ResilientImage } from "@/components/ui/resilient-image";
import type { Moment } from "@/lib/reports/moments";
import { useMotionPreference } from "./use-motion-preference";

const when = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow" });

// В ленте заголовком бывает целая первая строка публикации.
function caption(title: string) {
  const clean = title.replace(/^Рубрика Moments\.\s*/iu, "").trim();
  const first = clean.split(/(?<=[.!?])\s|\s+(?=\p{Extended_Pictographic})/u)[0];
  return first.length >= 12 ? first : clean;
}

export function PhotoJournal({ shots }: { shots: Moment[] }) {
  const slider = useRef<Slider | null>(null);
  const [index, setIndex] = useState(0);
  const still = useMotionPreference();
  const current = shots[index];
  const speed = still ? 0 : 260;
  return (
    <section className="reports-moments" aria-labelledby="moments-title">
      <div className="reports-wrap journal">
        <h2 id="moments-title">Жизнь между <span className="reports-mark">отчётами</span></h2>
        <div className="journal-print">
          <Swiper onSwiper={instance => { slider.current = instance; }} modules={[EffectFade]}
            effect="fade" fadeEffect={{ crossFade: true }} speed={speed} rewind onSlideChange={instance => setIndex(instance.activeIndex)}>
            {shots.map((shot, i) => <SwiperSlide key={shot.src}>
              <Link href={shot.href} aria-label={shot.title} tabIndex={index === i ? 0 : -1} aria-hidden={i !== index}>
                <ResilientImage src={shot.src} alt="" width={shot.width} height={shot.height} sizes="(max-width: 800px) 84vw, 600px" />
              </Link>
            </SwiperSlide>)}
          </Swiper>
        </div>
        <div className="journal-story">
          <div aria-live="polite" aria-atomic="true">
            <time dateTime={current.date}>{when.format(new Date(current.date))}</time>
            <div className="journal-captions">
              {shots.map((shot, i) => <p key={shot.src} aria-hidden={i !== index}>{caption(shot.title)}</p>)}
            </div>
            <Link href={current.href}>Читать новость <ArrowUpRight size={19} aria-hidden /></Link>
          </div>
          {shots.length > 1 && <div className="journal-step">
            <button type="button" aria-label="Предыдущий кадр" onClick={e => slider.current?.slidePrev(e.detail ? speed : 0)}><ArrowLeft /></button>
            <span>{index + 1} из {shots.length}</span>
            <button type="button" aria-label="Следующий кадр" onClick={e => slider.current?.slideNext(e.detail ? speed : 0)}><ArrowRight /></button>
          </div>}
        </div>
        {shots.length > 1 && <div className="journal-strip">
          {shots.map((shot,i) => <button key={shot.src} type="button" aria-label={`Кадр ${i+1}. ${shot.title}`}
            aria-pressed={i === index} onClick={e => slider.current?.slideTo(i, e.detail ? speed : 0)}>
            <ResilientImage src={shot.src} alt="" width={100} height={100} sizes="(max-width: 600px) 14vw, 86px" />
          </button>)}
        </div>}
      </div>
    </section>
  );
}
