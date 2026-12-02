import React, { useState } from "react";
import { bottoms, colorPalettes, feedLooks, shoes, tops } from "./data/catalog";
import { APP_STORE_URL } from "./config";
import {
  AppStoreBadge,
  GooglePlayBadge,
  ArrowIcon,
  SectionHeading,
  SparkleIcon,
} from "./components/ui";
import OutfitBuilder from "./components/OutfitBuilder";
import AiOutfits from "./components/AiOutfits";
import ColorSearch from "./components/ColorSearch";

const sharedLook = [
  tops.find((t) => t.id === "t7"),
  bottoms.find((b) => b.id === "b1"),
  shoes.find((x) => x.id === "s3"),
];

const nav = [
  { href: "#outfit-builder", label: "Build Outfits" },
  { href: "#ai-outfits", label: "AI Outfits" },
  { href: "#color", label: "Precise Colors" },
  { href: "#discover", label: "Discover" },
  { href: "/team.html", label: "Team" },
];

function FeatureIcon({ name }) {
  const common = {
    width: 28,
    height: 28,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "eye") {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (name === "drop") {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M12 3s6 6.2 6 11a6 6 0 1 1-12 0c0-4.8 6-11 6-11z" />
      </svg>
    );
  }
  if (name === "sparkle") {
    return <SparkleIcon size={28} />;
  }
  if (name === "hanger") {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M12 7a2 2 0 1 0-2-2c0 1.2.8 1.7 2 2.5v1" />
        <path d="M3 18.5 12 11l9 7.5H3z" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox="0 0 24 24">
      <path d="M7 4h10v16l-5-3-5 3V4z" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="/" className="flex items-end gap-1">
          <span className="font-logo text-[28px] font-light leading-none tracking-[0.1em]">
            moda
          </span>
          <span className="mb-0.5 rounded-[3px] border border-black/15 bg-black/[0.04] px-1 py-px text-[8px] font-semibold tracking-[0.12em] text-ink/70">
            BETA
          </span>
        </a>
        <nav className="hidden items-center gap-10 text-[12px] font-semibold tracking-[0.12em] md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-ink/70 hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-white hover:bg-black/85 md:inline-flex"
        >
          DOWNLOAD APP <ArrowIcon />
        </a>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="text-lg">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && (
        <div className="border-t border-black/5 px-4 py-4 md:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold tracking-[0.12em]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={APP_STORE_URL}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white"
          >
            DOWNLOAD APP <ArrowIcon />
          </a>
        </div>
      )}
    </header>
  );
}

function HeroPhones() {
  return (
    <div className="relative mx-auto flex w-full items-center justify-center">
      <img
        src="/images/hero/hero.png?v=2"
        alt="Moda outfit builder, home feed, and color search"
        className="w-full"
        draggable="false"
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 md:grid-cols-[5fr_7fr] md:items-stretch md:px-8 md:pb-24 md:pt-16">
        <div className="relative z-10 md:flex md:flex-col">
          <div className="md:my-auto">
            <h1 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight md:text-6xl lg:text-7xl">
              Find clothes
              <br />
              you <span className="text-gold">love.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Finally, an easy way to shop.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-6 md:pb-[2%]">
            <AppStoreBadge />
            <GooglePlayBadge />
          </div>
        </div>
        <HeroPhones />
      </section>

      <section className="border-y border-black/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4 md:px-8 md:py-14">
          {[
            {
              icon: "hanger",
              href: "#outfit-builder",
              title: "Build outfits",
              body: "Mix pieces from different stores and see what works before you buy.",
            },
            {
              icon: "sparkle",
              href: "#ai-outfits",
              title: "AI outfits",
              isNew: true,
              body: "Start with one piece you love. Moda styles a full outfit around it.",
            },
            {
              icon: "drop",
              href: "#color",
              title: "Search exact colors",
              body: "Pick any color or shade and find clothes that match it.",
            },
            {
              icon: "eye",
              href: "#discover",
              title: "Personalized discovery",
              body: "A feed from hundreds of brands, tailored to your taste.",
            },
          ].map((item, i) => (
            <a
              key={item.title}
              href={item.href}
              className={`group md:px-5 ${i > 0 ? "md:border-l md:border-black/10" : ""}`}
            >
              <div className={`mb-4 ${item.isNew ? "text-gold" : "text-ink"}`}>
                <FeatureIcon name={item.icon} />
              </div>
              <h3 className="flex items-center gap-2 font-headline text-lg font-medium">
                {item.title}
                {item.isNew && (
                  <span className="rounded-full bg-gold px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-white">
                    NEW
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium tracking-[0.12em] text-ink/60 transition group-hover:gap-2 group-hover:text-ink">
                SEE IT <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </section>

      <OutfitBuilder />

      <AiOutfits />

      <ColorSearch />

      <section id="discover" className="scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="DISCOVERY" line1="Don't know what to search?" line2="We'll show you.">
          Hundreds of brands in one feed, designed around your taste. No more
          clicking through every store's website.
        </SectionHeading>
        <div className="relative mx-auto mt-14 max-w-6xl">
          <div className="glow -inset-x-10 -inset-y-10" />
          <div className="relative columns-2 gap-3 md:columns-4 md:gap-4">
            {feedLooks.map((look) => (
              <figure
                key={look.id}
                className="group relative mb-3 break-inside-avoid overflow-hidden rounded-xl bg-[#efebe4] md:mb-4"
              >
                <img
                  src={look.img}
                  alt={look.label}
                  className="w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-ink opacity-0 transition group-hover:opacity-100">
                  {look.label.toUpperCase()}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <article className="rounded-[28px] bg-white p-8 shadow-[0_20px_60px_-40px_rgba(80,60,30,0.4)] md:p-10">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold">COLOR ANALYSIS</p>
            <h3 className="mt-4 font-headline text-[34px] leading-[1.05] tracking-[-0.02em]">
              Find your colors.
              <br />
              <span className="text-gold">Then actually use them.</span>
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Color analysis that shapes how you discover and shop, not a quiz
              you take once and forget.
            </p>
            <div className="mt-8 space-y-5">
              {colorPalettes.map((palette) => (
                <div key={palette.name}>
                  <p className="mb-2 font-serif text-[17px]">
                    {palette.name.charAt(0) + palette.name.slice(1).toLowerCase().replace(/ (\w)/, (m) => m.toUpperCase())}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {palette.colors.map((c) => (
                      <span
                        key={`${palette.name}-${c}`}
                        className="h-8 w-8 rounded-full ring-1 ring-black/10"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[28px] bg-white p-8 shadow-[0_20px_60px_-40px_rgba(80,60,30,0.4)] md:p-10">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-gold">OUTFIT SHARING</p>
            <h3 className="mt-4 font-headline text-[34px] leading-[1.05] tracking-[-0.02em]">
              Style it for someone.
              <br />
              <span className="text-gold">Or ask what they think.</span>
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Build a look for a friend and send them a link they can shop
              straight from. Or share an outfit you put together and get a
              second opinion before you buy.
            </p>

            <div className="mt-8 rounded-2xl border border-black/[0.07] p-4">
              <div className="flex items-center justify-between">
                <p className="font-serif text-[19px]">Weekend look</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-white">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  SHARE LINK
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {sharedLook.map((item) => (
                  <div key={item.id}>
                    <img src={item.img} alt="" className="aspect-[4/5] w-full rounded-lg object-cover" />
                    <p className="mt-1.5 truncate text-[9px] font-medium tracking-[0.18em] text-muted">
                      {item.brand.toUpperCase()}
                    </p>
                    <p className="text-[13px] font-medium">${item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { who: "S", text: "Obsessed with the jacket. Buying it now", mine: false },
                { who: "M", text: "Love it, but I'd swap the shoes for something lighter", mine: false },
              ].map((c) => (
                <div key={c.text} className="flex items-start gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sand text-[11px] font-semibold text-gold">
                    {c.who}
                  </span>
                  <p className="rounded-2xl rounded-tl-sm bg-paper px-3.5 py-2 text-[14px] text-ink/80">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden px-4 py-24 md:px-8 md:py-32">
        <div className="glow" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="font-headline text-[42px] leading-[1.02] tracking-[-0.025em] md:text-[72px]">
            Shopping shouldn't be a chore.
            <br />
            <span className="text-gold">Moda makes it easy.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-headline text-lg text-ink/70">
            Free on iPhone and Android.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <AppStoreBadge />
            <GooglePlayBadge />
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-4 py-10 text-muted md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-logo text-2xl font-light tracking-[0.1em] text-ink">moda</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="/team.html" className="hover:text-ink">
              Team
            </a>
            <a href="/privacy-policy.html" className="hover:text-ink">
              Privacy Policy
            </a>
            <a href="/support.html" className="hover:text-ink">
              Support
            </a>
            <a href="/terms-of-service.html" className="hover:text-ink">
              Terms of Service
            </a>
          </nav>
          <p className="text-sm">
            Copyright © 2026 Moda Technologies Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
