import { cn } from "@/lib/utils";

type MascotProps = {
  className?: string;
};

export function Suro({ className }: MascotProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Suro, maskot hiu hijau"
    >
      <defs>
        <radialGradient id="suro-body" cx="38%" cy="28%" r="80%">
          <stop offset="0" stopColor="#7CFFB0" />
          <stop offset="0.55" stopColor="#2BD97B" />
          <stop offset="1" stopColor="#0E8A46" />
        </radialGradient>
        <linearGradient id="suro-belly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAFFF2" />
          <stop offset="1" stopColor="#BCF5D4" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="208" rx="58" ry="10" fill="#000" opacity="0.35" />

      <path
        d="M100 26 128 78 72 78Z"
        fill="#0E8A46"
        stroke="#00F0FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M100 38 116 70 84 70Z"
        fill="#12A150"
        opacity="0.8"
      />

      <ellipse cx="100" cy="132" rx="72" ry="74" fill="url(#suro-body)" />
      <ellipse cx="100" cy="158" rx="46" ry="44" fill="url(#suro-belly)" opacity="0.9" />

      <ellipse cx="70" cy="114" rx="22" ry="24" fill="#ffffff" />
      <ellipse cx="130" cy="114" rx="22" ry="24" fill="#ffffff" />
      <circle cx="74" cy="118" r="11" fill="#0A0B1E" />
      <circle cx="126" cy="118" r="11" fill="#0A0B1E" />
      <circle cx="78" cy="113" r="4" fill="#ffffff" />
      <circle cx="130" cy="113" r="4" fill="#ffffff" />

      <path
        d="M78 150c8 10 36 10 44 0"
        fill="none"
        stroke="#0A0B1E"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M88 149l4 8 4-8M104 149l4 8 4-8"
        fill="#ffffff"
        stroke="#0A0B1E"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <ellipse cx="52" cy="104" rx="8" ry="4" fill="#FF2A85" opacity="0.55" />
      <ellipse cx="148" cy="104" rx="8" ry="4" fill="#FF2A85" opacity="0.55" />

      <path
        d="M40 150c-12 16-10 34 4 40"
        fill="none"
        stroke="#0E8A46"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M160 150c12 16 10 34-4 40"
        fill="none"
        stroke="#0E8A46"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Boyo({ className }: MascotProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Boyo, maskot buaya biru dengan pita merah muda"
    >
      <defs>
        <radialGradient id="boyo-body" cx="40%" cy="26%" r="82%">
          <stop offset="0" stopColor="#8AD8FF" />
          <stop offset="0.55" stopColor="#2E9BE6" />
          <stop offset="1" stopColor="#1B5FB0" />
        </radialGradient>
        <linearGradient id="boyo-belly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8F6FF" />
          <stop offset="1" stopColor="#B9E0FA" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="208" rx="60" ry="10" fill="#000" opacity="0.35" />

      <path
        d="M62 56c6-14 20-24 38-24s32 10 38 24c-16-6-24-2-38-2s-22-4-38 2Z"
        fill="#1B5FB0"
        stroke="#00F0FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      <rect x="34" y="66" width="132" height="112" rx="58" fill="url(#boyo-body)" />

      <ellipse cx="100" cy="156" rx="44" ry="38" fill="url(#boyo-belly)" opacity="0.9" />

      <path
        d="M58 118h84c6 0 10 8 10 14 0 12-10 22-22 22H70c-12 0-22-10-22-22 0-6 4-14 10-14Z"
        fill="#2E9BE6"
        stroke="#0A0B1E"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.55"
      />

      <ellipse cx="72" cy="104" rx="20" ry="23" fill="#ffffff" />
      <ellipse cx="128" cy="104" rx="20" ry="23" fill="#ffffff" />
      <circle cx="76" cy="107" r="10" fill="#0A0B1E" />
      <circle cx="124" cy="107" r="10" fill="#0A0B1E" />
      <circle cx="80" cy="103" r="3.6" fill="#ffffff" />
      <circle cx="128" cy="103" r="3.6" fill="#ffffff" />

      <path
        d="M74 150c9 8 43 8 52 0"
        fill="none"
        stroke="#0A0B1E"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M84 150l3 7 3-7M98 152l3 7 3-7M112 150l3 7 3-7"
        fill="#ffffff"
        stroke="#0A0B1E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <g transform="translate(122 52) rotate(12)">
        <path
          d="M0 8C-10-2-26 0-26 10c0 10 16 12 26 2 10 10 26 8 26-2C26 0 10-2 0 8Z"
          fill="#FF2A85"
          stroke="#ff74ab"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="9" r="6" fill="#B5179E" />
      </g>

      <path
        d="M36 152c-10 14-8 30 4 36"
        fill="none"
        stroke="#1B5FB0"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M164 152c10 14 8 30-4 36"
        fill="none"
        stroke="#1B5FB0"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NewsReporter({ className }: MascotProps) {
  return (
    <svg
      viewBox="0 0 240 260"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Suro reporter memegang mikrofon berita"
    >
      <defs>
        <radialGradient id="rep-body" cx="38%" cy="28%" r="80%">
          <stop offset="0" stopColor="#7CFFB0" />
          <stop offset="0.55" stopColor="#2BD97B" />
          <stop offset="1" stopColor="#0E8A46" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="248" rx="66" ry="10" fill="#000" opacity="0.35" />

      <path d="M120 40 150 96 90 96Z" fill="#0E8A46" stroke="#00F0FF" strokeWidth="1.5" strokeLinejoin="round" />

      <ellipse cx="120" cy="156" rx="76" ry="78" fill="url(#rep-body)" />

      <path
        d="M64 150c10-14 26-22 56-22s46 8 56 22l-8 52H72Z"
        fill="#131633"
        stroke="#00F0FF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M120 128v74" stroke="#00F0FF" strokeWidth="1.6" opacity="0.6" />
      <path d="M120 140l18 12-18 12-18-12Z" fill="#FF2A85" opacity="0.9" />

      <ellipse cx="92" cy="138" rx="20" ry="22" fill="#ffffff" />
      <ellipse cx="148" cy="138" rx="20" ry="22" fill="#ffffff" />
      <circle cx="96" cy="141" r="10" fill="#0A0B1E" />
      <circle cx="144" cy="141" r="10" fill="#0A0B1E" />
      <circle cx="100" cy="137" r="3.6" fill="#ffffff" />
      <circle cx="148" cy="137" r="3.6" fill="#ffffff" />

      <path d="M100 172c7 9 33 9 40 0" fill="none" stroke="#0A0B1E" strokeWidth="5" strokeLinecap="round" />

      <path d="M186 168c16-6 22 6 18 18" fill="none" stroke="#0E8A46" strokeWidth="12" strokeLinecap="round" />
      <g transform="rotate(-24 200 178)">
        <rect x="196" y="150" width="12" height="34" rx="5" fill="#131633" stroke="#00F0FF" strokeWidth="1.5" />
        <rect x="193" y="138" width="18" height="20" rx="9" fill="#FF2A85" stroke="#ff74ab" strokeWidth="1.5" />
        <rect x="197" y="142" width="10" height="12" rx="5" fill="#B5179E" />
      </g>
      <path d="M54 172c-14-6-20 6-16 18" fill="none" stroke="#0E8A46" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}
