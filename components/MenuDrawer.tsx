"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, SearchX } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { MENU, MENU_CATEGORIES, type MenuCategory } from "@/lib/data";
import { cn, formatBRL, normalize } from "@/lib/utils";
import { useUI } from "./providers/UIProvider";
import { useSmoothScroll } from "./providers/SmoothScroll";

type Filter = "todos" | MenuCategory;

export function MenuDrawer() {
  const { menuOpen, menuFilter, closeMenu } = useUI();
  const { lenis } = useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("todos");

  useEffect(() => {
    if (menuOpen) setFilter(menuFilter);
  }, [menuOpen, menuFilter]);

  const groups = useMemo(() => {
    const q = normalize(query);
    const match = MENU.filter(
      (m) =>
        (filter === "todos" || m.category === filter) &&
        (!q || normalize([m.name, m.description, ...m.ingredients].join(" ")).includes(q)),
    );
    return MENU_CATEGORIES.filter((c) => c.id !== "todos")
      .map((c) => ({ ...c, items: match.filter((m) => m.category === c.id) }))
      .filter((g) => g.items.length);
  }, [query, filter]);

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  /* Abrir / fechar */
  useGSAP(
    () => {
      const el = root.current!;
      const fast = prefersReducedMotion();
      if (menuOpen) {
        lastFocus.current = document.activeElement as HTMLElement;
        lenis?.stop();
        document.body.style.overflow = "hidden";
        gsap
          .timeline()
          .set(el, { autoAlpha: 1 })
          .fromTo("[data-drawer-backdrop]", { opacity: 0 }, { opacity: 1, duration: fast ? 0 : 0.5, ease: "power2.out" }, 0)
          .fromTo("[data-drawer-panel]", { xPercent: 100 }, { xPercent: 0, duration: fast ? 0 : 0.9, ease: "expo.out" }, 0)
          .fromTo("[data-drawer-item]", { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: fast ? 0 : 0.7, stagger: 0.03 }, fast ? 0 : 0.25);
        setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 350);
      } else if (Number(gsap.getProperty(el, "opacity")) > 0) {
        lenis?.start();
        document.body.style.overflow = "";
        gsap
          .timeline({ onComplete: () => gsap.set(el, { autoAlpha: 0 }) })
          .to("[data-drawer-panel]", { xPercent: 100, duration: fast ? 0 : 0.6, ease: "expo.in" }, 0)
          .to("[data-drawer-backdrop]", { opacity: 0, duration: fast ? 0 : 0.5 }, 0.1);
        lastFocus.current?.focus({ preventScroll: true });
      }
    },
    { dependencies: [menuOpen], scope: root },
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <div ref={root} className="invisible fixed inset-0 z-[70] opacity-0" aria-hidden={!menuOpen}>
      <div data-drawer-backdrop onClick={closeMenu} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <aside
        data-drawer-panel
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-[600px] flex-col border-l border-line bg-bg shadow-2xl"
      >
        {/* Cabeçalho */}
        <div className="border-b border-line px-5 pb-5 pt-6 md:px-8 md:pt-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Recanto Gastrobar</p>
              <h2 id="drawer-title" className="h-display mt-2 text-3xl">
                Cardápio completo
              </h2>
            </div>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Fechar cardápio"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
            >
              <X size={20} />
            </button>
          </div>

          <label className="relative mt-6 block">
            <span className="sr-only">Buscar prato, drink ou ingrediente</span>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por prato ou ingrediente… (ex.: camarão)"
              className="field pl-12"
            />
          </label>

          <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {MENU_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
                  filter === c.id ? "border-gold bg-gold text-bg" : "border-line text-ink/70 hover:border-gold/50 hover:text-ink",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lista */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8">
          <p className="mb-4 text-xs text-ink-muted" aria-live="polite">
            {total} {total === 1 ? "item encontrado" : "itens encontrados"}
          </p>

          {groups.length === 0 && (
            <div className="flex flex-col items-center py-16 text-center text-ink-muted">
              <SearchX size={36} className="mb-4 text-gold/60" />
              <p>Nada encontrado para “{query}”.</p>
              <button type="button" onClick={() => setQuery("")} className="mt-4 text-sm text-gold-light underline underline-offset-4">
                Limpar busca
              </button>
            </div>
          )}

          {groups.map((g) => (
            <section key={g.id} className="mb-10 last:mb-4">
              <h3 data-drawer-item className="mb-4 flex items-center gap-3 font-display text-sm uppercase tracking-editorial text-gold">
                {g.label}
                <span className="hairline flex-1" />
              </h3>
              <ul className="space-y-2">
                {g.items.map((m) => (
                  <li
                    key={m.id}
                    data-drawer-item
                    className="flex gap-4 rounded-2xl p-2 transition-colors duration-300 hover:bg-white/[0.03]"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={m.img} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-semibold leading-snug text-ink">{m.name}</h4>
                        <span className="shrink-0 font-serif text-lg font-semibold text-gold-light">
                          {m.priceFrom && <span className="mr-1 font-sans text-[10px] font-normal uppercase text-ink-muted">a partir de</span>}
                          {formatBRL(m.price)}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">{m.description}</p>
                      {m.badges && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {m.badges.map((b) => (
                            <span key={b} className="rounded-full border border-gold/30 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <p className="mt-8 border-t border-line pt-6 text-center text-[11px] leading-relaxed text-ink-muted/70">
            Preços sujeitos a alteração. Consulte disponibilidade com nossa equipe.
          </p>
        </div>
      </aside>
    </div>
  );
}
