"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, MapPin, Minus, Navigation, Plus, Music2, CalendarDays } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LINEUP } from "@/lib/data";
import { LINKS, SITE } from "@/lib/site";
import { capitalize, cn, formatLongDate, parseISODate, toISODate } from "@/lib/utils";
import { WazeIcon, WhatsAppIcon, Emblem } from "./ui/Icons";
import { useUI } from "./providers/UIProvider";

const OCCASIONS = ["Mesa Comum", "Aniversário", "Confraternização"] as const;
type Occasion = (typeof OCCASIONS)[number];

const TIMES = Array.from({ length: 14 }, (_, i) => {
  const h = SITE.openingHour + Math.floor(i / 2);
  return `${String(h).padStart(2, "0")}:${i % 2 ? "30" : "00"}`;
});

export function buildReservationMessage(d: { name: string; date: string; time: string; people: number; occasion: Occasion }) {
  return [
    `Olá, ${SITE.name}!`,
    "Gostaria de reservar uma mesa:",
    "",
    `*Nome:* ${d.name.trim()}`,
    `*Data:* ${formatLongDate(d.date)}`,
    `*Horário:* ${d.time}`,
    `*Pessoas:* ${d.people}`,
    `*Ocasião:* ${d.occasion}`,
    "",
    "Aguardo a confirmação. Obrigado(a)!",
  ].join("\n");
}

export function ReservationSection() {
  const root = useRef<HTMLElement>(null);
  const { reservationDate, setReservationDate } = useUI();

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const [time, setTime] = useState("19:00");
  const [people, setPeople] = useState(2);
  const [occasion, setOccasion] = useState<Occasion>("Mesa Comum");
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});
  const [flash, setFlash] = useState(false);

  // Datas dependem do relógio do cliente: definidas só após a hidratação.
  useEffect(() => {
    const today = toISODate(new Date());
    setMinDate(today);
    setDate((d) => d || today);
  }, []);

  // "Reservar para este dia" vindo da agenda
  useEffect(() => {
    if (!reservationDate) return;
    setDate(reservationDate);
    setErrors((e) => ({ ...e, date: undefined }));
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 1600);
    return () => clearTimeout(t);
  }, [reservationDate]);

  const event = useMemo(() => (date ? LINEUP.find((l) => l.weekday === parseISODate(date).getDay()) : undefined), [date]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-res-col]", {
        y: 70,
        autoAlpha: 0,
        stagger: 0.15,
        duration: 1.4,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root },
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Informe seu nome.";
    if (!date) next.date = "Escolha uma data.";
    else if (minDate && date < minDate) next.date = "Escolha uma data a partir de hoje.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(next.name ? "reserva-nome" : "reserva-data")?.focus();
      return;
    }
    const text = buildReservationMessage({ name, date, time, people, occasion });
    window.open(LINKS.whatsapp(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="reserva" ref={root} aria-labelledby="reserva-title" className="relative py-24 md:py-36">
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-gold/[0.06] blur-[140px]" />

      <div className="container grid gap-8 lg:grid-cols-2 lg:gap-10">
        {/* ── Reserva expressa */}
        <div data-res-col className="glass rounded-[32px] p-6 shadow-card sm:p-8 md:p-10">
          <p className="eyebrow">Reserva expressa</p>
          <h2 id="reserva-title" className="h-display mt-3 text-[clamp(2rem,4.5vw,3.2rem)]">
            Garanta sua <span className="font-serif font-normal italic normal-case text-gold-gradient">mesa</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Preencha em 20 segundos — a gente monta a mensagem e você só confirma no WhatsApp.
          </p>

          <form onSubmit={submit} noValidate className="mt-8 space-y-5">
            <div>
              <label htmlFor="reserva-nome" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Nome
              </label>
              <input
                id="reserva-nome"
                className={cn("field", errors.name && "border-red-400/70")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como devemos chamar você?"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-nome" : undefined}
              />
              {errors.name && <p id="err-nome" className="mt-1.5 text-xs text-red-300">{errors.name}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="reserva-data" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Data
                </label>
                <input
                  id="reserva-data"
                  type="date"
                  className={cn(
                    "field [color-scheme:dark]",
                    errors.date && "border-red-400/70",
                    flash && "border-gold shadow-[0_0_0_4px_rgba(212,175,55,.18)]",
                  )}
                  value={date}
                  min={minDate}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={!!errors.date}
                  aria-describedby="reserva-data-info"
                />
                <p id="reserva-data-info" className="mt-1.5 min-h-[1.25rem] text-xs" aria-live="polite">
                  {errors.date ? (
                    <span className="text-red-300">{errors.date}</span>
                  ) : date ? (
                    <span className="text-ink-muted">
                      {capitalize(parseISODate(date).toLocaleDateString("pt-BR", { weekday: "long" }))}
                      {event && (
                        <span className="normal-case text-gold-light">
                          {" "}
                          · <Music2 size={11} className="inline -translate-y-px" /> {event.name}
                        </span>
                      )}
                    </span>
                  ) : null}
                </p>
              </div>

              <div>
                <label htmlFor="reserva-hora" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Horário
                </label>
                <select id="reserva-hora" className="field appearance-none" value={time} onChange={(e) => setTime(e.target.value)}>
                  {TIMES.map((t) => (
                    <option key={t} value={t} className="bg-bg-secondary">
                      {t}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-ink-muted">Aberto a partir das 17h</p>
              </div>
            </div>

            <div>
              <span id="reserva-pessoas-label" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Quantidade de pessoas
              </span>
              <div className="flex items-center gap-3" role="group" aria-labelledby="reserva-pessoas-label">
                <button
                  type="button"
                  aria-label="Diminuir"
                  onClick={() => setPeople((p) => Math.max(1, p - 1))}
                  className="grid h-12 w-12 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold active:scale-95"
                >
                  <Minus size={18} />
                </button>
                <output aria-live="polite" className="min-w-[4.5rem] text-center font-serif text-3xl font-semibold text-ink">
                  {people}
                </output>
                <button
                  type="button"
                  aria-label="Aumentar"
                  onClick={() => setPeople((p) => Math.min(40, p + 1))}
                  className="grid h-12 w-12 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold active:scale-95"
                >
                  <Plus size={18} />
                </button>
                <span className="text-sm text-ink-muted">{people === 1 ? "pessoa" : "pessoas"}</span>
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Ocasião</legend>
              <div className="grid grid-cols-3 gap-2">
                {OCCASIONS.map((o) => (
                  <label
                    key={o}
                    className={cn(
                      "cursor-pointer rounded-2xl border px-2 py-3 text-center text-[12px] font-semibold transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-light sm:text-[13px]",
                      occasion === o ? "border-gold bg-gold/15 text-gold-light" : "border-line text-ink/70 hover:border-gold/40",
                    )}
                  >
                    <input type="radio" name="ocasiao" value={o} checked={occasion === o} onChange={() => setOccasion(o)} className="sr-only" />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="btn-gold mt-2 w-full py-5 text-[13px]">
              <WhatsAppIcon className="h-5 w-5" />
              Confirmar no WhatsApp
            </button>
            <p className="text-center text-[11px] text-ink-muted/80">
              Sua reserva é confirmada pela nossa equipe pelo WhatsApp.
            </p>
          </form>
        </div>

        {/* ── Onde estamos */}
        <div id="localizacao" data-res-col className="flex flex-col gap-6 lg:scroll-mt-28">
          <div className="glass relative min-h-[340px] flex-1 overflow-hidden rounded-[32px] shadow-card">
            <iframe
              title="Mapa: localização do Recanto Gastrobar"
              src={LINKS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_sepia(35%)_saturate(140%)_brightness(.85)_contrast(.95)]"
            />
            {/* tinta quente sobre o mapa */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_25%,rgba(13,8,6,.65))] mix-blend-multiply" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-amber/10 mix-blend-color" />
            {/* Pin dourado */}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
              <span className="absolute bottom-0 left-1/2 h-4 w-10 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/40 blur-md" />
              <span className="absolute bottom-0 left-1/2 h-10 w-10 -translate-x-1/2 translate-y-1/2 rounded-full border border-gold-light motion-safe:animate-[pulse-ring_2.2s_ease-out_infinite]" />
              <div className="relative flex flex-col items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-gold-light bg-bg text-gold shadow-glow">
                  <Emblem className="h-8 w-8" />
                </span>
                <span className="h-4 w-0.5 bg-gold-light" />
              </div>
            </div>
            <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-gold/40 bg-bg/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
              Recanto Gastrobar
            </div>
          </div>

          <div className="glass rounded-[32px] p-6 shadow-card sm:p-8">
            <p className="eyebrow">Onde estamos</p>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  <span className="block font-semibold text-ink">{SITE.address.street}, {SITE.address.district}</span>
                  <span className="text-ink-muted">{SITE.address.city} - {SITE.address.state}</span>
                </span>
              </li>
              <li className="flex gap-4">
                <Clock size={20} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  <span className="block font-semibold text-ink">Segunda a Domingo</span>
                  <span className="text-ink-muted">A partir das 17h</span>
                </span>
              </li>
              <li className="flex gap-4">
                <CalendarDays size={20} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-ink-muted">Música ao vivo de sexta a domingo</span>
              </li>
            </ul>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href={LINKS.googleMaps} target="_blank" rel="noreferrer" className="btn-gold py-3.5 text-[11px]">
                <Navigation size={15} />
                Traçar rota · Maps
              </a>
              <a href={LINKS.waze} target="_blank" rel="noreferrer" className="btn-glass py-3.5 text-[11px]">
                <WazeIcon className="h-[18px] w-[18px] text-gold" />
                Ir com Waze
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
