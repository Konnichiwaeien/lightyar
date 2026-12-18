"use client";

import { useState, useEffect, useRef } from "react";
import { previewBrand, useBrandPreview } from "@/components/ui/brand-preview";
import { footers, photoScenes, paperScenes, scenes, type Scene } from "@/components/sections/footer-scenes";
import { FooterStage, sceneEvent, frameEvent, type SceneControl } from "@/components/sections/footer-stage";
import { CheckIcon } from "@/components/icons/ui";

function show(detail: SceneControl) {
  window.dispatchEvent(new CustomEvent(sceneEvent, { detail }));
}

function Layers({ scene }: { scene: Scene }) {
  useEffect(() => () => show({ hidden:[] }), []);
  const [hidden, setHidden] = useState<number[]>([]);
  function toggle(next: number[]) {
    setHidden(next);
    show({ hidden:next });
  }
  return <details className="scene-layers" onToggle={e => { if (!e.currentTarget.open) toggle([]); }}>
    <summary>Слои · {scenes[scene].length}</summary>
    <div>
      {scenes[scene].map((part,i) =>
        <label key={i}>
          <input type="checkbox" checked={!hidden.includes(i)}
            onChange={e => toggle(e.target.checked ? hidden.filter(n => n !== i) : [...hidden, i])} />
          {part.name}
        </label>
      )}
      <button type="button" onClick={() => toggle([])}>Показать все</button>
    </div>
  </details>;
}

export function ScenePicker() {
  const { footer } = useBrandPreview();
  const photo = footer in photoScenes;
  const slider = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const update = (event: Event) => {
      if (slider.current) slider.current.value = String(Math.round((event as CustomEvent<number>).detail * 100));
    };
    window.addEventListener(frameEvent, update);
    return () => window.removeEventListener(frameEvent, update);
  }, []);
  const choose = (scene: Scene) => {
    previewBrand({ footer:scene });
    requestAnimationFrame(() => show({ replay:true }));
  };
  return <>
    <div className="scene-nav">
      <div className="brand-toggle" role="group" aria-label="Стиль сцены">
        <button type="button" aria-pressed={photo} onClick={() => choose("kapral")}>Фото питомцев</button>
        <button type="button" aria-pressed={!photo} onClick={() => choose("hide")}>Из бумаги</button>
      </div>
      <button className="scene-replay" type="button" onClick={() => show({ replay:true })}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v5h5M3 8a7 7 0 1 1 .8 6"/>
        </svg> Повторить
      </button>
    </div>
    <div role="group" aria-labelledby="sketch-title" className="brand-samples brand-footers">
      {(Object.keys(photo ? photoScenes : paperScenes) as Scene[]).map((scene,i) => (
        <button type="button" key={scene} aria-pressed={footer === scene} onClick={() => choose(scene)}>
          <FooterStage scene={scene} thumbnail />
          <span className="brand-caption">0{i+1}<span> · {footers[scene]}</span>{footer === scene && <CheckIcon size={16}/>}</span>
        </button>
      ))}
    </div>
    <div className="scene-adjust">
      <label>Кадр <input ref={slider} type="range" min="0" max="100" defaultValue="100"
        onChange={e => show({ progress:Number(e.target.value) / 100 })}/></label>
      <Layers scene={footer} key={footer} />
    </div>
  </>;
}
