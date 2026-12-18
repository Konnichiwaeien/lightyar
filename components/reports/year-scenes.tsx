import Image from "next/image";
import { ResilientImage } from "@/components/ui/resilient-image";
import { plural } from "@/lib/reports/shelter-scales";
import type { YearReport } from "@/lib/reports/year-report";

export function YearWalkHome({ data }: { data: YearReport }) {
  const walks = data.homeWalks;
  if (!walks.length) return null;
  return (
    <section className="annual-homes" aria-labelledby="walk-title">
      <div className="reports-wrap">
        <h2 id="walk-title">Уехали <span className="reports-mark">домой</span></h2>
        <p>Сколько дней ждали семью питомцы, которых мы приняли в {data.year} году. Учитываем и тех, кто переехал позже.</p>
        <ol>
          {walks.map((walk, i) => (
            <li key={i} style={{ "--index": i % 4 } as React.CSSProperties}>
              {walk.cover && <div className="home-window"><ResilientImage src={walk.cover} alt="" width={380} height={380} sizes="(max-width: 700px) 42vw, 260px" /></div>}
              <strong>{walk.name}</strong>
              <span>{walk.days} {plural(walk.days, "день", "дня", "дней")}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function YearHealth({ data }: { data: YearReport }) {
  const { sterilized, notSterilized } = data.composition;
  const total = sterilized + notSterilized;
  if (total === 0) return null;
  const share = Math.round((sterilized / total) * 100);

  return (
    <section className="reports-health" aria-labelledby="health-title">
      <div className="reports-wrap reports-health-stage">
        <div className="reports-health-copy">
          <h2 id="health-title">
            Лечение и <span className="reports-mark">стерилизация</span>
          </h2>
          <p>Учитываем подопечных, которые оставались в приюте на конец {data.year} года. В расчёт вошли только карточки с данными о стерилизации.</p>
          <div className="reports-health-summary">
            <div className="reports-health-ring" style={{ "--share": `${(sterilized / total) * 100}%` } as React.CSSProperties} aria-hidden="true">
              <b>{share}%</b>
            </div>
            <p><b>{sterilized} из {total}</b>карточек с отметкой о стерилизации. Её могли добавить позже.</p>
          </div>
        </div>
        <Image className="reports-clinic" unoptimized src="/reports/studio/taya-scene.webp" width={1774} height={887} alt="Тая рядом с ветеринарной сумкой" />
      </div>
    </section>
  );
}
