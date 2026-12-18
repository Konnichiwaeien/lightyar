import Image from "next/image";
import type { PetStats } from "@/lib/reports/pet-stats";
import type { CensusPet } from "@/lib/api/services/pet-stats";

import { ArrowUpRightIcon as ArrowUpRight } from "@/components/icons/ui";
import { plural } from "@/lib/reports/shelter-scales";

const portraits = [
  ["Сильвия", "/pets/cutout-silviya-hd.webp"],
  ["Серкан", "/pets/cutout-serkan.webp"],
  ["Тиша", "/reports/pets/tisha.webp"],
] as const;

export function IntakeTreemap({ stats, pets, publishedYears }: { stats: PetStats; pets: CensusPet[]; publishedYears: number[] }) {
  const years = stats.years.filter(slice => slice.intake > 0);
  if (!years.length) return null;
  const columns = years.map(slice => `${slice.intake}fr`).join(" ");

  return (
    <div className="intake-years">
      <ol className="intake-line">
        {years.map(slice => {
          const group = pets.filter(pet => pet.intakeYear === slice.year);
          const portrait = portraits.find(([name]) => group.some(pet => pet.name === name));
          const photo = group.find(pet => pet.cover);
          const available = publishedYears.includes(slice.year);
          const Entry = available ? "a" : "div";
          return (
            <li key={slice.year}>
              <Entry href={available ? `/reports/${slice.year}` : undefined}>
                <span className="intake-portrait">
                  {portrait ? <Image src={portrait[1]} alt={portrait[0]} fill unoptimized />
                    : photo && <Image className="intake-fallback" src={photo.cover!} alt={photo.name} fill sizes="30vw" />}
                </span>
                <span className="intake-data">
                  <span>{slice.year} год{available && <ArrowUpRight aria-label="Открыть отчёт" size={18} />}</span>
                  <b>{slice.intake}</b>
                  <small>{plural(slice.intake,"питомец","питомца","питомцев")}</small>
                </span>
              </Entry>
            </li>
          );
        })}
      </ol>
      <div className="reports-treemap" aria-hidden="true" style={{ gridTemplateColumns: columns }}>
        {years.map(slice => <i key={slice.year} />)}
      </div>
    </div>
  );
}
