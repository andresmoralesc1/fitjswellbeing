"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SplitSlide = {
  id?: string;
  title: string;
  subtitle?: string;
  price?: string;
  description: string;
  /** Photo for the left panel. Portrait works best (about 3:4 or 9:10). */
  image: string;
  /** Small round thumbnail for the seam. Falls back to the photo. */
  thumb?: string;
  alt?: string;
  /** Button label. Falls back to `ctaLabel`. */
  cta?: string;
  href?: string;
};

export type SplitSocial = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "youtube" | "whatsapp";
};

export type SplitPhotoSliderProps = {
  slides: SplitSlide[];
  /** Promise / tagline shown softly over the photo top-left. */
  brand?: React.ReactNode;
  socials?: SplitSocial[];
  /** Small vertical line of text, bottom left. */
  credit?: string;
  ctaLabel?: string;
  /** ID of the product just added to show inline confirmation in the CTA button */
  addedSlideId?: string | null;
  /** Optional secondary action beside the primary CTA */
  secondaryCtaLabel?: string;
  onSecondaryCta?: (slide: SplitSlide, index: number) => void;
  /** Optional quick jump anchor to skip the hero track (e.g. "#catalogo"). */
  skipHref?: string;
  skipLabel?: string;
  /** Optional next-section nudge displayed on the final slide */
  nextSectionHref?: string;
  nextSectionLabel?: string;
  /** Button and line colour. */
  accent?: string;
  titleFont?: string;
  /** Page scroll per slide, as a fraction of `height`. */
  scrollPerSlide?: number;
  /** Scrolling past the last slide wraps around continuously. Set false on full multi-section pages. */
  loop?: boolean;
  /** Sticky top offset (e.g. "4rem" when used below a 64px fixed header). */
  topOffset?: string;
  /** Stage height. Keep it a definite length. */
  height?: string;
  className?: string;
  onChange?: (index: number) => void;
  onCta?: (slide: SplitSlide, index: number) => void;
};

export function wrap(i: number, n: number): number {
  return n > 0 ? ((i % n) + n) % n : 0;
}

export function directionFor(from: number, to: number, n: number): 1 | -1 {
  const d = wrap(to - from, n);
  return d === 0 || d <= n / 2 ? 1 : -1;
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

export function spans(n: number, loop: boolean): number {
  return Math.max(0, loop ? n : n - 1);
}

export function stepAt(progress: number, steps: number): number {
  return Math.round(Math.min(1, Math.max(0, progress)) * steps);
}

export function scrollFor(s: number, steps: number, start: number, end: number): number {
  return steps > 0 ? start + (s / steps) * (end - start) : start;
}

const CSS =
  ".sps-track{position:relative;width:100%;container-type:inline-size}" +
  ".sps-root{position:sticky;top:var(--sps-top,0px);overflow:hidden;display:grid;grid-template-columns:1fr 1fr;" +
  "color:var(--color-foreground);background:color-mix(in oklab,var(--color-background) 84%,var(--sps-accent));font-family:var(--font-sans,system-ui,sans-serif);outline:none}" +
  ".sps-media{position:relative;overflow:hidden;background:#2A241E;touch-action:pan-y}" +
  ".sps-media::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:2;" +
  "background:linear-gradient(180deg,rgba(24,20,16,.44) 0%,rgba(24,20,16,0) 30%,rgba(24,20,16,0) 70%,rgba(24,20,16,.46) 100%)}" +
  ".sps-shot{position:absolute;inset:0;overflow:hidden;visibility:hidden}" +
  ".sps-shot[data-on]{visibility:visible;z-index:1}" +
  ".sps-img{position:absolute;inset:0;transform-origin:50% 50%}" +
  ".sps-img>img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 44%}" +
  ".sps-brand{position:absolute;z-index:3;left:5.2cqw;top:max(18px,3.2cqw);margin:0;font-family:var(--font-mono,monospace);font-weight:500;font-size:clamp(10px,.85cqw,13px);letter-spacing:.16em;text-transform:uppercase;display:flex;align-items:center;gap:.55em;color:#F7F4EE;text-shadow:0 1px 10px rgba(0,0,0,.45)}" +
  ".sps-credit{position:absolute;z-index:3;left:max(16px,2.4cqw);bottom:max(20px,3.2cqw);margin:0;writing-mode:vertical-rl;transform:rotate(180deg);font-family:var(--font-mono,monospace);font-size:clamp(9px,.76cqw,12px);letter-spacing:.12em;text-transform:uppercase;color:#F7F4EE;opacity:.88;text-shadow:0 1px 8px rgba(0,0,0,.4)}" +
  ".sps-dots{position:absolute;z-index:5;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;gap:clamp(10px,1.35cqw,20px);margin:0;padding:0;list-style:none}" +
  ".sps-dot-item{position:relative;display:flex;align-items:center}" +
  ".sps-dot{position:relative;display:block;width:clamp(28px,2.5cqw,44px);height:clamp(28px,2.5cqw,44px);padding:0;border:0;border-radius:50%;overflow:visible;cursor:pointer;background:#EFEAE0;" +
  "box-shadow:0 0 0 0 var(--sps-ring),0 3px 10px rgba(0,0,0,.22);transition:box-shadow .35s ease,transform .35s cubic-bezier(.2,.7,.2,1)}" +
  ".sps-dot::before{content:'';position:absolute;inset:-8px}" +
  ".sps-dot>img{display:block;width:100%;height:100%;border-radius:50%;max-width:none;object-fit:cover}" +
  ".sps-dot:hover{transform:scale(1.1)}" +
  ".sps-dot[aria-current=true]{box-shadow:0 0 0 3px var(--sps-ring),0 0 0 5px var(--color-primary),0 4px 12px rgba(0,0,0,.24);transform:scale(1.06)}" +
  ".sps-dot:focus-visible{outline:2px solid var(--color-primary);outline-offset:4px}" +
  ".sps-dot-tip{pointer-events:none;position:absolute;left:calc(100% + 14px);top:50%;transform:translateY(-50%) translateX(-6px);opacity:0;white-space:nowrap;padding:6px 12px;border-radius:999px;" +
  "background:#1B1814;color:#F7F4EE;font-family:var(--font-sans,system-ui,sans-serif);font-size:12px;font-weight:500;box-shadow:0 8px 20px -6px rgba(0,0,0,.35);transition:opacity .2s ease,transform .2s ease}" +
  ".sps-dot:hover+.sps-dot-tip,.sps-dot:focus-visible+.sps-dot-tip{opacity:1;transform:translateY(-50%) translateX(0)}" +
  ".sps-panel{position:relative;display:flex;align-items:center;padding:0 8.5cqw 0 10.5cqw;touch-action:pan-y}" +
  ".sps-social{position:absolute;top:max(18px,3.2cqw);right:max(18px,2.4cqw);display:flex;gap:clamp(12px,1.1cqw,18px);margin:0;padding:0;list-style:none}" +
  ".sps-social a{display:flex;align-items:center;justify-content:center;min-width:34px;min-height:34px;color:var(--color-foreground);opacity:.78;transition:opacity .2s,transform .2s}" +
  ".sps-social a:hover{opacity:1;transform:translateY(-1px)}" +
  ".sps-social svg{display:block;width:clamp(14px,1.25cqw,19px);height:clamp(14px,1.25cqw,19px)}" +
  ".sps-copy{display:grid;width:100%;max-width:32em}" +
  ".sps-block{grid-area:1/1;visibility:hidden}" +
  ".sps-block[data-on]{visibility:visible}" +
  ".sps-topmeta{display:flex;align-items:center;gap:1.15rem;margin-bottom:1.05em}" +
  ".sps-count{position:relative;width:2.6em;height:2.4em;font-family:var(--font-mono,monospace);font-size:clamp(10px,.9cqw,14px);color:var(--color-foreground);flex-shrink:0}" +
  ".sps-now,.sps-all{position:absolute;line-height:1}" +
  ".sps-now{left:0;top:0;font-weight:600}" +
  ".sps-all{right:0;bottom:0;opacity:.65}" +
  ".sps-count>i{position:absolute;left:.35em;top:50%;width:2.1em;height:1px;background:var(--sps-accent);transform:rotate(-48deg)}" +
  ".sps-sub{margin:0;font-family:var(--font-mono,monospace);font-size:clamp(10px,.82cqw,12px);letter-spacing:.15em;text-transform:uppercase;color:var(--color-primary);font-weight:500}" +
  ".sps-title{margin:0 0 .35em;font-family:var(--sps-font);font-weight:700;font-size:clamp(28px,3.6cqw,60px);line-height:1.04;letter-spacing:-.02em;color:var(--color-foreground)}" +
  ".sps-price-row{display:flex;align-items:baseline;gap:.65em;margin:0 0 .9em;font-family:var(--font-mono,monospace);font-variant-numeric:tabular-nums}" +
  ".sps-price{font-size:clamp(16px,1.45cqw,22px);font-weight:600;color:var(--color-foreground)}" +
  ".sps-price-note{font-size:clamp(10px,.8cqw,12px);text-transform:uppercase;letter-spacing:.12em;color:var(--color-muted-foreground)}" +
  ".sps-desc{margin:0 0 1.75em;max-width:28em;font-size:clamp(13px,1.08cqw,17px);line-height:1.6;color:var(--color-muted-foreground)}" +
  ".sps-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem}" +
  ".sps-cta{display:inline-flex;align-items:center;justify-content:center;gap:.55em;min-height:46px;padding:0 1.85em;border:0;border-radius:999px;cursor:pointer;" +
  "font:inherit;font-size:clamp(11px,.84cqw,13px);font-weight:600;letter-spacing:.13em;text-transform:uppercase;text-decoration:none;color:var(--color-primary-foreground);background:var(--color-primary);transition:transform .2s,background-color .2s,filter .2s,box-shadow .2s}" +
  ".sps-cta[data-added=true]{background:var(--color-foreground);color:var(--color-background)}" +
  ".sps-cta:hover{filter:brightness(1.08);transform:translateY(-1px);box-shadow:0 8px 20px -6px rgba(34,30,26,.28)}" +
  ".sps-cta:active{transform:scale(.97)}" +
  ".sps-cta:focus-visible{outline:2px solid var(--color-foreground);outline-offset:3px}" +
  ".sps-cta-ghost{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 1.35em;border:1px solid color-mix(in oklab,var(--color-foreground) 22%,transparent);border-radius:999px;background:transparent;cursor:pointer;" +
  "font:inherit;font-size:clamp(11px,.84cqw,13px);font-weight:600;color:var(--color-foreground);transition:background-color .2s,border-color .2s}" +
  ".sps-cta-ghost:hover{background:color-mix(in oklab,var(--color-foreground) 6%,transparent);border-color:var(--color-foreground)}" +
  ".sps-cta-ghost:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}" +
  ".sps-bottom-bar{position:absolute;left:10.5cqw;right:max(64px,6cqw);bottom:max(20px,3.2cqw);display:flex;align-items:center;gap:1.5rem}" +
  ".sps-skip{display:inline-flex;align-items:center;gap:.45em;font-family:var(--font-mono,monospace);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--color-muted-foreground);text-decoration:none;transition:color .2s}" +
  ".sps-skip:hover{color:var(--color-foreground)}" +
  ".sps-arrows{position:absolute;right:max(18px,2.4cqw);bottom:max(20px,3.2cqw);display:flex;flex-direction:column;gap:clamp(8px,.85cqw,14px)}" +
  ".sps-arrow{display:flex;align-items:center;justify-content:center;min-width:36px;min-height:36px;padding:4px;border:0;background:none;cursor:pointer;color:var(--color-foreground);opacity:.65;transition:opacity .2s,transform .25s}" +
  ".sps-arrow:hover{opacity:1}" +
  ".sps-arrow-v:first-child:hover{transform:translateY(-3px)}" +
  ".sps-arrow-v:last-child:hover{transform:translateY(3px)}" +
  ".sps-arrow-h{display:none}" +
  ".sps-arrow:focus-visible{outline:2px solid var(--color-primary);opacity:1}" +
  ".sps-arrow svg{display:block;width:clamp(10px,.85cqw,14px);height:clamp(22px,2.5cqw,38px)}" +
  ".sps-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}" +
  "@container (max-width:740px){" +
  ".sps-root{grid-template-columns:1fr;grid-template-rows:38% 1fr}" +
  ".sps-brand{left:16px;top:12px;font-size:10px;letter-spacing:.14em}" +
  ".sps-credit{display:none}" +
  ".sps-dots{top:38%;flex-direction:row;gap:12px}" +
  ".sps-dot{width:28px;height:28px}" +
  ".sps-dot-tip{display:none}" +
  ".sps-panel{align-items:flex-start;padding:28px 18px 54px}" +
  ".sps-social{display:none}" +
  ".sps-topmeta{margin-bottom:.45em;gap:.7rem}" +
  ".sps-title{font-size:clamp(23px,6.4cqw,32px);margin-bottom:.2em}" +
  ".sps-price-row{margin-bottom:.45em}" +
  ".sps-desc{font-size:13px;line-height:1.45;margin-bottom:.9em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
  ".sps-actions{gap:.55rem}" +
  ".sps-cta{min-height:42px;font-size:11px;padding:0 1.2em;flex:1 1 auto}" +
  ".sps-cta-ghost{min-height:42px;font-size:11px;padding:0 .95em}" +
  ".sps-count{font-size:10px}" +
  ".sps-bottom-bar{left:18px;right:108px;bottom:14px}" +
  ".sps-skip{font-size:10px;letter-spacing:.1em}" +
  ".sps-arrows{right:14px;bottom:10px;flex-direction:row;gap:8px}" +
  ".sps-arrow-v{display:none}" +
  ".sps-arrow-h{display:flex}" +
  ".sps-arrow-h svg{width:24px;height:12px}}" +
  "@media (prefers-reduced-motion:reduce){.sps-dot,.sps-dot-tip,.sps-arrow,.sps-cta,.sps-cta-ghost,.sps-social a{transition:none}}";

function Icon({ name }: { name: SplitSocial["icon"] }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r=".7" fill="currentColor" />
      </svg>
    );
  }
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

function ArrowVertical({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 12 38" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {up ? <path d="M6 37V1M1.5 5.5 6 1l4.5 4.5" /> : <path d="M6 1v36M1.5 32.5 6 37l4.5-4.5" />}
    </svg>
  );
}

function ArrowHorizontal({ left }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 26 12" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      {left ? <path d="M25 6H1M5.5 1.5 1 6l4.5 4.5" /> : <path d="M1 6h24M20.5 1.5 25 6l-4.5 4.5" />}
    </svg>
  );
}

export default function SplitPhotoSlider({
  slides,
  brand,
  socials = [],
  credit,
  ctaLabel = "Agregar al pedido",
  addedSlideId,
  secondaryCtaLabel,
  onSecondaryCta,
  skipHref,
  skipLabel = "Ir directo al catálogo",
  nextSectionHref,
  nextSectionLabel = "Ver los 23 ingredientes ↓",
  accent = "#C4A27A",
  titleFont = "var(--font-display), Georgia, serif",
  scrollPerSlide = 0.34,
  loop = false,
  topOffset = "4rem",
  height = "calc(100svh - 4rem)",
  className,
  onChange,
  onCta,
}: SplitPhotoSliderProps) {
  const n = slides.length;
  const steps = spans(n, loop);
  const [index, setIndex] = React.useState(0);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const shots = React.useRef<(HTMLDivElement | null)[]>([]);
  const blocks = React.useRef<(HTMLDivElement | null)[]>([]);
  const tl = React.useRef<gsap.core.Timeline | null>(null);
  const st = React.useRef<ScrollTrigger | null>(null);
  const current = React.useRef(0);
  const reduced = React.useRef(false);
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => {
      reduced.current = mq.matches;
      setReducedMotion(mq.matches);
    };
    on();
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      tl.current?.kill();
    };
  }, []);

  const go = React.useCallback(
    (target: number, dir?: 1 | -1) => {
      const from = current.current;
      const to = wrap(target, n);
      if (to === from || n < 2) return;
      const d = dir ?? directionFor(from, to, n);
      tl.current?.progress(1).kill();
      current.current = to;
      setIndex(to);
      onChangeRef.current?.(to);

      const oldShot = shots.current[from];
      const newShot = shots.current[to];
      const oldBlock = blocks.current[from];
      const newBlock = blocks.current[to];
      if (!oldShot || !newShot || !oldBlock || !newBlock) return;
      const oldImg = oldShot.firstElementChild;
      const newImg = newShot.firstElementChild;
      const oldLines = oldBlock.querySelectorAll("[data-sps-l]");
      const newLines = newBlock.querySelectorAll("[data-sps-l]");

      gsap.set([oldShot, newShot, oldBlock, newBlock], { visibility: "visible" });
      gsap.set(oldShot, { zIndex: 1 });
      gsap.set(newShot, { zIndex: 2 });
      const done = () => {
        gsap.set([oldShot, newShot, oldBlock, newBlock], { clearProps: "visibility,zIndex" });
        gsap.set([oldShot, oldImg, newShot, newImg], { clearProps: "transform" });
        gsap.set([oldLines, newLines], { clearProps: "transform,opacity" });
      };

      if (reduced.current) {
        const t = gsap.timeline({ onComplete: done });
        t.fromTo(newShot, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", clearProps: "opacity" });
        t.fromTo(newLines, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, 0);
        t.set(oldLines, { opacity: 0 }, 0);
        tl.current = t;
        return;
      }

      const t = gsap.timeline({ onComplete: done });
      t.to(oldLines, { y: -34 * d, opacity: 0, duration: 0.36, ease: "power2.in", stagger: 0.04 }, 0);
      t.fromTo(newLines, { y: 40 * d, opacity: 0 }, { y: 0, opacity: 1, duration: 0.62, ease: "power3.out", stagger: 0.055 }, 0.24);
      t.fromTo(newShot, { yPercent: -100 * d }, { yPercent: 0, duration: 0.85, ease: "power3.inOut" }, 0.14);
      t.fromTo(oldShot, { yPercent: 0 }, { yPercent: 38 * d, duration: 0.85, ease: "power3.inOut" }, 0.14);
      t.fromTo(newImg, { rotation: -9 * d, scale: 1.26 }, { rotation: 0, scale: 1, duration: 1.2, ease: "power2.out" }, 0.16);
      t.to(oldImg, { rotation: 6 * d, scale: 1.1, duration: 0.85, ease: "power2.in" }, 0.14);
      tl.current = t;
    },
    [n],
  );

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || n < 2 || steps === 0) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top 64px",
      end: "bottom bottom",
      snap: reducedMotion
        ? undefined
        : {
            snapTo: 1 / steps,
            duration: { min: 0.22, max: 0.5 },
            delay: 0.06,
            ease: "power2.inOut",
          },
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          self.scroll(self.start + 1);
          return;
        }
        const i = wrap(stepAt(self.progress, steps), n);
        if (i !== current.current) go(i, self.direction > 0 ? 1 : -1);
      },
    });

    const onWheel = (e: WheelEvent) => {
      if (!loop || e.deltaY >= 0 || Math.abs(trigger.scroll() - trigger.start) > 1) return;
      trigger.scroll(trigger.end - 1);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    const first = wrap(stepAt(trigger.progress, steps), n);
    current.current = first;
    setIndex(first);
    st.current = trigger;

    // Keep ScrollTrigger aligned if fonts or mobile browser toolbars resize the viewport
    let rafId = 0;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
          })
        : null;
    ro?.observe(track);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("wheel", onWheel);
      trigger.kill();
      st.current = null;
    };
  }, [n, steps, loop, reducedMotion, go]);

  const jump = (to: number, dir?: 1 | -1) => {
    const i = wrap(to, n);
    go(i, dir);
    const s = st.current;
    if (s && s.isActive) {
      window.scrollTo({ top: scrollFor(i, steps, s.start, s.end), behavior: "instant" });
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") jump(current.current + 1, 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") jump(current.current - 1, -1);
    else return;
    e.preventDefault();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) jump(current.current + 1, 1);
      else jump(current.current - 1, -1);
    }
  };

  if (n === 0) return null;

  const style = {
    height,
    "--sps-top": topOffset,
    "--sps-accent": accent,
    "--sps-ring": "var(--color-background)",
    "--sps-font": titleFont,
  } as React.CSSProperties;

  const isLastSlide = index === n - 1;
  const activeBottomHref = isLastSlide && nextSectionHref ? nextSectionHref : skipHref;
  const activeBottomLabel =
    isLastSlide && nextSectionHref ? nextSectionLabel : skipLabel;

  return (
    <div
      ref={trackRef}
      className="sps-track"
      style={{ height: `calc((${height}) * ${1 + steps * scrollPerSlide})` }}
    >
      <section
        className={"sps-root" + (className ? " " + className : "")}
        style={style}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Colección destacada Fit JS Wellbeing"
        onKeyDown={onKey}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <style>{CSS}</style>

        <div className="sps-media">
          {slides.map((s, i) => (
            <div
              key={s.id ?? i}
              className="sps-shot"
              data-on={i === index ? "" : undefined}
              aria-hidden={i !== index}
              ref={(el) => {
                shots.current[i] = el;
              }}
            >
              <div className="sps-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.image}
                  alt={s.alt ?? s.title}
                  width={900}
                  height={1200}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </div>
          ))}
          {brand ? <p className="sps-brand">{brand}</p> : null}
          {credit ? <p className="sps-credit">{credit}</p> : null}
        </div>

        <ul className="sps-dots" aria-label="Elegir producto destacado">
          {slides.map((s, i) => (
            <li key={s.id ?? i} className="sps-dot-item">
              <button
                type="button"
                className="sps-dot"
                aria-label={`${s.title}${s.price ? ` (${s.price})` : ""}`}
                aria-current={i === index}
                onClick={() => jump(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.thumb ?? s.image}
                  alt=""
                  width={44}
                  height={44}
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </button>
              <span className="sps-dot-tip" aria-hidden="true">
                {s.title}
              </span>
            </li>
          ))}
        </ul>

        <div className="sps-panel">
          {socials.length ? (
            <ul className="sps-social">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <Icon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="sps-copy" aria-live="polite">
            {slides.map((s, i) => {
              const isAdded = Boolean(addedSlideId && s.id === addedSlideId);
              return (
                <div
                  key={s.id ?? i}
                  className="sps-block"
                  data-on={i === index ? "" : undefined}
                  aria-hidden={i !== index}
                  ref={(el) => {
                    blocks.current[i] = el;
                  }}
                >
                  <div className="sps-topmeta" data-sps-l="">
                    <div className="sps-count">
                      <span className="sps-now" aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <i />
                      <span className="sps-all" aria-hidden="true">
                        {pad2(n)}
                      </span>
                      <span className="sps-sr">{`Producto ${i + 1} de ${n}`}</span>
                    </div>
                    {s.subtitle ? <p className="sps-sub">{s.subtitle}</p> : null}
                  </div>

                  <h2 className="sps-title" data-sps-l="">
                    {s.title}
                  </h2>

                  {s.price ? (
                    <div className="sps-price-row" data-sps-l="">
                      <span className="sps-price">{s.price}</span>
                      <span className="sps-price-note">COP · Horneado en Cali</span>
                    </div>
                  ) : null}

                  <p className="sps-desc" data-sps-l="">
                    {s.description}
                  </p>

                  <div className="sps-actions" data-sps-l="">
                    {s.href ? (
                      <a
                        className="sps-cta"
                        href={s.href}
                        data-added={isAdded ? "true" : "false"}
                        tabIndex={i === index ? 0 : -1}
                        onClick={() => onCta?.(s, i)}
                      >
                        {isAdded ? "✓ Agregado" : (s.cta ?? ctaLabel)}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="sps-cta"
                        data-added={isAdded ? "true" : "false"}
                        tabIndex={i === index ? 0 : -1}
                        onClick={() => onCta?.(s, i)}
                      >
                        {isAdded ? "✓ Agregado" : (s.cta ?? ctaLabel)}
                      </button>
                    )}
                    {secondaryCtaLabel && onSecondaryCta ? (
                      <button
                        type="button"
                        className="sps-cta-ghost"
                        tabIndex={i === index ? 0 : -1}
                        onClick={() => onSecondaryCta(s, i)}
                      >
                        {secondaryCtaLabel}
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {activeBottomHref ? (
            <div className="sps-bottom-bar">
              <a href={activeBottomHref} className="sps-skip">
                <span>{activeBottomLabel}</span>
                {!isLastSlide || !nextSectionHref ? <span aria-hidden="true">↓</span> : null}
              </a>
            </div>
          ) : null}

          <div className="sps-arrows">
            <button
              type="button"
              className="sps-arrow sps-arrow-v"
              aria-label="Producto anterior"
              onClick={() => jump(current.current - 1, -1)}
            >
              <ArrowVertical up />
            </button>
            <button
              type="button"
              className="sps-arrow sps-arrow-v"
              aria-label="Siguiente producto"
              onClick={() => jump(current.current + 1, 1)}
            >
              <ArrowVertical />
            </button>

            <button
              type="button"
              className="sps-arrow sps-arrow-h"
              aria-label="Producto anterior"
              onClick={() => jump(current.current - 1, -1)}
            >
              <ArrowHorizontal left />
            </button>
            <button
              type="button"
              className="sps-arrow sps-arrow-h"
              aria-label="Siguiente producto"
              onClick={() => jump(current.current + 1, 1)}
            >
              <ArrowHorizontal />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
