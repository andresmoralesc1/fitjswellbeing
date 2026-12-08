import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Fit JS Wellbeing",
  "description": "Granola artesanal 23 ingredientes vivos y desayunos conscientes",
  "avatarUrl": "/media/vendors/fitjswellbeing/avatar.webp",
  "whatsappPhone": "+573183929089",
  "email": "fitjswellbeing@gatocolectivo.com",
  "ciudad": "El Peñón, Cali",
  "subdomain": "fitjswellbeing",
  "customDomain": "fitjswellbeing.local",
  "briefAnswers": {
    "instagram": "@fitjswellbeing"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "fitjswellbeing-1",
    "title": "Granola Fit JS Artesanal (23 Ingredientes)",
    "priceCents": 3100000,
    "slug": "granola-fit-js-artesanal-23-ingredientes",
    "description": "Granola Fit JS Artesanal (23 Ingredientes) — $31.000 COP",
    "category": "Alimentación Consciente & Granola",
    "photos": [
      {
        "url": "/media/vendors/fitjswellbeing/granola-23-ingredientes.webp"
      }
    ]
  },
  {
    "id": "fitjswellbeing-2",
    "title": "Kit Ritual Desayuno Consciente",
    "priceCents": 6800000,
    "slug": "kit-ritual-desayuno-consciente",
    "description": "Kit Ritual Desayuno Consciente — $68.000 COP",
    "category": "Alimentación Consciente & Granola",
    "photos": [
      {
        "url": "/media/vendors/fitjswellbeing/kit-desayuno.webp"
      }
    ]
  },
  {
    "id": "fitjswellbeing-3",
    "title": "Pocillo en Cerámica Torneado a Mano (11 oz)",
    "priceCents": 3800000,
    "slug": "pocillo-en-ceramica-torneado-a-mano-11-oz",
    "description": "Pocillo en Cerámica Torneado a Mano (11 oz) — $38.000 COP",
    "category": "Alimentación Consciente & Granola",
    "photos": [
      {
        "url": "/media/vendors/fitjswellbeing/pocillo-ceramica.webp"
      }
    ]
  },
  {
    "id": "fitjswellbeing-4",
    "title": "Yogurt Natural Artesanal Deslactosado (500ml)",
    "priceCents": 1500000,
    "slug": "yogurt-natural-artesanal-deslactosado-500ml",
    "description": "Yogurt Natural Artesanal Deslactosado (500ml) — $15.000 COP",
    "category": "Alimentación Consciente & Granola",
    "photos": [
      {
        "url": "/media/vendors/fitjswellbeing/vela-vegetal.webp"
      }
    ]
  },
  {
    "id": "fitjswellbeing-5",
    "title": "Vela Aromática en Cera de Soya Calma (160g)",
    "priceCents": 2600000,
    "slug": "vela-aromatica-en-cera-de-soya-calma-160g",
    "description": "Vela Aromática en Cera de Soya Calma (160g) — $26.000 COP",
    "category": "Alimentación Consciente & Granola",
    "photos": [
      {
        "url": "/media/vendors/fitjswellbeing/yogurt-artesanal.webp"
      }
    ]
  }
];
