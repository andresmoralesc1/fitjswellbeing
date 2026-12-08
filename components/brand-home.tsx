'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sun,
  Leaf,
  Heart,
  Sparkles,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Coffee,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface FitJsWellbeingBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const INGREDIENTS_CATEGORIES = [
  {
    category: 'Semillas de Poder',
    count: '5 Variedades',
    list: 'Chía orgánica, linaza dorada, semillas de calabaza, girasol y ajonjolí tostado a fuego lento.',
    benefit: 'Aporte de Omega 3 vegetal, zinc y fibra prebiótica para la salud digestiva.',
  },
  {
    category: 'Frutos Secos Nobles',
    count: '6 Variedades',
    list: 'Almendras laminadas, nueces del nogal, marañones enteros y trozos de pistacho.',
    benefit: 'Grasas saludables y proteína limpia que generan saciedad prolongada.',
  },
  {
    category: 'Frutas Deshidratadas al Sol',
    count: '4 Variedades',
    list: 'Arándanos silvestres, uvas pasas rubias y hojuelas crujientes de coco sin azúcar.',
    benefit: 'Dulzura natural con antioxidantes y potasio sin necesidad de azúcar blanca.',
  },
];

export function FitJsWellbeingBespokeHome({ meta, products = [] }: FitJsWellbeingBespokeHomeProps) {
  const [selectedCat, setSelectedCat] = useState(INGREDIENTS_CATEGORIES[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: '¡Hola Lina! Vi tu granola artesanal de 23 ingredientes en El Gato Colectivo. Quisiera hacer un pedido para mi desayuno.',
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. SUNLIT HARVEST HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F7EE] via-[#EAF2E4] to-[#FAF7F2] text-stone-900 pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-emerald-200/80">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/10 border border-emerald-700/20 text-emerald-900 text-xs font-mono uppercase tracking-widest mb-6">
            <Sun className="h-3.5 w-3.5 text-amber-600" />
            <span>Santiago de Cali · Granola Artesanal de 23 Ingredientes & Bienestar</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 max-w-3xl mx-auto leading-tight">
            Nutrición viva, 23 ingredientes nobles &{' '}
            <span className="italic font-normal bg-gradient-to-r from-emerald-800 via-green-700 to-amber-700 bg-clip-text text-transparent">
              cero azúcar refinada.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Creada por Lina en Cali para quienes buscan energía real y digestión ligera. Horneamos a baja temperatura con miel pura de abejas, nueces enteras y semillas funcionales sin conservantes químicos.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-emerald-800 hover:bg-emerald-700 text-white rounded-full min-h-[46px] px-7 text-xs font-bold gap-2 shadow-sm"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Pedir granola fresca en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-300 bg-white/80 text-stone-800 hover:bg-white rounded-full min-h-[46px] px-6 text-xs font-semibold"
            >
              <Link href="#ingredientes">Los 23 ingredientes</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. THE 23 INGREDIENTS BREAKDOWN */}
      <section id="ingredientes" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-emerald-800 font-semibold block mb-2">
              Transparencia Absoluta
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
              Qué Contiene Cada Cucharada
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              La mayoría de granolas industriales son 60% avena barata inflada con jarabe de maíz. Nosotros invertimos la fórmula: abundancia de semillas y frutos secos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INGREDIENTS_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedCat.category === cat.category;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedCat(cat)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border transition-all flex flex-col justify-between',
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-md ring-2 ring-emerald-600/20'
                      : 'border-stone-200 bg-[#FAF7F2] hover:border-emerald-400'
                  )}
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold block mb-2">
                      {cat.count}
                    </span>
                    <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
                      {cat.category}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      {cat.list}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70 text-[11px] font-semibold text-emerald-950">
                    ✨ {cat.benefit}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-emerald-800 font-semibold block mb-1">
                Despensa Saludable
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Granola, Yogurt Griego & Kits
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Bolsas herméticas resellables con válvula para mantener la textura crujiente por semanas.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-900 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/fitjs/granola-23-ingredientes.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola Lina! Quiero encargar "${prod.title}".`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Tostado a Fuego Lento
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-emerald-800 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || '23 ingredientes orgánicos tostados con miel de abejas pura.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BREAKFAST INSPIRATION */}
      <section className="py-16 sm:py-20 bg-stone-900 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto mb-4">
            <Coffee className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            El Desayuno Ideal: 6 Horas de Energía Sostenida
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            Combina 4 cucharadas de granola Fit JS con 3 cucharadas de yogurt griego espeso y fruta de temporada (arándanos, papaya o banano). Obtienes 18g de proteína natural y fibra sin sensación de pesadez ni picos de sueño a media mañana.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-emerald-700 hover:bg-emerald-600 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola Lina! Quisiera pedir el kit de desayuno con granola y pocillo artesanal.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pedir kit desayuno en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Entregas en Cali</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
