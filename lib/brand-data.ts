import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export type ProductOptionVariant = {
  label: string;
  priceCents: number;
  weightLabel?: string;
};

export type ExtendedProductItem = ProductItem & {
  subtitle: string;
  weight: string;
  tag: string;
  editorialCopy: string;
  optionsLabel: string;
  options: ProductOptionVariant[];
  freshCaliOnly?: boolean;
};

export type TestimonialItem = {
  quote: string;
  author: string;
  neighborhood: string;
  product: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const FREE_DELIVERY_CALI_THRESHOLD = 80000;

export const BRAND_META: TenantMeta = {
  title: "Fit JS Wellbeing",
  description:
    "Granola artesanal de 23 ingredientes vivos, horneada a fuego lento en El Peñón, Cali, sin azúcar refinada ni conservantes.",
  avatarUrl: "/assets/images/granola_artesanal_bowl_1797260528018.jpg",
  whatsappPhone: "+573183929089",
  email: "hola@fitjswellbeing.com",
  ciudad: "El Peñón, Cali",
  subdomain: "fitjswellbeing",
  customDomain: "fitjswellbeing.local",
  briefAnswers: {
    creador: "Lina",
    redes: {
      instagram: "@fitjswellbeing",
    },
    metodosPago: ["Nequi", "Daviplata", "Bancolombia", "Efectivo contraentrega en Cali"],
  },
};

export const WORKSHOP_IMAGE = "/assets/images/taller_cali_artesanal_1797260530015.jpg";

export const BRAND_PRODUCTS: ExtendedProductItem[] = [
  {
    id: "fitjswellbeing-1",
    title: "Granola Fit JS Artesanal",
    subtitle: "23 Ingredientes Vivos · Horneado Lento",
    weight: "250 g / 500 g",
    tag: "Fórmula Insignia",
    priceCents: 31000,
    slug: "granola-fit-js-artesanal-23-ingredientes",
    description:
      "Almendras laminadas, nueces del nogal, marañones, chía, linaza dorada, semillas de calabaza, coco tostado y miel pura de abejas.",
    editorialCopy:
      "Veintitrés ingredientes nobles tostados a baja temperatura en pequeños lotes en Cali. Sin azúcar refinada, sin aceites vegetales industriales y con textura crujiente desde la primera cucharada.",
    category: "Granola & Desayunos",
    optionsLabel: "Presentación",
    options: [
      { label: "Bolsa resellable 500 g", priceCents: 31000, weightLabel: "500 g" },
      { label: "Frasco de vidrio 500 g", priceCents: 36000, weightLabel: "500 g" },
      { label: "Presentación personal 250 g", priceCents: 18000, weightLabel: "250 g" },
    ],
    photos: [{ url: "/assets/images/granola_artesanal_bowl_1797260528018.jpg" }],
  },
  {
    id: "fitjswellbeing-2",
    title: "Kit Ritual Desayuno Consciente",
    subtitle: "Granola + Yogurt + Miel + Cerámica",
    weight: "Edición Completa",
    tag: "Más Pedido",
    priceCents: 68000,
    slug: "kit-ritual-desayuno-consciente",
    description:
      "Incluye bolsa de granola 500 g, yogurt griego artesanal, miel multifloral y pocillo en cerámica torneado a mano.",
    editorialCopy:
      "Todo lo necesario para transformar tus mañanas en un ritual pausado. Nutrición equilibrada con 18 g de proteína natural y grasas buenas para seis horas de energía sostenida.",
    category: "Granola & Desayunos",
    optionsLabel: "Selección de empaque",
    freshCaliOnly: true,
    options: [
      { label: "Caja kraft con tarjeta regalo", priceCents: 68000, weightLabel: "Kit Completo" },
      { label: "Bolsa de lino reutilizable", priceCents: 72000, weightLabel: "Kit + Lino" },
    ],
    photos: [{ url: "/assets/images/kit_desayuno_consciente_1797260528444.jpg" }],
  },
  {
    id: "fitjswellbeing-3",
    title: "Pocillo Cerámica Torneado a Mano",
    subtitle: "Gres Esmaltado · Edición Taller",
    weight: "11 oz (325 ml)",
    tag: "Hecho a Mano",
    priceCents: 38000,
    slug: "pocillo-en-ceramica-torneado-a-mano-11-oz",
    description:
      "Pieza única en gres cerámico con esmalte mineral moteado en tono avena cálido. Apto para café de origen o infusiones.",
    editorialCopy:
      "Modelado en torno alfarero por artesanos del Valle del Cauca. Su pared gruesa conserva la temperatura del café filtrado o las infusiones botánicas durante toda la mañana.",
    category: "Cerámica & Hogar",
    optionsLabel: "Acabado mineral",
    options: [
      { label: "Avena moteado mate (11 oz)", priceCents: 38000, weightLabel: "11 oz" },
      { label: "Piedra cálida satinada (11 oz)", priceCents: 38000, weightLabel: "11 oz" },
      { label: "Set dúo x2 pocillos", priceCents: 70000, weightLabel: "2 × 11 oz" },
    ],
    photos: [{ url: "/assets/images/pocillo_ceramica_artesanal_1797260527993.jpg" }],
  },
  {
    id: "fitjswellbeing-4",
    title: "Yogurt Natural Deslactosado",
    subtitle: "Fermentación Lenta · Solo Cali",
    weight: "500 ml",
    tag: "Fresco del Día",
    priceCents: 15000,
    slug: "yogurt-natural-artesanal-deslactosado-500ml",
    description:
      "Textura cremosa estilo griego, fermentado 14 horas sin espesantes artificiales ni azúcares añadidos.",
    editorialCopy:
      "Elaborado cada semana en Cali con leche seleccionada y cultivos probióticos activos. Se entrega refrigerado únicamente en Cali para preservar intacta su textura y frescura.",
    category: "Granola & Desayunos",
    optionsLabel: "Tipo de envase",
    freshCaliOnly: true,
    options: [
      { label: "Envase estándar 500 ml", priceCents: 15000, weightLabel: "500 ml" },
      { label: "Frasco de vidrio retornable 500 ml", priceCents: 18000, weightLabel: "500 ml vidrio" },
      { label: "Litro familiar 1000 ml", priceCents: 28000, weightLabel: "1000 ml" },
    ],
    photos: [{ url: "/assets/images/yogurt_natural_artesanal_1797260529082.jpg" }],
  },
  {
    id: "fitjswellbeing-5",
    title: "Vela Botánica Cera de Soya Calma",
    subtitle: "Eucalipto & Manzanilla · Mecha Algodón",
    weight: "160 g",
    tag: "Bienestar Hogar",
    priceCents: 26000,
    slug: "vela-aromatica-en-cera-de-soya-calma-160g",
    description:
      "Vertida a mano en vaso de gres reutilizable con aceites esenciales de eucalipto fresco y manzanilla silvestre.",
    editorialCopy:
      "Cera 100 % vegetal de combustión limpia sin parafinas. Pensada para acompañar la lectura matutina o cerrar el día con aroma herbal y luz cálida.",
    category: "Cerámica & Hogar",
    optionsLabel: "Nota aromática",
    options: [
      { label: "Eucalipto & Manzanilla (160 g)", priceCents: 26000, weightLabel: "160 g" },
      { label: "Vainilla & Avena Tostada (160 g)", priceCents: 26000, weightLabel: "160 g" },
      { label: "Edición grande 260 g", priceCents: 39000, weightLabel: "260 g" },
    ],
    photos: [{ url: "/assets/images/vela_soya_calma_1797260528806.jpg" }],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "La única granola en Cali donde de verdad sientes los frutos secos enteros y cero empalague. El frasco de vidrio nos dura apenas diez días en la casa.",
    author: "Camila Restrepo",
    neighborhood: "Ciudad Jardín, Cali",
    product: "Granola Fit JS 500 g",
  },
  {
    quote:
      "Pedí el Kit Ritual para el cumpleaños de mi mamá y llegó el mismo día con tarjeta escrita a mano. El pocillo de cerámica ahora es su favorito para el tinto.",
    author: "Sebastián Mejía",
    neighborhood: "Granada, Cali",
    product: "Kit Ritual Desayuno",
  },
  {
    quote:
      "La combinación de la granola tibia recién horneada con el yogurt deslactosado me resolvió los desayunos antes de entrenar sin pesadez.",
    author: "Valeria Hurtado",
    neighborhood: "El Peñón, Cali",
    product: "Yogurt + Granola 23 Ingredientes",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Cada cuánto hornean y cuánto tiempo dura fresca la granola?",
    answer:
      "Horneamos en pequeños lotes dos veces por semana en El Peñón, Cali. En su bolsa resellable o frasco de vidrio hermético, lejos de humedad directa, conserva su textura crujiente hasta por 60 días sin conservantes.",
  },
  {
    question: "¿Qué productos pueden enviarse a otras ciudades de Colombia?",
    answer:
      "Enviamos a todo el país nuestra Granola de 23 ingredientes, los Pocillos de cerámica y las Velas botánicas de soya. El Yogurt Natural y el Kit Ritual completo se entregan refrigerados exclusivamente en Santiago de Cali y Jamundí.",
  },
  {
    question: "¿Es apta para personas con alergias alimentarias o dietas veganas?",
    answer:
      "Nuestra fórmula insignia contiene almendras, nueces del nogal, marañones, maní, avena, salvado/germen de trigo y miel pura de abejas. Si deseas una versión sin maní o sin miel (endulzada con dátiles o panela orgánica), puedes solicitarla por encargo directo.",
  },
  {
    question: "¿Cómo funciona el domicilio en Cali y los medios de pago?",
    answer:
      "En Cali coordinamos entregas el mismo día para pedidos confirmados antes de las 2:00 p. m. Por compras desde $80.000 COP el domicilio urbano en Cali es gratuito. Puedes pagar por Nequi, Daviplata, transferencia Bancolombia o efectivo contraentrega.",
  },
];
