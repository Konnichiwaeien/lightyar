import type { ReactNode } from "react";
import { ResilientImage } from "@/components/ui/resilient-image";

export type Entry = {
  key: string;
  value: ReactNode;
  unit?: string;
  label: string;
  zero?: boolean;
};

export function Spread({ photo, name, note, rows, page = 1 }: {
  photo?: string; name?: string; note: ReactNode; rows: Entry[]; page?: number;
}) {
  if (!rows.length && !name) return null;
  return (
    <article className="spread" data-page-number={page}>
      <div className="spread-picture">
        <figure>
          {photo
            ? <ResilientImage src={photo} alt={name || ""} width={600} height={500} sizes="(max-width:760px) 84vw, 40vw" />
            : <i className="spread-empty" aria-hidden="true" />}
          <figcaption>{name && <strong>{name}</strong>}{note}</figcaption>
        </figure>
      </div>
      <ul className="spread-rows">
        {rows.map(tile => (
          <li key={tile.key} data-tone={tile.zero ? "ink" : undefined}>
            <b>{tile.value}{tile.unit && <small>{tile.unit}</small>}</b>
            <span>{tile.label}</span>
          </li>
        ))}
      </ul>
      <i aria-hidden="true" className="spread-rings" />
      <i aria-hidden="true" className="spread-paw" />
    </article>
  );
}
