"use client";

import { useEffect, useState } from "react";
import { LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./ui/Icons";

/** Botão flutuante discreto — aparece depois que o hero sai da tela. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={LINKS.whatsapp("Olá, Recanto Gastrobar! Gostaria de mais informações.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      tabIndex={show ? 0 : -1}
      className={cn(
        "group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-bg/80 text-gold-light shadow-glow backdrop-blur-md transition-all duration-700 ease-expo hover:scale-105 hover:bg-gold hover:text-bg md:bottom-8 md:right-8",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <span aria-hidden className="absolute inset-0 rounded-full border border-gold/40 motion-safe:animate-[pulse-ring_2.6s_ease-out_infinite]" />
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
