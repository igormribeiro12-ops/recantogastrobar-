export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Remove acentos e caixa para busca tolerante ("camarão" == "camarao"). */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const pad = (n: number) => String(n).padStart(2, "0");

/** yyyy-mm-dd no fuso local (input[type=date]). */
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const parseISODate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** Próxima ocorrência do dia da semana (0 = domingo … 6 = sábado), incluindo hoje. */
export const nextWeekday = (weekday: number, from = new Date()) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7));
  return d;
};

export const formatLongDate = (iso: string) =>
  parseISODate(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
