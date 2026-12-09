/**
 * Conteúdo editável do site: programação, cardápio e galeria.
 * ⚠️ Preços e fotos são ilustrativos (fotos do Unsplash). Substitua pelos valores
 * e fotos reais do Recanto — basta trocar `img` por um caminho em /public (ex.: "/fotos/tulipas.jpg").
 */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

export const IMAGES = {
  hero: unsplash("1514933651103-005eec06c04b"),
  bar: unsplash("1470338745628-171cf53de3a8"),
} as const;

/* ───────────────────────────── Programação ───────────────────────────── */

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type LineupEvent = {
  weekday: Weekday;
  day: string;
  name: string;
  artist: string;
  time: string;
  tag: string;
  description: string;
  img: string;
};

export const LINEUP: LineupEvent[] = [
  {
    weekday: 5,
    day: "Sexta-feira",
    name: "Sextaneja",
    artist: "Wesley Solluo & Banda",
    time: "A partir das 17h",
    tag: "Música Ao Vivo",
    description: "O melhor do sertanejo para abrir o fim de semana com chopp trincando e a casa cheia.",
    img: unsplash("1429962714451-bb934ecdc4ec"),
  },
  {
    weekday: 6,
    day: "Sábado",
    name: "Sábado do Modão",
    artist: "Brendo Costa + Dupla Convidada",
    time: "A partir das 19h",
    tag: "Especial da Casa",
    description: "Noite de modão raiz, duplas convidadas e aquela moda de viola que todo mundo canta junto.",
    img: unsplash("1510915361894-db8b60106cb1"),
  },
  {
    weekday: 0,
    day: "Domingo",
    name: "Domingueira do Recanto",
    artist: "Música ao vivo",
    time: "A partir das 17h",
    tag: "Domingo Prime",
    description: "Voz, violão e petiscos para fechar a semana com estilo — sem pressa de ir embora.",
    img: unsplash("1516280440614-37939bbacd81"),
  },
];

/* ───────────────────────────── Cardápio ───────────────────────────── */

export type MenuCategory = "petiscos" | "pratos" | "drinks";

export const MENU_CATEGORIES: { id: "todos" | MenuCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "petiscos", label: "Petiscos & Porções" },
  { id: "pratos", label: "Panelinhas & Pratos" },
  { id: "drinks", label: "Drinks & Chopp" },
];

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  price: number;
  priceFrom?: boolean;
  badges?: string[];
  featured?: boolean;
  img: string;
};

export const MENU: MenuItem[] = [
  // ── Destaques obrigatórios
  {
    id: "tulipas",
    name: "Tulipas de Frango Crocantes",
    category: "petiscos",
    description: "12 tulipas douradas e sequinhas por fora, suculentas por dentro. Acompanham o molho especial da casa e limão.",
    ingredients: ["frango", "molho especial", "limão"],
    price: 49.9,
    badges: ["Mais Pedido", "12 Unidades"],
    featured: true,
    img: unsplash("1527477396000-e27163b481c2"),
  },
  {
    id: "panelinha",
    name: "Panelinha Cremosa do Recanto",
    category: "pratos",
    description: "Cremosa, gratinada e servida borbulhando na panela tradicional. Feita para dividir — e disputar a última colherada.",
    ingredients: ["creme de queijo", "gratinado", "torradas"],
    price: 89.9,
    badges: ["Serve até 3 pessoas"],
    featured: true,
    img: unsplash("1574484284002-952d92456975"),
  },
  {
    id: "chopp-coqueteis",
    name: "Chopp Trincando & Coquetéis Autorais",
    category: "drinks",
    description: "Chopp na caneca congelada, caipirinhas especiais e clássicos da coquetelaria preparados na hora pelo nosso bar.",
    ingredients: ["chopp", "caipirinha", "cachaça", "vodka", "frutas da estação"],
    price: 12.9,
    priceFrom: true,
    badges: ["Caneca Congelada"],
    featured: true,
    img: unsplash("1535958636474-b021ee887b13"),
  },

  // ── Petiscos & Porções
  {
    id: "isca-frango",
    name: "Isca de Frango Empanada",
    category: "petiscos",
    description: "Tirinhas de filé de frango empanadas na farinha panko, com maionese temperada da casa.",
    ingredients: ["frango", "panko", "maionese da casa"],
    price: 42.9,
    img: unsplash("1562967914-608f82629710"),
  },
  {
    id: "batata-parmesao",
    name: "Batata Frita com Parmesão",
    category: "petiscos",
    description: "Batata crocante finalizada com parmesão ralado na hora e salsinha fresca.",
    ingredients: ["batata", "parmesão", "salsinha"],
    price: 32.9,
    img: unsplash("1573080496219-bb080dd4f877"),
  },
  {
    id: "espetinhos",
    name: "Espetinhos na Brasa",
    category: "petiscos",
    description: "6 espetinhos de carne e frango grelhados na brasa, com farofa e vinagrete.",
    ingredients: ["carne", "frango", "farofa", "vinagrete"],
    price: 44.9,
    badges: ["6 Unidades"],
    img: unsplash("1599487488170-d11ec9c172f0"),
  },
  {
    id: "camarao-alho",
    name: "Camarão ao Alho e Óleo",
    category: "petiscos",
    description: "Camarões salteados no azeite com alho dourado, pimenta-do-reino e um toque de limão.",
    ingredients: ["camarão", "alho", "azeite", "limão"],
    price: 69.9,
    img: unsplash("1565680018434-b513d5e5fd47"),
  },

  // ── Panelinhas & Pratos
  {
    id: "costela-bbq",
    name: "Costela ao Barbecue",
    category: "pratos",
    description: "Costela suína assada lentamente, laqueada no barbecue artesanal, com legumes grelhados.",
    ingredients: ["costela suína", "barbecue", "legumes"],
    price: 98.9,
    badges: ["Serve 2 pessoas"],
    img: unsplash("1544025162-d76694265947"),
  },
  {
    id: "tabua-recanto",
    name: "Tábua Recanto",
    category: "pratos",
    description: "Mix de carnes na brasa, linguiça artesanal, batatas assadas e molhos da casa.",
    ingredients: ["picanha", "linguiça", "frango", "batata", "molhos"],
    price: 129.9,
    badges: ["Serve até 4 pessoas"],
    img: unsplash("1555939594-58d7cb561ad1"),
  },
  {
    id: "caldeirada",
    name: "Caldeirada de Camarão",
    category: "pratos",
    description: "Caldo encorpado de camarão com leite de coco, coentro e arroz branco soltinho.",
    ingredients: ["camarão", "leite de coco", "coentro", "arroz"],
    price: 79.9,
    img: unsplash("1559847844-5315695dadae"),
  },

  // ── Drinks & Chopp
  {
    id: "caipirinhas",
    name: "Caipirinhas Especiais",
    category: "drinks",
    description: "Limão, morango, maracujá ou frutas vermelhas — com cachaça, vodka ou saquê.",
    ingredients: ["cachaça", "vodka", "saquê", "limão", "morango", "maracujá"],
    price: 24.9,
    badges: ["Mais Pedido"],
    img: unsplash("1551024709-8f23befc6f87"),
  },
  {
    id: "recanto-smoke",
    name: "Recanto Smoke",
    category: "drinks",
    description: "Autoral da casa: whisky, xarope de especiarias, laranja tostada e alecrim defumado.",
    ingredients: ["whisky", "especiarias", "laranja", "alecrim"],
    price: 36.9,
    badges: ["Autoral"],
    img: unsplash("1514362545857-3bc16c4c7d1b"),
  },
  {
    id: "old-fashioned",
    name: "Old Fashioned",
    category: "drinks",
    description: "Bourbon, açúcar, bitters aromático e zest de laranja servido sobre gelo cristalino.",
    ingredients: ["bourbon", "bitters", "laranja"],
    price: 34.9,
    img: unsplash("1470337458703-46ad1756a187"),
  },
  {
    id: "sol-do-para",
    name: "Sol do Pará",
    category: "drinks",
    description: "Autoral tropical com cachaça envelhecida, maracujá, cupuaçu e espuma cítrica.",
    ingredients: ["cachaça", "maracujá", "cupuaçu"],
    price: 29.9,
    badges: ["Autoral"],
    img: unsplash("1541546006121-5c3bc5e8c7b9"),
  },
  {
    id: "cuba-libre",
    name: "Cuba Libre",
    category: "drinks",
    description: "Rum, cola e limão espremido na hora. Simples, gelado e perfeito pro show.",
    ingredients: ["rum", "cola", "limão"],
    price: 26.9,
    img: unsplash("1556679343-c7306c1976bc"),
  },
];

/* ───────────────────────────── Galeria ───────────────────────────── */

export const GALLERY = [
  { img: unsplash("1543007630-9710e4a00a20"), alt: "Balcão do bar iluminado com luzes quentes", label: "Ambiente" },
  { img: unsplash("1582106245687-cbb466a9f07f"), alt: "Drinks autorais servidos no balcão do bar", label: "Drinks" },
  { img: unsplash("1524368535928-5b5e00ddc76b"), alt: "Público curtindo o show ao vivo", label: "Público" },
  { img: unsplash("1555939594-58d7cb561ad1"), alt: "Tábua de carnes na brasa servida à mesa", label: "Pratos" },
  { img: unsplash("1511671782779-c97d3d27a1d4"), alt: "Microfone vintage no palco com luzes desfocadas", label: "Palco" },
  { img: unsplash("1571613316887-6f8d5cbf7ef7"), alt: "Chopp gelado com colarinho cremoso", label: "Chopp" },
];
