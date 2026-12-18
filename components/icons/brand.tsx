import type { IconProps } from "./base";
import { Artwork } from "./base";

export function FoundationIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M4 13v6q0 2 2 2h12q2 0 2-2v-6M2 11l8.4-7.5q1.6-1.4 3.2 0L22 11"/>
      <g data-sv-motion="beat">
        <g transform="translate(12 14) scale(0.8)">
          <path d="M0 5C-1 4.5-6 1-6-2A3.35 3.35 0 0 1 0-4A3.35 3.35 0 0 1 6-2C6 1 1 4.5 0 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function PetsIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="step" fill="currentColor" stroke="none">
        <ellipse cx="3.3" cy="10.1" rx="2.15" ry="3" transform="rotate(-26 3.3 10.1)" />
        <ellipse cx="8.6" cy="5.6" rx="2.35" ry="3.35" transform="rotate(-9 8.6 5.6)" />
        <ellipse cx="15.4" cy="5.6" rx="2.35" ry="3.35" transform="rotate(9 15.4 5.6)" />
        <ellipse cx="20.7" cy="10.1" rx="2.15" ry="3" transform="rotate(26 20.7 10.1)" />
      </g>
      <path fill="currentColor" stroke="none" d="M12 9.9c-2.7 0-3.8 2.2-6.2 4.7C2 18.5 4.7 23 9 21.8q3-1 6 0c4.3 1.2 7-3.3 3.2-7.2-2.4-2.5-3.5-4.7-6.2-4.7Z" />
      <path fill="var(--icon-accent, #f59e0b)" stroke="none" d="M12 19.5c-1.6-1-3.6-2.4-3.6-4.1a2 2 0 0 1 3.6-1.1 2 2 0 0 1 3.6 1.1c0 1.7-2 3.1-3.6 4.1Z" />
    </Artwork>
  );
}

export function CampaignsIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 12q0-3 3-3h12q3 0 3 3m0 6q0 3-3 3H6q-3 0-3-3v-6"/>
      <g data-sv-motion="bank"><circle cx="12" cy="4" r="3.25" fill="var(--icon-accent, #f59e0b)" stroke="none" /></g>
      <path d="M21 12h-4a3 3 0 0 0 0 6h4q1 0 1-1v-4q0-1-1-1Z" />
      <circle cx="17.4" cy="15" r="1.2" fill="var(--icon-accent, #f59e0b)" stroke="none" />
    </Artwork>
  );
}

export function VolunteersIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 21v-2a6 6 0 0 1 6-6h1a6 6 0 0 1 6 6v2M17 13q5 1 5 7"/>
      <circle cx="9.5" cy="6.5" r="4"/>
      <g data-sv-motion="beat">
        <g transform="translate(18.9 7.8) scale(0.66)">
          <path d="M0 5C-1 4.5-6 1-6-2A3.35 3.35 0 0 1 0-4A3.35 3.35 0 0 1 6-2C6 1 1 4.5 0 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function NewsIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g transform="rotate(-10 12 12)">
        <path d="M16 3Q10 7 5 7a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3q5 0 11 4ZM5 15l1 5q.5 2 4 1l-1-5"/>
        <g data-sv-motion="call" style={{ transformOrigin: "80% 46%" }}>
          <path d="M19.5 7 21 5.5M20 11h2.5M19.5 15l1.5 1.5" stroke="var(--icon-accent, #f59e0b)"/>
        </g>
      </g>
    </Artwork>
  );
}

export function ReportsIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 3h8l6 6v10q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM13 3v6h6"/>
      <g data-sv-motion="grow" style={{ transformOrigin: "50% 75%" }}>
        <rect x="6" y="14" width="2.5" height="4" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <rect x="10" y="10" width="2.5" height="8" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <rect x="14" y="12" width="2.5" height="6" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function DonateIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="beat"><path fill="var(--icon-accent, #f59e0b)" stroke="none" d="M13.5 11C11 9.5 7.7 7.2 7.7 4.6a3.2 3.2 0 0 1 5.8-1.9 3.2 3.2 0 0 1 5.8 1.9C19.3 7.2 16 9.5 13.5 11Z" /></g>
      <path d="M2 12h4.7c2 0 2.2 1.6 4.5 1.6h2.1a1.8 1.8 0 0 1 0 3.6h-3M15 16l4.3-2.4c2.2-1.2 3.8 1.4 2 2.9l-6.5 4.3q-1.7 1.1-4 .4L5 19.4H2M5 12v7"/>
    </Artwork>
  );
}

export function PulseIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3.3 12C-1 4 7.8-.6 12 6c4.2-6.6 13-2 8.7 6M6 16l6 5 6-5"/>
      <g data-sv-motion="trace">
        <path d="M3 13h5l2-4 3 8 2-5h6" stroke="var(--icon-accent, #f59e0b)" pathLength="1"/>
      </g>
    </Artwork>
  );
}

export function FoodIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 12h14l3 8H2ZM10 16h4"/>
      <g data-sv-motion="hop">
        <g transform="rotate(-12 12 12)">
          <path d="M8 5C7 1 2 3 4 6.5 2 10 7 12 8 8H16C17 12 22 10 20 6.5 22 3 17 1 16 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function NewHomeIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="turn" style={{ transformOrigin: "67% 33%" }}>
        <path d="M12 12 3 21M5 19l2 2M8 16l2 2"/>
        <circle cx="16" cy="8" r="6"/>
        <g transform="translate(16 8) scale(0.57)">
          <path d="M0 5C-1 4.5-6 1-6-2A3.35 3.35 0 0 1 0-4A3.35 3.35 0 0 1 6-2C6 1 1 4.5 0 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function ParcelIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M12 2 22 7v10l-10 5-10-5V7ZM2 7l10 5 10-5M12 12v10" />
      <path fill="var(--icon-accent, #f59e0b)" stroke="none" d="M5.7 6.1 9 4.4l9.8 5v5.1l-3.3 1.7v-5.1Z"/>
      <g data-sv-motion="label"><path d="m5 13.5 3.5 1.8" /></g>
    </Artwork>
  );
}

export function RideIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 17H2V7q0-3 3-3h6q3 0 3 3v10H8m6-9h3q1 0 2 1l2.4 3q.6.7.6 2v3h-1M15 13h6"/>
      <circle cx="5.5" cy="17.5" r="2.6"/><circle cx="17.9" cy="17.5" r="2.6"/>
      <g data-sv-motion="beat"><path fill="var(--icon-accent, #f59e0b)" stroke="none" d="M8 13.5C2 10 4 5 8 7.8c4-2.8 6 2.2 0 5.7Z"/></g>
    </Artwork>
  );
}

export function FirstAidIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <rect x="2" y="6" width="20" height="15" rx="3"/>
      <path d="M8 6V3h8v3"/>
      <g data-sv-motion="beat">
        <rect x="10.4" y="9.3" width="3.2" height="8.4" rx="0.8" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <rect x="7.8" y="11.9" width="8.4" height="3.2" rx="0.8" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function PillIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g transform="rotate(42 12 12)">
        <g data-sv-motion="split">
          <path d="M6.5 11V7a5.5 5.5 0 0 1 11 0v4Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
        <path d="M7 14h10v3a5 5 0 0 1-10 0Z"/>
      </g>
    </Artwork>
  );
}

export function PlasterIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g transform="rotate(-45 12 12)">
        <rect x="0.5" y="7" width="23" height="10" rx="5"/>
        <circle cx="5" cy="12" r="1" stroke="none" fill="currentColor"/>
        <g transform="translate(24 0) scale(-1 1)">
          <circle cx="5" cy="12" r="1" stroke="none" fill="currentColor"/>
        </g>
        <g data-sv-motion="beat">
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        </g>
      </g>
    </Artwork>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M12 2Q17 5 21 5v5q0 8-9 12-9-4-9-12V5Q7 5 12 2Z"/>
      <g data-sv-motion="trace">
        <path d="M7.5 12l3 3 6-6" pathLength="1" strokeWidth="2.6" stroke="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function ExamIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 3H3v5a5 5 0 0 0 10 0V3h-2M8 13v2.5a5.5 5.5 0 0 0 11 0V12"/>
      <g data-sv-motion="beat">
        <circle cx="19" cy="9" r="3.6" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function DropsIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <rect x="4" y="4" width="14" height="15" rx="3"/>
      <path d="M9 2h4M11 19q0 3 3 3h4q3 0 3-3v-4"/>
      <g data-sv-motion="drip">
        <path d="M11 6C10 8 7 10 7 13a4 4 0 1 0 8 0c0-3-3-5-4-7Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function WaterIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M12 1.8C9.3 5.1 4.4 10.3 4.4 14.4a7.6 7.6 0 1 0 15.2 0C19.6 10.3 14.7 5.1 12 1.8Z"/>
      <g data-sv-motion="wave"><path d="M6.5 14q2.5-2 5.5-.3t5.5-.3a5.55 5.55 0 1 1-11 .6Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/></g>
    </Artwork>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M4 12V9q0-4 4-4h8q4 0 4 4v3M5 20a3 3 0 0 1-3-3v-3a2.5 2.5 0 0 1 5 0v1h10v-1a2.5 2.5 0 0 1 5 0v3a3 3 0 0 1-3 3Z"/>
      <g data-sv-motion="hop">
        <rect x="8" y="8" width="8" height="5" rx="2.5" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function WarmthIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M8 21Q0 16 6 8l2 3q4-4 3-9 7 3 6 10l2-3q4 8-3 12"/>
      <g data-sv-motion="flame" style={{ transformOrigin: "50% 90%" }}>
        <path d="M12 22q-7 0 0-10 7 10 0 10Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function WashIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M2 13h20M3 13l1 4q.6 3 4 3h8q3.4 0 4-3l1-4M7 20l-1 2m11-2 1 2M4 13V6a3 3 0 0 1 6 0"/>
      <g data-sv-motion="float">
        <circle cx="14" cy="8" r="3" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <circle cx="19.5" cy="4" r="1.9" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function BrushIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="turn" style={{ transformOrigin: "25% 80%" }}>
        <g transform="rotate(42 12 12)">
          <path d="M13 14H9.7V3a1.5 1.5 0 0 1 3 0v11H13l.6 6a2.3 2.3 0 1 1-4.6 0l.7-6" />
          <path d="M14 3.8h4m-4 3.1h4m-4 3.1h4m-4 3.1h4" stroke="var(--icon-accent, #f59e0b)" strokeWidth="1.95" />
        </g>
      </g>
    </Artwork>
  );
}

export function CarrierIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M8.5 6V4q0-1.5 1.5-1.5h4q1.5 0 1.5 1.5v2M4.6 6h14.8Q21 6 21 7.7L22 19q0 2-2 2H4q-2 0-2-2L3 7.7Q3 6 4.6 6Z"/>
      <path d="M2.5 13h3M18.5 13h3M6 21v-6a6 6 0 0 1 12 0v6"/>
      <g data-sv-motion="gate"><path d="M10 13v6m4-6v6" stroke="var(--icon-accent, #f59e0b)" strokeWidth="2.2"/></g>
    </Artwork>
  );
}

export function DogIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 12v3.3q0 6 7 6t7-6V12M7.5 5.3q4.5-2 9 0" />
      <g data-sv-motion="ears" style={{ transformOrigin: "50% 24%" }} fill="var(--icon-accent, #f59e0b)" strokeWidth="1.65">
        <path d="M7.3 5c.6-3-4-.7-5.3 3.6-1.4 5 2.3 6.1 3.9 2.7Q7 8.6 7.3 5ZM16.7 5c-.6-3 4-.7 5.3 3.6 1.4 5-2.3 6.1-3.9 2.7Q17 8.6 16.7 5Z" />
      </g>
      <g fill="currentColor" stroke="none">
        <circle cx="9.1" cy="11.9" r="1.15"/><circle cx="14.9" cy="11.9" r="1.15"/>
        <path d="M9.7 15.8c0-1.4 4.6-1.4 4.6 0 0 1.1-1.6 2.4-2.3 2.4s-2.3-1.3-2.3-2.4Z"/>
      </g>
    </Artwork>
  );
}

export function CatIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3.3 12V4q0-1.7 1.4-.7L9 6.8q3-.8 6 0l4.3-3.5q1.4-1 1.4.7v8c1.9 6-3 9-8.7 9s-10.6-3-8.7-9Z"/>
      <path d="M10 7.5v2M14 7.5v2" stroke="var(--icon-accent, #f59e0b)" strokeWidth="2.1"/>
      <g data-sv-motion="blink" fill="currentColor" stroke="none">
        <circle cx="8.5" cy="13" r="1.2"/><circle cx="15.5" cy="13" r="1.2"/>
      </g>
      <path d="M1 15.4h4.3m13.4 0H23M10.9 16h2.2L12 17Z" strokeWidth="1.55"/>
    </Artwork>
  );
}

export function HorseIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M14 15 8 20q-3 2-5-1t0-5l5-6V2l5 4q7 1 7 15h-9l-1-2"/>
      <circle cx="11" cy="11" r="1" stroke="none" fill="currentColor"/>
      <g data-sv-motion="flame" style={{ transformOrigin: "60% 32%" }}>
        <path d="M13 5Q22 5 22 15l-3-2 2 5Q16 17 13 5" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 3q9 3.2 18 0v4q-9 3.2-18 0ZM12 6.5v3" />
      <g data-sv-motion="turn" style={{ transformOrigin: "50% 40%" }}>
        <circle cx="12" cy="15.7" r="6.3" />
        <path fill="var(--icon-accent, #f59e0b)" stroke="none" d="M12 19.2C5 15 9.5 11 12 14c2.5-3 7 1 0 5.2Z"/>
      </g>
    </Artwork>
  );
}

export function WalkIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g transform="translate(0 10.7) rotate(26 7 7)">
        <g fill="currentColor" stroke="none">
        <ellipse cx="2.2" cy="5.6" rx="1.25" ry="1.65" transform="rotate(-25 2.2 5.6)"/>
        <ellipse cx="5.1" cy="3" rx="1.26" ry="1.75"/>
        <ellipse cx="8.5" cy="3" rx="1.26" ry="1.75"/>
        <ellipse cx="11.4" cy="5.6" rx="1.25" ry="1.65" transform="rotate(25 11.4 5.6)"/>
        <path d="M6.8 5.5C5 5.5 2 9.1 2.9 11c.8 1.8 2.4.7 3.9.7s3.1 1.1 3.9-.7C11.6 9.1 8.6 5.5 6.8 5.5Z"/>
      </g>
      </g>
      <g transform="translate(10 0) rotate(16 7 7)">
        <g data-sv-motion="step">
          <g fill="var(--icon-accent, #f59e0b)" stroke="none">
        <ellipse cx="2.2" cy="5.6" rx="1.25" ry="1.65" transform="rotate(-25 2.2 5.6)"/>
        <ellipse cx="5.1" cy="3" rx="1.26" ry="1.75"/>
        <ellipse cx="8.5" cy="3" rx="1.26" ry="1.75"/>
        <ellipse cx="11.4" cy="5.6" rx="1.25" ry="1.65" transform="rotate(25 11.4 5.6)"/>
        <path d="M6.8 5.5C5 5.5 2 9.1 2.9 11c.8 1.8 2.4.7 3.9.7s3.1 1.1 3.9-.7C11.6 9.1 8.6 5.5 6.8 5.5Z"/>
      </g>
        </g>
      </g>
    </Artwork>
  );
}

export function KennelIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M4 11v10h16V11M2 12 12 3l10 9"/>
      <g data-sv-motion="peek">
        <path d="M8 21v-6a4 4 0 1 1 8 0v6Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function BoneIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="turn">
        <g transform="rotate(-38 12 12)">
          <path d="M7 8.5C6 4 0 6 2 12 0 18 6 20 7 15.5h10C18 20 24 18 22 12 24 6 18 4 17 8.5Z"/>
          <circle cx="12" cy="12" r="2.1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        </g>
      </g>
    </Artwork>
  );
}

export function FishIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="fin" style={{ transformOrigin: "38% 50%" }}>
        <path d="M9 12 2 5Q0 12 2 19Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
      <path d="M7 12Q15-1 23 12 15 25 7 12Z"/>
      <circle cx="17" cy="11" r="1" stroke="none" fill="currentColor"/>
    </Artwork>
  );
}

export function YarnIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M10 20c4-1 8 4 12 0"/>
      <g data-sv-motion="spin">
        <circle cx="11" cy="11" r="9"/>
        <path d="M3 8q9 0 11 11M2 12q5 0 7 7M7 8q4-5 10-4"/>
        <path d="M11 9q5-4 7-2 3 5-2 10Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function BallIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="hop">
        <g transform="rotate(32 12 12)">
          <circle cx="12" cy="12" r="10"/>
          <path d="M5 5q5 7 0 14"/>
          <g transform="translate(24 0) scale(-1 1)">
            <path d="M5 5q5 7 0 14"/>
          </g>
          <path d="M8 4Q12 2 16 4Q10 12 16 20Q12 22 8 20Q14 12 8 4Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function DiscIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 19h7m-3 3h3"/>
      <g data-sv-motion="fly">
        <g transform="rotate(-18 12 12)">
          <path d="M2 12Q3 7 12 7t10 5q0 3-10 3T2 12Z"/>
          <path d="M4 12q8-3 16 0-8 4-16 0" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function FeatherIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="turn" style={{ transformOrigin: "20% 80%" }}>
        <path d="M3 22 15 10M6 19Q3 5 21 2l-1 9-5 2h3Q15 20 6 19Z"/>
        <path d="M7 15Q6 7 19 4Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function YearIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <rect x="3" y="5" width="18" height="16" rx="3"/>
      <path d="M3 10h18M8 3v4m8-4v4"/>
      <g data-sv-motion="beat">
        <g transform="translate(12 15.7) scale(0.67)">
          <path d="M0 5C-1 4.5-6 1-6-2A3.35 3.35 0 0 1 0-4A3.35 3.35 0 0 1 6-2C6 1 1 4.5 0 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function PapersIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M4 7v13q0 2 2 2h10"/>
      <path d="M8 2h8l5 5v11H8ZM16 2v5h5"/>
      <g data-sv-motion="trace">
        <path d="M11 11h7m-7 3h4" pathLength="1" stroke="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function ArchiveIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M4 10v9q0 2 2 2h12q2 0 2-2v-9"/>
      <rect x="8" y="12" width="8" height="3" rx="1.5" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      <g data-sv-motion="lid" style={{ transformOrigin: "9% 37%" }}>
        <rect x="2" y="4" width="20" height="5" rx="1.4"/>
      </g>
    </Artwork>
  );
}

export function RubleIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="spin">
        <circle cx="12" cy="12" r="10"/>
        <path d="M10 18V6.5h4a3.25 3.25 0 0 1 0 6.5H8m0 3h6" stroke="var(--icon-accent, #f59e0b)" strokeWidth="2.3"/>
      </g>
    </Artwork>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 21V3h14v18l-3.5-2-3.5 2-3.5-2Z M9 7h6M9 10h4"/>
      <g data-sv-motion="trace">
        <path d="M9 15h6" pathLength="1" stroke="var(--icon-accent, #f59e0b)" strokeWidth="2.6"/>
      </g>
    </Artwork>
  );
}

export function TrendIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 12l6-6 4 4 8-7m-6 0h6v6"/>
      <g data-sv-motion="grow" style={{ transformOrigin: "50% 88%" }}>
        <rect x="3" y="16" width="4" height="5" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <rect x="10" y="13" width="4" height="8" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <rect x="17" y="11" width="4" height="10" rx="1" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 7h2l2-3h6l2 3h2q3 0 3 3v7q0 3-3 3H5q-3 0-3-3v-7q0-3 3-3Z"/>
      <g data-sv-motion="blink">
        <circle cx="12" cy="13" r="4.6" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <circle cx="12" cy="13" r="2" stroke="none" fill="currentColor"/>
      </g>
    </Artwork>
  );
}

export function LetterIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <rect x="2" y="5" width="20" height="15" rx="3"/>
      <path d="M3 7l9 7 9-7"/>
      <g data-sv-motion="beat">
        <g transform="translate(12 13) scale(0.83)">
          <path d="M0 5C-1 4.5-6 1-6-2A3.35 3.35 0 0 1 0-4A3.35 3.35 0 0 1 6-2C6 1 1 4.5 0 5Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
        </g>
      </g>
    </Artwork>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M3 5l4-2 4 6-3 2q2 4 5 5l2-3 6 4-2 4Q4 21 3 5Z"/>
      <g data-sv-motion="call" style={{ transformOrigin: "60% 40%" }}>
        <path d="M14 3q7 0 7 7m-7-3q3 0 3 3" stroke="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function MapIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M6 18q-8 4 6 4t6-4"/>
      <g data-sv-motion="hop">
        <path d="M12 19Q5 13 5 9a7 7 0 1 1 14 0q0 4-7 10Z"/>
        <circle cx="12" cy="9" r="3.8" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="fly">
        <path d="M2 10 22 3l-5 18-7-6-3 3v-6Z"/>
        <path d="M8 12 21 4 10 15l-2 2Z" fill="var(--icon-accent, #f59e0b)" stroke="none"/>
      </g>
    </Artwork>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M5 21l1-5a8 8 0 0 1-4-7q1-6 10-6t10 8q0 8-11 8Z"/>
      <g data-sv-motion="step">
        <circle cx="7" cy="11" r="1.6" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <circle cx="12" cy="11" r="1.6" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
        <circle cx="17" cy="11" r="1.6" stroke="none" fill="var(--icon-accent, #f59e0b)"/>
      </g>
    </Artwork>
  );
}


// The same accent can sit on cream paper or inside a dark action button.
const gold = "var(--icon-accent, #f59e0b)";
export function PuppyIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="listen" stroke="none">
        <path fill={gold} data-sv-motion="flop" d="M8.2 4.5C4 2 .3 9.5.8 13c.3 2 2 2.8 3.4 1.4 2-2 2.2-6.7 4-9.9ZM15.8 4.5C20 2 23.7 9.5 23.2 13c-.3 2-2 2.8-3.4 1.4-2-2-2.2-6.7-4-9.9Z" />
        <path fill="currentColor" fillRule="evenodd" d="M12 3c5.1 0 5.6 4.2 7.2 10.1 1 4.1-1 6.4-4.1 6.1l.5-3.6Q12 18 8.4 15.6l.5 3.6c-3.1.3-5.1-2-4.1-6.1C6.4 7.2 6.9 3 12 3ZM8.9 8.3a1.08 1.38 0 1 0 .01 0ZM15.1 8.3a1.08 1.38 0 1 0 .01 0ZM12 12c-4.8 0-1.5 3.3 0 3.3s4.8-3.3 0-3.3Z" />
        <path fill={gold} data-sv-motion="pant" d="M9.8 18q2.2-.8 4.4 0v1.9a2.2 2.2 0 0 1-4.4 0Z" />
      </g>
    </Artwork>
  );
}

export function HighFiveIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="five" stroke="none">
        <path fill="currentColor" fillRule="evenodd" d="M6.6 20v-1.8C-.8 10 .8 5.6 5.5 6.3 5.4 2.4 8.6.1 12 3.4c3.4-3.3 6.6-1 6.5 2.9 4.7-.7 6.3 3.7-1.1 11.9V20q0 2-2 2h-6.8q-2 0-2-2ZM5.7 8.3a1.2 1.55-24 1 0 .01 0ZM9.3 4.7a1.3 1.7-8 1 0 .01 0ZM14.7 4.7a1.3 1.7 8 1 0 .01 0ZM18.3 8.3a1.2 1.55 24 1 0 .01 0ZM12 9c-2.1 0-5.3 4.2-4.8 6.2.6 2.5 3.1 1.3 4.8 1.3s4.2 1.2 4.8-1.3C17.3 13.2 14.1 9 12 9Z" />
        <path fill={gold} d="M12 9.8c-1.6 0-4.5 3.8-4 5.2.5 1.7 2.4.6 4 .6s3.5 1.1 4-.6c.5-1.4-2.4-5.2-4-5.2Z" />
      </g>
    </Artwork>
  );
}

export function PeekKittenIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="curious">
        <path d="M3.3 14.4Q2 10.8 3.7 3.1L9 6q3-.8 6 0l5.3-2.9q1.7 7.7.4 11.3" />
        <g data-sv-motion="blink" fill="currentColor" stroke="none">
          <ellipse cx="8" cy="11.2" rx="1.25" ry="1.65" />
          <ellipse cx="16" cy="11.2" rx="1.25" ry="1.65" />
        </g>
        <path fill="currentColor" stroke="none" d="M12 13c-3.7 0-.8 2.6 0 2.6s3.7-2.6 0-2.6Z" />
      </g>
      <path d="M1 18h22"/>
      <g fill={gold} stroke="none">
        <rect x="3.3" y="15.3" width="5.2" height="6.7" rx="2.6" />
        <rect x="15.5" y="15.3" width="5.2" height="6.7" rx="2.6" />
      </g>
    </Artwork>
  );
}

export function WagIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <path d="M19 13Q23 11 22 6" strokeWidth="2.5" data-sv-motion="wag" />
      <path fill="currentColor" stroke="none" fillRule="evenodd" d="M4.6 7.2C5.7 1.8 13 1.5 13.5 7l.3 4h3.5q3.7 0 3.7 4v5a1.8 1.8 0 0 1-3.6.1l-.5-2.3H11l-.5 2.3a1.8 1.8 0 0 1-3.6 0v-7.5H5.5Q1 12.6 1 8.3q0-1.1 1.2-1.1ZM7.4 6.1a1.06 1.06 0 1 0 .01 0Z" />
      <path fill={gold} stroke="none" d="M10 5q0-3.3 3-1.6c1.6 1 3.5 4.3 2.5 6.2-1.2 2.7-5.5 1.6-5.5-1.2Z" />
    </Artwork>
  );
}

export function CatNapIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="purr">
        <path d="M3.5 10 3 3.2l6 3.3q3-.8 6 0l6-3.3-.5 6.8c2.8 7.3-2.8 11-8.5 11s-11.3-3.7-8.5-11Z" />
        <path d="M12 6.7v2.8" stroke={gold} strokeWidth="2.6" />
        <path d="M6.5 12q1.6 2 3.2 0m4.6 0q1.6 2 3.2 0" strokeWidth="1.65" />
        <path d="M12 14.5c-3.6 0-.8 2.8 0 2.8s3.6-2.8 0-2.8Z" stroke="none" fill="currentColor" />
        <path d="m1 14 3.6.7m-3 3 3.6-1m17.8-2.7-3.6.7m3 3-3.6-1" stroke={gold} strokeWidth="1.65" />
      </g>
    </Artwork>
  );
}

export function SupperIcon(props: IconProps) {
  return (
    <Artwork {...props}>
      <g data-sv-motion="treat">
        <path fill={gold} stroke="none" d="M6 6.5a2.1 2.1 0 1 1 3.5-1.4h5a2.1 2.1 0 1 1 3.5 1.4 2.1 2.1 0 1 1-3.5 1.4h-5A2.1 2.1 0 1 1 6 6.5Z" transform="rotate(-15 12 6.5)" />
      </g>
      <path d="M5.4 13.3h13.2q1.3 0 1.7 1.4l1.5 4.7q.5 1.6-1.3 1.6h-17q-1.8 0-1.3-1.6l1.5-4.7q.4-1.4 1.7-1.4Z" />
      <path d="M9 17q3 2.1 6 0" strokeWidth="1.55" />
    </Artwork>
  );
}
