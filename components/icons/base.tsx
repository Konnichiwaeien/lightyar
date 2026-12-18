import type { ReactNode, SVGProps } from "react";
import type { LucideIcon } from "lucide-react";
import "./icons.css";

export const iconSizes = [16, 20, 24, 32] as const;
export type IconProps = Pick<SVGProps<SVGSVGElement>, "strokeWidth" | "fill" | "aria-label" | "aria-hidden"> & {
  size?: number;
  className?: string;
  /** Only supply a label for standalone, meaningful graphics. */
  label?: string;
};

function attributes({ size = 24, className, label, ...props }: IconProps) {
  const title = label ?? props["aria-label"];
  return {
    className: ["sv-icon", className].filter(Boolean).join(" "),
    width: size, height: size,
    role: title ? "img" : undefined,
    "aria-label": title,
    "aria-hidden": title ? undefined : props["aria-hidden"] ?? true,
    focusable: false,
  };
}

export function Artwork({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg {...attributes(props)} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={props.strokeWidth ?? 1.85} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function UiGlyph({ glyph: Glyph, motion = "pop", ...props }: IconProps & {
  glyph: LucideIcon;
  motion?: "pop" | "right" | "left" | "down" | "fly" | "search" | "spin" | "beat";
}) {
  return <Glyph {...attributes(props)} strokeWidth={props.strokeWidth ?? 2} fill={props.fill ?? "none"} data-sv-motion={motion} />;
}
