import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { InnerHeader } from "@/components/layout/inner-header";
import { DocumentStack } from "@/components/reports/document-stack";
import { FinancialFlow } from "@/components/reports/financial-flow";
import { CareDynamics } from "@/components/reports/care-dynamics";
import { CuriousStats } from "@/components/reports/curious-stats";
import { DonationTill } from "@/components/reports/donation-till";
import { IntakeTreemap } from "@/components/reports/intake-treemap";
import { MomentsGallery } from "@/components/reports/moments-gallery";
import { PetCensus } from "@/components/reports/pet-census";
import { ReportArchive } from "@/components/reports/report-archive";
import { ReportCharts } from "@/components/reports/report-charts";
import { ShelterScales } from "@/components/reports/shelter-scales";
import { buildQuarters } from "@/lib/reports/care-dynamics";
import { buildComposition, buildMonthlyIntake } from "@/lib/reports/shelter-scales";
import { ReportEmptyState } from "@/components/reports/report-empty-state";
import { ReportReveal } from "@/components/reports/report-reveal";
import { HomeRoute } from "@/components/reports/home-route";
import { ShelterHighlights } from "@/components/reports/year-highlights";
import { ReportsHero } from "@/components/reports/reports-hero";
import { newsService } from "@/lib/api/services/news";
import { petStatsService } from "@/lib/api/services/pet-stats";
import { reportsService } from "@/lib/api/services/reports";
import { publishedFinance } from "@/lib/reports/published-finance";
import "@/components/reports/reports.css";
import "@/components/reports/report-paper.css";
import "@/components/reports/story.css";
import "@/components/reports/season.css";
import "@/components/reports/chapters.css";

export const metadata: Metadata = {
  ...pageMetadata("Отчётность", "Итоги работы АНБО «Светлый» — подопечные, движение средств и годовые отчёты с исходными документами.", "/reports"),
  title: "Отчётность",
  description:
    "Итоги работы АНБО «Светлый» — подопечные, движение средств и годовые отчёты с исходными документами.",
  alternates: { canonical: "/reports" },
};

export default async function ReportsPage() {
  // Новости нужны только фотогалерее: если они не пришли, страница
  // живёт без неё, а не падает целиком.
  const [reports, stats, censusPets, news] = await Promise.all([
    reportsService.getReports(),
    petStatsService.getPetStats(),
    petStatsService.getCensusPets(),
    newsService.getNews({ limit: 60 }).then((response) => response.data).catch(() => []),
  ]);

  const publishedYears = new Set(reports.map((report) => report.year));
  const pendingYears = stats.years
    .map((slice) => slice.year)
    .filter((year) => !publishedYears.has(year))
    .sort((left, right) => right - left);

  // Клиентским компонентам уходит только то, что они читают: полный список
  // с галереями и весом сериализовался бы в разметку целиком.
  const adopted = censusPets.filter((pet) => pet.status === "home");
  const walks = adopted.flatMap(({ name, cover, intakeDate, adoptedAt }) => {
    if (!intakeDate || !adoptedAt) return [];
    const days = Math.round((Date.parse(adoptedAt) - Date.parse(intakeDate)) / 86_400_000);
    return days >= 0 ? [{ name, cover, days }] : [];
  }).sort((a, b) => a.days - b.days);
  const censusLite = censusPets.map(({ documentId, name, slug, photo, status, type, intakeYear, inTreatment }) => ({
    documentId,
    name,
    slug,
    photo,
    status,
    type,
    intakeYear,
    inTreatment,
  }));
  const quarters = buildQuarters(censusPets);
  const dynamicsCovers = censusPets.flatMap((pet) => (pet.cover ? [pet.cover] : [])).slice(0, 2);

  const published = publishedFinance(reports);
  const allDocuments = reports.flatMap((report) => report.documents);

  if (reports.length === 0 && stats.total === 0) {
    return (
      <div className="surface reports-page">
        <InnerHeader />
        <main id="main-content">
          <ReportEmptyState unavailable />
        </main>
      </div>
    );
  }

  return (
    <div className="surface reports-page">
      <InnerHeader />
      <main id="main-content">
        <ReportsHero hasDocuments={allDocuments.length > 0} />
        <ShelterHighlights total={censusPets.length} home={adopted.length}
          waiting={censusPets.filter((pet) => pet.status === "shelter").length} />

        <section className="reports-total" id="itogi">
          <div className="reports-wrap">
            <h2>Под опекой <span className="reports-mark">приюта</span></h2>
            <p>Сколько питомцев мы приняли за каждый год. Учитываем только тех, у кого в карточке есть дата поступления.</p>
          </div>
          <ReportReveal>
            <div className="reports-wrap">
              <IntakeTreemap stats={stats} pets={censusPets} publishedYears={reports.map((report) => report.year)} />
            </div>
          </ReportReveal>

        </section>
        <ReportReveal>
          <ShelterScales pets={censusPets} />
        </ReportReveal>

        <ReportReveal>
          <section className="reports-charts">
            <div className="reports-wrap">
              <h2>
                Наши <span className="reports-mark">питомцы</span>
              </h2>
              <ReportCharts composition={buildComposition(censusPets)} monthly={buildMonthlyIntake(censusPets)} pets={censusPets} />
            </div>
          </section>
        </ReportReveal>

        <HomeRoute walks={walks} total={adopted.length} />

        {published && <DonationTill years={published.years} finance={published.totals}
          hasDocuments={reports.some(report => report.year === published.years[0] && report.documents.length > 0)} />}

        <CuriousStats pets={censusPets} />

        <MomentsGallery news={news} />

        <section className="reports-census" id="podopechnye">
          <div className="reports-wrap">
            <div className="reports-section-head">
              <h2>За каждым кружком <span className="reports-mark">чья-то жизнь</span></h2>
              <p>
                Здесь все, кто прошёл через приют. Нажмите вкладку, и нужные кружки загорятся, остальные
                останутся на месте: так видно, какую часть занимает группа.
              </p>
            </div>
            <ReportReveal delay={0.05}>
              <PetCensus pets={censusLite} />
            </ReportReveal>
          </div>
        </section>

        <ReportReveal>
          <CareDynamics quarters={quarters} covers={dynamicsCovers} />
        </ReportReveal>

        <ReportArchive reports={reports} pendingYears={pendingYears} />

        {published && published.totals.income === undefined ? (
          <FinancialFlow
            financialSummary={published.totals}
            heading={<>Движение <span className="reports-mark">средств</span></>}
            note={published.years.length === 1
              ? `Источник — финансовый отчёт фонда за ${published.years[0]} год. Суммы относятся к этому отчётному периоду.`
              : `По опубликованным отчётам за ${published.years.join(", ")} годы. Остаток указан на конец последнего периода.`}
          />
        ) : null}

        <DocumentStack documents={allDocuments} heading={<>Исходные <span className="reports-mark">документы</span></>} />
      </main>
    </div>
  );
}
