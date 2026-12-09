import Image from "next/image";
import type { MenuItem } from "@/lib/data";
import { cn, formatBRL } from "@/lib/utils";

export function MenuCard({ item, priority, className }: { item: MenuItem; priority?: boolean; className?: string }) {
  return (
    <article
      data-menu-card
      className={cn(
        "group glass relative flex flex-col overflow-hidden rounded-[26px] shadow-card transition-[border-color,transform] duration-700 ease-expo hover:-translate-y-1 hover:border-gold/50",
        className,
      )}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={item.img}
          alt={item.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c110c] via-transparent to-black/20" />
        {item.badges && (
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {item.badges.map((b, i) => (
              <span
                key={b}
                className={cn(
                  "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md",
                  i === 0 ? "bg-gold text-bg" : "border border-gold/40 bg-bg/60 text-gold-light",
                )}
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-lg font-semibold uppercase leading-snug tracking-[0.05em] text-ink">{item.name}</h3>
        <p className="text-[14px] leading-relaxed text-ink-muted">{item.description}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted/70">
            {item.ingredients.slice(0, 3).join(" · ")}
          </span>
          <span className="shrink-0 text-right">
            {item.priceFrom && <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-muted">a partir de</span>}
            <span className="font-serif text-2xl font-semibold text-gold-light">{formatBRL(item.price)}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
