"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { campaignFallbackCover } from "@/lib/campaigns/fallback-cover";

export function CampaignImage({ title, src, alt, ...props }: ImageProps & { title: string }) {
  const [directSrc, setDirectSrc] = useState<ImageProps["src"] | null>(null);
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const fallback = campaignFallbackCover(title);
  const current = typeof src === "string" && src && src !== "/photo-placeholder.jpg" && src !== failedSrc ? src : fallback;
  const direct = props.unoptimized || directSrc === current;
  return <Image {...props} src={current} unoptimized={direct} alt={current === fallback ? `Иллюстрация к сбору: ${title}` : alt}
    onError={() => {
      if (current === fallback) return;
      if (!direct && current.startsWith("https://s3.twcstorage.ru/")) setDirectSrc(current);
      else setFailedSrc(current);
    }} />;
}
