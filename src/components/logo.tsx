import { siteConfig } from "@/config/site";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" fill="#1f4fe0" />
      <rect x="10.5" y="6.5" width="11" height="19" rx="3.2" fill="#fff" />
      <rect x="13.75" y="21.4" width="4.5" height="1.6" rx="0.8" fill="#1f4fe0" />
      <circle cx="23" cy="9" r="3.6" fill="#ff7a59" stroke="#1f4fe0" strokeWidth="1.6" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex min-w-0 items-center gap-2.5 text-lg font-semibold tracking-tight ${className}`}
    >
      <LogoMark className="size-8 shrink-0" />
      <span className="truncate">{siteConfig.companyName}</span>
    </span>
  );
}
