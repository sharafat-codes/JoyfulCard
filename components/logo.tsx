import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * JoyfulCard brand mark — an envelope flap with a heart, drawn inline so it is
 * crisp at every size and needs no asset. Colors come from lib/site.ts.
 */
export function LogoMark({ className }: { className?: string }) {
  const { gradientFrom, gradientTo } = siteConfig.brand;
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7 shrink-0 select-none", className)}>
      <defs>
        <linearGradient id="jc-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={gradientFrom} />
          <stop offset="1" stopColor={gradientTo} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#jc-g)" />
      <path d="M8 12.5 16 18l8-5.5V22a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 8 22Z" fill="#fff" opacity=".95" />
      <path d="M8 11.5A1.5 1.5 0 0 1 9.5 10h13A1.5 1.5 0 0 1 24 11.5L16 17Z" fill="#fff" opacity=".75" />
      <path
        d="M16 15.2c-.9-1.1-2.6-1.1-3.3.1-.6 1 0 2.1 3.3 4.4 3.3-2.3 3.9-3.4 3.3-4.4-.7-1.2-2.4-1.2-3.3-.1Z"
        fill={gradientFrom}
      />
    </svg>
  );
}

const SIZES = {
  sm: { mark: "size-6", text: "text-base" },
  md: { mark: "size-7", text: "text-lg" },
  lg: { mark: "size-9", text: "text-2xl" },
} as const;

/** Full lockup (mark + wordmark), rendered as a link. */
export function Logo({
  href = "/",
  size = "md",
  wordmark = true,
  className,
  markClassName,
  onClick,
}: {
  href?: string;
  size?: keyof typeof SIZES;
  wordmark?: boolean;
  className?: string;
  markClassName?: string;
  onClick?: () => void;
}) {
  const s = SIZES[size];
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={`${siteConfig.name} home`}
      className={cn("flex items-center gap-2 tracking-tight text-foreground", s.text, className)}
    >
      <LogoMark className={cn(s.mark, markClassName)} />
      {wordmark && <span className="font-heading font-semibold tracking-tight">{siteConfig.name}</span>}
    </Link>
  );
}
