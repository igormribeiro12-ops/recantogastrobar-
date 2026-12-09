"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type ScrollTarget = string | number | HTMLElement;
type ScrollOpts = { offset?: number; immediate?: boolean; onComplete?: () => void };

type Ctx = {
  lenis: Lenis | null;
  scrollTo: (target: ScrollTarget, opts?: ScrollOpts) => void;
};

const SmoothScrollCtx = createContext<Ctx>({ lenis: null, scrollTo: () => {} });

export const useSmoothScroll = () => useContext(SmoothScrollCtx);

const navOffset = () =>
  -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 76) + 1;

/**
 * Lenis (scroll inercial) sincronizado ao ticker do GSAP — um único RAF para
 * scroll + ScrollTrigger, garantindo 60fps sem jitter entre os dois.
 * Em `prefers-reduced-motion` o scroll nativo é mantido.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.95 });
    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: ScrollTarget, opts: ScrollOpts = {}) => {
      const offset = opts.offset ?? navOffset();
      if (lenis) {
        lenis.scrollTo(target, { offset, immediate: opts.immediate, duration: 1.6, onComplete: opts.onComplete });
        return;
      }
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      const top =
        typeof el === "number" ? el : el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      opts.onComplete && setTimeout(opts.onComplete, 600);
    },
    [lenis],
  );

  // Links âncora (#secao) em qualquer lugar da página passam pelo scroll suave.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href")!;
      const el = hash === "#" || hash === "#inicio" ? 0 : document.querySelector<HTMLElement>(hash);
      if (el === null) return;
      e.preventDefault();
      scrollTo(el);
      history.replaceState(null, "", hash === "#" ? location.pathname : hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollTo]);

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo]);
  return <SmoothScrollCtx.Provider value={value}>{children}</SmoothScrollCtx.Provider>;
}
