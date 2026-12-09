"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { event } from "./event";

const portraits = [
  { src: "/IMG_5837.JPG.jpeg", alt: "Prince Adekunle Alowoeshin seated in a cream outfit", position: "50% 0%" },
  { src: "/IMG_5836.JPG.jpeg", alt: "Prince Adekunle Alowoeshin in sunglasses and a red sweatshirt", position: "50% 35%" },
  { src: "/IMG_5835.JPG.jpeg", alt: "Prince Adekunle Alowoeshin in white attire beside a marina", position: "50% 58%" },
  { src: "/IMG_5841.JPG.jpeg", alt: "Prince Adekunle Alowoeshin smiling in white attire and a royal blue cap", position: "50% 25%" },
  { src: "/IMG_5840.JPG.jpeg", alt: "Prince Adekunle Alowoeshin relaxing in a grey outfit", position: "50% 25%" },
];

export default function HeroPortraits() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const autoplay = !reducedMotion;
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !touch.current) setActive(current => (current + 1) % portraits.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoplay, active]);
  function move(direction: number) {
    setActive(current => (current + direction + portraits.length) % portraits.length);
  }
  return <div role="region" aria-roledescription="carousel" aria-label="Portraits of Prince Adekunle" className="mx-auto w-full max-w-[1100px] motion-safe:animate-hero-photos">
    <div id="hero-portraits" className="relative isolate h-[310px] touch-pan-y sm:h-[390px]" onTouchStart={e => { touch.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY }; }} onTouchEnd={e => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
      touch.current = null;
    }} onTouchCancel={() => { touch.current = null; }}>
      <div aria-hidden="true" className="absolute inset-x-[10%] bottom-0 h-[75%] rounded-t-[50%] bg-party-sky/55 sm:inset-x-[20%]" />
      <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" className="absolute -top-8 right-[5%] w-10 rotate-12 text-gold motion-safe:animate-hero-star sm:-top-5 sm:right-[18%] sm:w-14"><path d="M40 5C43 29 51 37 75 40C51 43 43 51 40 75C37 51 29 43 5 40C29 37 37 29 40 5Z" stroke="currentColor" strokeWidth="2" /></svg>
      <svg aria-hidden="true" viewBox="0 0 80 60" fill="none" className="absolute bottom-10 left-[5%] z-4 hidden w-12 -rotate-12 text-accent sm:block"><path d="m12 42 17-12M31 14l4 14M49 36l17-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      {portraits.map((portrait, index) => {
        const offset = (index - active + portraits.length) % portraits.length;
        const slot = offset > 2 ? offset - portraits.length : offset;
        const depth = Math.abs(slot);
        const x = slot === 0 ? 0 : Math.sign(slot) * (depth === 1 ? 65 : 110);
        return <motion.div key={portrait.src} initial={false} animate={{ x: `${x}%`, y: depth * 24, rotate: slot * 9, scale: 1 - depth * .16 }} transition={{ duration: reducedMotion ? 0 : .85, ease: [.22, 1, .36, 1] }} style={{ zIndex: 3 - depth }} className="absolute top-0 left-[calc(50%-100px)] h-[285px] w-[200px] rounded-[22px] border border-line bg-ivory p-2 shadow-[0_15px_35px_-18px_#294c7a65] sm:left-[calc(50%-140px)] sm:h-[370px] sm:w-[280px] sm:p-2.5">
          <div className="relative h-full overflow-hidden rounded-[15px] bg-panel">
            <Image src={portrait.src} alt={portrait.alt} fill preload={index === 0} loading={index === 0 ? undefined : "eager"} sizes="(max-width: 640px) 200px, 280px" className="object-cover" style={{ objectPosition: portrait.position }} />
          </div>
        </motion.div>;
      })}
      <div aria-hidden="true" className="absolute -top-2 left-[1%] z-4 -rotate-9 rounded-2xl border border-gold bg-[#f9e8bd] px-4 py-3 text-left text-ink motion-safe:animate-hero-drift sm:top-10 sm:left-[3%] sm:px-5"><span className="block text-[10px] font-bold tracking-[.15em]">SAVE THE DATE</span><span className="mt-1 block font-display text-xl sm:text-2xl">16 May ’27</span></div>
      <div aria-hidden="true" className="absolute right-0 bottom-1 z-4 rotate-6 rounded-xl border border-white/70 bg-coral px-4 py-2 font-hand text-xl text-ink shadow-[0_5px_0_#294c7a12] sm:right-[2%] sm:bottom-9 sm:text-3xl">Fifty. Full of life!</div>
      <aside aria-label="Dress for the celebration" className="absolute bottom-16 left-0 z-5 hidden w-[140px] -rotate-3 rounded-2xl border border-gold/60 bg-ivory p-4 text-left lg:block">
        <span className="text-[10px] font-bold tracking-[.13em] text-accent">THE DRESS CODE</span>
        <p className="mt-2 font-display text-xl text-ink">Owambe style</p>
        <div aria-hidden="true" className="my-3 flex gap-1.5"><span className="size-4 rounded-full bg-ink" /><span className="size-4 rounded-full bg-gold" /></div>
        <p className="text-xs leading-relaxed text-muted">Royal blue &amp; gold.<br />Bring your best!</p>
      </aside>
      <aside aria-label="Celebration venue" className="absolute top-2 right-0 z-5 hidden w-[140px] rotate-3 rounded-2xl border border-line bg-party-sky p-4 text-left lg:block">
        <span className="text-[10px] font-bold tracking-[.13em] text-accent">MEET IN BELFAST</span>
        <p className="mt-2 font-display text-xl leading-tight text-ink">{event.venue}</p>
        <p className="mt-3 text-xs leading-relaxed text-muted">59–63 Botanic Avenue</p>
        <p className="mt-3 border-t border-line pt-3 text-xs font-bold text-ink">10 AM · 16 MAY 2027</p>
      </aside>
    </div>
    <div className="relative z-5 mx-auto mt-5 flex max-w-[300px] items-center justify-between gap-3">
      <button type="button" aria-label="Previous portrait" aria-controls="hero-portraits" onClick={() => move(-1)} className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-party-sky/40">← <span className="sr-only">Previous</span></button>
      <p role="status" aria-live={autoplay ? "off" : "polite"} aria-atomic="true" className="text-sm tabular-nums text-muted">{active + 1} / {portraits.length}</p>
      <button type="button" aria-label="Next portrait" aria-controls="hero-portraits" onClick={() => move(1)} className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-party-sky/40">→ <span className="sr-only">Next</span></button>
    </div>
  </div>;
}
