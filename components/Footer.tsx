import { Instagram, MapPin, Clock, ArrowUp } from "lucide-react";
import { LINKS, NAV_LINKS, SITE } from "@/lib/site";
import { Logo } from "./ui/Logo";
import { WhatsAppIcon } from "./ui/Icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-secondary/50 pb-safe">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container relative grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-muted">
            Seu barzinho e restaurante em Parauapebas. Drinks autorais, gastronomia irresistível e música ao vivo — todos os dias, a partir das 17h.
          </p>
          <p className="mt-4 font-serif text-lg italic text-gold-light">{SITE.hashtag}</p>
        </div>

        <nav aria-label="Rodapé">
          <p className="eyebrow mb-5">Navegação</p>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-ink/75 transition-colors hover:text-gold-light">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#reserva" className="text-ink/75 transition-colors hover:text-gold-light">
                Reservar mesa
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-5">Horários</p>
          <ul className="space-y-3 text-sm text-ink/75">
            <li className="flex gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>
                Segunda a Domingo
                <br />a partir das 17h
              </span>
            </li>
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <a href={LINKS.googleMaps} target="_blank" rel="noreferrer" className="hover:text-gold-light">
                {SITE.address.full}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Contato</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-ink/75 hover:text-gold-light">
                <Instagram size={16} className="text-gold" />
                {SITE.instagramHandle}
              </a>
            </li>
            <li>
              <a href={LINKS.whatsapp("Olá, Recanto Gastrobar!")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-ink/75 hover:text-gold-light">
                <WhatsAppIcon className="h-4 w-4 text-gold" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container relative">
        <p aria-hidden className="select-none text-center font-display text-[17vw] font-semibold leading-[0.8] tracking-[0.02em] text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,.16)] lg:text-[13.5vw]">
          RECANTO
        </p>
      </div>

      <div className="container relative flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-xs text-ink-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.name} · Parauapebas - PA. Beba com moderação.</p>
        <a href="#inicio" className="inline-flex items-center gap-2 uppercase tracking-[0.2em] hover:text-gold-light">
          Voltar ao topo <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
