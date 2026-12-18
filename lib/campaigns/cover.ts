import { campaignFallbackCover } from "./fallback-cover";

export interface CampaignShot {
  src?: string;
  borrowed: boolean;
}

/** Keep this campaign's own photos; otherwise use a local thematic illustration. */
export async function resolveCovers<T extends { title?: string; image?: string; petImage?: string }>(
  funds: T[],
): Promise<(T & { shot: CampaignShot })[]> {
  // CampaignImage handles load failures. A timed-out HEAD request can hide a valid photo.
  return funds.map(fund => {
    const src = fund.image && fund.image !== "/photo-placeholder.jpg"
      ? fund.image
      : campaignFallbackCover(fund.title);
    return { ...fund, shot: { src, borrowed: false } };
  });
}
