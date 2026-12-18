import { notFound } from "next/navigation";
import { Catalog } from "./catalog";

export const metadata = {
  title: "Каталог иконок",
  robots: { index: false, follow: false },
};

export default function IconsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Catalog />;
}
