import type { AnnualReport, FinancialSummary } from "./normalize-report";

/** Для каждой статьи складываем только полные ряды. Остаток — снимок на последнюю дату. */
export function publishedFinance(reports: Pick<AnnualReport, "year" | "financialSummary">[]) {
  const sources = reports.flatMap(report => report.financialSummary
    ? [{ year: report.year, finance: report.financialSummary }] : []
  ).sort((a,b) => a.year - b.year);
  if (!sources.length) return undefined;
  const sum = (field: Exclude<keyof FinancialSummary, "currency" | "note" | "closingBalance">) => {
    let cents = 0;
    for (const { finance } of sources) {
      const amount = finance[field];
      if (amount === undefined) return undefined;
      cents += Math.round(amount * 100);
    }
    return cents / 100;
  };
  const totals: FinancialSummary = {
    currency: "RUB",
    income: sum("income"),
    targetExpenses: sum("targetExpenses"),
    operatingExpenses: sum("operatingExpenses"),
    bankFees: sum("bankFees"),
    closingBalance: sources.at(-1)?.finance.closingBalance,
  };
  return { years: sources.map(source => source.year), totals };
}
