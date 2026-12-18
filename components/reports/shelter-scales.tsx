import Link from "next/link";
import { ResilientImage } from "@/components/ui/resilient-image";
import type { CensusPet } from "@/lib/api/services/pet-stats";
import { buildAgeGroups, buildWaitStats, plural } from "@/lib/reports/shelter-scales";

export function ShelterScales({ pets }: { pets: CensusPet[] }) {
  const residents = pets.filter(pet => pet.status === "shelter");
  if (!residents.length) return null;
  const ages = buildAgeGroups(residents);
  const known = ages.reduce((sum, group) => sum + group.count, 0);
  const { waiting, overYear, longest } = buildWaitStats(pets);
  const pet = longest && residents.find(p => p.name === longest.name && p.cover === longest.cover);
  const portrait = pet?.cover || pet?.photo;

  return (
    <section className="reports-scales" aria-labelledby="scales-title">
      <div className="reports-wrap wait-story">
        <div>
          <h2 id="scales-title">В ожидании <span className="reports-mark">семьи</span></h2>
          {waiting > 0 && <p className="wait-lead"><strong>{overYear} из {waiting}</strong> питомцев с известной датой поступления ждут дом дольше года.</p>}
          {known > 0 && <div className="wait-ages">
            <h3>Возраст питомцев</h3>
            <p>Дата рождения есть у {known} из {residents.length} подопечных приюта.</p>
            <ul>{ages.map(group => <li key={group.key}>
              <b>{group.count}</b> {group.label}
            </li>)}</ul>
          </div>}
          {pet && <Link href={`/pets/${pet.slug || pet.documentId}`}>Открыть анкету ↗</Link>}
        </div>
        {longest && <figure className="wait-portrait">
          {portrait && <ResilientImage src={portrait} width={760} height={680} alt={longest.name} sizes="(max-width: 760px) 94vw, 630px" />}
          <figcaption>
            <span>Дольше всех в приюте</span>
            <strong>{longest.name}</strong>
            <b>{longest.days} {plural(longest.days, "день", "дня", "дней")}</b>
          </figcaption>
        </figure>}
      </div>
    </section>
  );
}
