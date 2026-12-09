# Recanto Gastrobar — site

Landing page do **Recanto Gastrobar** (Parauapebas - PA · `@recantogastrobar.oficialpbs`).

Next.js 14 (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · React Three Fiber · Lucide.

## Rodar

Requer Node.js 18.17+ (recomendado 20 LTS).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # produção
```

## Antes de publicar

| O quê | Onde |
| --- | --- |
| **Número do WhatsApp** (hoje é um placeholder `5594900000000`) | `lib/site.ts` → `whatsappNumber` |
| Preços e itens do cardápio (ilustrativos) | `lib/data.ts` → `MENU` |
| Artistas/horários da agenda | `lib/data.ts` → `LINEUP` |
| Fotos (hoje do Unsplash) | `lib/data.ts` — troque `img` por arquivos em `/public`, ex.: `"/fotos/tulipas.jpg"` |

## Estrutura

```
app/            layout (fontes, SEO, JSON-LD), página e estilos globais (paleta em CSS variables)
components/
  Navbar          navbar flutuante glass, indicador magnético, menu mobile em tela cheia
  Hero            headline com stagger GSAP + scrollytelling
  HeroCanvas      partículas bokeh douradas (shader R3F), parallax pelo mouse, pausa fora da tela
  WeeklyLineup    agenda com cards tilt 3D e "Reservar para este dia"
  InteractiveMenu cardápio com abas animadas
  MenuDrawer      cardápio completo com busca (ignora acentos)
  SignatureDrinks seção de drinks (link "Drinks" da navbar)
  Experience      marquee infinito + galeria assimétrica do Instagram
  ReservationSection  reserva → mensagem formatada no WhatsApp + mapa dark e rotas Maps/Waze
  Footer, WhatsAppFloat
  providers/      Lenis sincronizado ao ticker do GSAP; estado de reserva/cardápio
lib/            dados editáveis, constantes, helpers
```

Acessibilidade: respeita `prefers-reduced-motion` (desliga Lenis, partículas animadas e reveals), navegação por teclado, foco visível e `Esc` fecha menus.
