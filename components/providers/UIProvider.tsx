"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { MenuCategory, Weekday } from "@/lib/data";
import { nextWeekday, toISODate } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

type MenuFilter = "todos" | MenuCategory;

type UICtx = {
  /** Data (yyyy-mm-dd) pré-selecionada no formulário de reserva. */
  reservationDate: string | null;
  setReservationDate: (iso: string) => void;
  /** Rola até a reserva; com `weekday`, pré-seleciona a próxima data desse dia da semana. */
  requestReservation: (weekday?: Weekday) => void;
  menuOpen: boolean;
  menuFilter: MenuFilter;
  openMenu: (filter?: MenuFilter) => void;
  closeMenu: () => void;
};

const Ctx = createContext<UICtx | null>(null);

export const useUI = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUI precisa estar dentro de <UIProvider>");
  return ctx;
};

export function UIProvider({ children }: { children: React.ReactNode }) {
  const { scrollTo } = useSmoothScroll();
  const [reservationDate, setReservationDate] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuFilter, setMenuFilter] = useState<MenuFilter>("todos");

  const requestReservation = useCallback(
    (weekday?: Weekday) => {
      if (weekday !== undefined) setReservationDate(toISODate(nextWeekday(weekday)));
      scrollTo("#reserva", {
        onComplete: () => document.getElementById("reserva-nome")?.focus({ preventScroll: true }),
      });
    },
    [scrollTo],
  );

  const openMenu = useCallback((filter: MenuFilter = "todos") => {
    setMenuFilter(filter);
    setMenuOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const value = useMemo(
    () => ({ reservationDate, setReservationDate, requestReservation, menuOpen, menuFilter, openMenu, closeMenu }),
    [reservationDate, requestReservation, menuOpen, menuFilter, openMenu, closeMenu],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
