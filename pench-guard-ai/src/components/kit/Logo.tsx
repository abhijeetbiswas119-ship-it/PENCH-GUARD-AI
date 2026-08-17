import { cn } from "@/lib/utils";

/** Minimal tiger-stripe inspired shield mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("shrink-0", className)} aria-label="PenchGuard AI">
      <defs>
        <linearGradient id="pg-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="100%" stopColor="var(--color-info)" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.5 4.5 8v13c0 8.4 6.3 14.6 15.5 17.5C29.2 35.6 35.5 29.4 35.5 21V8L20 2.5Z"
        fill="oklch(0.23 0.02 162)"
        stroke="url(#pg-logo)"
        strokeWidth="1.6"
      />
      <g stroke="url(#pg-logo)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M13 14.5c1.6 1.4 2.2 3.4 2 6.2" />
        <path d="M20 12.5c.4 3 .4 6.6-.3 10.6" />
        <path d="M27 14.5c-1.6 1.4-2.2 3.4-2 6.2" />
        <path d="M15 27.5c2.6 1.5 7.4 1.5 10 0" opacity=".7" />
      </g>
    </svg>
  );
}
