import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function mergeIco(className?: string) {
  return className ? `mc-ico ${className}` : 'mc-ico';
}

export function CopyIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect x="9" y="9" width="11" height="11" />
      <path d="M5 15H4V4h11v1" />
    </svg>
  );
}

export function CheckIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function MenuIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function InfoIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export function WarningIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 3L2 20h20L12 3z" />
      <line x1="12" y1="10" x2="12" y2="14" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function RefreshIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6L20 8.5" />
      <path d="M20 4v4.5h-4.5" />
    </svg>
  );
}

export function DiscordIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 5h16v11H9l-5 4V5z" />
    </svg>
  );
}

export function VoteIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 13h16v7H4v-7z" />
      <path d="M8 9l3 3 6-7" />
    </svg>
  );
}

export function RankIcon({ className, ...props }: IconProps) {
  return (
    <svg className={mergeIco(className)} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 19h16V8l-4 4-4-6-4 6-4-4v11z" />
    </svg>
  );
}

export function MeterPixelIcon({ kind }: { kind: 'host' | 'vote' | 'event' }) {
  return (
    <svg className="mc-meter__icon" viewBox="0 0 8 8" aria-hidden="true">
      {kind === 'host' && <path d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1zM3 2v4h2V2z" />}
      {kind === 'vote' && <path d="M1 0h6v3H1zM0 4h8v4H0zM3 5v1h2V5z" />}
      {kind === 'event' && <path d="M0 0h8v8H6V2H2v4h3V4H3v4H0z" />}
    </svg>
  );
}
