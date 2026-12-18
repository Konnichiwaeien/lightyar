import { plural } from "@/lib/reports/shelter-scales";
import type { AnnualReport } from "@/lib/reports/normalize-report";
import { ArrowDownIcon as ArrowDown, ArrowLeftIcon as ArrowLeft } from "@/components/icons/ui";
import Link from "next/link";
import { ReportScene } from "./reports-hero";

export function ReportOpening({
  report,
  hasHighlights,
  arrivals,
}: {
  report: AnnualReport;
  hasHighlights: boolean;
  arrivals: number;
}) {
  return (
    <ReportScene
      annual
      back={<Link className="reports-back" href="/reports#arhiv"><ArrowLeft size={16} aria-hidden="true" />Все отчёты</Link>}
      links={<>
        {hasHighlights && <a href="#highlights-title">Итоги года<ArrowDown size={17} aria-hidden="true" /></a>}
        {report.documents.length > 0 && <a href="#dokumenty">Документы</a>}
      </>}
    >
      <h1>Отчёт за <em>{report.year} год</em></h1>
      <p>{arrivals ? <>За год под опеку «Светлого» {arrivals % 10 === 1 && arrivals % 100 !== 11 ? "поступил" : "поступило"} {arrivals} {plural(arrivals,"питомец","питомца","питомцев")}.</> : report.title} {report.documents.length > 0 && "В конце отчёта можно скачать документы фонда."}</p>
    </ReportScene>
  );
}
