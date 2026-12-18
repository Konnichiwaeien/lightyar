"use client";

import Link from "next/link";
import { ScenePicker } from "./scene-picker";
import { BrandLogo } from "@/components/ui/brand-logo";
import { fileStyles, inks, lettering, lights, previewBrand, useBrandPreview } from "@/components/ui/brand-preview";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons/ui";

function keys<T extends object>(options: T) {
  return Object.keys(options) as (keyof T)[];
}

export function BrandChoices() {
  const { face, ink, light, files } = useBrandPreview();
  return <>
    <div className="brand-options">
      <h1>Надпись <em>«Светлый»</em></h1>
      <div role="group" aria-label="Цвет надписи" className="brand-toggle">
        {keys(inks).map(color => (
          <button type="button" key={color} data-ink={color} aria-pressed={ink === color} onClick={() => previewBrand({ ink: color })}>
            {inks[color]}
          </button>
        ))}
      </div>
    </div>
    <p>Наведите на подпись, чтобы увидеть движение. Нажмите, чтобы примерить её на сайте в этой вкладке.</p>
    <div className="brand-samples brand-rays" role="group" aria-label="Свет в подписи">
      {keys(lights).map((variant,i) => (
        <button type="button" key={variant} aria-pressed={face === "script" && light === variant}
          onClick={() => previewBrand({ face: "script", light: variant })}>
          <BrandLogo face="script" light={variant} />
          <span className="brand-caption">0{i+1} · {lights[variant]}{face === "script" && light === variant && <CheckIcon size={18}/>}</span>
        </button>
      ))}
    </div>
    <details>
      <summary>Все начертания</summary>
      <div className="brand-samples" role="group" aria-label="Начертание">
        {keys(lettering).map((variant,i) => (
          <button type="button" key={variant} aria-pressed={face === variant} onClick={() => previewBrand({ face: variant })}>
            <BrandLogo face={variant} />
            <span className="brand-caption">0{i+1} · {lettering[variant]}{face === variant && <CheckIcon size={18}/>}</span>
          </button>
        ))}
      </div>
    </details>
    <section id="illustrations" aria-labelledby="sketch-title">
      <div className="brand-options">
        <h2 id="sketch-title">Сцены для подвала</h2>
        <div className="brand-visit">
          <Link href="/pets#footer">На сайте <ArrowUpRightIcon size={16}/></Link>
        </div>
      </div>
      <ScenePicker />
    </section>
    <section id="file-styles" className="brand-options" aria-labelledby="file-title">
      <h2 id="file-title">Документы и реквизиты</h2>
      <div className="brand-toggle" role="group" aria-labelledby="file-title">
        {keys(fileStyles).map(style => (
          <button key={style} type="button" aria-pressed={files === style} onClick={() => previewBrand({ files: style })}>
            {fileStyles[style]}
          </button>
        ))}
      </div>
      <div className="brand-visit">
        <Link href="/pets#footer">На сайте <ArrowUpRightIcon size={16}/></Link>
      </div>
    </section>
  </>;
}
