import type { ReactNode } from "react";
import { ArrowDownIcon as ArrowDown } from "@/components/icons/ui";
import Image from "next/image";
import { plural } from "@/lib/reports/shelter-scales";

function Gate({ count, home, waiting, children }: { count: number; home: number; waiting: number; children: ReactNode }) {
  return (
    <section className="yard" aria-labelledby="highlights-title">
      <div className="yard-stage">
        <div className="reports-wrap yard-wrap">
          <div className="yard-copy">{children}</div>
          <div className="yard-set" aria-hidden="true">
            <i className="yard-land" />
            <i className="yard-rays" />
            <i className="yard-tree" />
            <i className="yard-breeze" />
            <i className="yard-house" />
            <i className="yard-rail" />
            <div className="yard-plaque">
              {[[count, "в картотеке"], [waiting, "в приюте"], [home, "уже дома"]].map(([value,label]) =>
                <span key={label} className="yard-reading"><b data-digits={String(value).length}>{value}</b><small>{label}</small></span>
              )}
              <Image className="yard-guide" src="/reports/studio/kapral-paws.webp" alt="" width={1254} height={1254} unoptimized />
            </div>
            <i className="yard-flowers" />
            <i className="yard-leaves" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShelterHighlights({ total, home, waiting }: { total: number; home: number; waiting: number }) {
  if (!total) return null;
  return (
    <Gate count={total} waiting={waiting} home={home}>
      <h2 id="highlights-title">Все наши <span className="reports-mark">подопечные</span></h2>
      <p>В картотеке приюта <strong>{total} {plural(total, "питомец", "питомца", "питомцев")}</strong>. Здесь можно узнать историю каждого, даже если он уже нашёл семью.</p>
      <div className="yard-split">
        <div className="yard-meter" aria-hidden="true">
          <span style={{ flex: waiting }} />
          <span style={{ flex: home }} />
        </div>
        <dl>
          <div><dt>в приюте</dt><dd>{waiting}</dd></div>
          <div><dt>уже дома</dt><dd>{home}</dd></div>
        </dl>
      </div>
      <a className="reports-year-cta" href="#podopechnye">
        Познакомиться со всеми
        <span className="reports-year-cta-ico" aria-hidden="true"><ArrowDown className="reports-pic" /></span>
      </a>
    </Gate>
  );
}
