import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function ArrowRight({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="16" height="16" className={className} {...props}>
      <path d="M4.5 12h14" />
      <path d="m13 6.5 5.5 5.5L13 17.5" />
    </svg>
  );
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <svg
      {...base}
      width="16"
      height="16"
      className={className}
      data-direction="down"
      {...props}
    >
      <path d="M12 4.5v14" />
      <path d="m6.5 13 5.5 5.5 5.5-5.5" />
    </svg>
  );
}

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="16" height="16" className={className} {...props}>
      <path d="M6.5 17.5 17.5 6.5" />
      <path d="M8 6.5h9.5V16" />
    </svg>
  );
}

export function CopyIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="14" height="14" className={className} {...props}>
      <rect x="8.5" y="8.5" width="10" height="10" rx="2" />
      <path d="M15.5 8.5v-1a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" />
    </svg>
  );
}

export function CheckIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="14" height="14" className={className} {...props}>
      <path d="m5 12.5 4.25 4.25L19 7" />
    </svg>
  );
}

export function SunIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="11" height="11" className={className} {...props}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.75v2M12 19.25v2M2.75 12h2M19.25 12h2M5.46 5.46l1.42 1.42M17.12 17.12l1.42 1.42M18.54 5.46l-1.42 1.42M6.88 17.12l-1.42 1.42" />
    </svg>
  );
}

export function MoonIcon({ className, ...props }: IconProps) {
  return (
    <svg {...base} width="11" height="11" className={className} {...props}>
      <path d="M20 15.2A8.2 8.2 0 0 1 8.8 4a8.25 8.25 0 1 0 11.2 11.2Z" />
    </svg>
  );
}

export function DiagnosticsIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      width="28"
      height="28"
      className={className}
      {...props}
    >
      <rect x="4.75" y="7.75" width="30.5" height="24.5" rx="4.25" />
      <path d="M10 21h4.8l2.8-6.4 4.3 11.7 2.9-6.5h5.2" />
      <circle cx="30" cy="21" r="1.15" fill="currentColor" stroke="none" />
      <path d="M9.75 12.5h4" />
    </svg>
  );
}

export function PerceptionIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      width="28"
      height="28"
      className={className}
      {...props}
    >
      <path d="m20 4.75 13.5 7.25v16L20 35.25 6.5 28V12L20 4.75Z" />
      <path d="M6.5 12 20 19.4 33.5 12M20 19.4v15.85" />
      <circle cx="20" cy="19.4" r="2" fill="currentColor" stroke="none" />
      <circle cx="13.25" cy="8.38" r="1" fill="currentColor" stroke="none" />
      <circle cx="26.75" cy="8.38" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
