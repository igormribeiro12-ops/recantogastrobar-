import { Emblem } from "./Icons";
import { cn } from "@/lib/utils";

export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-gold", className)}>
      <Emblem className={size === "lg" ? "h-12 w-12" : "h-9 w-9"} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display font-semibold tracking-[0.22em] text-ink", size === "lg" ? "text-2xl" : "text-[15px]")}>
          RECANTO
        </span>
        <span className={cn("mt-1 font-sans font-medium tracking-[0.52em] text-gold", size === "lg" ? "text-[11px]" : "text-[8.5px]")}>
          GASTROBAR
        </span>
      </span>
    </span>
  );
}
