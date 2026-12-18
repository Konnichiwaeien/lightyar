import { cache } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { notFound } from "next/navigation";
import { InnerHeader } from "@/components/layout/inner-header";
import { DocumentStack } from "@/components/reports/document-stack";
import { FinancialFlow } from "@/components/reports/financial-flow";
import { OutcomeList } from "@/components/reports/outcome-list";
import { ReportNeighbors } from "@/components/reports/report-neighbors";
import { ReportOpening } from "@/components/reports/report-opening";
import { YearAges, YearBreakdown } from "@/components/reports/year-breakdown";
import { YearArrivals } from "@/components/reports/year-arrivals";
import { YearHealth, YearWalkHome } from "@/components/reports/year-scenes";
import { YearSpending } from "@/components/reports/year-spending";
import { AnnualMail, YearHighlights } from "@/components/reports/annual-story";
import { YearMoments } from "@/components/reports/year-moments";
import { buildYearReport } from "@/lib/reports/year-report";
import { newsService } from "@/lib/api/services/news";
import { petStatsService } from "@/lib/api/services/pet-stats";
import { reportsService } from "@/lib/api/services/reports";
import "@/components/reports/reports.css";
import "@/components/reports/report-paper.css";
import "@/components/reports/story.css";
import "@/components/reports/season.css";
import "@/components/reports/chapters.css";

function parseYear(value: string): number | undefined {
  if (!/^\d{4}$/.test(value)) return undefined;
  const year = Number(value);
  return year >= 2000 && year <= 2100 ? year : undefined;
}

/**
 * Заголовок страницы и сама страница просят один и тот же отчёт. Без памятки
 * это два одинаковых запроса в CMS на каждый показ: React держит результат
 * до конца обработки запроса и второй раз в сеть не ходит.
 */
const loadReport = cache((year: number) => reportsService.getReportByYear(year));

export async function generateMetadata({ params }: PageProps<"/reports/[year]">): Promise<Metadata> {
  const { year: yearParam } = await params;
  const year = parseYear(yearParam);
  if (year === undefined) notFound();
  const report = await loadReport(year);
  if (!report) notFound();
  return pageMetadata(`${report.title}. ${report.year}`, report.summary || `Итоги работы АНБО «Светлый» за ${report.year} год.`, `/reports/${report.year}`);
}

export default async function AnnualReportPage({ params }: PageProps<"/reports/[year]">) {
  const { year: yearParam } = await params;
  const year = parseYear(yearParam);
  if (year === undefined) notFound();

  // Лица подопечных этого года: обложка и первая плитка итогов. Если карточки
  // не пришли, страница живёт без фотографий, а не падает.
  const [report, years, censusPets, news] = await Promise.all([
    loadReport(year),
    reportsService.getReportYears(),
    petStatsService.getCensusPets().catch(() => []),
    newsService.getNews({ limit: 100, year }).then((response) => response.data).catch(() => []),
  ]);
  if (!report) notFound();

  const faces = censusPets
    .filter((pet) => pet.intakeYear === year && pet.cover)
    .map((pet) => ({ src: pet.cover!, name: pet.name }));

  // Все разрезы года считаются один раз, секции берут отсюда готовое.
  const data = buildYearReport(year, censusPets, news);

  const currentIndex = years.indexOf(year);
  const newerYear = currentIndex > 0 ? years[currentIndex - 1] : undefined;
  const olderYear = currentIndex >= 0 ? years[currentIndex + 1] : undefined;
  const firstYear = years.length > 0 ? years[years.length - 1] : undefined;

  return (
    <div className="surface reports-page" data-page="year">
      <InnerHeader />
      <main id="main-content">
        <ReportOpening
          report={report}
          arrivals={data.arrived.length}
          hasHighlights={Boolean(data.arrived.length || data.inCare.length || report.financialSummary?.income !== undefined)}
        />

        <YearHighlights data={data} finance={report.financialSummary} />

        <YearMoments news={data.news} year={report.year} />

        <YearArrivals data={data} />

        <YearWalkHome data={data} />

        <YearHealth data={data} />

        <YearBreakdown data={data} />

        <YearAges data={data} />

        <OutcomeList
          outcomes={report.outcomes}
          customMetrics={report.customMetrics}
          heading={
            <>
              Что произошло <span className="reports-mark">за {report.year} год</span>
            </>
          }
          face={faces[0]}
        />

        <AnnualMail year={report.year} finance={report.financialSummary} />

        <YearSpending year={report.year} finance={report.financialSummary} />

        {report.financialSummary ? (
          <FinancialFlow
            financialSummary={report.financialSummary}
            heading={
              <>
                Движение средств <span className="reports-mark">за {report.year} год</span>
              </>
            }
            note={report.financialSummary.note}
          />
        ) : null}

        <DocumentStack documents={report.documents} heading={
            <>
              Исходные документы <span className="reports-mark">за {report.year} год</span>
            </>
          } />

        <ReportNeighbors olderYear={olderYear} newerYear={newerYear} firstYear={firstYear} />
      </main>
    </div>
  );
}
