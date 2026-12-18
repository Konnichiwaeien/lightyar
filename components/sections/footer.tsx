"use client";

import "./footer.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRightIcon, CheckIcon, CloseIcon, CopyIcon, DownloadIcon } from "@/components/icons/ui";
import Link from "next/link";
import { ReportsIcon, PapersIcon, RubleIcon } from "@/components/icons/brand";
import { FooterStage } from "./footer-stage";
import { ShdkTerminal } from "@/components/ui/shdk-terminal";
import { type fileStyles, useBrandPreview } from "@/components/ui/brand-preview";
import { BrandLogo } from "@/components/ui/brand-logo";

const DOCUMENTS = [
  { Icon: ReportsIcon, title: "Благотворительная деятельность", name: "Отчёт о благотворительной деятельности за 2024 год", size: "13 КБ", href: "/documents/charity-2024.docx" },
  { Icon: PapersIcon, title: "Отчёт в Минюст", name: "Отчёт в Минюст за 2024 год", size: "23 КБ", href: "/documents/minjust-2024.docx" },
];

const REQUISITES = {
  inn: "7604398926",
  kpp: "760401001",
  ogrn: "1247600009590",
  account: "40703810202910000277",
  bank: "АО \"Альфа-банк\"",
  bik: "044525593",
  corrAccount: "30101810200000000593"
};

// Official VK mark from Simple Icons (simple-icons.org).
const VKIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009.98-.004ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z" />
  </svg>
);

const labels = { docs: "Документы", req: "Реквизиты" };
type Panel = keyof typeof labels;

const rows = [
  ["ИНН", REQUISITES.inn], ["КПП", REQUISITES.kpp],
  ["ОГРН", REQUISITES.ogrn], ["БИК", REQUISITES.bik],
  ["Банк", REQUISITES.bank], ["Р/с", REQUISITES.account],
  ["К/с", REQUISITES.corrAccount],
];

function Mission() {
  return <p>АНБО «Светлый» помогает бездомным и попавшим в беду животным в&nbsp;Ярославле. Даём им временный дом и уход, ищем семью.</p>;
}

function FoundationFiles({ files }: { files: keyof typeof fileStyles }) {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const pages = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const fields = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "ready") return;
    const id = setTimeout(() => setStatus("ready"), 2700);
    return () => clearTimeout(id);
  }, [status]);

  function show(next: Panel | null, trigger?: HTMLButtonElement) {
    if (trigger) opener.current = trigger;
    setStatus("ready");
    setPanel(next);
  }

  useLayoutEffect(() => {
    const target = panel ? pages.current?.querySelector<HTMLButtonElement>(".file-close") : opener.current;
    target?.focus({ preventScroll: true });
  }, [panel]);

  const copy = async () => {
    const text = ["АНБО «Светлый»", ...rows.map(row => row.join(" "))].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      const selection = window.getSelection();
      if (fields.current && selection) selection.selectAllChildren(fields.current);
      setStatus("manual");
    }
  };

  function action(id: Panel) {
    const Icon = id === "docs" ? PapersIcon : RubleIcon;
    return (
      <button type="button" className="file-open" aria-expanded={panel === id}
        aria-controls={"files-" + id} data-sv-action=""
        onClick={event => show(panel === id ? null : id, event.currentTarget)}>
        {files !== "links" && <Icon size={25} />}
        <span>{labels[id]}</span>
        {files !== "links" && <ArrowRightIcon size={18} />}
      </button>
    );
  }

  const downloads = (
    <div className="footer-docs">
      {DOCUMENTS.map(doc => (
        <a key={doc.href} href={doc.href} download data-sv-action=""
          aria-label={`Скачать ${doc.name}, DOCX, ${doc.size}`}>
          <doc.Icon size={24} />
          <span>{doc.title}<small>2024 · DOCX · {doc.size}</small></span>
          <DownloadIcon size={18} />
        </a>
      ))}
    </div>
  );

  return (
    <section className="foundation-files" aria-label="Информация об организации"
      data-open={panel !== null}
      onKeyDown={event => {
        if (panel && event.key === "Escape") {
          event.preventDefault();
          show(null);
        }
      }}>
      <div className="file-actions">
        {files === "links" && <Mission />}
        {files === "list" ? downloads : action("docs")}
        {action("req")}
      </div>
      <div className="file-pages" ref={pages} inert={!panel}>
        <button type="button" className="file-close" onClick={() => show(null)}
          aria-label={panel ? "Закрыть раздел «" + labels[panel] + "»" : "Закрыть"}>
          <CloseIcon size={18} />
        </button>
        {files !== "list" && (
          <div id="files-docs" inert={panel !== "docs"}>
            <strong>Документы</strong>
            {downloads}
          </div>
        )}
        <div id="files-req" inert={panel !== "req"}>
          <div ref={fields}>
            <strong>АНБО «Светлый»</strong>
            <dl>{rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </div>
          <button type="button" className="copy-details" onClick={copy}>
            {status === "copied" ? <CheckIcon size={16}/> : <CopyIcon size={16}/>}
            <span aria-live="polite">{status === "copied" ? "Скопировано" : status === "manual" ? "Скопируйте выделенный текст" : "Скопировать всё"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { footer: artwork, files } = useBrandPreview();
  return (
    <footer className="dl-footer" id="footer" data-art={artwork} data-files={files}>
      <div className="footer-wrap">
        <div className="footer-main">
          <div className="footer-contact">
            <div className="footer-intro">
              <Link href="/" className="footer-brand">
                <BrandLogo />
              </Link>
              {files !== "links" && <Mission />}
            </div>
            <a className="footer-vk" href="https://vk.com/im?sel=-228082117" target="_blank" rel="noopener noreferrer">
              <VKIcon size={20} /> <span>Написать в ВК<small className="sr-only">Ответим, как только сможем.</small></span>
            </a>
          </div>
          <div className="footer-portrait" aria-hidden="true">
            <FooterStage scene={artwork} />
          </div>
          <FoundationFiles key={files} files={files} />
        </div>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} АНБО «Светлый»</span>
          <Link href="/privacy">Политика конфиденциальности</Link>
          <ShdkTerminal />
        </div>
      </div>
    </footer>
  );
}
