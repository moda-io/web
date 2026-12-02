import React from "react";
import { SectionHeading, ShopButton } from "./ui";

const points = [
  {
    title: "Mix any store",
    body: "Pull tops, bottoms, and shoes from every brand you've saved into one view.",
  },
  {
    title: "Swipe to compare",
    body: "Flip through each row and see instantly what works together.",
  },
  {
    title: "Buy with confidence",
    body: "Know the whole outfit works before you check out at a single store.",
  },
];

export default function OutfitBuilder() {
  return (
    <section id="outfit-builder" className="scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <SectionHeading eyebrow="OUTFIT BUILDER" line1="Different stores?" line2="No problem.">
        See how pieces from different stores look together so you can shop
        with confidence.
      </SectionHeading>

      <div className="relative mx-auto mt-14 grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="glow -inset-x-16 -inset-y-10" />

        <div className="relative mx-auto w-full max-w-[340px]">
          <img
            src="/images/hero/outfit-builder.png"
            alt="Moda Outfit Builder with a green linen shirt, grey wide-leg trousers, and cream sneakers from different stores"
            className="w-full drop-shadow-[0_30px_50px_rgba(60,40,10,0.25)]"
            width={760}
            height={1576}
            loading="lazy"
            draggable="false"
          />
        </div>

        <div className="relative">
          <ol className="space-y-8">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-5">
                <span className="font-serif text-[34px] leading-none text-gold">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[26px] leading-tight">{p.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ShopButton className="mt-10">START BUILDING</ShopButton>
        </div>
      </div>
    </section>
  );
}
