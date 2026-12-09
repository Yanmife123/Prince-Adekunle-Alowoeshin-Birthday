"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import SectionReveal from "./section-reveal";
import SectionSparks from "./section-sparks";

const photos = [
  { title: "By the water", color: "bg-[#f0dfb9]", image: "/IMG_5835.JPG.jpeg", position: "50% 58%", alt: "Prince Adekunle in white attire and sunglasses beside a marina" },
  { title: "His own style", color: "bg-party-sky", image: "/IMG_5836.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle wearing sunglasses, headphones and a red sweatshirt" },
  { title: "Looking the part", color: "bg-coral", image: "/IMG_5837.JPG.jpeg", position: "50% 0%", alt: "Prince Adekunle seated in a cream outfit" },
  { title: "Shared smiles", color: "bg-party-sky", image: "/IMG_5838.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle smiling beside a companion outdoors" },
  { title: "A little festive spirit", color: "bg-coral", image: "/IMG_5839.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle and a companion posing beside a Christmas tree" },
  { title: "Taking it easy", color: "bg-[#f0dfb9]", image: "/IMG_5840.JPG.jpeg", position: "50% 0%", alt: "Prince Adekunle relaxing in grey casual clothes" },
  { title: "Ready to celebrate", color: "bg-party-sky", image: "/IMG_5841.JPG.jpeg", position: "50% 28%", alt: "Prince Adekunle smiling in white attire and a royal-blue cap" },
];

function nearestPhoto(container: HTMLDivElement) {
  const bounds = container.getBoundingClientRect();
  const center = bounds.left + bounds.width / 2;
  let nearest = 0;
  let distance = Infinity;
  Array.from(container.children).forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const delta = Math.abs(rect.left + rect.width / 2 - center);
    if (delta < distance) { distance = delta; nearest = index; }
  });
  return nearest % photos.length;
}

export default function CelebrantGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const loopWidth = useRef(0);
  const lastInteraction = useRef(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const container = track.current;
    if (!container) return;
    const observer = new ResizeObserver(() => {
      const nearest = nearestPhoto(container);
      setActive(nearest);
      const first = container.children[0] as HTMLElement;
      const secondSet = container.children[photos.length] as HTMLElement;
      loopWidth.current = secondSet.offsetLeft - first.offsetLeft;
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (reducedMotion) return;
    const container = track.current;
    if (!container) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(container);
    let frame = 0;
    let previous = 0;
    let position = container.scrollLeft;
    function advance(timestamp: number) {
      const seconds = previous ? Math.min((timestamp - previous) / 1000, .05) : 0;
      previous = timestamp;
      if (visible && !document.hidden && Date.now() - lastInteraction.current > 4500 && loopWidth.current > 0) {
        position += seconds * (window.matchMedia("(max-width: 639px)").matches ? 46 : 64);
        if (position >= loopWidth.current) position -= loopWidth.current;
        container!.scrollLeft = position;
      } else position = container!.scrollLeft;
      frame = window.requestAnimationFrame(advance);
    }
    frame = window.requestAnimationFrame(advance);
    return () => { window.cancelAnimationFrame(frame); observer.disconnect(); };
  }, [reducedMotion]);
  function goTo(index: number) {
    lastInteraction.current = Date.now();
    const container = track.current;
    if (!container) return;
    const targets = [index, index + photos.length].map(i => {
      const card = container.children[i] as HTMLElement;
      return Math.max(0, Math.min(container.scrollWidth - container.clientWidth, card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2));
    });
    const target = targets.reduce((best, next) => Math.abs(next - container.scrollLeft) < Math.abs(best - container.scrollLeft) ? next : best);
    container.scrollTo({ left: target, behavior: reducedMotion ? "instant" : "smooth" });
  }
  function updateActive() {
    const container = track.current;
    if (!container) return;
    const nearest = nearestPhoto(container);
    setActive(nearest);
  }
  function slide(direction: number) {
    lastInteraction.current = Date.now();
    goTo((active + direction + photos.length) % photos.length);
  }
  return <section id="photos" aria-labelledby="gallery-title" className="relative mx-auto my-16 max-[760px]:my-10 w-[94%] max-[760px]:w-[calc(100%-20px)] max-w-[1280px] scroll-mt-8 rounded-[28px] border border-line bg-ivory p-4 sm:p-9">
    <SectionSparks />
    <SectionReveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-[10px] font-bold tracking-[.16em] text-accent uppercase sm:text-xs">The celebrant, in pictures</p><h2 id="gallery-title" className="mt-3 text-[clamp(1.8rem,4vw,3rem)] leading-tight font-semibold tracking-tight">Good times, <span className="font-hand font-normal text-accent">beautiful memories.</span></h2></div>
      <p className="max-w-xs text-sm leading-relaxed text-muted">Portraits, smiles and favourite moments as we celebrate Prince Adekunle Alowoeshin’s 50th birthday.</p>
    </SectionReveal>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <p id="gallery-help" className="text-xs text-muted">7 moments, moving memories · Swipe to explore, tap to see the full photo</p>
      <div className="hidden gap-2 sm:flex"><button type="button" aria-controls="celebrant-photos" onClick={() => slide(-1)} className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold hover:bg-party-sky">Previous</button><button type="button" aria-controls="celebrant-photos" onClick={() => slide(1)} className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold hover:bg-party-sky">Next</button></div>
    </div>
    <div ref={track} id="celebrant-photos" role="region" aria-label="Celebrant photo gallery" aria-describedby="gallery-help" tabIndex={0} onPointerDown={() => { lastInteraction.current = Date.now(); }} onWheel={() => { lastInteraction.current = Date.now(); }} onScroll={updateActive} onKeyDown={e => { if (e.target !== e.currentTarget) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); slide(e.key === "ArrowRight" ? 1 : -1); } }} className="relative flex items-start gap-5 overflow-x-auto overscroll-x-contain border-t border-ink/25 px-3 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {[...photos, ...photos].map((photo, itemIndex) => { const index = itemIndex % photos.length; return <figure key={`${itemIndex}-${photo.image}`} aria-hidden={itemIndex >= photos.length ? true : undefined} style={{ animationDuration: `${5.5 + (index % 3) * .8}s`, animationDelay: `${index * -.9}s`, animationDirection: index % 2 ? "reverse" : "normal" }} className="relative w-[80%] shrink-0 origin-top text-ink motion-safe:animate-gallery-dangle sm:w-[calc((100%-40px)/3)] lg:w-[calc((100%-80px)/5)]">
        <div aria-hidden="true" className="relative mx-auto h-9 w-px bg-ink/45 sm:h-[var(--wire-height)]" style={{ "--wire-height": `${[94, 34, 112, 52, 92, 38, 72][index]}px` } as CSSProperties}>
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full border border-ink/60 bg-ivory" />
        </div>
        <div data-active={index === active} className={`relative origin-top rounded-[16px] border border-white/80 p-2 pb-3 shadow-[0_12px_20px_-14px_#294c7a65] transition-[scale,opacity] duration-500 ease-out max-lg:data-[active=false]:scale-[.97] max-lg:data-[active=false]:opacity-90 motion-reduce:transition-none ${photo.color}`}>
          <div aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-3 -translate-x-1/2 rounded-t-sm border border-ink/35 bg-[#9b9b91] shadow-sm"><span className="mx-auto block h-full w-px bg-white/60" /></div>
          <a href={photo.image} target="_blank" rel="noreferrer" tabIndex={itemIndex >= photos.length ? -1 : undefined} aria-label={`View full photo: ${photo.title}`} className="relative block aspect-[4/5] overflow-hidden rounded-[10px] bg-white/50 outline-offset-4 focus-visible:outline-2 focus-visible:outline-ink"><Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 28vw, 18vw" className="object-cover" style={{ objectPosition: photo.position }} /></a>
          <figcaption className="px-1 pt-3"><span className="block font-hand text-[1.35rem] leading-tight font-bold">{photo.title}</span><span className="mt-1.5 block text-[8px] font-semibold tracking-[.15em] text-ink/65 uppercase">Prince at fifty · {String(index + 1).padStart(2, "0")}</span></figcaption>
        </div>
      </figure>; })}
    </div>
    <div className="flex flex-col items-center gap-1 lg:hidden">
      <div className="flex w-full items-center justify-between gap-3 sm:hidden"><button type="button" aria-label="Previous gallery photo" onClick={() => slide(-1)} className="size-11 rounded-full border border-line bg-white text-ink">←</button><p className="text-center text-xs text-muted">{String(active + 1).padStart(2, "0")} / 07 · {photos[active].title}</p><button type="button" aria-label="Next gallery photo" onClick={() => slide(1)} className="size-11 rounded-full border border-line bg-white text-ink">→</button></div>
      <div className="flex items-center justify-center" aria-label="Choose a gallery photo">{photos.map((photo, index) => <button key={photo.image} type="button" aria-label={`Show photo ${index + 1}: ${photo.title}`} aria-current={index === active ? "true" : undefined} onClick={() => goTo(index)} className="flex min-h-11 min-w-8 items-center justify-center"><span className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${index === active ? "w-5 bg-ink" : "w-1.5 bg-ink/25"}`} /></button>)}</div>
      <p className="hidden text-[11px] tracking-[.08em] text-muted sm:block">{String(active + 1).padStart(2, "0")} / 07 · {photos[active].title}</p>
    </div>
  </section>;
}
