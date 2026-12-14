"use client";

import * as React from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Eye,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import SplitPhotoSlider, { type SplitSlide } from "@/components/ui/split-photo-slider";
import {
  FAQ_ITEMS,
  FREE_DELIVERY_CALI_THRESHOLD,
  TESTIMONIALS,
  WORKSHOP_IMAGE,
  type ExtendedProductItem,
  type ProductOptionVariant,
} from "@/lib/brand-data";
import type { TenantMeta } from "@/components/tenant-layout";
import { cn, formatCOP, normalizeWhatsAppUrl } from "@/lib/utils";

type CartItem = {
  key: string;
  productId: string;
  title: string;
  priceCents: number;
  image: string;
  option: string;
  note?: string;
  freshCaliOnly?: boolean;
  qty: number;
};

type IngredientCategoryId = "semillas" | "frutos" | "dulzor" | "base";

const INGREDIENT_GROUPS: Record<
  IngredientCategoryId,
  {
    label: string;
    summary: string;
    items: { name: string; benefit: string }[];
  }
> = {
  semillas: {
    label: "Semillas de Poder",
    summary: "Micronutrientes y ácidos grasos omega-3 de absorción lenta.",
    items: [
      { name: "Chía orgánica", benefit: "Fibra soluble y saciedad prolongada" },
      { name: "Linaza dorada molida", benefit: "Digestión ligera y omega vegetal" },
      { name: "Semillas de calabaza", benefit: "Magnesio natural y zinc activo" },
      { name: "Semillas de girasol", benefit: "Vitamina E antioxidante" },
      { name: "Ajonjolí tostado", benefit: "Calcio biodisponible y aroma cálido" },
      { name: "Quinua expandida", benefit: "Crujiente liviano y proteína completa" },
    ],
  },
  frutos: {
    label: "Frutos Secos Nobles",
    summary: "Grasas monoinsaturadas horneadas a baja temperatura sin aceites añadidos.",
    items: [
      { name: "Almendras laminadas", benefit: "Energía estable y textura crocante" },
      { name: "Nueces del nogal", benefit: "Soporte cognitivo y sabor profundo" },
      { name: "Marañones enteros", benefit: "Dulzor cremoso y minerales traza" },
      { name: "Maní artesanal tostado", benefit: "Aporte proteico natural" },
      { name: "Avellanas troceadas", benefit: "Nota tostada de pastelería fina" },
      { name: "Coco en láminas", benefit: "Triglicéridos de cadena media" },
    ],
  },
  dulzor: {
    label: "Frutas & Miel Pura",
    summary: "Dulzor real de apicultura colombiana y frutos deshidratados sin sulfitos.",
    items: [
      { name: "Miel multifloral del Valle", benefit: "Caramelización suave sin azúcar refinada" },
      { name: "Arándanos deshidratados", benefit: "Antioxidantes y toque ácido fresco" },
      { name: "Uvas pasas negras", benefit: "Hierro natural y energía rápida" },
      { name: "Banano deshidratado", benefit: "Potasio y cuerpo frutal" },
      { name: "Piña oro miel seca", benefit: "Acidez tropical balanceada" },
      { name: "Canela en rama molida", benefit: "Índice glucémico equilibrado" },
    ],
  },
  base: {
    label: "Base Integral Viva",
    summary: "Granos enteros certificados y horneado lento en pequeños lotes en Cali.",
    items: [
      { name: "Avena en hojuela gruesa", benefit: "Beta-glucanos para energía sostenida" },
      { name: "Salvado de trigo tostado", benefit: "Fibra insoluble limpia" },
      { name: "Germen de trigo", benefit: "Vitaminas del complejo B" },
      { name: "Amaranto inflado", benefit: "Grano ancestral rico en lisina" },
      { name: "Vainilla natural y sal marina", benefit: "Realce aromático sin aditivos" },
    ],
  },
};

const NAV_LINKS = [
  { id: "coleccion", href: "#coleccion", label: "Colección" },
  { id: "ingredientes", href: "#ingredientes", label: "23 Ingredientes" },
  { id: "catalogo", href: "#catalogo", label: "Catálogo" },
  { id: "taller", href: "#taller", label: "El Taller" },
];

export function FitJsWellbeingHome({
  meta,
  products,
}: {
  meta: TenantMeta;
  products: ExtendedProductItem[];
}) {
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState<string>("Todos");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeIngredientTab, setActiveIngredientTab] =
    React.useState<IngredientCategoryId>("semillas");
  const [activeSection, setActiveSection] = React.useState<string>("coleccion");
  const [quickViewProduct, setQuickViewProduct] =
    React.useState<ExtendedProductItem | null>(null);
  const [justAddedId, setJustAddedId] = React.useState<string | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);

  // Delivery & payment preferences inside drawer
  const [deliveryZone, setDeliveryZone] = React.useState<"cali" | "nacional">("cali");
  const [deliveryNeighborhood, setDeliveryNeighborhood] = React.useState("");
  const [deliveryWindow, setDeliveryWindow] = React.useState<string>(
    "Mañana (8:00 a. m. – 12:00 m.)",
  );
  const [paymentMethod, setPaymentMethod] = React.useState<string>("Nequi");

  // Taller / Custom Quote Builder state
  const [quoteType, setQuoteType] = React.useState<
    "semanal" | "regalo" | "corporativo" | "mayor"
  >("semanal");
  const [quoteQty, setQuoteQty] = React.useState("");
  const [quoteCityDate, setQuoteCityDate] = React.useState("");
  const [quoteNote, setQuoteNote] = React.useState("");
  const [quoteCopied, setQuoteCopied] = React.useState(false);
  const [emailCopied, setEmailCopied] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hydrate cart & favorites from localStorage (migrating gracefully)
  React.useEffect(() => {
    try {
      const savedCart = localStorage.getItem("fitjs_cart_v1");
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedFavs = localStorage.getItem("fitjs_fav_v1");
      if (savedFavs) {
        const parsedFavs = JSON.parse(savedFavs);
        if (Array.isArray(parsedFavs)) setFavorites(parsedFavs);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem("fitjs_cart_v1", JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  React.useEffect(() => {
    try {
      localStorage.setItem("fitjs_fav_v1", JSON.stringify(favorites));
    } catch {
      // Ignore storage write errors
    }
  }, [favorites]);

  // Active navigation section spy
  React.useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Body scroll lock & Escape key for drawer, modal, and mobile menu
  React.useEffect(() => {
    const hasOverlay = cartOpen || Boolean(quickViewProduct) || mobileMenuOpen;
    if (!hasOverlay) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickViewProduct) setQuickViewProduct(null);
      else if (cartOpen) setCartOpen(false);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cartOpen, quickViewProduct, mobileMenuOpen]);

  const showToast = React.useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  React.useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const addToCart = React.useCallback(
    (
      product: ExtendedProductItem,
      variant?: ProductOptionVariant,
      qty = 1,
      note?: string,
      openDrawer = false,
    ) => {
      const resolvedVariant: ProductOptionVariant =
        variant ??
        product.options[0] ?? {
          label: product.weight,
          priceCents: product.priceCents,
        };
      const cleanNote = note?.trim() || undefined;
      const itemKey = `${product.id}::${resolvedVariant.label}::${cleanNote ?? ""}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === itemKey);
        if (existing) {
          return prev.map((item) =>
            item.key === itemKey
              ? { ...item, qty: Math.min(20, item.qty + qty) }
              : item,
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            title: product.title,
            priceCents: resolvedVariant.priceCents,
            image: product.photos[0]?.url ?? WORKSHOP_IMAGE,
            option: resolvedVariant.label,
            note: cleanNote,
            freshCaliOnly: product.freshCaliOnly,
            qty,
          },
        ];
      });

      setJustAddedId(product.id);
      window.setTimeout(() => {
        setJustAddedId((curr) => (curr === product.id ? null : curr));
      }, 1500);

      showToast(`Agregado: ${product.title}`);
      if (openDrawer) setCartOpen(true);
    },
    [showToast],
  );

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleFavorite = (productId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? "Quitado de favoritos" : "Guardado en tus favoritos");
      return next;
    });
  };

  const totalItems = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );
  const subtotalCents = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.priceCents * item.qty, 0),
    [cart],
  );

  const hasFreshCaliOnlyItem = React.useMemo(
    () =>
      cart.some((item) => {
        if (item.freshCaliOnly) return true;
        const matched = products.find((p) => p.id === item.productId);
        return Boolean(matched?.freshCaliOnly);
      }),
    [cart, products],
  );

  const missingForFreeDelivery = Math.max(0, FREE_DELIVERY_CALI_THRESHOLD - subtotalCents);
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((subtotalCents / FREE_DELIVERY_CALI_THRESHOLD) * 100),
  );

  // Suggest 1 complementary product not currently in cart
  const crossSellProduct = React.useMemo(() => {
    const inCartIds = new Set(cart.map((i) => i.productId));
    const priorityIds = ["fitjswellbeing-4", "fitjswellbeing-3", "fitjswellbeing-5"];
    for (const id of priorityIds) {
      if (!inCartIds.has(id)) {
        const found = products.find((p) => p.id === id);
        if (found) return found;
      }
    }
    return products.find((p) => !inCartIds.has(p.id)) ?? null;
  }, [cart, products]);

  const whatsappCheckoutUrl = React.useMemo(() => {
    if (cart.length === 0) {
      return (
        normalizeWhatsAppUrl(
          meta.whatsappPhone,
          "Hola Lina, me gustaría hacer un pedido en Fit JS Wellbeing.",
        ) ?? "#"
      );
    }
    const lines = cart.map(
      (item) =>
        `• ${item.qty}x ${item.title} (${item.option}) — ${formatCOP(item.priceCents * item.qty)} COP${item.note ? ` [Nota: ${item.note}]` : ""}`,
    );
    const zoneLabel =
      deliveryZone === "cali"
        ? `Domicilio en Cali${missingForFreeDelivery === 0 ? " (Domicilio gratis)" : ""}`
        : "Envío nacional en Colombia";
    const addressLine = deliveryNeighborhood.trim()
      ? `\nBarrio / Ciudad: ${deliveryNeighborhood.trim()}`
      : "";
    const windowLine =
      deliveryZone === "cali" ? `\nFranja horaria preferida: ${deliveryWindow}` : "";

    const msg = `Hola Lina! Quiero confirmar este pedido en Fit JS Wellbeing:\n\n${lines.join(
      "\n",
    )}\n\nSubtotal productos: ${formatCOP(subtotalCents)} COP\nEntrega: ${zoneLabel}${addressLine}${windowLine}\nMedio de pago: ${paymentMethod}\n\n¿Me confirmas disponibilidad y total final?`;
    return normalizeWhatsAppUrl(meta.whatsappPhone, msg) ?? "#";
  }, [
    cart,
    deliveryZone,
    deliveryNeighborhood,
    deliveryWindow,
    paymentMethod,
    subtotalCents,
    missingForFreeDelivery,
    meta.whatsappPhone,
  ]);

  const instagramHref = "https://instagram.com/fitjswellbeing";
  const whatsappDirectHref =
    normalizeWhatsAppUrl(
      meta.whatsappPhone,
      "Hola Lina, vengo desde la página de Fit JS Wellbeing y quiero hacer una consulta.",
    ) ?? "#";

  // Build slides for SplitPhotoSlider
  const heroSlides: SplitSlide[] = React.useMemo(
    () =>
      products.map((product) => {
        const prices = product.options.map((o) => o.priceCents);
        const minPrice = Math.min(...prices, product.priceCents);
        const hasRange = new Set(prices).size > 1;
        return {
          id: product.id,
          title: product.title,
          subtitle: `${product.tag} · ${product.weight}`,
          price: `${hasRange ? "Desde " : ""}${formatCOP(minPrice)}`,
          description: product.editorialCopy,
          image: product.photos[0]?.url ?? WORKSHOP_IMAGE,
          thumb: product.photos[0]?.url ?? WORKSHOP_IMAGE,
          alt: `${product.title} — ${product.subtitle}`,
          cta: "Agregar al pedido",
        };
      }),
    [products],
  );

  const categories = React.useMemo(() => {
    const set = new Set<string>(["Todos"]);
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const filteredProducts = React.useMemo(() => {
    return products.filter((p) => {
      if (showOnlyFavorites && !favorites.includes(p.id)) return false;
      if (selectedCategory !== "Todos" && p.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${p.title} ${p.subtitle} ${p.description ?? ""} ${p.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, showOnlyFavorites, favorites, selectedCategory, searchQuery]);

  // Taller Custom Quote Builder copy
  const quoteLabels: Record<
    typeof quoteType,
    { label: string; hint: string; defaultText: string }
  > = {
    semanal: {
      label: "Desayuno semanal",
      hint: "Granola + yogurt para tu semana",
      defaultText:
        "Quisiera armar mi pedido semanal de granola de 23 ingredientes y yogurt natural en Cali.",
    },
    regalo: {
      label: "Regalo con dedicatoria",
      hint: "Caja kraft y tarjeta escrita a mano",
      defaultText:
        "Busco un Kit Ritual Desayuno Consciente empacado para regalo con nota personalizada.",
    },
    corporativo: {
      label: "Bienestar corporativo",
      hint: "Detalles saludables para equipos",
      defaultText:
        "Quiero cotizar kits saludables o frascos personalizados para nuestro equipo de trabajo.",
    },
    mayor: {
      label: "Cafés y tiendas",
      hint: "Lotes frescos por mayor en el Valle",
      defaultText:
        "Tengo una tienda saludable o café y me interesa distribuir Granola Fit JS por mayor.",
    },
  };

  const customQuoteMessage = React.useMemo(() => {
    const selected = quoteLabels[quoteType];
    const body = quoteNote.trim() || selected.defaultText;
    const qtyLine = quoteQty.trim() ? `\nCantidad estimada: ${quoteQty.trim()}` : "";
    const cityDateLine = quoteCityDate.trim()
      ? `\nFecha o ciudad: ${quoteCityDate.trim()}`
      : "";
    return `Hola Lina! Te escribo desde el taller web de Fit JS Wellbeing.\n\nTipo de encargo: ${selected.label}${qtyLine}${cityDateLine}\nDetalle: ${body}\n\n¿Me ayudas con tiempos de horneado y cotización?`;
  }, [quoteType, quoteQty, quoteCityDate, quoteNote]);

  const customQuoteWaHref =
    normalizeWhatsAppUrl(meta.whatsappPhone, customQuoteMessage) ?? "#";

  const handleCopyQuote = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(customQuoteMessage);
      setQuoteCopied(true);
      window.setTimeout(() => setQuoteCopied(false), 2000);
    }
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && meta.email) {
      navigator.clipboard.writeText(meta.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* TOP BAR CONTRACT: Single Row · 3 Zones · Max 4 Links · 1 Primary Action */}
      <header
        className={cn(
          "sticky top-0 z-40 h-16 transition-all duration-300 backdrop-blur-md",
          isScrolled
            ? "border-b border-border bg-background/95 shadow-[0_10px_30px_-20px_rgba(34,30,26,0.28)]"
            : "border-b border-border/55 bg-background/82",
        )}
      >
        {/* GPU-accelerated hairline scroll progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-primary via-accent to-primary"
        />

        <div className="container h-full flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#coleccion"
            className="group inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold tracking-tight text-foreground whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            <span>Fit JS Wellbeing</span>
          </a>

          {/* Zone 2: Navigation with sliding spring underline */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                    active
                      ? "text-foreground"
                      : "text-foreground/65 hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="header-nav-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-primary rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir mi pedido (${totalItems} productos)`}
              className="group inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 hover:brightness-110 transition-all cursor-pointer shadow-xs"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-rotate-6" />
              <span>Pedido</span>
              <motion.span
                key={totalItems}
                initial={{ scale: 0.75, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="font-mono tabular-nums text-xs opacity-95"
              >
                ({totalItems})
              </motion.span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-b border-border bg-background/98 backdrop-blur-md px-4 py-5 shadow-xl"
            >
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-3 px-2 rounded-xl text-base font-medium transition-colors",
                      activeSection === link.id
                        ? "bg-secondary text-primary font-semibold"
                        : "text-foreground hover:bg-secondary/60",
                    )}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* SECTION 1: HERO SPLIT PHOTO SLIDER (GSAP ScrollTrigger) */}
        <section id="coleccion" aria-label="Colección destacada Fit JS Wellbeing">
          <SplitPhotoSlider
            slides={heroSlides}
            brand="Horneado artesanal · Entrega hoy en Cali"
            credit="© Fit JS Wellbeing · El Peñón, Cali"
            accent="#C4A27A"
            ctaLabel="Agregar al pedido"
            addedSlideId={justAddedId}
            secondaryCtaLabel="Elegir presentación"
            skipHref="#catalogo"
            skipLabel="Ir directo al catálogo"
            nextSectionHref="#ingredientes"
            nextSectionLabel="Ver los 23 ingredientes ↓"
            topOffset="4rem"
            height="calc(100svh - 4rem)"
            scrollPerSlide={0.34}
            loop={false}
            onCta={(_slide, idx) => {
              const target = products[idx];
              if (target) addToCart(target, undefined, 1, undefined, false);
            }}
            onSecondaryCta={(_slide, idx) => {
              const target = products[idx];
              if (target) setQuickViewProduct(target);
            }}
          />
        </section>

        {/* SECTION 2: LOS 23 INGREDIENTES VIVOS + NUTRICIÓN & ALÉRGENOS */}
        <section
          id="ingredientes"
          className="border-y border-border bg-card py-20 sm:py-24"
        >
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Narrative + Nutrition Markers + Allergens */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    Fórmula Insignia · El Peñón, Cali
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-[1.12]">
                    Veintitrés ingredientes vivos tostados sin prisa
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Cada lote se hornea a baja temperatura en nuestra cocina artesanal
                    para conservar intactas las grasas saludables de las nueces, la
                    fibra de las semillas y el perfume natural de la miel del Valle.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
                      195
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground leading-snug">
                      kcal por porción de 40 g
                    </p>
                  </div>
                  <div className="border-l border-border pl-4">
                    <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
                      0 g
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground leading-snug">
                      Azúcar refinada añadida
                    </p>
                  </div>
                  <div className="border-l border-border pl-4">
                    <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
                      18 g
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground leading-snug">
                      Proteína con yogurt griego
                    </p>
                  </div>
                </div>

                {/* Explicit Allergen & Dietary Clarity */}
                <div className="pt-5 border-t border-border space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold">
                    Transparencia de alérgenos
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Contiene almendras, nueces del nogal, marañones, maní, avena,
                    salvado/germen de trigo y miel pura de abejas. Preparamos lotes
                    sin maní o sin miel bajo encargo previo en El Taller.
                  </p>
                </div>
              </div>

              {/* Right Interactive Ingredient Explorer */}
              <div className="lg:col-span-7">
                <div
                  role="tablist"
                  aria-label="Familias de ingredientes"
                  className="flex flex-wrap gap-2 border-b border-border pb-3"
                >
                  {(
                    Object.keys(INGREDIENT_GROUPS) as Array<IngredientCategoryId>
                  ).map((groupId) => {
                    const active = activeIngredientTab === groupId;
                    return (
                      <button
                        key={groupId}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveIngredientTab(groupId)}
                        className={cn(
                          "relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer",
                          active
                            ? "text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="ingredient-tab-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-primary"
                          />
                        )}
                        <span className="relative z-10">
                          {INGREDIENT_GROUPS[groupId].label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIngredientTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="pt-6"
                  >
                    <p className="text-sm text-muted-foreground mb-5">
                      {INGREDIENT_GROUPS[activeIngredientTab].summary}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                      {INGREDIENT_GROUPS[activeIngredientTab].items.map((ing, idx) => (
                        <motion.div
                          key={ing.name}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: idx * 0.03 }}
                          className="pb-3 border-b border-border/70 flex flex-col gap-0.5 hover:border-primary/60 transition-colors"
                        >
                          <span className="text-sm font-semibold text-foreground">
                            {ing.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {ing.benefit}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: CATÁLOGO & DESPENSA */}
        <section id="catalogo" className="py-20 sm:py-24">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  Despensa & Piezas de Taller
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  Arma tu desayuno y ritual en casa
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Recién horneado cada semana en Cali. Domicilio gratis en Cali en
                  pedidos desde {formatCOP(FREE_DELIVERY_CALI_THRESHOLD)} COP.
                </p>
              </div>

              {/* Search Input with Animated Clear */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar granola, yogurt, cerámica..."
                  aria-label="Buscar producto en el catálogo"
                  className="w-full min-h-[42px] rounded-full border border-border bg-card pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
                />
                <AnimatePresence>
                  {searchQuery.trim().length > 0 && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      whileTap={{ scale: 0.85 }}
                      transition={{ duration: 0.15 }}
                      onClick={() => setSearchQuery("")}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Category & Favorites Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-border mb-10">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const active = !showOnlyFavorites && selectedCategory === cat;
                  return (
                    <motion.button
                      key={cat}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowOnlyFavorites(false);
                        setSelectedCategory(cat);
                      }}
                      className={cn(
                        "relative z-0 px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                        active
                          ? "text-background"
                          : "bg-secondary text-foreground/80 hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="catalog-cat-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-foreground"
                        />
                      )}
                      {cat}
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowOnlyFavorites((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer",
                  showOnlyFavorites
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-foreground/80 hover:text-foreground",
                )}
              >
                <motion.span
                  key={favorites.length}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex"
                >
                  <Heart
                    className={cn(
                      "h-3.5 w-3.5",
                      showOnlyFavorites || favorites.length > 0
                        ? "fill-primary text-primary"
                        : "",
                    )}
                  />
                </motion.span>
                <span>Favoritos</span>
                <span className="font-mono tabular-nums text-xs">
                  ({favorites.length})
                </span>
              </motion.button>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-16 text-center border border-dashed border-border rounded-2xl bg-card/50"
              >
                <p className="text-base font-medium text-foreground">
                  No hay productos que coincidan con este filtro.
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCategory("Todos");
                    setShowOnlyFavorites(false);
                    setSearchQuery("");
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer"
                >
                  Mostrar todo el catálogo
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => {
                    const photo = product.photos[0]?.url ?? WORKSHOP_IMAGE;
                    const isFav = favorites.includes(product.id);
                    const isJustAdded = justAddedId === product.id;
                    const prices = product.options.map((o) => o.priceCents);
                    const minPrice = Math.min(...prices, product.priceCents);
                    const hasMultiplePrices = new Set(prices).size > 1;

                    return (
                      <motion.article
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 16, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          duration: 0.3,
                          layout: { type: "spring", stiffness: 320, damping: 28 },
                        }}
                        className="group flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden transition-shadow duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-22px_rgba(34,30,26,0.28)]"
                      >
                        <div>
                          {/* Uniform 4:5 Image Frame with Quick View Reveal */}
                          <div
                            onClick={() => setQuickViewProduct(product)}
                            className="relative aspect-[4/5] bg-secondary overflow-hidden cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo}
                              alt={product.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                            />
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.8 }}
                              animate={isFav ? { scale: [1, 1.22, 1] } : { scale: 1 }}
                              transition={{ duration: 0.25 }}
                              onClick={(e) => toggleFavorite(product.id, e)}
                              aria-label={
                                isFav
                                  ? `Quitar ${product.title} de favoritos`
                                  : `Guardar ${product.title} en favoritos`
                              }
                              className={cn(
                                "absolute top-3.5 right-3.5 h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                                isFav
                                  ? "bg-primary text-primary-foreground shadow-md"
                                  : "bg-background/85 backdrop-blur-sm text-foreground hover:bg-background",
                              )}
                            >
                              <Heart
                                className={cn("h-4 w-4", isFav ? "fill-current" : "")}
                              />
                            </motion.button>

                            {/* Subtle Hover Quick-View Affordance */}
                            <div className="hidden sm:flex pointer-events-none absolute inset-x-3.5 bottom-3.5 justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-background/92 backdrop-blur-md text-xs font-medium text-foreground shadow-md border border-border/60">
                                <Eye className="h-3.5 w-3.5 text-primary" />
                                <span>Ver detalles y opciones</span>
                              </span>
                            </div>
                          </div>

                        {/* Card Copy */}
                        <div className="p-5 sm:p-6 space-y-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-medium">
                              {product.tag}
                            </span>
                            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                              {product.freshCaliOnly ? "Solo Cali · " : ""}
                              {product.weight}
                            </span>
                          </div>

                          <h3
                            onClick={() => setQuickViewProduct(product)}
                            className="font-display text-xl font-bold text-foreground leading-snug cursor-pointer group-hover:text-primary transition-colors"
                          >
                            {product.title}
                          </h3>

                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Price & Action Footer */}
                      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-border/60 flex items-center justify-between gap-3">
                        <div>
                          {hasMultiplePrices && (
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                              Desde
                            </span>
                          )}
                          <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                            {formatCOP(hasMultiplePrices ? minPrice : product.priceCents)}
                          </span>
                          <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                            COP
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => setQuickViewProduct(product)}
                            className="min-h-[38px] px-3 rounded-full border border-border text-xs font-medium text-foreground/85 hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                          >
                            Opciones
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => addToCart(product)}
                            className={cn(
                              "inline-flex items-center justify-center gap-1.5 min-h-[38px] min-w-[96px] px-4 rounded-full text-xs font-semibold transition-all cursor-pointer",
                              isJustAdded
                                ? "bg-foreground text-background"
                                : "bg-primary text-primary-foreground hover:brightness-110",
                            )}
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {isJustAdded ? (
                                <motion.span
                                  key="added"
                                  initial={{ opacity: 0, y: 4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.15 }}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Agregado</span>
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="add"
                                  initial={{ opacity: 0, y: 4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.15 }}
                                >
                                  Agregar
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        </div>
                      </div>
                    </motion.article>
                  );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* SECTION 4: EL TALLER EN EL PEÑÓN + COTIZADOR PERSONALIZADO */}
        <section
          id="taller"
          className="border-t border-border bg-secondary/45 py-20 sm:py-24"
        >
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Workshop Photo */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-5 flex flex-col"
              >
                <div className="group relative flex-1 min-h-[340px] rounded-2xl overflow-hidden border border-border bg-secondary">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={WORKSHOP_IMAGE}
                    alt="Cocina taller artesanal Fit JS Wellbeing en El Peñón, Cali"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E6E1D8]">
                      Taller Artesanal · El Peñón, Cali
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      Horneado por Lina en lotes frescos cada semana
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Custom Order / Quote Builder */}
              <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    Encargos a la Medida
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    Desayunos diarios, regalos con tarjeta o pedidos para tu equipo
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Completa los datos clave de tu encargo para recibir disponibilidad y
                    cotización exacta en el primer mensaje por WhatsApp.
                  </p>
                </div>

                {/* Order Type Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    Object.keys(quoteLabels) as Array<keyof typeof quoteLabels>
                  ).map((key) => {
                    const item = quoteLabels[key];
                    const active = quoteType === key;
                    return (
                      <motion.button
                        key={key}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setQuoteType(key)}
                        className={cn(
                          "relative text-left p-4 rounded-xl border transition-colors cursor-pointer",
                          active
                            ? "border-transparent bg-primary/8"
                            : "border-border bg-background hover:border-foreground/30",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="quote-type-active"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-xl border-2 border-primary pointer-events-none"
                          />
                        )}
                        <p className="text-sm font-semibold text-foreground">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.hint}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Structured optional details */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="taller-qty"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Cantidad aproximada
                    </label>
                    <input
                      id="taller-qty"
                      type="text"
                      value={quoteQty}
                      onChange={(e) => setQuoteQty(e.target.value)}
                      placeholder="Ej: 4 bolsas o 15 kits"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="taller-city-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Fecha y ciudad
                    </label>
                    <input
                      id="taller-city-date"
                      type="text"
                      value={quoteCityDate}
                      onChange={(e) => setQuoteCityDate(e.target.value)}
                      placeholder="Ej: Viernes 20 · Cali"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                </div>

                {/* Note Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="taller-note"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Tu detalle, alergias o dedicatoria (opcional)
                  </label>
                  <textarea
                    id="taller-note"
                    rows={2}
                    value={quoteNote}
                    onChange={(e) => setQuoteNote(e.target.value)}
                    placeholder={quoteLabels[quoteType].defaultText}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <motion.a
                    href={customQuoteWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Cotizar con Lina por WhatsApp</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopyQuote}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] min-w-[168px] px-5 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {quoteCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="inline-flex items-center gap-2 text-primary font-semibold"
                        >
                          <Check className="h-4 w-4" />
                          <span>Mensaje copiado</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Copiar mensaje</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: RESEÑAS EN CALI & PREGUNTAS FRECUENTES */}
        <section id="comunidad" className="border-t border-border bg-card py-20 sm:py-24">
          <div className="container space-y-20">
            {/* Testimonials */}
            <div>
              <div className="max-w-xl mb-10 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  Comunidad en Cali
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  Lo que dicen quienes desayunan con Fit JS
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((item, idx) => (
                  <motion.blockquote
                    key={item.author}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.36, delay: idx * 0.08 }}
                    className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-background space-y-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(34,30,26,0.22)]"
                  >
                    <p className="font-display text-base sm:text-lg text-foreground leading-relaxed italic">
                      “{item.quote}”
                    </p>
                    <footer className="pt-4 border-t border-border/70 flex items-baseline justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {item.author}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.neighborhood}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-primary text-right">
                        {item.product}
                      </span>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="grid lg:grid-cols-12 gap-10 items-start pt-12 border-t border-border">
              <div className="lg:col-span-4 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  Preguntas Frecuentes
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Frescura, envíos y alérgenos claros
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Resolvemos las dudas más comunes antes de que envíes tu pedido.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-border border-y border-border">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200",
                            isOpen ? "rotate-180 text-primary" : "",
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 text-sm text-muted-foreground leading-relaxed pr-8">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MODERNIZED ARCHITECTURAL FOOTER */}
      <footer
        id="contacto"
        className="relative overflow-hidden bg-[#161310] text-[#EAE4DA] border-t border-white/10"
      >
        <div className="container pt-16 sm:pt-20 pb-28 md:pb-12">
          {/* Top Editorial Split CTA */}
          <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C4A27A]">
                Cocina Artesanal · El Peñón, Cali
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Desayunos reales, horneados lento para tu semana.
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-full bg-[#C4A27A] text-[#161310] text-xs sm:text-sm font-semibold tracking-wide hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pedir por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full border border-white/15 bg-white/[0.03] text-xs font-mono text-[#EAE4DA] hover:bg-white/[0.08] hover:border-white/30 transition-all cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C4A27A]" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5 text-[#C4A27A]" />
                    <span>{meta.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Middle 3-Column Clean Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-14 border-b border-white/10">
            {/* Column 1: Explorar */}
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C4A27A]">
                Explorar
              </p>
              <ul className="space-y-2.5 text-sm text-[#D6CFC4]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C4A27A]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#comunidad"
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>Reseñas y preguntas</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C4A27A]" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Mi pedido ({totalItems})</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C4A27A]" />
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Entregas y Pagos */}
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C4A27A]">
                Entregas & Pagos
              </p>
              <ul className="space-y-2.5 text-sm text-[#D6CFC4]">
                <li>Domicilios el mismo día en Cali</li>
                <li>
                  Gratis en Cali desde{" "}
                  <span className="font-mono text-white tabular-nums">
                    {formatCOP(FREE_DELIVERY_CALI_THRESHOLD)}
                  </span>{" "}
                  COP
                </li>
                <li>Envíos nacionales (granola y cerámica)</li>
                <li>Nequi, Daviplata y transferencia Bancolombia</li>
                <li>Efectivo contraentrega en Cali</li>
              </ul>
            </div>

            {/* Column 3: Taller & Comunidad */}
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C4A27A]">
                Taller en Cali
              </p>
              <ul className="space-y-3 text-sm text-[#D6CFC4]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C4A27A] shrink-0 mt-0.5" />
                  <span>Barrio El Peñón, Santiago de Cali, Valle del Cauca</span>
                </li>
                <li className="text-xs text-[#A39A8E]">
                  Lunes a sábado · 7:30 a. m. – 6:30 p. m.
                </li>
                <li className="pt-1">
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram @fitjswellbeing"
                    className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EAE4DA] hover:text-[#C4A27A] transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[#C4A27A]" />
                    <span>@fitjswellbeing</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Monumental Typographic Watermark */}
          <div
            aria-hidden="true"
            className="py-8 sm:py-10 select-none overflow-hidden text-center"
          >
            <p className="font-display font-bold tracking-tight leading-none text-white/[0.055] whitespace-nowrap text-[clamp(2.4rem,9.5vw,7.5rem)]">
              FIT JS WELLBEING
            </p>
          </div>

          {/* Bottom Legal & Back-to-Top Row */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9689]">
            <p>
              © {new Date().getFullYear()} Fit JS Wellbeing. Hecho a mano en Cali,
              Colombia.
            </p>

            <div className="flex items-center gap-6">
              <span className="font-mono uppercase tracking-widest hidden sm:inline">
                23 Ingredientes Vivos · Sin Azúcar Refinada
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#EAE4DA] hover:text-[#C4A27A] transition-colors cursor-pointer"
              >
                <span>Volver arriba</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* QUICK-VIEW PRODUCT MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <ProductQuickViewModal
            product={quickViewProduct}
            isFavorite={favorites.includes(quickViewProduct.id)}
            onToggleFavorite={() => toggleFavorite(quickViewProduct.id)}
            onClose={() => setQuickViewProduct(null)}
            onAddToCart={(variant, qty, note) => {
              addToCart(quickViewProduct, variant, qty, note, true);
              setQuickViewProduct(null);
            }}
            whatsappPhone={meta.whatsappPhone}
          />
        )}
      </AnimatePresence>

      {/* SLIDE-OVER SHOPPING BAG / PEDIDO DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido en Fit JS Wellbeing"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-card text-foreground border-l border-border shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Tu Pedido
                  </h3>
                  <p className="text-xs text-muted-foreground font-mono tabular-nums">
                    {totalItems} {totalItems === 1 ? "producto" : "productos"} seleccionados
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Cerrar pedido"
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Items & Delivery Controls */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <ShoppingBag className="h-10 w-10 text-muted-foreground/60" />
                    <div className="space-y-1 max-w-xs">
                      <p className="font-display text-lg font-semibold text-foreground">
                        Tu bolsa está vacía
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Agrega granola, yogurt o cerámica artesanal para enviarnos tu
                        pedido por WhatsApp.
                      </p>
                    </div>
                    <a
                      href="#catalogo"
                      onClick={() => setCartOpen(false)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Explorar catálogo
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                ) : (
                  <>
                    {/* Free Cali Delivery Progress */}
                    {deliveryZone === "cali" && (
                      <div className="p-3.5 rounded-xl bg-secondary/70 border border-border space-y-2">
                        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                          <motion.span
                            key={missingForFreeDelivery === 0 ? "unlocked" : "progress"}
                            initial={{ scale: 0.85 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 360, damping: 20 }}
                            className="inline-flex shrink-0"
                          >
                            <Truck className="h-3.5 w-3.5 text-primary" />
                          </motion.span>
                          {missingForFreeDelivery === 0 ? (
                            <motion.span
                              initial={{ opacity: 0, x: -4 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="text-primary font-semibold"
                            >
                              ¡Tienes domicilio gratis en Cali!
                            </motion.span>
                          ) : (
                            <span>
                              Te faltan{" "}
                              <strong className="font-mono tabular-nums">
                                {formatCOP(missingForFreeDelivery)} COP
                              </strong>{" "}
                              para domicilio gratis en Cali
                            </span>
                          )}
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                          <motion.div
                            className="h-full bg-primary rounded-full"
                            initial={false}
                            animate={{ width: `${freeDeliveryProgress}%` }}
                            transition={{ type: "spring", stiffness: 240, damping: 28 }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Line Items */}
                    <div className="space-y-4">
                      <AnimatePresence initial={false}>
                        {cart.map((item) => (
                          <motion.div
                            key={item.key}
                            layout
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 24, height: 0, marginBottom: 0, paddingBottom: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex gap-3.5 pb-4 border-b border-border/70 last:border-b-0 overflow-hidden"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.image}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className="h-20 w-16 rounded-xl object-cover bg-secondary shrink-0"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-sm font-semibold text-foreground leading-snug">
                                    {item.title}
                                  </p>
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.85 }}
                                    onClick={() => removeFromCart(item.key)}
                                    aria-label={`Eliminar ${item.title}`}
                                    className="text-muted-foreground hover:text-destructive p-1 cursor-pointer transition-colors"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </motion.button>
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {item.option}
                                </p>
                                {item.note && (
                                  <p className="text-xs text-primary mt-0.5">
                                    Nota: {item.note}
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center justify-between mt-3">
                                <div className="inline-flex items-center rounded-full border border-border bg-background">
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.84 }}
                                    onClick={() => updateCartQty(item.key, -1)}
                                    aria-label="Disminuir cantidad"
                                    className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </motion.button>
                                  <motion.span
                                    key={item.qty}
                                    initial={{ scale: 0.8, opacity: 0.5 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.15 }}
                                    className="w-7 text-center font-mono text-xs font-semibold tabular-nums"
                                  >
                                    {item.qty}
                                  </motion.span>
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.84 }}
                                    onClick={() => updateCartQty(item.key, 1)}
                                    aria-label="Aumentar cantidad"
                                    className="h-7 w-7 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </motion.button>
                                </div>

                                <motion.span
                                  key={item.priceCents * item.qty}
                                  initial={{ opacity: 0.5, y: -3 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.16 }}
                                  className="font-mono text-sm font-semibold tabular-nums text-foreground"
                                >
                                  {formatCOP(item.priceCents * item.qty)}
                                </motion.span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* 1-Tap Complementary Cross-Sell */}
                    {crossSellProduct && (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3.5 rounded-xl border border-border bg-background flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={crossSellProduct.photos[0]?.url ?? WORKSHOP_IMAGE}
                            alt={crossSellProduct.title}
                            referrerPolicy="no-referrer"
                            className="h-11 w-11 rounded-lg object-cover shrink-0 bg-secondary"
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono uppercase tracking-wider text-primary">
                              Complementa tu pedido
                            </p>
                            <p className="text-xs font-semibold text-foreground truncate">
                              {crossSellProduct.title}
                            </p>
                            <p className="text-[11px] font-mono text-muted-foreground tabular-nums">
                              {formatCOP(
                                crossSellProduct.options[0]?.priceCents ??
                                  crossSellProduct.priceCents,
                              )}{" "}
                              COP
                            </p>
                          </div>
                        </div>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(crossSellProduct)}
                          className="shrink-0 min-h-[34px] px-3 rounded-full border border-border text-xs font-semibold text-foreground hover:bg-secondary transition-colors cursor-pointer"
                        >
                          + Agregar
                        </motion.button>
                      </motion.div>
                    )}

                    {/* Delivery & Payment Selectors */}
                    <div className="pt-4 space-y-4 border-t border-border">
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Zona de entrega
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setDeliveryZone("cali")}
                            className={cn(
                              "px-3 py-2 rounded-xl border text-xs font-medium text-left transition-colors cursor-pointer",
                              deliveryZone === "cali"
                                ? "border-primary bg-primary/10 text-foreground"
                                : "border-border bg-background text-muted-foreground",
                            )}
                          >
                            Cali mismo día
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setDeliveryZone("nacional")}
                            className={cn(
                              "px-3 py-2 rounded-xl border text-xs font-medium text-left transition-colors cursor-pointer",
                              deliveryZone === "nacional"
                                ? "border-primary bg-primary/10 text-foreground"
                                : "border-border bg-background text-muted-foreground",
                            )}
                          >
                            Envío nacional
                          </motion.button>
                        </div>

                        {deliveryZone === "nacional" && hasFreshCaliOnlyItem && (
                          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-accent/20 border border-accent text-xs text-foreground leading-relaxed">
                            <AlertCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold">
                                Productos refrigerados solo en Cali
                              </p>
                              <p className="text-muted-foreground mt-0.5">
                                Tu pedido incluye Yogurt o Kit Ritual fresco. Cambia la
                                entrega a{" "}
                                <button
                                  type="button"
                                  onClick={() => setDeliveryZone("cali")}
                                  className="underline font-semibold text-primary cursor-pointer"
                                >
                                  Cali mismo día
                                </button>{" "}
                                o retira el producto refrigerado para envío nacional.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="cart-neighborhood"
                          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                          {deliveryZone === "cali"
                            ? "Barrio en Cali (opcional)"
                            : "Ciudad de destino"}
                        </label>
                        <input
                          id="cart-neighborhood"
                          type="text"
                          value={deliveryNeighborhood}
                          onChange={(e) => setDeliveryNeighborhood(e.target.value)}
                          placeholder={
                            deliveryZone === "cali"
                              ? "Ej: El Peñón, Ciudad Jardín, Granada..."
                              : "Ej: Bogotá, Medellín, Pereira..."
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                      </div>

                      {deliveryZone === "cali" && (
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Franja horaria preferida
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              "Mañana (8:00 a. m. – 12:00 m.)",
                              "Tarde (1:00 p. m. – 6:00 p. m.)",
                            ].map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setDeliveryWindow(slot)}
                                className={cn(
                                  "px-3 py-2 rounded-xl border text-[11px] font-medium text-left transition-colors cursor-pointer",
                                  deliveryWindow === slot
                                    ? "border-primary bg-primary/10 text-foreground"
                                    : "border-border bg-background text-muted-foreground",
                                )}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Medio de pago
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {["Nequi", "Daviplata", "Bancolombia", "Efectivo Cali"].map(
                            (method) => (
                              <motion.button
                                key={method}
                                type="button"
                                whileTap={{ scale: 0.94 }}
                                onClick={() => setPaymentMethod(method)}
                                className={cn(
                                  "px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer",
                                  paymentMethod === method
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                                )}
                              >
                                {method}
                              </motion.button>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="px-6 py-5 border-t border-border bg-background space-y-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-muted-foreground">
                      Subtotal productos
                    </span>
                    <div className="text-right">
                      <motion.span
                        key={subtotalCents}
                        initial={{ opacity: 0.5, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="inline-block font-mono text-xl font-bold tabular-nums text-foreground"
                      >
                        {formatCOP(subtotalCents)}
                      </motion.span>
                      <span className="ml-1.5 font-mono text-xs text-muted-foreground">
                        COP
                      </span>
                    </div>
                  </div>

                  {deliveryZone === "nacional" && hasFreshCaliOnlyItem ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setDeliveryZone("cali")}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-all cursor-pointer"
                    >
                      <span>Cambiar entrega a Cali mismo día</span>
                    </motion.button>
                  ) : (
                    <motion.a
                      href={whatsappCheckoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enviar pedido por WhatsApp</span>
                    </motion.a>
                  )}

                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    Vaciar pedido
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE STICKY PEDIDO BAR */}
      <AnimatePresence>
        {cart.length > 0 && !cartOpen && !quickViewProduct && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="md:hidden fixed bottom-4 inset-x-4 z-30"
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-full bg-foreground text-background shadow-2xl border border-white/10"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-full bg-primary text-primary-foreground font-mono text-xs font-bold flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
                <span className="text-xs font-semibold">Tu pedido</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold tabular-nums">
                  {formatCOP(subtotalCents)} COP
                </span>
                <span className="text-xs font-semibold text-accent">Ver →</span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIONABLE TOAST FEEDBACK */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium shadow-xl whitespace-nowrap"
            role="status"
            aria-live="polite"
          >
            <Check className="h-4 w-4 text-accent shrink-0" />
            <span>{toastMessage}</span>
            {cart.length > 0 && !cartOpen && (
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setCartOpen(true);
                }}
                className="pl-2.5 border-l border-white/20 text-xs font-semibold text-accent hover:underline cursor-pointer"
              >
                Ver pedido
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductQuickViewModal({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
  whatsappPhone,
}: {
  product: ExtendedProductItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
  onAddToCart: (variant: ProductOptionVariant, qty: number, note?: string) => void;
  whatsappPhone?: string | null;
}) {
  const [selectedVariant, setSelectedVariant] = React.useState<ProductOptionVariant>(
    product.options[0] ?? {
      label: product.weight,
      priceCents: product.priceCents,
    },
  );
  const [qty, setQty] = React.useState(1);
  const [note, setNote] = React.useState("");

  const subtotal = selectedVariant.priceCents * qty;
  const directWaUrl = React.useMemo(() => {
    const msg = `Hola Lina! Quiero encargar ${qty}x "${product.title}" (${selectedVariant.label}) — ${formatCOP(subtotal)} COP.${note.trim() ? ` Nota: ${note.trim()}` : ""}`;
    return normalizeWhatsAppUrl(whatsappPhone, msg) ?? "#";
  }, [whatsappPhone, qty, product.title, selectedVariant.label, subtotal, note]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${product.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card text-foreground border border-border shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-background/90 border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid sm:grid-cols-2">
          {/* Left Photo */}
          <div className="relative aspect-[4/5] sm:aspect-auto bg-secondary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.photos[0]?.url ?? WORKSHOP_IMAGE}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <motion.button
              type="button"
              whileTap={{ scale: 0.8 }}
              animate={isFavorite ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={onToggleFavorite}
              aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
              className={cn(
                "absolute top-4 left-4 h-10 w-10 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                isFavorite
                  ? "bg-primary text-primary-foreground"
                  : "bg-background/90 text-foreground hover:bg-background",
              )}
            >
              <Heart className={cn("h-4 w-4", isFavorite ? "fill-current" : "")} />
            </motion.button>
          </div>

          {/* Right Configurator */}
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  {product.tag} · {selectedVariant.weightLabel ?? product.weight}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground leading-snug">
                  {product.title}
                </h3>
                <motion.p
                  key={selectedVariant.priceCents}
                  initial={{ opacity: 0.45, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="mt-2 font-mono text-xl font-semibold tabular-nums text-foreground"
                >
                  {formatCOP(selectedVariant.priceCents)}{" "}
                  <span className="text-xs font-normal text-muted-foreground">COP</span>
                </motion.p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.editorialCopy}
              </p>

              {product.freshCaliOnly && (
                <p className="text-xs text-primary font-medium">
                  Entrega refrigerada exclusiva en Cali y Jamundí.
                </p>
              )}

              {/* Dynamic Options with Live Prices */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {product.optionsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.options.map((opt) => {
                    const active = selectedVariant.label === opt.label;
                    return (
                      <motion.button
                        key={opt.label}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedVariant(opt)}
                        className={cn(
                          "px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground/80 hover:border-foreground/40",
                        )}
                      >
                        {opt.label} · {formatCOP(opt.priceCents)}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Note */}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Cantidad
                </span>
                <div className="inline-flex items-center rounded-full border border-border bg-background">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.84 }}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Restar unidad"
                    className="h-8 w-8 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </motion.button>
                  <motion.span
                    key={qty}
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.15 }}
                    className="w-8 text-center font-mono text-sm font-semibold tabular-nums"
                  >
                    {qty}
                  </motion.span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.84 }}
                    onClick={() => setQty((q) => Math.min(12, q + 1))}
                    aria-label="Sumar unidad"
                    className="h-8 w-8 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quickview-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Nota o dedicatoria (opcional)
                </label>
                <input
                  id="quickview-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ej: Sin maní, tarjeta para regalo..."
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onAddToCart(selectedVariant, qty, note)}
                className="w-full min-h-[46px] rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
              >
                Agregar al pedido · {formatCOP(subtotal)} COP
              </motion.button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] rounded-full border border-border text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Pedir solo esta pieza por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export const FitJsWellbeingBespokeHome = FitJsWellbeingHome;
