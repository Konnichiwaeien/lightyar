import type { StrapiNews } from "@/lib/api/types";
import { newsService } from "@/lib/api/services/news";
import { pickMoments } from "@/lib/reports/moments";
import { verified } from "@/lib/reports/moments-verify";

import { PhotoJournal } from "./photo-journal";

export async function MomentsGallery({ news }: { news: StrapiNews[] }) {
  const priority = (title: string) => Number(/дома|привет|обнимаш|на прогул|нежност|фотогенич|певиц|малышк/iu.test(title));
  const articles = news.filter(({title}) =>
    !/отч[её]т|фест|сбор|оплат|приглаша|видео|мошенн|анонс|объявлен|распаковка|подар[ок]|акци/iu.test(title)
  ).sort((a,b) => priority(b.title) - priority(a.title));
  const candidates = pickMoments(articles, 16, url => newsService.resolveMediaUrl(url), () => .99999);
  const shots = (await verified(candidates, 1)).slice(0, 6);
  if (!shots.length) return null;
  return <PhotoJournal shots={shots} />;
}
