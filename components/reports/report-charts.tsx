import type { Composition } from "@/lib/reports/shelter-scales";
import { plural } from "@/lib/reports/shelter-scales";
import { MONTHS_SHORT } from "@/lib/reports/year-report";
import { ResilientImage } from "@/components/ui/resilient-image";
import { PetBreakdown } from "./pet-breakdown";

type Portrait = { name: string; type: "cat" | "dog"; photo?: string; cover?: string };

export function ReportCharts({ composition, monthly, pets, year }: {
  composition: Composition; monthly: number[]; pets: Portrait[]; year?: number;
}) {
  const { dogs, cats, total } = composition;
  const max = Math.max(...monthly,0);
  const arrivals = monthly.reduce((sum,n) => sum + n,0);
  const portrait = (type: Portrait["type"]) => {
    const group = pets.filter(p => p.type === type && (p.cover || p.photo));
    return group.find(p => p.name === (year ? "Шанель" : "Москвич")) || group[0];
  };
  const portraits = { dog: portrait("dog"), cat: portrait("cat") };
  if (!total) return null;
  return (
    <div className="population">
      <div className="population-main">
        <div className="population-cast" data-pair={!!(portraits.dog && portraits.cat)}>
          {(["dog","cat"] as const).map(type => {
            const pet = portraits[type];
            const n = type === "dog" ? dogs : cats;
            return <figure key={type}>
              {pet && <ResilientImage src={(pet.cover || pet.photo)!} width={460} height={520} sizes="(max-width: 780px) 46vw, 340px" alt={pet.name} />}
              <figcaption><b>{n}</b>{type === "dog" ? plural(n,"собака","собаки","собак") : plural(n,"кошка","кошки","кошек")}</figcaption>
            </figure>;
          })}
        </div>
        <PetBreakdown data={composition} />
      </div>
      {max > 0 && <figure className="intake-season">
        <figcaption>
          <h3>Когда поступали питомцы</h3>
          <p>{year ? `За ${year} год` : "За все годы"} · {arrivals} {plural(arrivals,"карточка","карточки","карточек")} с датой поступления</p>
        </figcaption>
        <ol>{monthly.map((count,i) => <li key={i} data-peak={count === max}>
          <div style={{ "--n": count / max } as React.CSSProperties}><b>{count}</b></div>
          <span>{MONTHS_SHORT[i]}</span>
        </li>)}</ol>
      </figure>}
    </div>
  );
}
