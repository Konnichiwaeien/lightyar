"use client";

import { AlertCircleIcon, ArrowRightIcon as ArrowRight } from "@/components/icons/ui";
import Link from "next/link";
import { StrapiNews } from "@/lib/api/types";
import { NewsCard } from "@/components/news/news-card";

// Swiper imports for mobile carousel
import { Swiper, SwiperSlide } from "swiper/react";
import { useReducedMotion } from "framer-motion";
import { A11y, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./news-section.css";

interface NewsSectionProps {
  unavailable?: boolean;
  initialNews?: StrapiNews[];
}

export function NewsSection({ initialNews = [], unavailable = false }: NewsSectionProps) {

  const reducedMotion = useReducedMotion();
  const hasNews = initialNews.length > 0;
  // Limit to 4 cards as requested by the user
  const newsItems = initialNews.slice(0, 4);

  return (
    <section className="home-news" id="news">
      <div className="max-w-[1400px] mx-auto">

        <header className="home-news-heading">
          <h2>Новости <span className="italic text-[#a45109]">«Светлого»</span></h2>
          <p>Кто нашёл дом, кому сейчас нужна помощь и как живут наши подопечные.</p>
        </header>

        {!hasNews ? (
          <div className="text-center py-20 px-6 bg-white rounded-[2rem] border border-[#1c1c1c]/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex flex-col items-center max-w-3xl mx-auto">
            <span className="inline-block p-6 bg-[#f9f8f6] rounded-full mb-6 text-amber-500 shadow-sm">
              <AlertCircleIcon size={48} strokeWidth={1.5} />
            </span>
            <h3 className="text-3xl font-serif text-[#1c1c1c] mb-4">{unavailable ? "Не удалось загрузить новости" : "Здесь появятся новости приюта"}</h3>
            <p className="text-[#1c1c1c]/50 font-light leading-relaxed mb-8 max-w-md">
              {unavailable ? "Попробуйте обновить страницу или загляните к нам во ВКонтакте." : "Расскажем о наших подопечных и жизни «Светлого»."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-[#1c1c1c] text-white hover:bg-amber-500 px-6 py-3.5 rounded-full font-bold uppercase tracking-widest text-xs transition-colors duration-300 pointer-events-auto cursor-pointer shadow-sm"
            >
              Обновить страницу
            </button>
          </div>
        ) : (
          <>
            {/* Mobile View: Swiper Carousel (1 slide at a time with slidesPerView 1.15 for slide peek) */}
            <div className="block md:hidden pointer-events-auto">
              <Swiper
                modules={[Pagination, A11y]}
                a11y={{ paginationBulletMessage: "Показать новость {{index}}", slideLabelMessage: "{{index}} из {{slidesLength}}" }}
                speed={reducedMotion ? 0 : 280}
                spaceBetween={16}
                slidesPerView={1.1}
                pagination={{ clickable: true }}
                className="news-swiper"
              >
                {newsItems.map((item) => (
                  <SwiperSlide key={item.id}>
                    {/* On mobile, cards are strictly normal vertical (isLarge={false}) */}
                    <NewsCard article={item} isLarge={false} as="article" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Desktop View: Unified Bento Grid (4 items total, filling 2 full 3-column rows) */}
            <ul role="list" className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-start">
              {newsItems.map((item, index) => {
                // Alternating layout:
                // - Index 0: Large horizontal card (col-span-2)
                // - Index 1: Regular vertical card (col-span-1)
                // - Index 2: Regular vertical card (col-span-1)
                // - Index 3: Large horizontal card reversed (col-span-2, isReversed)
                // This fills exactly 6 grid column cells (3 cells per row, 2 rows total)
                const isLarge = index === 0 || index === 3;
                const isReversed = index === 3;

                return (
                  <NewsCard
                    key={item.id}
                    article={item}
                    isLarge={isLarge}
                    isReversed={isReversed}
                  />
                );
              })}
            </ul>

            {/* Global Button */}
            <div className="home-news-more">
              <Link
                href="/news"
                data-sv-action=""
                className="home-news-link"
              >
                Читать все новости <ArrowRight size={20} />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
