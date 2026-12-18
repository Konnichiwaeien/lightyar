import Image from "next/image";
import type { FinancialSummary } from "@/lib/reports/normalize-report";

const money = (value: number) =>
  `${new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)} ₽`;

export function YearSpending({ year, finance }: { year: number; finance?: FinancialSummary }) {
  if (!finance) return null;
  const rows = [
    { value: finance.bankFees, label: "комиссия банка" },
    { value: finance.targetExpenses, label: "целевые расходы" },
    { value: finance.operatingExpenses, label: "работа фонда" },
  ].flatMap(({ value, label }) => value === undefined ? [] : [{ value, label }]);
  if (!rows.length) return null;

  return (
    <section className="reports-spending" aria-labelledby="spending-title">
      <div className="reports-wrap reports-spending-stage">
        <div className="reports-spending-copy">
          <h2 id="spending-title">
            Куда ушли <span className="reports-mark">деньги</span>
          </h2>
          <p>Расходы фонда за {year} год по данным отчёта для Минюста.</p>
          <dl className="reports-spending-rows">
            {rows.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="reports-num">{money(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Image className="reports-calculator" src="/reports/studio/costs.webp" width={720} height={480} unoptimized alt="" />
      </div>
    </section>
  );
}
