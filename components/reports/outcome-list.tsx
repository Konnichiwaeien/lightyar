import type { ReactNode } from "react";
import { Spread } from "./spread";
import type { ReportCustomMetric, ReportOutcome } from "@/lib/reports/normalize-report";
import { formatQualifiedValue } from "@/lib/reports/report-domain";

const OUTCOME_LABEL: Record<ReportOutcome["kind"], string> = {
  dogsInCare: "собак под опекой",
  catsInCare: "кошек под опекой",
  rescued: "животных попали под опеку фонда",
  treated: "получили ветеринарную помощь",
  adopted: "нашли постоянный дом",
  volunteers: "учредителей и волонтёров в команде",
};

export function OutcomeList({
  outcomes,
  customMetrics,
  heading,
  face,
}: {
  outcomes: ReportOutcome[];
  customMetrics: ReportCustomMetric[];
  heading: ReactNode;
  face?: { src: string; name: string };
}) {
  if (outcomes.length === 0 && customMetrics.length === 0) return null;

  const tiles = [
    ...outcomes.map((outcome) => ({
      key: `${outcome.kind}-${outcome.order}`,
      value: formatQualifiedValue(outcome.value, outcome.qualifier),
      label: outcome.note && outcome.note.length <= 46 ? outcome.note : OUTCOME_LABEL[outcome.kind],
      zero: outcome.value === 0,
    })),
    ...customMetrics.map((metric) => ({
      key: `${metric.label}-${metric.order}`,
      value: `${formatQualifiedValue(metric.value, metric.qualifier)}${metric.unit ? ` ${metric.unit}` : ""}`,
      label: metric.note && metric.note.length <= 46 ? metric.note : metric.label,
      zero: metric.value === 0,
    })),
  ];

  return (
    <section className="logbook reports-outcomes" aria-label="Показатели года">
      <div className="reports-wrap">
        <h2>{heading}</h2>
        <Spread name={face?.name} photo={face?.src} note={face ? "Под опекой фонда с этого года" : "Итоги года"} rows={tiles} />
      </div>
    </section>
  );
}
