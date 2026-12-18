"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { useEffect, useRef, useState } from "react";
import { iconSizes } from "@/components/icons/base";
import { IconButton, playIcon } from "@/components/icons/icon-button";
import { ChevronLeftIcon, ChevronRightIcon, CheckIcon, CloseIcon, CopyIcon, PlayIcon, SearchIcon, ArrowUpRightIcon } from "@/components/icons/ui";
import { collection, type Entry } from "./collection";
import "./catalog.css";

const sources = [
  ["all", "Все"], ["brand", "Светлый"], ["ui", "Lucide"],
] as const;
const papers = ["Кремовый", "Белый", "Чернильный"] as const;
const initial = collection.find(item => item.name === "PuppyIcon")!;
const counts = sources.map(([source]) => collection.filter(i => source === "all" || i.source === source).length);
const normalize = (value: string) => value.toLowerCase().replaceAll("ё", "е").trim();
const aliases: Record<string, string> = {
  PuppyIcon: "щенок собака пёс", HighFiveIcon: "лапа лапки", PeekKittenIcon: "котёнок кот кошка",
  WagIcon: "пёс собака хвост", CatNapIcon: "кот кошка", SupperIcon: "косточка миска корм",
  PetsIcon: "лапа лапки животные", DonateIcon: "помочь помощь пожертвование сердце ладони",
  ExamIcon: "стетоскоп диагностика", FoundationIcon: "дом сердце", FoodIcon: "миска кость",
  FavoriteIcon: "сердце любимое", PulseIcon: "сердце пульс", CatIcon: "кот кошка", DogIcon: "пёс собака",
};

function Inspector({ item, paper, size, onPaper, onStep, canStep }: {
  onStep: (offset: number) => void; canStep: boolean;
  item: Entry; paper: number; size: number; onPaper: (value: number) => void;
}) {
  const { Icon, label, name, source } = item;
  const [custom, setCustom] = useState<string | null>(null);
  const [copy, setCopy] = useState<"idle" | "ok" | "manual">("idle");
  const sample = useRef<HTMLButtonElement>(null);
  const buttonText = custom ?? (item.group === "Кнопка «Помочь»" ? "Помочь" : label);
  const code = `import { ${name} } from "@/components/icons/${source}";\n\n<${name} size={${size}} />`;
  useEffect(() => {
    if (sample.current) playIcon(sample.current);
  }, [item]);
  useEffect(() => {
    if (copy !== "ok") return;
    const timeout = setTimeout(() => setCopy("idle"), 1600);
    return () => clearTimeout(timeout);
  }, [copy]);

  return <section className="ic-inspector" aria-label="Примерка">
    <div className="ic-stage" data-paper={paper}>
      <div className="ic-swatches" role="group" aria-label="Фон иконок">
        {papers.map((title, index) =>
          <button type="button" key={title} aria-label={title} title={title} aria-pressed={paper === index}
            onClick={() => onPaper(index)}><span data-paper={index} /></button>)}
      </div>
      {canStep && <>
        <button className="ic-step" aria-label="Предыдущая иконка" onClick={() => onStep(-1)}><ChevronLeftIcon size={20} /></button>
        <button className="ic-step ic-next" aria-label="Следующая иконка" onClick={() => onStep(1)}><ChevronRightIcon size={20} /></button>
      </>}
      <button className="ic-sample" ref={sample} data-sv-action="" aria-label="Повторить анимацию"
        onClick={e => playIcon(e.currentTarget)}>
        <Icon size={92} />
        <span><PlayIcon size={17} /></span>
      </button>
    </div>
    <div className="ic-detail">
      <div className="ic-selected" aria-live="polite">
        <h2>{label}</h2><span>{source === "ui" ? "Lucide" : "Светлый"}</span>
      </div>
      <button type="button" className="ic-copy" aria-label="Скопировать JSX с импортом" onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopy("ok");
        } catch { setCopy("manual"); }
      }}>
        <code>{`<${name} size={${size}} />`}</code>
        {copy === "ok" ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
        <span className="sr-only" role="status">{copy === "ok" ? "Скопировано" : ""}</span>
      </button>
      {copy === "manual" && <textarea readOnly value={code} aria-label="Код для копирования" onFocus={e => e.currentTarget.select()} />}
      <div className="ic-caption">
        <label htmlFor="ic-text">Текст кнопки</label>
        <input id="ic-text" value={buttonText} maxLength={24} onChange={e => setCustom(e.target.value)}
          placeholder="Подпись" />
        {custom !== null && <button aria-label="Вернуть подпись" onClick={() => setCustom(null)}><CloseIcon size={15} /></button>}
      </div>
      <div className="ic-examples">
        {(["gold", "outline", "ink", "plain", "round"] as const).map(variant =>
          <IconButton key={variant} variant={variant} icon={<Icon size={size} />} aria-label={buttonText.trim() || label}>
            {variant !== "round" && (buttonText.trim() || label)}
          </IconButton>)}
      </div>
    </div>
  </section>;
}

export function Catalog() {
  const [chosen, setChosen] = useState(initial);
  const [query, setQuery] = useState("");
  const [source, setSource] = useState<typeof sources[number][0]>("all");
  const [size, setSize] = useState<number>(32);
  const [paper, setPaper] = useState(0);
  const [mobile, setMobile] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const media = matchMedia("(max-width: 860px)");
    const sync = () => {
      if (!media.matches) dialog.current?.close();
      setMobile(media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const words = normalize(query).split(/\s+/);
  const groups = new Map<string, Entry[]>();
  for (const item of collection) {
    if (source !== "all" && source !== item.source) continue;
    const text = normalize([item.group, item.name, item.label, item.original, aliases[item.name]].join(" "));
    if (!words.every(word => text.includes(word))) continue;
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group)!.push(item);
  }
  const visible = Array.from(groups.values()).flat();
  const selected = visible.includes(chosen) ? chosen : visible[0] ?? chosen;
  const step = (offset: number) => {
    const start = visible.indexOf(selected);
    setChosen(visible[(start + offset + visible.length) % visible.length]);
  };
  const inspector = <Inspector item={selected} size={size} paper={paper} onPaper={setPaper}
    canStep={visible.length > 1} onStep={step} />;
  return <main className="ic-page" id="main-content">
    <div className="ic-wrap">
      <header className="ic-head">
        <BrandLogo />
        <span>Дизайн-система</span>
        <Link href="/design-system/help">Кнопка «Помочь» <ArrowUpRightIcon size={16}/></Link>
      </header>
      <div className="ic-title">
        <h1>Каталог <em>иконок</em></h1>
        <p>Выберите иконку, чтобы примерить её на кнопках.<br /> Наведите курсор или нажмите для повтора анимации.</p>
      </div>
      <div className="ic-layout">
        <div className="ic-list">
          <div className="ic-controls">
            <div className="ic-search">
              <SearchIcon size={20} />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Найти по названию или смыслу" aria-label="Поиск иконок" />
              {query && <button aria-label="Очистить поиск" onClick={() => setQuery("")}><CloseIcon size={20} /></button>}
            </div>
            <div className="ic-toolbar">
              <div className="ic-sources" role="group" aria-label="Коллекция">
                {sources.map(([id, title], index) =>
                  <button key={id} onClick={() => setSource(id)} aria-pressed={source === id}>{title} <span>{counts[index]}</span></button>)}
              </div>
              <div className="ic-sizes" role="group" aria-label="Размер в пикселях">
                {iconSizes.map(n => <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>{n}</button>)}
                <span>px</span>
              </div>
            </div>
          </div>
          <div className="ic-mobile">
            <button onClick={() => {
              dialog.current?.showModal();
              const sample = dialog.current?.querySelector<HTMLElement>(".ic-sample");
              if (sample) playIcon(sample);
            }} aria-haspopup="dialog">
              <selected.Icon size={size} /><strong>{selected.label}</strong><span>На кнопках</span><ArrowUpRightIcon size={17} />
            </button>
          </div>
          <div className="ic-groups" data-paper={paper}>
            {[...groups].map(([group, entries]) => <section key={group}>
              <h2>{group}</h2>
              <div className="ic-grid">
                {entries.map(item =>
                  <button key={item.source+item.name} data-sv-action="" title={item.name} aria-pressed={selected === item}
                    onClick={e => { setChosen(item); playIcon(e.currentTarget);
                      if (selected === item) {
                        const sample = document.querySelector<HTMLElement>(".ic-sample");
                        if (sample) playIcon(sample);
                      }
                    }}>
                    <item.Icon size={size} />
                    <span>{item.label}</span>
                  </button>)}
              </div>
            </section>)}
            {!groups.size && <div className="ic-empty" role="status">
              <p>Иконок по этому запросу нет</p>
              <button onClick={() => {setQuery(""); setSource("all");}}>Показать все</button>
            </div>}
          </div>
        </div>
        {mobile ? <dialog ref={dialog} onKeyDown={event => {
          if (event.target instanceof HTMLInputElement || !visible.length) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }} data-lenis-prevent="" aria-label="Варианты кнопок"
          onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
          <button className="ic-close" aria-label="Закрыть" onClick={() => dialog.current?.close()}><CloseIcon size={21}/></button>
          {inspector}
        </dialog> : <aside>{inspector}</aside>}
      </div>
    </div>
  </main>;
}
