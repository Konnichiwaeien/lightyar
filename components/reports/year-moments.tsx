import { ResilientImage } from "@/components/ui/resilient-image";
import Link from "next/link";
import type { StrapiNews } from "@/lib/api/types";
import { newsService } from "@/lib/api/services/news";
import { pickYearMoments } from "@/lib/reports/moments";
import { verified } from "@/lib/reports/moments-verify";

/* Двадцать кадров: два крупных, два широких, два высоких, остальные по
   одной клетке. На шести колонках это ровно пять рядов; на четырёх и двух
   высокие становятся обычными, и сетка снова закрывается без дыр. */
const COUNT = 20;
/** Показываем галерею, только когда есть хотя бы восемь кадров за этот год. */
const MIN = 8;
const SPANS: (string | undefined)[] = [
  "big", undefined, undefined, "tall", undefined, undefined, "wide", undefined, undefined,
  "big", undefined, undefined, "tall", undefined, "wide", undefined, undefined, undefined, undefined, undefined,
];

const when = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" });

/**
 * Стена кадров года: жизнь приюта, какой её снимают волонтёры.
 *
 * Архив другого года может содержать отчёты и события за иной период.
 */
export async function YearMoments({ news, year }: { news: StrapiNews[]; year: number }) {
  const resolve = (url: string) => newsService.resolveMediaUrl(url);
  const shots = (await verified(pickYearMoments(news, COUNT + 8, resolve), MIN)).slice(0, COUNT);
  if (shots.length < MIN) return null;

  return (
    <section className="reports-year-moments" aria-labelledby="year-moments-title">
      <div className="reports-wrap">
        <h2 id="year-moments-title">
          {year} год{" "}
          <span className="reports-mark">в кадрах</span>
        </h2>
        <p className="reports-year-lead">
          Кадры из новостей приюта за <strong>{year} год</strong>. Нажмите на фотографию, чтобы открыть заметку.
        </p>
      </div>

      <ul className="reports-year-moments-grid">
        {shots.map((shot, index) => (
          <li key={shot.src} data-span={SPANS[index]} style={{ "--i": index } as React.CSSProperties}>
            <Link href={shot.href} className="reports-moment" aria-label={shot.title + ", " + when.format(new Date(shot.date))}>
              <ResilientImage
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 700px) 50vw, (max-width: 1100px) 25vw, 17vw"
              />
              <span className="reports-moment-caption">
                <b>{shot.title}</b>
                <small>{when.format(new Date(shot.date))}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
