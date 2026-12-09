"use client";

import Image from "next/image";
import { useRef } from "react";
import { CalendarCheck, Clock, Mic2 } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LINEUP, type LineupEvent } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { useUI } from "./providers/UIProvider";

function LineupCard({ event, index }: { event: LineupEvent; index: number }) {
  const card = useRef<HTMLElement>(null);
  const { requestReservation } = useUI();

  /* Tilt 3D suave + reflexo que segue o cursor (somente ponteiro preciso). */
  useGSAP(
    (_, contextSafe) => {
      const el = card.current;
      if (!el || !contextSafe || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
      const inner = el.querySelector<HTMLElement>("[data-tilt]")!;
      const glare = el.querySelector<HTMLElement>("[data-glare]")!;
      const rx = gsap.quickTo(inner, "rotationX", { duration: 0.8, ease: "power3.out" });
      const ry = gsap.quickTo(inner, "rotationY", { duration: 0.8, ease: "power3.out" });

      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 12);
        rx((0.5 - py) * 10);
        gsap.to(glare, { autoAlpha: 1, x: `${(px - 0.5) * 100}%`, y: `${(py - 0.5) * 100}%`, duration: 0.6 });
      });
      const leave = contextSafe(() => {
        rx(0);
        ry(0);
        gsap.to(glare, { autoAlpha: 0, duration: 0.6 });
      });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: card },
  );

  return (
    <article ref={card} data-lineup-card className="group [perspective:1100px]">
      <div
        data-tilt
        className="glass relative flex h-full flex-col overflow-hidden rounded-[28px] shadow-card transition-[border-color] duration-500 [transform-style:preserve-3d] group-hover:border-gold/50"
      >
        {/* Iluminação de palco no topo */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center">
          <span className="h-[3px] w-24 rounded-b-full bg-gold-light shadow-[0_0_24px_6px_rgba(245,215,127,.55)] transition-all duration-700 ease-expo group-hover:w-40" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 z-10 h-[70%] w-[130%] -translate-x-1/2 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: "radial-gradient(60% 55% at 50% 0%, rgba(245,215,127,.28), rgba(200,125,40,.08) 45%, transparent 70%)",
          }}
        />
        <div
          data-glare
          aria-hidden
          className="pointer-events-none invisible absolute inset-0 z-30 opacity-0 mix-blend-soft-light"
          style={{ background: "radial-gradient(40% 40% at 50% 50%, rgba(255,240,200,.35), transparent 70%)" }}
        />

        {/* Foto */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={event.img}
            alt={`${event.name} — ${event.artist}`}
            fill
            sizes="(max-width: 768px) 92vw, 33vw"
            className="object-cover opacity-80 transition-transform duration-[1.6s] ease-expo group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c110c] via-[#1c110c]/30 to-transparent" />
          <span className="absolute left-5 top-6 z-20 font-display text-6xl font-semibold leading-none text-white/10">
            0{index + 1}
          </span>
          <span className="absolute right-5 top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-bg/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
            <Mic2 size={12} />
            {event.tag}
          </span>
        </div>

        {/* Conteúdo */}
        <div className="relative z-20 -mt-10 flex flex-1 flex-col px-6 pb-6 [transform:translateZ(40px)] md:px-7 md:pb-7">
          <p className="eyebrow">{event.day}</p>
          <h3 className="mt-2 font-display text-[1.7rem] font-semibold uppercase leading-tight tracking-[0.04em] text-ink">
            {event.name}
          </h3>
          <p className="mt-1 font-serif text-xl italic text-gold-light">{event.artist}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{event.description}</p>

          <div className="mt-6 flex items-center gap-2 text-sm text-ink">
            <Clock size={15} className="text-gold" />
            {event.time}
          </div>

          <div className="hairline my-6" />

          <button
            type="button"
            onClick={() => requestReservation(event.weekday)}
            className="btn-glass mt-auto w-full py-3.5 text-[11px]"
          >
            <CalendarCheck size={15} className="text-gold" />
            Reservar para este dia
          </button>
        </div>
      </div>
    </article>
  );
}

export function WeeklyLineup() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-lineup-card]", {
        y: 90,
        rotateX: -8,
        autoAlpha: 0,
        duration: 1.4,
        stagger: 0.15,
        scrollTrigger: { trigger: "[data-lineup-grid]", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="programacao" ref={root} aria-labelledby="lineup-title" className="relative py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(200,125,40,.12),transparent)]" />
      <div className="container relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="lineup-title"
            eyebrow="Lineup ao vivo"
            title="Agenda Semanal"
            accent="— o palco do Recanto"
          />
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted md:pb-3 md:text-right">
            Toda semana, artistas da região sobem ao palco para transformar seu jantar em show. Garanta a mesa antes que lote.
          </p>
        </div>

        <div data-lineup-grid className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3 lg:gap-8">
          {LINEUP.map((event, i) => (
            <LineupCard key={event.name} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
