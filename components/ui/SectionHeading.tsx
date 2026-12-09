"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  accent?: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

/** Título editorial com revelação linha a linha via ScrollTrigger. */
export function SectionHeading({ eyebrow, title, accent, intro, align = "left", className, id }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 82%" } });
      tl.from("[data-sh-line]", { scaleX: 0, duration: 1.2 })
        .from("[data-sh-eyebrow]", { y: 14, autoAlpha: 0, duration: 0.8 }, "<0.1")
        .from("[data-sh-word]", { yPercent: 115, duration: 1.2, stagger: 0.06 }, "<0.05");
      if (intro) tl.from("[data-sh-intro]", { y: 20, autoAlpha: 0, duration: 1 }, "<0.3");
    },
    { scope: ref },
  );

  const words = typeof title === "string" ? title.split(" ") : null;

  return (
    <div ref={ref} className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={cn("mb-5 flex items-center gap-4", align === "center" && "justify-center")}>
        <span data-sh-line className="h-px w-10 origin-left bg-gold" />
        <span data-sh-eyebrow className="eyebrow">
          {eyebrow}
        </span>
      </div>
      <h2 id={id} className="h-display text-[clamp(2rem,6vw,4.25rem)]">
        {words
          ? words.map((w, i) => (
              <span key={i} className="-mt-[0.2em] inline-block overflow-hidden pb-[0.08em] pt-[0.2em] align-bottom">
                <span data-sh-word className="inline-block">
                  {w}
                  {i < words.length - 1 && " "}
                </span>
              </span>
            ))
          : title}
        {accent && (
          <span className="-mt-[0.15em] block overflow-hidden pb-[0.1em] pt-[0.15em]">
            <span data-sh-word className="block font-serif text-[0.62em] font-normal italic normal-case tracking-normal text-gold-gradient">
              {accent}
            </span>
          </span>
        )}
      </h2>
      {intro && (
        <p data-sh-intro className={cn("mt-6 max-w-xl text-[15px] leading-relaxed text-ink-muted md:text-base", align === "center" && "mx-auto")}>
          {intro}
        </p>
      )}
    </div>
  );
}
