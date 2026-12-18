// The artboard shares its 1400 × 510 coordinates with the portrait layout.
const sparks = [[247, 66, .72], [1270, 170, 1], [401, 26, 1], [1066, 90, .64], [51, 267, .52]];
const rays = [-76, -63, -49, -35, -22, -9, 5, 19, 34, 48, 61, 74];

export function PaperSun() {
  return (
    <svg viewBox="390 0 620 392" aria-hidden="true">
      <g className="home-sun">
        <circle cx="700" cy="312" r="246" fill="#ffc334" />
        <path d="M454 312Q635 138 891 157A246 246 0 1 1 454 312" fill="url(#home-halftone)" opacity=".84" />
        {rays.map((angle, i) => <g key={angle} transform={`rotate(${angle} 700 312)`}>
          <path className="home-ray" d={i % 2 ? "M700 44v-19" : "M700 43V7"} stroke="#f4a10d" strokeWidth="9" strokeLinecap="round" />
        </g>)}
      </g>
    </svg>
  );
}

export function PaperSky() {
  return (
    <svg viewBox="0 0 1400 510" aria-hidden="true">
      <defs>
        <clipPath id="kapral-coat" clipPathUnits="objectBoundingBox">
          <path d="M0 0H1V.46C.81 .505 .766 .573 .728 .64S.687 .777 .5 .777S.31 .73 .268 .641S.204 .547 0 .475Z"/>
        </clipPath>
        <pattern id="home-halftone" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <circle cx="3" cy="3" r="1.85" fill="#fff5c9" />
        </pattern>
        <path id="home-glint" d="M0 -21 Q2 -2 17 0 Q1 2 0 21 Q-2 2 -17 0 Q-1 -2 0 -21" fill="#f3a00b" />
        <clipPath id="home-arch"><path d="M32 427C24 293 132 81 410 94L701 26L1160 117Q1353 122 1372 424Z"/></clipPath>
      </defs>
      <g className="paper-hill" clipPath="url(#home-arch)">
        <g className="home-hill">
          <path fill="#ffdc83" d="M0 338Q219 109 574 199Q860 264 1136 175Q1289 125 1422 261L1420 468H0Z" />
          <path fill="url(#home-halftone)" d="M0 338Q219 109 574 199Q860 264 1136 175Q1289 125 1422 261L1420 468H0Z" />
        </g>
      </g>
      <g className="paper-ridge" clipPath="url(#home-arch)">
        <path className="home-ridge" fill="#f4a311" d="M0 286Q200 197 490 291T991 312Q1212 240 1400 285V460H0Z" />
      </g>
      {sparks.map(([x, y, scale]) => <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
        <use className="home-spark" href="#home-glint" />
      </g>)}
    </svg>
  );
}

export function PaperGarden() {
  return (
    <svg className="garden-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <g id="home-leaf">
          <path fill="#768040" d="M0 0Q-41 -60 -4 -122Q40 -71 0 0" />
          <path fill="#aeb558" d="M0 0L-4 -122Q40 -71 0 0"/>
          <path fill="#d2cd7a" d="M0 0L-6 -88L3 -25Z" />
        </g>
        <g id="home-branch">
          <path d="M0 0Q4 -76 -44 -180" stroke="#616935" strokeWidth="5" fill="none" />
          <use href="#home-leaf" transform="translate(-41 -173) rotate(-23) scale(.86)" />
          <use href="#home-leaf" transform="translate(-26 -126) rotate(23) scale(.92)" />
          <use href="#home-leaf" transform="translate(-15 -91) rotate(-49)" />
          <use href="#home-leaf" transform="translate(-9 -63) rotate(42) scale(.86)" />
          <use href="#home-leaf" transform="translate(-2 -29) rotate(-66) scale(.96)" />
        </g>
        <g id="home-flower">
          {Array.from({ length: 10 }, (_, n) => <g key={n} transform={`rotate(${n * 36}) scale(1 ${n % 2 ? 1 : .91})`}>
            <path fill="#fffdf3" d="M0 0L-13 -27L-14 -44L-6 -54L7 -55L15 -45L13 -31Z"/>
            <path fill="#f1dfb8" d="M0 0L2 -53L15 -45L13 -31Z"/>
          </g>)}
          <path d="M-21 -2L-15 -15L-3 -21L13 -17L21 -6L17 11L4 20L-12 17Z" fill="#f49b0b"/>
          <path d="M-20 1L-14 -15L-1 -21L13 -17L18 -8L6 3L-9 4Z" fill="#ffc329"/>
        </g>
      </defs>
      <g id="garden-left">
        <use href="#home-branch" transform="translate(144 410) rotate(-4) scale(.85)" />
        <use href="#home-branch" transform="translate(175 425) rotate(43) scale(.56)" />
        <g transform="translate(166 338) rotate(-9)"><use href="#home-flower" className="home-bloom"/></g>
        <use href="#home-flower" transform="translate(224 387) scale(.61)" />
      </g>
      <g id="garden-right">
        <use href="#home-branch" transform="translate(1240 415) scale(-.91 .91) rotate(-9)" />
        <use href="#home-branch" transform="translate(1208 416) scale(-.62 .62) rotate(44)" />
        <use href="#home-flower" transform="translate(1250 367) scale(.77)" />
        <use href="#home-flower" transform="translate(1195 397) scale(.55)" />
      </g>
    </svg>
  );
}

export function PaperFlight() {
  return (
    <svg className="home-flight" viewBox="0 0 1400 510" aria-hidden="true">
      <path className="home-loop" pathLength="1" d="M1390 94C1348 18 1231 113 1220 37C1214 -13 1287 4 1202 97C1092 23 1188 -8 1203 48Q1209 73 1194 112" fill="none" stroke="#ed9413" strokeWidth="6" strokeLinecap="round"/>
      <g className="home-butterfly">
        <g className="home-wings">
          <path d="M0 1Q-6 -27 -36 -32Q-43 -13 -24 -2L-30 6Q-27 21 -10 14Z" fill="#ed781e" />
          <path d="M0 0L-36 -32Q-43 -13 -24 -2Z" fill="#ffb818"/>
          <path d="M1 0Q5 -24 35 -34Q43 -14 22 -2L30 5Q25 23 10 14Z" fill="#f99912"/>
          <path d="M1 0L35 -34Q43 -14 22 -2Z" fill="#ffd34c"/>
        </g>
        <path d="M0 9L0 -7M0 -6Q-2 -18 -9 -18M0 -6Q3 -20 9 -20" stroke="#49341a" strokeWidth="2.7" fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

export function Tracks() {
  return (
    <svg className="home-tracks" viewBox="0 0 1440 300" aria-hidden="true">
      <defs>
        <g id="home-pad">
          <ellipse cx="-22" cy="-6" rx="6.4" ry="10" transform="rotate(-32 -22 -6)" />
          <ellipse cx="-8" cy="-19" rx="6.7" ry="10" transform="rotate(-13 -8 -19)" />
          <ellipse cx="9" cy="-19" rx="6.5" ry="10" transform="rotate(12 9 -19)" />
          <ellipse cx="23" cy="-5" rx="6.2" ry="9.8" transform="rotate(35 23 -5)" />
          <path d="M-19 17C-20 11 -14 9 -10 3C-6 -5 5 -5 10 3C15 10 21 12 20 18C17 30 9 22 0 22C-8 22 -17 29 -19 17"/>
        </g>
      </defs>
      {[[18,218,49,1.22],[127,189,29,1],[142,95,32,.84],[229,80,54,.67],
        [1430,46,-111,1.21],[1320,49,-135,1],[1315,141,-149,.84],[1237,160,-118,.65]].map(([x,y,a,s],i) =>
        <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
          <use href="#home-pad" style={{animationDelay:`${.25 + .12 * i}s`}} />
        </g>)}
    </svg>
  );
}

export function Bouquet({ side }: { side: "left" | "right" }) {
  return (
    <div className={`bouquet bouquet-${side}`} aria-hidden="true">
      <svg viewBox={side === "left" ? "16 178 254 254" : "1122 178 254 254"}>
        <g className={`home-stalk home-stalk-${side}`}>
          <use href={`#garden-${side}`} />
        </g>
      </svg>
    </div>
  );
}

// The two printed sheets share the same centre as the photograph. The rear
// sheet turns first, then a smaller fold and the leaves come up in front.
export function PaperFrame() {
  return (
    <svg className="portrait-paper" aria-hidden="true" viewBox="0 0 200 200">
      <g className="portrait-back">
        <path fill="var(--leaf)" d="M7 84C18 27 60 2 115 5C161 8 197 45 196 109C195 161 153 193 94 194C31 195 -6 155 7 84Z" />
        <path fill="url(#home-halftone)" d="M10 73Q83 8 175 47C124 -23 28 3 10 73" />
      </g>
      <g className="portrait-front">
        <path fill="var(--print)" d="M3 112Q62 44 179 53Q190 54 192 67C207 122 185 183 130 194Q31 217 3 112Z"/>
        <path fill="url(#home-halftone)" d="M3 112Q62 44 179 53Q161 160 36 165Q10 140 3 112"/>
      </g>
      <path className="pose-heart" transform="translate(17 -12) rotate(14 183 40)" d="M182 52C152 33 179 16 183 40C193 10 216 29 182 52Z" fill="#ed7227" />
      <g fill="#e99c15">
        <use href="#home-glint" transform="translate(189 25) scale(.5)" />
        <use href="#home-glint" transform="translate(205 46) scale(.22)" />
      </g>
    </svg>
  );
}

export function Posy() {
  return (
    <svg className="portrait-posy" aria-hidden="true" viewBox="0 0 200 200">
      <g className="posy-stem">
        <use href="#home-branch" transform="translate(70 192) rotate(-23) scale(.34)" />
        <use href="#home-leaf" transform="translate(57 184) rotate(-83) scale(.4)" />
        <use href="#home-leaf" transform="translate(78 192) rotate(93) scale(.29)" />
        <use href="#home-flower" transform="translate(62 178) rotate(12) scale(.34)" />
        <use href="#home-flower" transform="translate(35 164) scale(.17)" />
      </g>
    </svg>
  );
}

export function PaperHem() {
  return (
    <svg className="paper-hem" aria-hidden="true" viewBox="0 0 1400 510">
      <g className="hem-honey">
        <path fill="#f2bc57" d="M-400 328C48 277 199 369 625 385L842 383Q1269 355 1660 293V410H-400Z" />
        <path fill="url(#home-halftone)" d="M-400 328C48 277 199 369 625 385L842 383Q1269 355 1660 293V410H-400Z" />
      </g>
      <g className="hem-cream">
        <path fill="#ffe5ab" d="M-400 394Q224 334 546 378C746 409 1183 318 1460 359T1680 337V431H-400Z" />
        <path fill="#f9cb75" d="M923 367Q1201 348 1373 414H1100Z" />
      </g>
      <g className="hem-ivory">
        <path fill="#fff3d8" d="M-340 355C111 301 395 428 893 383Q1209 350 1730 378V435H-340Z" />
        <path fill="#f4e3bf" d="M41 394Q232 360 703 402L403 427Z" />
      </g>
      <path className="hem-white" fill="var(--sheet)" d="M-74 346C244 453 475 396 747 399S1063 424 1464 355V475H-74Z" />
      <g className="hem-sprigs">
        <g className="hem-left">
          <g transform="translate(-97 -4)">
            <use href="#home-branch" transform="translate(465 411) rotate(-62) scale(.45)" />
            <use href="#home-leaf" transform="translate(447 413) rotate(-31) scale(.31)"/>
            <use href="#home-leaf" transform="translate(443 410) rotate(-98) scale(.42)"/>
            <use href="#home-flower" transform="translate(461 403) scale(.42)" />
            <use href="#home-flower" transform="translate(500 396) scale(.23)" />
          </g>
        </g>
        <g className="hem-right">
          <use href="#home-branch" transform="translate(1044 411) rotate(82) scale(.47)" />
          <use href="#home-flower" transform="translate(1041 405) scale(.34)" />
          <use href="#home-leaf" transform="translate(1034 404) rotate(-109) scale(.4)" />
        </g>
      </g>
    </svg>
  );
}
