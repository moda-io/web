import React from "react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../config";

const appStoreBadgeClass = "h-12 w-auto";
const googlePlayBadgeClass = "h-[45px] w-auto";

export function AppStoreBadge({ dark = false }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
      aria-label="Download on the App Store"
    >
      <img
        src={
          dark
            ? "/badges/download-on-the-app-store-white.svg"
            : "/badges/download-on-the-app-store-black.svg"
        }
        alt="Download on the App Store"
        className={appStoreBadgeClass}
        height={48}
        width={144}
      />
    </a>
  );
}

export function GooglePlayBadge() {
  return (
    <a
      href={GOOGLE_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
      aria-label="Get it on Google Play"
    >
      <img
        src="/badges/get-it-on-google-play.png"
        alt="Get it on Google Play"
        className={googlePlayBadgeClass}
        height={45}
        width={151}
      />
    </a>
  );
}

export function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Phone({ children, className = "", width = 220 }) {
  return (
    <div
      className={`phone-frame ${className}`}
      style={{ width }}
    >
      <div className="phone-notch" />
      <div className="phone-screen">{children}</div>
    </div>
  );
}

export function ProductThumb({ item, selected, onClick, size = "md" }) {
  const dim = size === "sm" ? "w-16 h-16" : "w-20 h-24";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${dim} shrink-0 overflow-hidden rounded-lg bg-[#eee9e0] ring-offset-2 ring-offset-black transition ${
        selected ? "ring-2 ring-white" : "ring-1 ring-white/10 hover:ring-white/40"
      }`}
      aria-pressed={selected}
      aria-label={`${item.brand} ${item.name}`}
    >
      <img src={item.img} alt="" className="h-full w-full object-cover" />
    </button>
  );
}

export function SectionHeading({ eyebrow, line1, line2, children }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-5 text-[11px] font-semibold tracking-[0.26em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-headline text-[42px] font-normal leading-[1.02] tracking-[-0.025em] sm:text-[56px] md:text-[72px]">
        <span className="block text-ink">{line1}</span>
        <span className="block text-gold">{line2}</span>
      </h2>
      {children && (
        <p className="mx-auto mt-6 max-w-xl font-headline text-[17px] leading-relaxed text-ink/75 md:text-[19px]">
          {children}
        </p>
      )}
    </div>
  );
}

export function HeartIcon({ filled = false, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5z"
        fill="currentColor"
      />
      <path d="M19 15c.2 1.8 1.2 2.8 3 3-1.8.2-2.8 1.2-3 3-.2-1.8-1.2-2.8-3-3 1.8-.2 2.8-1.2 3-3z" fill="currentColor" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShopButton({ children = "SHOP NOW", href = APP_STORE_URL, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-[13px] font-semibold tracking-[0.18em] text-white transition hover:bg-black/80 ${className}`}
    >
      <ExternalIcon />
      {children}
    </a>
  );
}

