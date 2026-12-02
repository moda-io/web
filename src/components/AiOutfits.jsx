import React, { useEffect, useMemo, useState } from "react";
import { bottoms, shoes, tops } from "../data/catalog";
import { HeartIcon, SectionHeading, ShopButton, SparkleIcon } from "./ui";

const CATEGORIES = {
  top: { label: "Top", items: tops },
  bottom: { label: "Bottom", items: bottoms },
  shoes: { label: "Shoes", items: shoes },
};

const withCat = (cat) => (item) => ({ ...item, cat });
const pool = [
  ...tops.map(withCat("top")),
  ...bottoms.map(withCat("bottom")),
  ...shoes.map(withCat("shoes")),
];

// Pieces offered as starting points: a spread across categories and brands.
const STARTERS = [
  "t5", "s3", "t1", "t11", "s12", "b1", "t7", "s9", "t12", "s14", "t9", "s22", "b3", "t6", "s16", "t8",
]
  .map((id) => pool.find((p) => p.id === id))
  .filter(Boolean);

const LOADING_STEPS = [
  "Reading color and silhouette",
  "Matching across hundreds of brands",
  "Styling your look",
];

function analyze(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const chroma = (max - min) / 255;
  const light = (max + min) / 510;
  let hue = 0;
  if (max !== min) {
    const d = max - min;
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue = (hue * 60 + 360) % 360;
  }
  return { hue, light, neutral: chroma < 0.16 };
}

function colorName(hex) {
  const { hue, light, neutral } = analyze(hex);
  if (neutral) {
    if (light < 0.18) return "black";
    if (light < 0.42) return "charcoal";
    if (light < 0.72) return "grey";
    if (light < 0.9) return "stone";
    return "white";
  }
  if (hue < 15 || hue >= 340) return light < 0.35 ? "burgundy" : "red";
  if (hue < 45) return light > 0.6 ? "tan" : "rust";
  if (hue < 70) return "sand";
  if (hue < 100) return "olive";
  if (hue < 170) return "green";
  if (hue < 200) return "teal";
  if (hue < 250) return light < 0.35 ? "navy" : "denim blue";
  if (hue < 300) return "purple";
  return "pink";
}

function hueGap(a, b) {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}

function pairing(anchor, cand) {
  const a = analyze(anchor.color);
  const c = analyze(cand.color);
  const an = colorName(anchor.color);
  const cn = colorName(cand.color);
  let score;
  let reason;

  if (cand.cat === "bottom" && cn.includes("blue")) {
    score = a.neutral ? 0.92 : 0.84;
    reason = `Classic denim grounds the ${an} without competing`;
  } else if (a.neutral && c.neutral) {
    score = Math.abs(a.light - c.light) > 0.25 ? 0.88 : 0.74;
    reason =
      Math.abs(a.light - c.light) > 0.25
        ? `${cap(an)} and ${cn} — easy, high-contrast neutrals`
        : `Tonal ${an} and ${cn} for a quiet, clean look`;
  } else if (c.neutral) {
    score = 0.9;
    reason = `A ${cn} base lets the ${an} stand out`;
  } else if (a.neutral) {
    score = 0.82;
    reason = `Adds a hit of ${cn} to the ${an}`;
  } else if (hueGap(a.hue, c.hue) < 35) {
    score = 0.78;
    reason = `Same color family — ${an} and ${cn} read as one palette`;
  } else if (hueGap(a.hue, c.hue) > 140) {
    score = 0.72;
    reason = `${cap(an)} and ${cn} sit opposite on the wheel, so both pop`;
  } else {
    score = 0.45;
    reason = `A bolder ${an}-and-${cn} mix`;
  }

  // The point is mixing stores — nudge away from same-brand picks.
  if (cand.brand === anchor.brand) score -= 0.08;
  return { score, reason };
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

function styleOutfit(anchor, seed) {
  const rand = rng(hash(anchor.id) + seed * 7919);
  const ranked = pool
    .filter((p) => p.cat !== anchor.cat)
    .map((p) => {
      const { score, reason } = pairing(anchor, p);
      return { ...p, reason, score: score + rand() * 0.22 };
    })
    .sort((x, y) => y.score - x.score);

  const picks = Object.keys(CATEGORIES)
    .filter((cat) => cat !== anchor.cat)
    .map((cat) => ranked.find((p) => p.cat === cat));
  const pickedIds = new Set(picks.map((p) => p.id));
  const more = ranked.filter((p) => !pickedIds.has(p.id)).slice(0, 4);
  const match = (s) => Math.round(Math.min(98, Math.max(76, 62 + s * 36)));
  return {
    picks: picks.map((p) => ({ ...p, match: match(p.score) })),
    more,
  };
}

function ItemCard({ item, delay = 0, label }) {
  return (
    <article className="fade-up group" style={{ animationDelay: `${delay}ms` }}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#efebe4]">
        <img
          src={item.img}
          alt={`${item.brand} ${item.name}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {item.match && (
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm">
            <SparkleIcon size={11} className="text-gold" />
            {item.match}% match
          </span>
        )}
        {label && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-white">
            {label.toUpperCase()}
          </span>
        )}
      </div>
      <p className="mt-3 text-[10px] font-medium tracking-[0.22em] text-muted">
        {item.brand.toUpperCase()}
      </p>
      <p className="mt-0.5 truncate font-headline text-[16px]">{item.name}</p>
      <p className="mt-0.5 font-headline text-[15px] font-medium">${item.price}</p>
      {item.reason && (
        <p className="mt-2 text-[13px] leading-snug text-gold">{item.reason}</p>
      )}
    </article>
  );
}

function Skeleton() {
  return (
    <div>
      <div className="shimmer aspect-[4/5] rounded-lg" />
      <div className="shimmer mt-3 h-2.5 w-16 rounded" />
      <div className="shimmer mt-2 h-3.5 w-28 rounded" />
      <div className="shimmer mt-2 h-3 w-10 rounded" />
    </div>
  );
}

export default function AiOutfits() {
  const [anchorId, setAnchorId] = useState(STARTERS[0].id);
  const [seed, setSeed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);

  const anchor = STARTERS.find((s) => s.id === anchorId);
  const outfit = useMemo(() => styleOutfit(anchor, seed), [anchor, seed]);
  const total = anchor.price + outfit.picks.reduce((sum, p) => sum + p.price, 0);

  useEffect(() => {
    setLoading(true);
    setStep(0);
    const ticker = setInterval(() => setStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1)), 420);
    const done = setTimeout(() => setLoading(false), 1300);
    return () => {
      clearInterval(ticker);
      clearTimeout(done);
    };
  }, [anchorId, seed]);

  return (
    <section id="ai-outfits" className="scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <SectionHeading
        eyebrow={
          <span className="inline-flex items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3 py-1.5">
              <SparkleIcon size={12} /> AI OUTFITS
            </span>
            NEW
          </span>
        }
        line1="Love one piece?"
        line2="We'll style the rest."
      >
        Pick something you love and Moda's AI builds a complete outfit around
        it, with pieces from different stores that actually go together.
      </SectionHeading>

      <div className="relative mx-auto mt-14 max-w-6xl">
        <div className="glow -inset-x-10 -inset-y-16" />

        <div className="relative rounded-[32px] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(80,60,30,0.45)] md:p-10">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-muted">
              1 · CHOOSE A PIECE YOU LOVE
            </p>
            <p className="hidden text-[12px] text-muted sm:block">{STARTERS.length} pieces</p>
          </div>
          <div className="no-scrollbar -mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10">
            {STARTERS.map((item) => {
              const active = item.id === anchorId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAnchorId(item.id);
                    setSeed(0);
                  }}
                  className={`relative h-24 w-[76px] shrink-0 overflow-hidden rounded-lg transition ${
                    active ? "ring-2 ring-ink ring-offset-2" : "opacity-70 hover:opacity-100"
                  }`}
                  aria-pressed={active}
                  aria-label={`${item.brand} ${item.name}`}
                >
                  <img src={item.img} alt="" className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-8 border-t border-black/[0.06] pt-8 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
            <div>
              <p className="mb-4 text-[11px] font-medium tracking-[0.22em] text-muted">YOU LOVE</p>
              <div key={anchor.id} className="fade-up">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#efebe4]">
                  <img src={anchor.img} alt={`${anchor.brand} ${anchor.name}`} className="h-full w-full object-cover" />
                  <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-gold shadow">
                    <HeartIcon filled size={18} />
                  </span>
                </div>
                <p className="mt-2 text-center text-[13px] text-muted">{cap(colorName(anchor.color))}</p>
                <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-muted">
                  {anchor.brand.toUpperCase()}
                </p>
                <h3 className="mt-1 font-serif text-[26px] leading-tight">{anchor.name}</h3>
                <p className="mt-1 font-headline text-lg font-medium">${anchor.price}</p>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-muted">
                  <SparkleIcon size={12} className={`text-gold ${loading ? "sparkle-spin" : ""}`} />
                  {loading ? LOADING_STEPS[step].toUpperCase() + "…" : "2 · YOUR AI-STYLED OUTFIT"}
                </p>
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 1)}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-[12px] font-medium tracking-[0.12em] transition hover:border-black/40 disabled:opacity-40"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  RESTYLE
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {loading
                  ? [0, 1].map((i) => <Skeleton key={i} />)
                  : outfit.picks.map((item, i) => (
                      <ItemCard
                        key={`${seed}-${item.id}`}
                        item={item}
                        label={CATEGORIES[item.cat].label}
                        delay={i * 120}
                      />
                    ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.22em] text-muted">
                    FULL LOOK · 3 PIECES
                  </p>
                  <p className="mt-1 font-headline text-2xl font-medium">
                    {loading ? "—" : `$${total}`}
                  </p>
                </div>
                <ShopButton>SHOP THE LOOK</ShopButton>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-black/[0.06] pt-8">
            <h3 className="font-serif text-[28px]">More that go with it</h3>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {loading
                ? [0, 1, 2, 3].map((i) => <Skeleton key={i} />)
                : outfit.more.map((item, i) => (
                    <ItemCard key={`${seed}-${item.id}`} item={item} delay={240 + i * 80} />
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
