import Image from "next/image";
import "./volunteer-art.css";

function PaperMarks() {
  return (
    <defs>
      <pattern id="v-print" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(18)">
        <circle cx="3" cy="3" r="1.7" fill="#fff6d8" />
      </pattern>
      <path id="v-star" d="M0 -19 Q1 -2 14 0 Q1 1 0 19 Q-2 2 -14 0 Q-1 -2 0 -19" fill="#f3a00b" />
      <g id="v-paw" fill="#af5610">
        <path d="M-13 9 C-15 4 -8 2 -5 -4 Q0 -11 6 -4 C9 1 15 3 13 9 C11 16 6 11 0 11 S-10 17 -13 9"/>
        <ellipse rx="3.8" ry="5.6" transform="translate(-13 -4) rotate(-33)"/>
        <ellipse rx="4" ry="6.1" transform="translate(-5 -13) rotate(-14)"/>
        <ellipse rx="4" ry="6" transform="translate(5 -13) rotate(10)"/>
        <ellipse rx="3.8" ry="5.6" transform="translate(13 -4) rotate(28)"/>
      </g>
    </defs>
  );
}

// Fixed fibre offsets keep the torn edge identical on the server and client.
function tornLine(height: (x: number) => number) {
  return Array.from({ length: 681 }, (_, i) => {
    const x = i * 2 - 40;
    const tooth = Math.sin(i * 42.6) * 1.25 + Math.sin(i * 9.91) + Math.cos(i * 1.1) * .8;
    return (i ? "L" : "M") + x + " " + Math.round(height(x) + tooth);
  }).join("");
}

const back = tornLine(x => 199 + 52 * Math.cos((x - 617) / 190) + 10 * Math.sin(x / 54));
const ridge = tornLine(x => 260 + 37 * Math.sin((x - 280) / 116));
const edge = tornLine(x => 395 - .00015 * (x - 631) ** 2 + 11 * Math.sin(x / 123));

function Meadow() {
  return (
    <svg viewBox="0 0 1280 460" aria-hidden="true">
      <PaperMarks />
      <defs>
        <clipPath id="v-bank">
          <path d="M37 319Q45 173 176 115L1126 96Q1240 137 1246 304Q1086 432 639 433T37 319" />
        </clipPath>
        <clipPath id="v-edge"><path d={edge + "V0 H-40Z"} /></clipPath>
      </defs>
      <g className="v-sun">
        <circle cx="640" cy="248" r="189" fill="#ffbf32" />
        <path stroke="#f59e0b" fill="none" strokeLinecap="round" strokeWidth="8"
          d="M641 36l1 -30 M591 43l-4 -15 M544 57l-14 -26 M503 85l-13 -15 M465 119l-23 -17 M690 42l5 -15 M736 57l16 -28 M777 84l12 -15 M816 119l23 -17"/>
        <path d="M476 154Q640 196 807 155A189 189 0 0 1 477 345Q424 246 476 154" fill="url(#v-print)" opacity=".55"/>
      </g>
      <g clipPath="url(#v-bank)">
        <g clipPath="url(#v-edge)">
          <g className="v-strip v-far">
            <path d={back + "V450 H-40Z"} fill="#ffdd89" />
            <path d={back + "V400 H-40Z"} fill="url(#v-print)" />
          </g>
          <g className="v-strip v-near">
            <path d={ridge + "V460 H-40Z"} fill="#f3a322" />
            <path d="M86 350Q204 253 552 311T1201 279L1234 445H69Z" fill="#ffc44b" />
            <path d="M373 423Q567 358 480 313Q399 272 594 246Q465 277 573 299C741 335 835 348 966 442Z" fill="#ffe2a1" />
            <path d="M0 245Q158 250 356 421H0ZM982 432Q1131 300 1280 288V452Z" fill="#a2a756"/>
          </g>
          {[[276,353],[308,373],[344,365],[382,374],[898,373],[935,361],[983,363],[1027,338]].map(([x,y], i) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${(i < 4 ? 101 : 60) + (i % 2 ? 11 : -11)}) scale(.64)`}>
              <use href="#v-paw" className="v-step" style={{ animationRangeStart: `cover ${11 + i * 3}%`, animationRangeEnd: `cover ${16 + i * 3}%` }} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

function Wayside() {
  return (
    <svg className="v-wayside" viewBox="0 0 1280 460" aria-hidden="true">
      <defs>
        <g id="v-leaf">
          <path d="M0 0Q-42 -32 -8 -95Q30 -68 0 0" fill="#637143"/>
          <path d="M0 0L-8 -95Q30 -68 0 0" fill="#9ea45b"/>
        </g>
        <g id="v-stem">
          <path d="M0 0 Q-38 -109 -62 -149" stroke="#52592f" strokeWidth="4" fill="none"/>
          <use href="#v-leaf" transform="translate(-60 -145) rotate(-24) scale(.8)" />
          <use href="#v-leaf" transform="translate(-46 -106) rotate(25) scale(.79)" />
          <use href="#v-leaf" transform="translate(-34 -81) rotate(-58) scale(1.05)" />
          <use href="#v-leaf" transform="translate(-24 -58) rotate(50) scale(1.1)" />
          <use href="#v-leaf" transform="translate(-13 -33) rotate(-73)" />
          <use href="#v-leaf" transform="translate(-7 -21) rotate(76) scale(.9)" />
        </g>
      </defs>
      <g className="v-left-grass">
        <use href="#v-stem" transform="translate(152 367) rotate(-5) scale(.85)" />
        <use href="#v-stem" transform="translate(184 370) rotate(48) scale(.51)" />
      </g>
      <g className="v-right-grass">
        <use href="#v-stem" transform="translate(1113 361) scale(-1 1) rotate(-12)" />
        <use href="#v-stem" transform="translate(1062 365) scale(-.64 .64) rotate(29)" />
      </g>
      <g className="v-doodle" strokeLinecap="round" fill="none" stroke="#e99108" strokeWidth="5">
        <path className="v-ink" pathLength="1" d="M27 169C33 127 122 131 103 80C89 42 57 77 103 108C123 91 146 41 122 48C94 56 93 111 139 121"/>
        <path className="v-flash" d="M923 140l-8 -24M904 148l-18 -16M893 163l-18 -6" />
      </g>
      <path className="v-flash" stroke="#fffcf0" strokeLinecap="round" strokeWidth="6" fill="none"
        d="M589 129l-10 -25M624 116l-3 -23M660 118l6 -22M691 129l11 -17"/>
      <use href="#v-star" x="416" y="52" />
      <use href="#v-star" x="857" y="68" />
    </svg>
  );
}

export function Walk() {
  return (
    <figure className="v-art v-walk" role="img" aria-label="На прогулке волонтёры держат собак на поводках. Навстречу бегут три пса, один несёт рыжий диск.">
      <Meadow />
      <div className="v-team">
        <Image src="/news/people-cutouts-v2/team-together.webp" alt="" width={1199} height={1312} sizes="(max-width: 700px) 36vw, 21vw" />
      </div>
      <div className="v-lead">
        <Image src="/news/people-cutouts-v2/group-training.webp" alt="" width={1254} height={1254} sizes="(max-width: 700px) 39vw, 23vw" />
      </div>
      <Wayside />
      <div className="v-flowers" />
      {["chase", "race", "fetch"].map(name => (
        <div key={name} className={`v-runner v-${name}`}>
          <Image src="/reports/studio/frisbee.webp" alt="" width={1964} height={825} sizes="(max-width: 700px) 100vw, 60vw" />
        </div>
      ))}
    </figure>
  );
}

export function Embrace() {
  return (
    <figure className="v-art v-hug" role="img" aria-label="Пёс закрыл глаза и положил лапу на плечо волонтёру.">
      <svg viewBox="0 0 680 680" aria-hidden="true">
        <PaperMarks />
        <g className="v-sun">
          <circle cx="330" cy="317" r="248" fill="#ffbe32" />
          <path d="M97 232Q271 77 529 169A248 248 0 0 1 105 422Z" fill="url(#v-print)" />
        </g>
        <path className="v-fan v-left" fill="#f19b0d" d="M362 624L139 548L109 467L82 423L30 292L223 169L245 176L407 351Z" />
        <path className="v-fan v-right" fill="#f7cf71" d="M310 579L386 227L562 182L601 252L594 263L648 406L568 483L549 518L457 595Z" />
        <g stroke="#ef9412" strokeLinecap="round" fill="none" strokeWidth="7" className="v-flash">
          <path d="M214 142l-11 -22 M188 165l-28 -21 M168 193l-25 -5" />
        </g>
      </svg>
      <div className="v-portrait">
        <Image src="/reports/studio/embrace.webp" width={896} height={1140} sizes="(max-width: 760px) 68vw, 36vw" alt="" />
      </div>
      <svg viewBox="0 0 680 680" aria-hidden="true">
        <path className="v-lip" fill="var(--sheet)" d="M0 401 Q269 665 680 408 V680H0Z" />
        <path className="v-ink" pathLength="1" stroke="#e77e15" strokeLinecap="round" fill="none" strokeWidth="5.5"
          d="M337 627C141 566 -66 216 85 105C153 55 238 48 305 116C440 -53 722 27 638 270C608 376 477 579 252 644" />
        <g transform="translate(611 36)"><use className="v-glint" href="#v-star" /></g>
        <use href="#v-star" x="74" y="488" />
        <use href="#v-star" transform="translate(641 420) scale(.66)" />
      </svg>
      <div className="v-sprig v-sprig-a" />
      <svg viewBox="0 0 680 680" aria-hidden="true">
        <g className="v-twig">
          <path d="M454 546Q559 515 599 373" stroke="#646334" strokeWidth="5" fill="none"/>
          <path d="M590 405Q564 338 618 316Q633 352 590 405M566 457Q591 393 659 404Q646 454 566 457M532 495Q484 452 520 398Q551 421 532 495M508 516Q568 459 610 493Q573 537 508 516" fill="#758247"/>
          <path d="M590 405L618 316Q633 352 590 405M566 457L659 404Q646 454 566 457M532 495L520 398Q551 421 532 495M508 516L610 493Q573 537 508 516" fill="#a5a95f"/>
        </g>
      </svg>
    </figure>
  );
}
