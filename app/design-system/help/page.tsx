import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/menu-overlay";
import { HelpAction } from "@/components/icons/help-action";
import "./help.css";

export const metadata = { title: "Кнопка «Помочь»", robots: { index: false, follow: false } };

export default function HelpPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <div className="help-study">
    <SiteHeader />
    <main id="main-content">
      <h1>Кнопка <em>«Помочь»</em></h1>
      <p>В шапке сейчас «Рыжий». Наведите курсор на кнопки или перейдите к ним клавишей Tab, чтобы сравнить движение.</p>
      <div className="help-pair">
        <figure>
          <Link href="/#donate" className="site-help"><HelpAction /></Link>
          <figcaption>Рыжий</figcaption>
        </figure>
        <figure>
          <Link href="/#donate" className="site-help"><HelpAction design="ink" /></Link>
          <figcaption>Росчерк</figcaption>
        </figure>
      </div>
      <div className="help-links">
        <Link href="/design-system/brand#illustrations">Сцены для подвала</Link>
        <Link href="/design-system/icons">Все иконки</Link>
      </div>
    </main>
  </div>;
}
