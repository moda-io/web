import React, { useMemo, useState } from "react";
import { colorPieces } from "../data/catalog";
import { SectionHeading } from "./ui";

function hueDistance(a, b) {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}

export default function ColorSearch() {
  const [hue, setHue] = useState(22);
  const color = `hsl(${hue} 42% 38%)`;

  const ranked = useMemo(
    () =>
      [...colorPieces]
        .map((item) => ({ ...item, dist: hueDistance(item.hue, hue) }))
        .sort((a, b) => a.dist - b.dist),
    [hue]
  );

  const matches = ranked.filter((item) => item.dist < 40).slice(0, 8);

  return (
    <section id="color" className="scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <SectionHeading eyebrow="PRECISION COLOR SEARCH" line1="You know the color." line2="Forget the name.">
        Pick the exact shade and Moda finds the clothes. No more guessing
        whether it's called rust, terracotta, or burnt orange.
      </SectionHeading>

      <div className="relative mx-auto mt-14 max-w-6xl">
        <div className="glow -inset-x-10 -inset-y-16" />
        <div className="relative grid gap-10 rounded-[32px] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(80,60,30,0.45)] md:p-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-12">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-muted">YOUR SHADE</p>
            <div
              className="mt-4 aspect-[4/3] w-full rounded-2xl transition-colors duration-200 lg:aspect-square"
              style={{ background: color }}
            />
            <input
              type="range"
              min="0"
              max="359"
              value={hue}
              onChange={(e) => setHue(Number(e.target.value))}
              className="hue-slider mt-6 w-full"
              aria-label="Pick a color"
            />
            <p className="mt-3 text-[13px] text-muted">
              Drag to pick a shade. Matches update instantly.
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-[28px]">Matching pieces</h3>
              <span className="text-[12px] text-muted">{matches.length} results</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {matches.map((item) => (
                <article key={item.id}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#efebe4]">
                    <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
                    <span
                      className="absolute left-2 top-2 h-4 w-4 rounded-full ring-2 ring-white"
                      style={{ background: item.color }}
                    />
                  </div>
                  <p className="mt-2.5 text-[10px] font-medium tracking-[0.22em] text-muted">
                    {item.brand.toUpperCase()}
                  </p>
                  <p className="truncate font-headline text-[15px]">{item.name}</p>
                  <p className="font-headline text-[15px] font-medium">${item.price}</p>
                </article>
              ))}
              {matches.length === 0 && (
                <p className="col-span-full py-10 text-center text-muted">
                  Nothing in this demo at that shade. The app searches far more.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
