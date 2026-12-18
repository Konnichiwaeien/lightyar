"use client";

import { useEffect, useRef, type CSSProperties, type FocusEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { FavoriteIcon, ArrowUpRightIcon } from "@/components/icons/ui";
import { CampaignImage } from "@/components/campaigns/campaign-image";
import { useLenis } from "@/components/ui/smooth-scroll";
import { requestDonationIntent } from "@/lib/donations/donation-intent";
import "./campaigns-section.css";

interface CampaignItem {
  id: string;
  slug?: string;
  title: string;
  desc: string;
  current: number;
  total: number;
  image: string;
  tag: string;
  petName?: string;
  petImage?: string;
}

interface CampaignsSectionProps {
  initialCampaigns?: CampaignItem[];
}

const paperObjects = {
  food: { src: "/reports/studio/bowl.webp", width: 786, height: 500 },
  medicine: { src: "/wishlist/paper-v2/item-medicine.webp", width: 512, height: 512 },
  care: { src: "/footer/paper/heart.svg", width: 150, height: 140 },
};

function CampaignCollage({ fund }: { fund: CampaignItem }) {
  const subject = fund.tag + " " + fund.title;
  const kind = /корм|питани|еда|миска/i.test(subject) ? "food"
    : /медицин|лекар|капл|препарат|вакцин|таблет/i.test(subject) ? "medicine" : "care";
  const caption = fund.petName || fund.tag;
  return (
    <div className="appeal-collage" data-kind={kind}>
      <Image className="appeal-sprig" src="/footer/paper/sprig.svg" width={142} height={204} alt="" />
      <figure className="appeal-print">
        <div className="appeal-cover">
          <CampaignImage title={fund.title} src={fund.image} alt={fund.title} fill
            sizes="(max-width: 700px) 68vw, (max-width: 1280px) 36vw, 410px" />
        </div>
        <figcaption>{caption}</figcaption>
      </figure>
      <Image className="appeal-object" {...paperObjects[kind]} sizes="(max-width:700px) 37vw, 245px" alt="" />
    </div>
  );
}

const money = new Intl.NumberFormat("ru-RU");

export function CampaignsSection({ initialCampaigns = [] }: CampaignsSectionProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const { getLenis } = useLenis();
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>(".appeal"));
    let frame = 0;
    const setProgress = (card: HTMLElement, name: string, value: number) => {
      const progress = Math.min(1, Math.max(0, value)).toFixed(3);
      if (card.style.getPropertyValue(name) !== progress) card.style.setProperty(name, progress);
    };
    const updateDepth = () => {
      frame = 0;
      // A sticky view-timeline includes the entire hold. Finish the collage on entry instead.
      const viewport = window.innerHeight;
      const bounds = cards.map(card => ({ top: card.getBoundingClientRect().top, height: card.offsetHeight }));
      cards.forEach((card, i) => {
        const { top, height } = bounds[i];
        const next = bounds[i + 1];
        setProgress(card, "--entry", (viewport - top) / (viewport * .66));
        setProgress(card, "--covered", next ? (top + height - next.top) / (height * .82) : 0);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateDepth);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        schedule();
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    });
    visibility.observe(list);
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        const height = entry.borderBoxSize[0]?.blockSize ?? card.offsetHeight;
        card.style.setProperty("--campaign-card-height", `${height}px`);
      }
      schedule();
    });
    cards.forEach(card => observer.observe(card));
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      visibility.disconnect();
      observer.disconnect();
    };
  }, [initialCampaigns]);

  // Shift+Tab can focus a sticky card that another card has already covered.
  const revealFocus = (event: FocusEvent<HTMLLIElement>) => {
    const list = listRef.current;
    const card = event.currentTarget;
    const next = card.nextElementSibling;
    if (!list || !next || !event.target.matches(":focus-visible")) return;
    if (next.getBoundingClientRect().top > event.target.getBoundingClientRect().bottom + 8) return;
    const gap = parseFloat(getComputedStyle(list).rowGap);
    let offset = -parseFloat(getComputedStyle(card).top);
    for (const item of list.children) {
      if (item === card) break;
      offset += (item as HTMLElement).offsetHeight + gap;
    }
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(list, { offset, immediate:true });
    else window.scrollBy({ top:list.getBoundingClientRect().top + offset, behavior:"instant" });
  };

  if (!initialCampaigns.length) return null;
  return (
    <section className="appeals" id="campaigns" aria-labelledby="appeals-title">
      <div className="appeals-wrap">
        <div className="appeals-heading">
          <h2 id="appeals-title">Нужна <em>помощь</em></h2>
          <Link href="/campaigns" data-sv-action="">Все сборы <ArrowUpRightIcon size={17} /></Link>
        </div>
        <ul role="list" ref={listRef}>
          {initialCampaigns.map((fund, index) => {
            const amount = Math.max(0, Math.min(fund.current, fund.total));
            return (
              <li key={fund.id} className="appeal" onFocus={revealFocus}
                style={{ "--stack-index": index, zIndex: index + 1 } as CSSProperties}>
                <CampaignCollage fund={fund} />
                <div className="appeal-info">
                  <div className="appeal-label">
                    <Image src="/footer/paper/star.svg" alt="" width={22} height={22} />
                    {fund.petName ? fund.tag : "Сбор для подопечных"}
                  </div>
                  <h3>{fund.title}</h3>
                  <p>{fund.desc}</p>
                  <div className="appeal-stats">
                    <span>Собрано <strong>{money.format(fund.current)}&nbsp;₽</strong></span>
                    <span>из {money.format(fund.total)}&nbsp;₽</span>
                  </div>
                  <div className="appeal-track" role="progressbar"
                    aria-label={`Прогресс сбора «${fund.title}»`}
                    aria-valuetext={`Собрано ${fund.current} рублей из ${fund.total}`}
                    aria-valuenow={amount} aria-valuemin={0} aria-valuemax={fund.total}>
                    <div style={{ width: `${fund.total > 0 ? amount / fund.total * 100 : 0}%` }} />
                  </div>
                  <div className="appeal-actions">
                    <button type="button" aria-label={`Помочь — ${fund.title}`} data-sv-action=""
                      onClick={() => requestDonationIntent({
                        kind: "campaign",
                        id: fund.id,
                        title: fund.title,
                        amount: 500,
                      })}>
                      <FavoriteIcon size={20} /> Помочь
                    </button>
                    <Link href={`/campaigns/${fund.slug || fund.id}`} aria-label={`Подробнее — ${fund.title}`} data-sv-action="">
                      Подробнее <ArrowUpRightIcon size={18} />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
