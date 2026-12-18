import type { YearReport } from "@/lib/reports/year-report";
import { ResilientImage } from "@/components/ui/resilient-image";
import { plural } from "@/lib/reports/shelter-scales";
import { ReportCharts } from "./report-charts";

/** Состав на конец года и поступления за каждый месяц по данным анкет. */
export function YearBreakdown({ data }: { data: YearReport }) {
  if (data.inCare.length < 3) return null;

  return (
    <section className="reports-charts" aria-labelledby="breakdown-title">
      <div className="reports-wrap">
        <h2 id="breakdown-title">
          Под опекой <span className="reports-mark">в конце года</span>
        </h2>
        <p className="reports-breakdown-lead">
          Включены карточки питомцев, которые оставались в приюте <strong>31 декабря {data.year} года</strong>.
        </p>
        <ReportCharts composition={data.composition} monthly={data.monthlyIntake} pets={data.inCare} year={data.year} />
      </div>
    </section>
  );
}

export function YearAges({ data }: { data: YearReport }) {
  const known = data.inCare.flatMap(pet => pet.age === undefined ? [] : [{ ...pet, age: pet.age }]);
  if (!known.length) return null;
  const portraits = known.length <= 4 && known.every(pet => pet.photo || pet.cover);
  return (
    <section className="reports-year-ages" aria-labelledby="ages-title">
      <div className="reports-wrap">
        <h2 id="ages-title">Сколько им <span className="reports-mark">было лет</span></h2>
        <p className="reports-breakdown-lead">
          Возраст на 31 декабря {data.year} года. Дата рождения есть у <strong>{known.length} из {data.inCare.length}</strong> подопечных.
        </p>
        <figure className="birthday">
          <ol>
            {portraits ? known.map(pet =>
              <li key={pet.documentId}>
                <ResilientImage src={(pet.photo || pet.cover)!} alt="" width={300} height={300} sizes="210px" />
                <b>{pet.name}</b>
                <span>{pet.age ? pet.age + " " + plural(pet.age,"год","года","лет") : "до года"}</span>
              </li>
            ) : data.ages.map(group => <li key={group.key}>
              <b>{group.count}</b><span>{group.label}</span>
            </li>)}
          </ol>
        </figure>
      </div>
    </section>
  );
}
