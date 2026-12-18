"use client";

import { useState } from "react";
import type { Composition } from "@/lib/reports/shelter-scales";

export function PetBreakdown({ data }: { data: Composition }) {
  const [active, setActive] = useState(0);
  const { females, males, unsexed, large, medium, small, total, sterilized, notSterilized } = data;
  const groups = [
    { title: "Пол", values: { "Девочки": females, "Мальчики": males, "Группы и без отметки": unsexed } },
    { title: "Размер", values: { "Крупные": large, "Средние": medium, "Небольшие": small, "Размер не указан": total - large - medium - small } },
    { title: "Стерилизация", values: { "Стерилизованы": sterilized, "Не стерилизованы": notSterilized, "Нет данных": total - sterilized - notSterilized } },
  ];
  const entries = Object.entries(groups[active].values);
  return (
    <div className="population-details">
      <div className="population-options" role="group" aria-label="Что показать">
        {groups.map((group,i) => <button key={group.title} type="button" aria-pressed={i === active}
          onClick={() => setActive(i)}>{group.title}</button>)}
      </div>
      <div key={active} aria-live="polite">
        <div className="population-meter" aria-hidden="true">
          {entries.map(([label,n]) => <i key={label} style={{flex: n}} />)}
        </div>
        <ul>{entries.map(([label,n]) => <li key={label}><b>{n}</b> {label}</li>)}</ul>
      </div>
    </div>
  );
}
