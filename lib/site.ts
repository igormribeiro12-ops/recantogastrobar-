/**
 * Dados institucionais do Recanto Gastrobar.
 * ⚠️ Troque WHATSAPP_NUMBER pelo número real da casa (formato internacional, só dígitos).
 */
export const SITE = {
  name: "Recanto Gastrobar",
  instagramHandle: "@recantogastrobar.oficialpbs",
  instagramUrl: "https://www.instagram.com/recantogastrobar.oficialpbs/",
  whatsappNumber: "5594900000000", // TODO: número real (55 + DDD 94 + número)
  hashtag: "#VOCÊNORECANTO",
  address: {
    street: "Av. dos Ipês",
    district: "Cidade Jardim",
    city: "Parauapebas",
    state: "PA",
    full: "Av. dos Ipês, Cidade Jardim — Parauapebas - PA",
  },
  hours: "Segunda a Domingo, a partir das 17h",
  openingHour: 17,
} as const;

const mapsQuery = encodeURIComponent(`Recanto Gastrobar, ${SITE.address.street}, ${SITE.address.district}, ${SITE.address.city} - ${SITE.address.state}`);

export const LINKS = {
  googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  waze: `https://waze.com/ul?q=${mapsQuery}&navigate=yes`,
  mapEmbed: `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
  whatsapp: (text?: string) =>
    `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
};

export const NAV_LINKS = [
  { id: "inicio", label: "Início" },
  { id: "programacao", label: "Programação" },
  { id: "gastronomia", label: "Gastronomia" },
  { id: "drinks", label: "Drinks" },
  { id: "localizacao", label: "Localização" },
] as const;
