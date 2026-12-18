import "./help-action.css";

export function HelpAction({ design = "cat" }: { design?: "cat" | "ink" }) {
  return (
    <span className="help-art" data-design={design}>
      <span>Помочь</span>
      {design === "cat" ? (
        <svg viewBox="0 0 54 54" aria-hidden="true">
          <g fill="var(--fur)" stroke="none">
            <path className="ear-left" d="M6 22 7 4Q7 0 11 3L26 15Z"/>
            <path className="ear-right" d="M28 15 43 2Q46 0 46 4L48 25Z"/>
          </g>
          <g className="cat-look">
            <path d="M6 33 1 32M7 37l-4 2M45 33l5-1M44 37l4 2" strokeWidth="1.7"/>
            <path fill="#fff6da" stroke="none" d="M26 32C15 26 15 43 26 40 37 43 37 26 26 32"/>
            <path d="M24.5 32h3L26 33.5Z" fill="currentColor" strokeWidth="1.6"/>
            <path d="M26 34q-2 4-5 1.5M26 34q2 4 5 1.5" strokeWidth="1.6"/>
            <g className="cat-eyes" strokeWidth="4"><path d="M16 28v2M36 28v2"/></g>
            <path className="cat-smile" d="M13 30q3-5 6 0M33 30q3-5 6 0"/>
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 140 46" aria-hidden="true">
          <path className="ink-trace" pathLength="1" d="M19 36C60 28 91 40 109 30"/>
          <path className="ink-heart" d="M109 30C131 17 120 4 109 19C101 6 91 21 109 30Q116 34 124 30"/>
        </svg>
      )}
    </span>
  );
}
