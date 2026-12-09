"use client";

import Image from "next/image";
import { useRef } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { GALLERY } from "@/lib/data";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Magnetic } from "./ui/Magnetic";

const MARQUEE = ["Drinks autorais", "Gastronomia regional", "Música ao vivo", "Av. dos Ipês", SITE.hashtag];

/* Posições da grade assimétrica (desktop: 4 colunas × 3 linhas) */
const TILE_LAYOUT = [
  "col-span-2 md:col-span-2 md:row-span-2",
  "md:row-span-2",
  "",
  "md:row-span-2",
  "",
  "col-span-2 md:col-span-2",
];

function MarqueeRow({ reverse, outline }: { reverse?: boolean; outline?: boolean }) {
  return (
    <div data-marquee-row data-reverse={reverse ? "" : undefined} className="flex w-max will-change-transform">
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
          {MARQUEE.map((t) => (
            <span key={t} className="flex items-center">
              <span
                className={cn(
                  "whitespace-nowrap px-6 font-display text-[clamp(2.2rem,6vw,5.5rem)] uppercase leading-none tracking-[0.04em] md:px-10",
                  outline ? "text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,.55)]" : "text-ink",
                )}
              >
                {t}
              </span>
              <span className="text-[clamp(1rem,2vw,1.6rem)] text-gold">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const rows = gsap.utils.toArray<HTMLElement>("[data-marquee-row]");

      if (!reduce) {
        /* Marquee infinito; acelera com a velocidade do scroll e volta ao ritmo base. */
        const loops = rows.map((row) =>
          row.hasAttribute("data-reverse")
            ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 38, ease: "none", repeat: -1 })
            : gsap.to(row, { xPercent: -50, duration: 32, ease: "none", repeat: -1 }),
        );
        ScrollTrigger.create({
          trigger: "[data-marquee]",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 5);
            loops.forEach((l) => {
              gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true });
              gsap.to(l, { timeScale: 1, duration: 1.4, delay: 0.2, ease: "power2.out" });
            });
          },
        });

        gsap.from("[data-tile]", {
          y: 80,
          autoAlpha: 0,
          scale: 0.94,
          duration: 1.4,
          stagger: { each: 0.1, from: "random" },
          scrollTrigger: { trigger: "[data-gallery]", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>("[data-tile-img]").forEach((img) =>
          gsap.fromTo(
            img,
            { yPercent: -8 },
            { yPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          ),
        );
        gsap.from("[data-exp-head] > *", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1.2,
          scrollTrigger: { trigger: "[data-exp-head]", start: "top 85%" },
        });
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="exp-title" className="relative overflow-hidden py-24 md:py-32">
      {/* Faixa tipográfica infinita */}
      <div data-marquee className="mask-fade-x relative -rotate-[1.5deg] space-y-2 border-y border-line bg-bg-secondary/60 py-6 md:py-8">
        <MarqueeRow />
        <MarqueeRow reverse outline />
      </div>

      <div className="container mt-24 md:mt-32">
        <div data-exp-head className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Experiência &amp; Social</p>
            <h2 id="exp-title" className="h-display text-[clamp(2.4rem,7vw,5rem)]">
              <span className="text-gold-gradient">{SITE.hashtag}</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-muted">
              Noites que viram memória. Marque a gente nas suas fotos e apareça no nosso feed.
            </p>
          </div>
          <Magnetic>
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="btn-gold">
              <Instagram size={17} />
              Seguir no Instagram
            </a>
          </Magnetic>
        </div>

        <div
          data-gallery
          className="mt-12 grid auto-rows-[44vw] grid-cols-2 gap-3 sm:auto-rows-[260px] md:mt-16 md:auto-rows-[220px] md:grid-cols-4 md:gap-4 lg:auto-rows-[260px]"
        >
          {GALLERY.map((g, i) => (
            <a
              key={g.img}
              data-tile
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${g.alt} — ver no Instagram`}
              className={cn("group relative overflow-hidden rounded-[22px] border border-line", TILE_LAYOUT[i])}
            >
              <div data-tile-img className="absolute -inset-y-[10%] inset-x-0">
                <Image
                  src={g.img}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/0 to-bg/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gold/0 transition-colors duration-500 group-hover:bg-gold/10" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">{g.label}</span>
                <span className="grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-gold text-bg opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="text-gold-light underline-offset-4 hover:underline">
            {SITE.instagramHandle}
          </a>
        </p>
      </div>
    </section>
  );
}
