import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function TriangleLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="#00F0FF" />
          <stop offset="1" stopColor="#FF2A85" />
        </linearGradient>
      </defs>
      <path
        d="M16 3 29 27H3L16 3Z"
        stroke="url(#logo-grad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="rgba(0,240,255,0.06)"
      />
      <path
        d="M16 11 22 23H10L16 11Z"
        fill="url(#logo-grad)"
        opacity="0.85"
      />
    </svg>
  );
}

export function UserIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function SearchIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </svg>
  );
}

export function WhatsAppIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51H7.9c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.05 2C6.53 2 2.05 6.48 2.05 12c0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.28A9.93 9.93 0 0 0 12.05 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.2c-1.6 0-3.1-.44-4.38-1.2l-.31-.19-3.12.76.79-3.05-.2-.32A8.16 8.16 0 0 1 3.85 12c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.2-8.2 8.2Z" />
    </svg>
  );
}

export function InstagramIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M16.5 3c.3 1.9 1.4 3.3 3.2 3.7v2.5c-1.2.1-2.3-.2-3.3-.8v5.9a5.6 5.6 0 1 1-5.6-5.6c.3 0 .5 0 .8.05v2.6a3 3 0 1 0 2.1 2.9V3h2.8Z" />
    </svg>
  );
}

export function ChevronLeft({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}

export function ChevronRight({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function PauseIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

export function PlayIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 7 5.5Z" />
    </svg>
  );
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function UfoIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true" {...props}>
      <ellipse cx="40" cy="34" rx="30" ry="10" fill="#131633" stroke="#00F0FF" strokeWidth="1.5" />
      <path
        d="M24 34c0-11 7-19 16-19s16 8 16 19"
        fill="rgba(0,240,255,0.12)"
        stroke="#00F0FF"
        strokeWidth="1.5"
      />
      <circle cx="26" cy="35" r="2.2" fill="#FF2A85" />
      <circle cx="40" cy="37" r="2.2" fill="#FFD166" />
      <circle cx="54" cy="35" r="2.2" fill="#00F0FF" />
      <path d="M40 15v-6" stroke="#9D4EDD" strokeWidth="1.5" />
      <circle cx="40" cy="7" r="2" fill="#FF2A85" />
    </svg>
  );
}

export function CarIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 90 50" className={className} aria-hidden="true" {...props}>
      <path
        d="M10 34 20 22h34l10 8 16 2v6H10Z"
        fill="rgba(157,78,221,0.18)"
        stroke="#FF2A85"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M26 22 34 12h16l8 10"
        fill="rgba(0,240,255,0.12)"
        stroke="#00F0FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="38" r="5" fill="#0D0F26" stroke="#00F0FF" strokeWidth="1.4" />
      <circle cx="66" cy="38" r="5" fill="#0D0F26" stroke="#00F0FF" strokeWidth="1.4" />
    </svg>
  );
}
