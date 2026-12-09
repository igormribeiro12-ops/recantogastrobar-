"use client";

import Image from "next/image";
import { useRef } from "react";
import { GlassWater, Snowflake } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES, MENU } from "@/lib/data";
import { formatBRL } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { useUI } from "./providers/UIProvider";

const DRINKS = MENU.filter((m) => m.category === "drinks" && !m.featured);

export function SignatureDrinks() {
  const root = useRef<HTMLElement>(null);
  const { openMenu } = useUI();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-drinks-img]",
        { yPercent: -12, scale: 1.15 },
        { yPercent: 12, scale: 1.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.from("[data-drinks-frame]", {
        clipPath: "inset(18% 18% 18% 18% round 32px)",
        duration: 1.8,
        ease: "expo.inOut",
        scrollTrigger: { trigger: "[data-drinks-frame]", start: "top 80%" },
      });
      gsap.from("[data-drinks-badge]", {
        y: 40,
        autoAlpha: 0,
        duration: 1.2,
        delay: 0.6,
        scrollTrigger: { trigger: "[data-drinks-frame]", start: "top 80%" },
      });
      gsap.from("[data-drink-row]", {
        x: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1.1,
        scrollTrigger: { trigger: "[data-drinks-list]", start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="drinks" ref={root} aria-labelledby="drinks-title" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-amber/10 blur-[120px]" />
      <div className="container grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Imagem */}
        <div className="relative">
          <div
            data-drinks-frame
            className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-line"
            style={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          >
            <Image
              data-drinks-img
              src={IMAGES.bar}
              alt="Bartender finalizando um drink autoral na caneca de cobre"
              fill
              sizes="(max-width: 1024px) 92vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
          </div>
          <div
            data-drinks-badge
            className="glass absolute -bottom-6 right-4 flex items-center gap-4 rounded-2xl px-5 py-4 shadow-card md:-right-8 md:bottom-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-light">
              <Snowflake size={22} />
            </span>
            <span>
              <span className="block font-display text-sm uppercase tracking-[0.12em] text-ink">Chopp trincando</span>
              <span className="block text-xs text-ink-muted">Servido na caneca congelada</span>
            </span>
          </div>
        </div>

        {/* Carta */}
        <div>
          <SectionHeading
            id="drinks-title"
            eyebrow="Bar autoral"
            title="Drinks & Chopp"
            accent="coquetelaria com sotaque paraense"
            intro="Do clássico bem executado ao autoral com frutas da região: nosso bar prepara cada drink na hora, com gelo cristalino e muita atenção aos detalhes."
          />

          <ul data-drinks-list className="mt-10 divide-y divide-line border-y border-line">
            {DRINKS.map((d) => (
              <li key={d.id} data-drink-row className="group flex items-center gap-5 py-5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line">
                  <Image src={d.img} alt="" fill sizes="56px" className="object-cover transition-transform duration-700 ease-expo group-hover:scale-125" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-base uppercase tracking-[0.08em] text-ink transition-colors group-hover:text-gold-light">
                      {d.name}
                    </h3>
                    {d.badges?.[0] && (
                      <span className="hidden rounded-full border border-gold/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold sm:inline">
                        {d.badges[0]}
                      </span>
                    )}
                    <span aria-hidden className="mb-1 hidden flex-1 border-b border-dotted border-gold/25 sm:block" />
                  </div>
                  <p className="mt-1 line-clamp-1 text-[13px] text-ink-muted">{d.description}</p>
                </div>
                <span className="shrink-0 font-serif text-xl font-semibold text-gold-light">{formatBRL(d.price)}</span>
              </li>
            ))}
          </ul>

          <button type="button" onClick={() => openMenu("drinks")} className="btn-glass mt-10">
            <GlassWater size={16} className="text-gold" />
            Ver carta de drinks
          </button>
        </div>
      </div>
    </section>
  );
}
