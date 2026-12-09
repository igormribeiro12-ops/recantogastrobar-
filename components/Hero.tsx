"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { IMAGES } from "@/lib/data";
import { SITE } from "@/lib/site";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./providers/UIProvider";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const HEADLINE: { text: string; gold?: boolean }[][] = [
  [{ text: "Seu" }, { text: "barzinho" }],
  [{ text: "e" }, { text: "restaurante" }],
  [{ text: "em" }, { text: "Parauapebas", gold: true }],
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { requestReservation } = useUI();

  useGSAP(
    () => {
      const reveal = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", root.current);
      if (prefersReducedMotion()) {
        gsap.set(reveal, { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.set(reveal, { autoAlpha: 1 })
        .from("[data-hero-bg]", { scale: 1.25, autoAlpha: 0, duration: 2.6, ease: "power3.out" }, 0)
        .from("[data-hero-beam]", { autoAlpha: 0, scaleY: 0.4, transformOrigin: "top center", duration: 2.2, stagger: 0.2 }, 0.2)
        .from("[data-hero-badge]", { y: 24, autoAlpha: 0, duration: 1.2 }, 0.45)
        .from("[data-hero-word]", { yPercent: 120, rotate: 4, duration: 1.5, stagger: 0.075 }, 0.55)
        .from("[data-hero-sub]", { y: 26, autoAlpha: 0, duration: 1.3 }, 1.05)
        .from("[data-hero-cta]", { y: 26, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 1.2)
        .from("[data-hero-scroll]", { autoAlpha: 0, y: -10, duration: 1 }, 1.6);

      // Scrollytelling: conteúdo se afasta e o fundo aprofunda ao rolar
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to("[data-hero-content]", { yPercent: -22, autoAlpha: 0, ease: "none" }, 0)
        .to("[data-hero-photo]", { yPercent: 18, scale: 1.08, ease: "none" }, 0)
        .to("[data-hero-canvas]", { yPercent: -10, ease: "none" }, 0);
    },
    { scope: root },
  );

  return (
    <section
      id="inicio"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[640px] items-center justify-center overflow-hidden h-[100svh]"
    >
      {/* Fotografia do ambiente */}
      <div data-hero-bg data-hero-reveal className="absolute inset-0">
        <div data-hero-photo className="absolute inset-0">
          <Image
            src={IMAGES.hero}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.38] saturate-[0.85]"
          />
        </div>
      </div>

      {/* Feixes de luz de palco */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-full">
        <div
          data-hero-beam
          data-hero-reveal
          className="absolute -top-20 left-[18%] h-[95%] w-[38vw] origin-top -rotate-[14deg] blur-2xl"
          style={{ background: "linear-gradient(180deg, rgba(245,215,127,.22), rgba(200,125,40,.06) 55%, transparent)", clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }}
        />
        <div
          data-hero-beam
          data-hero-reveal
          className="absolute -top-20 right-[14%] h-[90%] w-[34vw] origin-top rotate-[16deg] blur-2xl"
          style={{ background: "linear-gradient(180deg, rgba(212,175,55,.18), rgba(200,125,40,.05) 55%, transparent)", clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }}
        />
      </div>

      {/* Partículas Three.js */}
      <div data-hero-canvas className="absolute inset-0 mix-blend-screen">
        <HeroCanvas />
      </div>

      {/* Vinhetas */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(13,8,6,.75)_75%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      {/* Conteúdo */}
      <div data-hero-content className="container relative z-10 flex flex-col items-center pb-24 pt-8 text-center">
        <p
          data-hero-badge
          data-hero-reveal
          className="glass mb-8 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-light sm:gap-3 sm:text-[11px] sm:tracking-[0.26em]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-gold-light motion-safe:animate-[pulse-ring_1.8s_ease-out_infinite]" />
            <span className="relative h-2 w-2 rounded-full bg-gold-light" />
          </span>
          Parauapebas • Seg a Dom a partir das 17h
        </p>

        <h1 id="hero-title" data-hero-reveal className="h-display text-[clamp(1.9rem,8vw,7.2rem)] font-medium">
          {HEADLINE.map((line, li) => (
            <span key={li} className="block">
              {line.map((w, wi) => (
                <span key={wi} className="-mt-[0.2em] inline-block overflow-hidden pb-[0.06em] pt-[0.2em] align-bottom">
                  <span data-hero-word className={`inline-block ${w.gold ? "text-gold-gradient" : ""}`}>
                    {w.text}
                    {wi < line.length - 1 && " "}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p data-hero-sub data-hero-reveal className="mt-7 max-w-xl text-[15px] leading-relaxed text-ink/80 sm:text-lg">
          Drinks autorais, gastronomia irresistível e a melhor música ao vivo da cidade. Viva a experiência{" "}
          <span className="font-semibold text-gold-light">{SITE.hashtag}</span>.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <div data-hero-cta data-hero-reveal className="w-full sm:w-auto">
            <Magnetic className="block sm:inline-block">
              <button type="button" onClick={() => requestReservation()} className="btn-gold group w-full sm:w-auto">
                Garantir Minha Mesa
                <ArrowRight size={16} className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
              </button>
            </Magnetic>
          </div>
          <div data-hero-cta data-hero-reveal className="w-full sm:w-auto">
            <Magnetic className="block sm:inline-block">
              <a href="#gastronomia" className="btn-glass w-full sm:w-auto">
                <UtensilsCrossed size={15} className="text-gold" />
                Explorar Cardápio
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#programacao"
        data-hero-scroll
        data-hero-reveal
        aria-label="Role para descobrir"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.4em] text-ink-muted md:bottom-8"
      >
        <span className="hidden sm:block [@media(max-height:820px)]:hidden">Role para descobrir</span>
        <span className="relative h-14 w-px overflow-hidden bg-gold/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-gold-light to-transparent motion-safe:animate-[scroll-line_2s_cubic-bezier(.65,0,.35,1)_infinite]" />
        </span>
      </a>
    </section>
  );
}
