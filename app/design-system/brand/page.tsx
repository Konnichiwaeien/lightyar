import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/menu-overlay";
import { BrandChoices } from "./choices";
import "./brand.css";

export const metadata = { title: "Надпись «Светлый» и подвал", robots: { index: false, follow: false } };

export default function BrandPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <div className="brand-study">
    <SiteHeader />
    <main id="main-content">
      <BrandChoices />
    </main>
  </div>;
}
