import type { ReactNode } from "react";
import "./icon-button.css";

/** Shared inner layout for native buttons and Next links. Keep routing on the link. */
export function IconAction({ children, icon }: { children?: ReactNode; icon: ReactNode }) {
  return (
    <>
      <span className="sv-wash" aria-hidden="true" />
      {children && <span className="sv-label">{children}</span>}
      <span className="sv-disc" aria-hidden="true">{icon}</span>
    </>
  );
}
