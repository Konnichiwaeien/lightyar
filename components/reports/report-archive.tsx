import Image from "next/image";
import { ArrowUpRightIcon as ArrowUpRight } from "@/components/icons/ui";
import type { AnnualReport } from "@/lib/reports/normalize-report";
import { formatQualifiedValue } from "@/lib/reports/report-domain";

const money = (value: number) =>
  `${new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)} ₽`;

// Публикации и годы без отчётов идут в одной хронологии.
export function ReportArchive({
  reports,
  pendingYears = [],
}: {
  reports: AnnualReport[];
  pendingYears?: number[];
}) {
  const currentYear = new Date().getFullYear();

  const editions = [
    ...reports.map((report) => ({ year: report.year, report })),
    ...pendingYears.filter((year) => !reports.some((report) => report.year === year)).map((year) => ({ year, report: undefined })),
  ].sort((left, right) => left.year - right.year);

  return (
    <section className="reports-archive" id="arhiv">
      <div className="reports-wrap">
        <h2>Отчёты <span className="reports-mark">по годам</span></h2>
        <ol aria-label="Архив годовых отчётов">
          {editions.map(({ year, report }) => {
            if (!report) {
              return (
                <li key={year}>
                  <div className="archive-pending">
                    <h3>{year}</h3>
                    <p>{year >= currentYear ? "Год ещё идёт" : "Отчёт готовится"}</p>
                  </div>
                </li>
              );
            }

            const rescued = report.outcomes.find((outcome) => outcome.kind === "rescued");
            const finance = report.financialSummary;
            const hasDetails = rescued || finance?.income !== undefined || finance?.closingBalance !== undefined
              || report.fundingNote || report.teamNote || report.documents.length > 0;
            return (
              <li key={report.documentId}>
                <article className="archive-edition">
                  <div className="archive-info">
                    <h3>
                      <span className="archive-date">{year}</span>
                      {year === 2024 && report.title === "Год, в котором фонд только начался" ? "Начало работы фонда" : report.title}
                    </h3>
                    <p>{year === 2024 && report.summary.startsWith("Организация начала работу в октябре 2024 года.") ? "В октябре мы начали работу. В первом отчёте собрали итоги до 31 декабря 2024 года." : report.summary}</p>
                    <a className="reports-year-cta" href={`/reports/${year}`}>
                      Открыть отчёт за {year} год
                      <span className="reports-year-cta-ico" aria-hidden="true">
                        <ArrowUpRight className="reports-pic" />
                      </span>
                    </a>
                    {hasDetails && <details className="archive-source">
                      <summary>Что в отчёте</summary>
                      {rescued && <p>Под опекой — {formatQualifiedValue(rescued.value, rescued.qualifier)}.</p>}
                      {finance?.income !== undefined && <p>Поступило за год — {money(finance.income)}.</p>}
                      {finance?.closingBalance !== undefined && <p>Остаток на конец года — {money(finance.closingBalance)}.</p>}
                      {report.fundingNote && <p>{report.fundingNote.text}</p>}
                      {report.teamNote && <p>{report.teamNote.text}</p>}
                      {report.documents.length > 0 && <p><a href={`/reports/${year}#dokumenty`}>Документы ({report.documents.length})</a></p>}
                    </details>}
                  </div>
                  {report.coverImage ? (
                    <Image src={report.coverImage} alt={`Обложка отчёта за ${year} год`}
                      width={900} height={620} sizes="(max-width: 900px) 100vw, 50vw" />
                  ) : year === 2024 && (
                    <div className="archive-photo">
                      <Image src="/reports/studio/shelter-walk.webp" alt="Волонтёры и собаки «Светлого» на прогулке" width={2500} height={1440} unoptimized />
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
