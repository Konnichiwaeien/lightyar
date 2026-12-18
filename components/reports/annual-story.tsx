import type { CSSProperties } from "react";
import Image from "next/image";
import type { YearReport } from "@/lib/reports/year-report";
import type { FinancialSummary } from "@/lib/reports/normalize-report";
import { plural } from "@/lib/reports/shelter-scales";

const monthName = new Intl.DateTimeFormat("ru-RU", { month: "long", timeZone: "UTC" });
const rubles = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pets = (n: number) => plural(n, "питомец", "питомца", "питомцев");

export function YearHighlights({ data, finance }: { data: YearReport; finance?: FinancialSummary }) {
  const n = data.arrived.length;
  if (!n && !data.inCare.length && finance?.income === undefined) return null;
  const months = data.months.filter(m => m.intake).map(m => ({
    ...m, name: monthName.format(Date.UTC(data.year, m.month)),
  }));
  const turns = Math.max(0, months.length - 1);
  // Даты в тексте доступны и при быстром переходе по якорю, и без анимации.
  return (
    <section className="annual-calendar" aria-labelledby="highlights-title"
      style={{ "--duration": Math.min(290, 100 + turns * 38) + "svh" } as CSSProperties}>
      <div className="annual-stage">
        <div className="reports-wrap annual-layout">
          <div className="annual-summary">
            <h2 id="highlights-title">Кого мы <span className="reports-mark">приняли</span></h2>
            <p>За {data.year} год в «Светлый» {n % 10 === 1 && n % 100 !== 11 ? "поступил" : "поступило"} <strong>{n} {pets(n)}</strong>.</p>
            {months.length > 0 && <ul className="annual-index">
              {months.map(m => <li key={m.month}>{m.name} <b>{m.intake}</b></li>)}
            </ul>}
            <dl>
              <div><dt>под опекой на 31 декабря</dt><dd>{data.inCare.length}</dd></div>
              {data.photos > 0 && <div><dt>фотографий в карточках</dt><dd>{data.photos}</dd></div>}
            </dl>
            {data.arrived.some(p => p.cover || p.photo) && <a href="#arrivals-title">Познакомиться с питомцами ↓</a>}
          </div>
          <div className="calendar-set" aria-hidden="true">
            <i className="calendar-tree" />
            <Image className="calendar-dog" src="/reports/pets/gerda.webp" alt="" width={1200} height={1533} unoptimized />
            <div className="tear-off">
              {(months.length ? months : [{ name: String(data.year), month: -1, intake: n }]).map((m, i) => {
                const span = 36 / Math.max(1, turns);
                const start = 32 + (i + .23) * span;
                return <div key={m.month} className="calendar-leaf" style={{
                  zIndex: months.length - i, "--start": start + "%", "--end": start + span * .53 + "%",
                } as CSSProperties}>
                  <span>{m.name}</span>
                  <b>{m.intake}</b>
                  <small>{pets(m.intake)}</small>
                </div>;
              })}
            </div>
            <i className="calendar-leaves" /><i className="calendar-bush" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AnnualMail({ year, finance }: { year: number; finance?: FinancialSummary }) {
  if (finance?.income === undefined) return null;
  return (
    <section className="annual-mail" aria-labelledby="mail-title">
      <div className="annual-stage">
        <div className="reports-wrap annual-layout">
          <div className="annual-summary">
            <h2 id="mail-title">Ваша <span className="reports-mark">помощь</span></h2>
            <p>За {year} год в фонд поступило</p>
            <strong className="mail-amount">{rubles.format(finance.income)} ₽</strong>
            <dl>
              {finance.targetExpenses !== undefined && <div><dt>Целевые расходы</dt><dd>{rubles.format(finance.targetExpenses)} ₽</dd></div>}
              {finance.closingBalance !== undefined && <div><dt>Остаток на 31 декабря</dt><dd>{rubles.format(finance.closingBalance)} ₽</dd></div>}
            </dl>
          </div>
          <div className="mail-set" aria-hidden="true">
            <i className="mail-fence" /><i className="mail-bush" />
            <Image className="mail-box" src="/reports/studio/postbox.webp" width={452} height={656} alt="" unoptimized />
            <svg className="mail-trail" viewBox="0 0 400 180" fill="none">
              <path d="M398 68C344 18 287 38 288 72C289 117 348 86 319 54C283 14 169 105 145 171" stroke="#996326" strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round" />
            </svg>
            <div className="mail-slot"><i /><i /><i /></div>
            <Image className="mail-dog" src="/news/hero-rescued-dog.webp" alt="" width={762} height={1157} unoptimized />
            <i className="mail-leaves" />
          </div>
        </div>
      </div>
    </section>
  );
}
