import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * InvitifyCard brand mark — a card caught mid-open, with a sparkle escaping it.
 * Drawn inline so it is crisp at every size and needs no asset; app/icon.svg
 * and public/logo.png are the same drawing. Colors come from lib/site.ts.
 */
export function LogoMark({ className }: { className?: string }) {
  const { gradientFrom, gradientTo } = siteConfig.brand;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-7 shrink-0 select-none", className)}>
      <defs>
        <linearGradient id="inv-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={gradientFrom} />
          <stop offset="1" stopColor={gradientTo} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#inv-g)" />
      <path d="M20 20 L32 24 L32 50 L20 46 Z" fill="#fff" opacity=".6" />
      <path d="M32 24 L46 18 L46 44 L32 50 Z" fill="#fff" />
      <path
        d="M47 7.5 C47.88 12.12 47.88 12.12 52.5 13 C47.88 13.88 47.88 13.88 47 18.5 C46.12 13.88 46.12 13.88 41.5 13 C46.12 12.12 46.12 12.12 47 7.5Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

const SIZES = {
  sm: { mark: "size-6", text: "text-[17px]" },
  md: { mark: "size-7", text: "text-xl" },
  lg: { mark: "size-9", text: "text-[28px]" },
} as const;

/** Full lockup (mark + wordmark), rendered as a link. The wordmark is Outfit. */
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
      className={cn("flex items-center gap-2 text-foreground", s.text, className)}
    >
      <LogoMark className={cn(s.mark, markClassName)} />
      {wordmark && (
        // "Invitify" + "Card" in the brand colour: matches the domain and stays
        // readable as one word at header size.
        <span className="font-semibold tracking-[-0.01em] [font-family:var(--font-outfit)]">
          Invitify<span className="text-primary">Card</span>
        </span>
      )}
    </Link>
  );
}
