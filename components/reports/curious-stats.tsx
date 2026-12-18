import Image from "next/image";
import type { CensusPet } from "@/lib/api/services/pet-stats";
import { buildCuriousStats } from "@/lib/reports/curious-stats";
import { plural } from "@/lib/reports/shelter-scales";
import { FactsStage } from "./facts-stage";

const dayMonth = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "long", timeZone: "Europe/Moscow",
});
const arrival = (date: string) => `${dayMonth.format(new Date(date)).replace(" ", " ")} ${date.slice(0, 4)} года`;
const days = (n: number) => plural(n, "день", "дня", "дней");
const animals = (n: number) => plural(n, "питомец", "питомца", "питомцев");
const shots = (n: number) => plural(n, "снимок", "снимка", "снимков");

export function CuriousStats({ pets }: { pets: CensusPet[] }) {
  if (!pets.length) return null;
  const c = buildCuriousStats(pets);
  const waiting = pets.filter(pet => pet.intakeDate && pet.status !== "home");
  const silviya = waiting.find(pet => pet.slug === "silviya")?.intakeDate;
  const tisha = pets.find(pet => pet.slug === "tisha" && /-(12|01|02)-/.test(pet.intakeDate ?? ""))?.intakeDate;
  const seeking = pets.filter(pet => pet.status !== "home").length;
  const jack = pets.find(pet => pet.slug === "dzhek");
  // Не описываем конкретные фотографии, если их убрали из альбома.
  const hasWalk = ["50eb9889cb", "e1290d707e"].every(id => jack?.gallery?.some(photo => photo.src.includes(id)));
  const scenes = [
    {
      id: "wait",
      value: c.averageWaitDays ?? seeking,
      unit: c.averageWaitDays === undefined ? animals(seeking) : days(c.averageWaitDays),
      title: c.averageWaitDays === undefined ? plural(seeking, "ищет дом", "ищут дом", "ищут дом") : "в среднем живут у нас те, кто ещё ищет дом",
      detail: c.averageWaitDays !== undefined && (
        <>
          {silviya && <>Сильвия ждёт семью с {arrival(silviya)}. </>}
          Если сложить время ожидания {waiting.length} {plural(waiting.length, "питомца", "питомцев", "питомцев")},
          получится <strong>{c.waitingYears} {plural(c.waitingYears, "год", "года", "лет")}</strong>.
        </>
      ),
      art: <>
        <i className="fact-autumn" />
        <i className="fact-box" />
        <Image className="silviya" src="/reports/studio/silviya-mail.webp" alt="" width={1254} height={1254} unoptimized />
        <i className="fact-leaves" />
      </>,
    },
    {
      id: "seasons",
      value: c.winterIntake,
      unit: animals(c.winterIntake),
      title: "попали к нам зимой",
      detail: (
        <>
          Летом — <strong>{c.summerIntake} {plural(c.summerIntake, "питомца", "питомцев", "питомцев")}</strong>.
          {tisha && <> Тишу мы приняли {arrival(tisha)}.</>}
        </>
      ),
      art: <>
        <i className="fact-firs" />
        <span className="snow-pair">
          <Image className="snow-play" src="/reports/studio/shelter-play.webp" alt="" width={1539} height={1022} unoptimized />
        </span>
      </>,
    },
    {
      id: "photos",
      value: c.photos,
      unit: shots(c.photos),
      title: "в альбомах наших питомцев",
      detail: jack?.photoCount ? (
        <>
          У Джека уже <strong>{jack.photoCount} {plural(jack.photoCount, "фотография", "фотографии", "фотографий")}</strong>.
          {hasWalk && <> На одной он бежит по дорожке, на другой валяется в траве.</>}
        </>
      ) : null,
      art: <>
        <i className="fact-flash" />
        <Image className="dzhek" src="/reports/studio/jack-scarf.webp" alt="" width={1180} height={1450} unoptimized />
        {hasWalk && <div className="fact-film">
          <Image src="/reports/studio/jack-run.webp" alt="" width={480} height={480} unoptimized />
          <Image src="/reports/studio/jack-roll.webp" alt="" width={480} height={480} unoptimized />
        </div>}
        <i className="fact-camera" />
      </>,
    },
  ];

  return (
    <FactsStage>
      <h2 id="curious-title">Цифры, которых <span className="reports-mark">нет в отчётах</span></h2>
      <div className="facts-text">
        <div className="facts-reel">
          {scenes.map(scene => (
            <article key={scene.id} className="fact" data-scene={scene.id}>
              <div className="fact-copy">
                <h3><span><b>{scene.value.toLocaleString("ru-RU")}</b> {scene.unit}</span> {scene.title}</h3>
                {scene.detail && <p>{scene.detail}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="facts-landscape" aria-hidden="true">
        <div className="facts-panorama">
          <div className="facts-track">
            {scenes.map(({ id, art }) => (
              <div key={id} className="fact-art" data-art={id}>{art}</div>
            ))}
          </div>
        </div>
      </div>
    </FactsStage>
  );
}
