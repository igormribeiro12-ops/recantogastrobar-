import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { UIProvider } from "@/components/providers/UIProvider";
import { SITE } from "@/lib/site";

const display = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Recanto Gastrobar — Seu barzinho e restaurante em Parauapebas",
  description:
    "Drinks autorais, gastronomia irresistível e a melhor música ao vivo de Parauapebas. Segunda a domingo, a partir das 17h, na Av. dos Ipês. Reserve sua mesa. #VOCÊNORECANTO",
  keywords: ["Recanto Gastrobar", "bar Parauapebas", "restaurante Parauapebas", "música ao vivo Parauapebas", "gastrobar", "chopp"],
  openGraph: {
    title: "Recanto Gastrobar — Parauapebas",
    description: "Drinks autorais, gastronomia e música ao vivo todos os dias a partir das 17h.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0806",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: SITE.name,
  servesCuisine: ["Brasileira", "Petiscos", "Drinks"],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    addressCountry: "BR",
  },
  openingHours: "Mo-Su 17:00-",
  sameAs: [SITE.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que o JS está ativo, para esconder os elementos da animação de entrada antes do primeiro paint. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain">
        <SmoothScroll>
          <UIProvider>{children}</UIProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
