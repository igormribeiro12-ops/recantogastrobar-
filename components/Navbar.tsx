"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./ui/Logo";
import { Magnetic } from "./ui/Magnetic";
import { useUI } from "./providers/UIProvider";
import { useSmoothScroll } from "./providers/SmoothScroll";

export function Navbar() {
  const { requestReservation } = useUI();
  const { lenis } = useSmoothScroll();
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Indicador magnético: pílula dourada que desliza até o link sob o cursor. */
  const movePill = useCallback((target: HTMLElement | null, instant = false) => {
    const pill = pillRef.current;
    const list = linksRef.current;
    if (!pill || !list) return;
    if (!target) {
      gsap.to(pill, { autoAlpha: 0, duration: 0.3 });
      return;
    }
    const l = list.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    gsap.to(pill, {
      x: r.left - l.left,
      width: r.width,
      autoAlpha: 1,
      duration: instant ? 0 : 0.55,
      ease: "expo.out",
    });
  }, []);

  const pillToActive = useCallback(
    (instant = false) => movePill(linksRef.current?.querySelector<HTMLElement>(`[data-nav="${active}"]`) ?? null, instant),
    [active, movePill],
  );

  useEffect(() => {
    pillToActive();
    const onResize = () => pillToActive(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pillToActive]);

  /* Seção ativa + estado "rolado" + esconder ao descer / mostrar ao subir. */
  useGSAP(() => {
    const triggers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(id),
      });
    });

    const nav = navRef.current!;
    const reduce = prefersReducedMotion();
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setScrolled(y > 40);
        if (reduce) return;
        const hide = self.direction === 1 && y > window.innerHeight * 0.8;
        gsap.to(nav, { yPercent: hide ? -130 : 0, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      },
    });

    if (!reduce) {
      gsap.from(nav, { yPercent: -120, autoAlpha: 0, duration: 1.4, delay: 0.6 });
    }

    return () => {
      triggers.forEach((t) => t?.kill());
      st.kill();
    };
  });

  /* Menu mobile em tela cheia */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.timeline()
        .set(overlay, { display: "flex" })
        .fromTo(overlay, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "expo.inOut" })
        .fromTo(overlay.querySelectorAll("[data-m-item]"), { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: 0.9 }, "-=0.45")
        .fromTo(overlay.querySelectorAll("[data-m-fade]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.8 }, "<0.25");
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      gsap.to(overlay, {
        clipPath: "circle(0% at 100% 0%)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => gsap.set(overlay, { display: "none" }),
      });
    }
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header ref={navRef} data-hero-reveal className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Principal"
          className={cn(
            "mx-auto flex h-[60px] max-w-[1360px] items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-700 ease-expo md:h-[64px] md:pl-6",
            scrolled || open ? "glass shadow-card" : "border border-transparent",
          )}
        >
          <a href="#inicio" aria-label="Recanto Gastrobar — início" className="relative z-[60]">
            <Logo />
          </a>

          <ul
            ref={linksRef}
            className="relative hidden items-center lg:flex"
            onMouseLeave={() => pillToActive()}
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-1/2 h-9 -translate-y-1/2 rounded-full border border-gold/30 bg-gold/10 opacity-0"
            />
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-nav={id}
                  aria-current={active === id ? "true" : undefined}
                  onMouseEnter={(e) => movePill(e.currentTarget)}
                  onFocus={(e) => movePill(e.currentTarget)}
                  className={cn(
                    "relative block px-4 py-2 text-[12px] font-medium uppercase tracking-editorial transition-colors duration-300",
                    active === id ? "text-gold-light" : "text-ink/75 hover:text-ink",
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <button type="button" onClick={() => requestReservation()} className="btn-glow">
                Reservar Mesa
              </button>
            </Magnetic>
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-line text-gold-light lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-40 hidden flex-col justify-between bg-bg/[0.97] px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
        style={{ clipPath: "circle(0% at 100% 0%)" }}
      >
        <ul className="space-y-1">
          {NAV_LINKS.map(({ id, label }, i) => (
            <li key={id} className="overflow-hidden">
              <a
                data-m-item
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-2 font-display text-[2.4rem] uppercase leading-tight text-ink active:text-gold-light"
              >
                <span className="font-sans text-xs text-gold">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-6">
          <div>
            <button
              data-m-fade
              type="button"
              className="btn-gold w-full"
              onClick={() => {
                setOpen(false);
                setTimeout(() => requestReservation(), 350);
              }}
            >
              Reservar Mesa
            </button>
          </div>
          <div>
            <a
              data-m-fade
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-ink-muted"
            >
              <Instagram size={16} className="text-gold" /> {SITE.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
