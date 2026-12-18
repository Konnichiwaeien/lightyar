import type { WalkHome } from "@/lib/reports/year-report";
import { ResilientImage } from "@/components/ui/resilient-image";
import { plural } from "@/lib/reports/shelter-scales";

export function HomeRoute({ walks, year, total = walks.length }: { walks: WalkHome[]; year?: number; total?: number }) {
  if (!walks.length) return null;
  const stops = [
    { ...walks[0], note: walks.length > 1 ? "Быстрее всех" : "До переезда" },
    ...(walks.length > 2 ? [{ ...walks[Math.floor(walks.length / 2)], note: walks.length % 2 ? "Медианный срок" : "Один из двух средних сроков" }] : []),
    ...(walks.length > 1 ? [{ ...walks[walks.length - 1], note: "Дольше всех" }] : []),
  ];
  return (
    <section className="route-home" aria-labelledby="walk-title">
      <div className="reports-wrap">
        <h2 id="walk-title">Дорога <span className="reports-mark">домой</span></h2>
        <p>{year
          ? `Сколько дней ждали семью те, кто поступил в приют в ${year} году. Здесь учитываем и тех, кто переехал позже.`
          : "Сколько дней прошло от поступления в приют до переезда в семью."}</p>
        <div className="route-map">
          <div className="route-start" aria-hidden="true" />
          <ol>
            {stops.map((stop, index) => (
              <li key={index} style={{ "--start": `${8 + index * 12}%`, "--end": `${25 + index * 12}%` } as React.CSSProperties}>
                <span className="route-path" aria-hidden="true" />
                <div className="route-stop">
                  {stop.cover && <div className="route-photo">
                    <ResilientImage src={stop.cover} alt="" width={300} height={300} loading="eager" sizes="180px" />
                  </div>}
                  <span>{stop.note}</span>
                  <strong>{stop.name}</strong>
                  <b>{stop.days} {plural(stop.days, "день", "дня", "дней")}</b>
                </div>
              </li>
            ))}
          </ol>
          <div className="route-finish" aria-hidden="true"><i /></div>
        </div>
        <p className="route-result"><strong>{total}</strong> {plural(total, "питомец", "питомца", "питомцев")} уже дома</p>
        {walks.length < total && <p className="route-sample">Даты поступления и переезда есть у {walks.length} из {total} питомцев. Сроки рассчитаны по этим карточкам.</p>}
      </div>
    </section>
  );
}
