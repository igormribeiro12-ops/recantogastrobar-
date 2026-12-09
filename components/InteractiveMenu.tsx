"use client";

import { useMemo, useRef, useState } from "react";
import { BookOpen } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { MENU, MENU_CATEGORIES, type MenuCategory } from "@/lib/data";
import { cn } from "@/lib/utils";
import { MenuCard } from "./MenuCard";
import { SectionHeading } from "./ui/SectionHeading";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./providers/UIProvider";

type Filter = "todos" | MenuCategory;
const GRID_LIMIT = 6;

export function InteractiveMenu() {
  const root = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [filter, setFilter] = useState<Filter>("todos");
  const { openMenu } = useUI();

  const items = useMemo(() => {
    const list = filter === "todos" ? MENU : MENU.filter((m) => m.category === filter);
    // destaques primeiro
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, GRID_LIMIT);
  }, [filter]);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-menu-tabs]", {
        y: 30,
        autoAlpha: 0,
        duration: 1.2,
        scrollTrigger: { trigger: "[data-menu-tabs]", start: "top 88%" },
      });
      gsap.from("[data-menu-card]", {
        y: 70,
        autoAlpha: 0,
        duration: 1.3,
        stagger: 0.09,
        scrollTrigger: { trigger: "[data-menu-grid]", start: "top 82%" },
      });
    },
    { scope: root },
  );

  /* Indicador deslizante das abas */
  useGSAP(
    () => {
      const btn = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${filter}"]`);
      const ind = indicatorRef.current;
      if (!btn || !ind) return;
      const place = (instant: boolean) =>
        gsap.to(ind, {
          x: btn.offsetLeft,
          width: btn.offsetWidth,
          duration: instant ? 0 : 0.6,
          ease: "expo.out",
        });
      place(false);
      // mantém a aba ativa visível no scroll horizontal (mobile) sem mexer no scroll da página
      const bar = tabsRef.current!;
      if (bar.scrollWidth > bar.clientWidth) {
        bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
      }
      const onResize = () => place(true);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    },
    { dependencies: [filter], scope: tabsRef },
  );

  /* Transição fluida ao trocar de categoria: sai → troca → entra */
  const changeFilter = contextSafe((next: Filter) => {
    if (next === filter) return;
    if (prefersReducedMotion()) return setFilter(next);
    gsap.to("[data-menu-card]", {
      y: 24,
      autoAlpha: 0,
      duration: 0.35,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        setFilter(next);
        requestAnimationFrame(() =>
          gsap.fromTo(
            root.current!.querySelectorAll("[data-menu-card]"),
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07, ease: "expo.out" },
          ),
        );
      },
    });
  });

  return (
    <section id="gastronomia" ref={root} aria-labelledby="menu-title" className="relative bg-bg-secondary/40 py-24 md:py-36">
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="menu-title"
            eyebrow="Gastronomia & Drinks"
            title="Cardápio do Recanto"
            accent="para pedir, dividir e repetir"
            intro="Porções generosas, panelinhas borbulhando e um bar que leva a coquetelaria a sério. Tudo pensado para acompanhar a música e a boa conversa."
          />
          <Magnetic className="hidden lg:inline-block">
            <button type="button" onClick={() => openMenu(filter)} className="btn-glass">
              <BookOpen size={16} className="text-gold" />
              Cardápio completo
            </button>
          </Magnetic>
        </div>

        {/* Abas */}
        <div data-menu-tabs className="-mx-5 mt-12 px-5 md:mx-0 md:px-0">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Categorias do cardápio"
            className="no-scrollbar glass relative inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5"
          >
            <span
              ref={indicatorRef}
              aria-hidden
              className="absolute left-0 top-1.5 h-[calc(100%-12px)] rounded-full bg-gradient-to-r from-gold to-gold-light shadow-[0_6px_24px_-6px_rgba(212,175,55,.7)]"
            />
            {MENU_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                data-tab={c.id}
                aria-selected={filter === c.id}
                aria-controls="menu-grid"
                onClick={() => changeFilter(c.id)}
                className={cn(
                  "relative z-10 shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500",
                  filter === c.id ? "text-bg" : "text-ink/70 hover:text-ink",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="menu-grid"
          role="tabpanel"
          data-menu-grid
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => openMenu(filter)} className="btn-gold w-full sm:w-auto">
            <BookOpen size={16} />
            Ver cardápio completo
          </button>
        </div>
      </div>
    </section>
  );
}
