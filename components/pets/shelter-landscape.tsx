import { getImageProps } from 'next/image';

export function ShelterLandscape({ className, compact = false }: { className: string; compact?: boolean }) {
  const common = { alt: '', quality: 90, sizes: '(min-width: 1800px) 1800px, 100vw' };
  const desktop = getImageProps({ ...common, src: '/pets/hero-home-desktop.webp', width: 1536, height: 1024 }).props;
  const tablet = getImageProps({ ...common, sizes: '(min-width: 1000px) 1000px, 100vw', src: '/pets/hero-home-tablet-hd.webp', width: 1254, height: 1254 }).props;
  const mobile = getImageProps({ ...common, src: '/pets/hero-home-mobile-hd.webp', width: 1024, height: 1536 }).props;
  return (
    <picture className={className}>
      <source media="(max-width: 599px)" srcSet={mobile.srcSet} sizes={mobile.sizes} width={1024} height={1536} />
      <source media={compact ? "(max-width: 979px), (max-width: 1199px) and (min-height: 881px)" : "(max-width: 1199px)"} srcSet={tablet.srcSet} sizes={tablet.sizes} width={1254} height={1254} />
      {/* Art direction: each source has its own composition and intrinsic ratio. */}
      <img {...desktop} alt="" loading="eager" />
    </picture>
  );
}
