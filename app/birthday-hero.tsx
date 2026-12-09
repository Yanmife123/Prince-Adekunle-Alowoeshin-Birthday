"use client";

import Image from "next/image";
import confetti from "canvas-confetti";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { event } from "./event";

export function celebrate(button?: HTMLButtonElement) {
  const rect = button?.getBoundingClientRect();
  const style = getComputedStyle(document.documentElement);
  void confetti({
    disableForReducedMotion: true,
    particleCount: 100, spread: 80, startVelocity: 38,
    origin: rect ? { x: (rect.left + rect.width / 2) / innerWidth, y: (rect.top + rect.height / 2) / innerHeight } : { x: .5, y: .65 },
    colors: ["--color-party-sky", "--color-gold", "--color-coral"].map((name) => style.getPropertyValue(name).trim()),
  });
}

export default function BirthdayHero({ paused, reserve }: { paused: boolean; reserve: () => void }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 80, damping: 20 });
  const y = useSpring(pointerY, { stiffness: 80, damping: 20 });
  const ringX = useSpring(0, { stiffness: 60, damping: 20 });
  const ringY = useSpring(0, { stiffness: 60, damping: 20 });
  const rotateX = useSpring(0, { stiffness: 90, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 22 });
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.floor((Date.parse(event.countdownAt) - Date.now()) / 1000)));
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (paused) { confetti.reset(); pointerX.set(0); pointerY.set(0); ringX.set(0); ringY.set(0); rotateX.set(0); rotateY.set(0); }
  }, [paused, pointerX, pointerY, ringX, ringY, rotateX, rotateY]);
  function move(e: MouseEvent<HTMLDivElement>) {
    if (paused || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - .5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - .5) * 2;
    pointerX.set(dx * 8); pointerY.set(dy * 8);
    ringX.set(dx * 16); ringY.set(dy * 16);
    rotateX.set(-dy * 9); rotateY.set(dx * 9);
  }
  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: paused ? 0 : .65, delay: paused ? 0 : .65 + delay },
  });
  const values = remaining === null ? ["--", "--", "--", "--"] : [
    Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60, remaining % 60,
  ].map((value) => String(value).padStart(2, "0"));
  return <section className="relative" aria-labelledby="title">
    <div className="mx-auto w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] grid grid-cols-[1fr_1.08fr] items-center gap-[clamp(24px,3vw,44px)] pt-[clamp(28px,4vh,45px)] pb-[45px] max-[760px]:grid-cols-1 max-[760px]:gap-7 max-[760px]:pt-7 max-[760px]:pb-[58px]">
      <div className="min-w-0 max-[760px]:text-center">
        <motion.p className="text-sm tracking-[.13em] text-gold uppercase" {...entrance(0)}>SAVE THE DATE</motion.p>
        <h1 className="my-4 text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.08] font-extrabold tracking-[-.02em] max-[760px]:my-4 max-[760px]:text-balance max-[760px]:text-[clamp(2.4rem,6vw,4rem)] max-[540px]:text-[clamp(1.9rem,8vw,2.6rem)]" id="title">{event.name.split(" ").map((word, index) => <span className="inline-block overflow-hidden align-bottom [&>span]:inline-block" key={index}><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: paused ? 0 : .6, delay: paused ? 0 : .65 + index * .1 }}>{word}&nbsp;</motion.span></span>)}<motion.span className="mt-2.5 block text-[.54em] tracking-[-.02em] text-gold" {...entrance(.32)}>50th Birthday</motion.span></h1>
        <motion.p className="max-w-[400px] text-[1.05rem] leading-[1.6] text-muted max-[760px]:max-w-[360px] max-[760px]:mx-auto max-[760px]:text-base" {...entrance(.44)}>Royal blue. A touch of gold. Your best Owambe style. Join Prince Adekunle Alowoeshin for his 50th birthday celebration in Belfast.</motion.p>
        <motion.div {...entrance(.54)}>
          <p className="mt-[18px] text-[15px] max-[760px]:text-sm max-[760px]:leading-7">{event.date} · {event.time}<br />{event.city} <a className="ml-2 max-[760px]:mx-auto max-[760px]:block max-[760px]:w-fit max-[760px]:px-3 text-gold underline underline-offset-4" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue + ", " + event.city)}`} target="_blank" rel="noreferrer">View on map</a></p>
          {event.sample && <p className="mt-1.5 text-sm text-[#e0e8ff]">Sample event details</p>}
        </motion.div>
        <motion.div className="mt-[18px] flex max-[760px]:grid max-[760px]:grid-cols-4 max-[760px]:gap-2 max-[760px]:[&>div]:rounded-xl max-[760px]:[&>div]:border max-[760px]:[&>div]:border-white/20 max-[760px]:[&>div]:bg-white/8 max-[760px]:[&>div]:py-3 min-h-[68px] gap-[22px] [&>div]:min-w-11 [&_strong]:block [&_strong]:text-[1.55rem] [&_strong]:leading-[1.2] [&_strong]:tabular-nums [&_span]:text-[13px] [&_span]:text-muted" {...entrance(.64)} aria-label="Countdown to the birthday">
          {remaining === 0 ? <p>It’s party time!</p> : values.map((value, index) => <div key={index}><motion.strong key={value} initial={paused ? false : { y: 5, opacity: .4 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .2 }}>{value}</motion.strong><span>{["Days", "Hours", "Minutes", "Seconds"][index]}</span></div>)}
        </motion.div>
        <motion.div className="mt-5 flex flex-wrap gap-3 pb-2 max-[760px]:grid max-[760px]:grid-cols-2 max-[760px]:gap-2 max-[760px]:[&_button]:px-2 max-[760px]:[&_button]:text-sm" {...entrance(.74)}>
          <motion.button className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border px-[23px] py-3 text-[15px] font-semibold transition-[transform,background,box-shadow] duration-250 hover:-translate-y-0.5 max-[540px]:px-[17px] relative isolate overflow-hidden after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:animate-shimmer after:bg-linear-to-r after:from-transparent after:via-white/25 after:to-transparent paused:after:animate-none border-gold-deep bg-gold-deep text-white! shadow-[0_7px_35px_#b77b004d] hover:bg-gold-hover hover:shadow-[0_8px_38px_#b77b0070]" whileHover={paused ? {} : { y: -2 }} whileTap={paused ? {} : { scale: .97 }} onClick={reserve}>Count me in</motion.button>
          <motion.button className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border px-[23px] py-3 text-[15px] font-semibold transition-[transform,background,box-shadow] duration-250 hover:-translate-y-0.5 max-[540px]:px-[17px] gap-3 border-gold/50 shadow-[inset_0_0_20px_#ffce3205] hover:bg-gold/8 hover:shadow-[0_0_30px_#ffce321a] [&_span]:text-xl [&_span]:text-gold [&_span]:transition-transform [&_span]:duration-400 hover:[&_span]:rotate-100" whileTap={paused ? {} : { scale: .97 }} onClick={(e) => { if (!paused) celebrate(e.currentTarget); }}>Let’s celebrate <span aria-hidden="true">✦</span></motion.button>
        </motion.div>
      </div>
      <div className="relative isolate grid aspect-[.84] w-full max-w-[580px] perspective-[1000px] place-items-center justify-self-center max-[760px]:mx-auto max-[760px]:w-[94%] max-[760px]:max-w-[380px] max-[760px]:aspect-[.72]" onMouseMove={move} onMouseLeave={() => { pointerX.set(0); pointerY.set(0); ringX.set(0); ringY.set(0); rotateX.set(0); rotateY.set(0); }}>
        <motion.div aria-hidden="true" className="pointer-events-none absolute top-3 inset-x-0 text-center" initial={{ opacity: 0, y: 12, rotate: -10, scale: .94 }} animate={{ opacity: 1, y: 0, rotate: -6, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 18, delay: paused ? 0 : .85 }}><span className="block animate-title-glint bg-linear-to-r from-gold via-[#fff5c2] to-gold bg-size-[200%_100%] bg-clip-text text-[clamp(1.8rem,3.4vw,3.2rem)] leading-none font-black tracking-[-.055em] text-transparent drop-shadow-[2px_3px_0_#234aa7] paused:[animation-play-state:paused] max-[760px]:text-[clamp(2rem,8vw,2.8rem)]">PARTY TIME!</span><span className="mt-2 inline-block rounded-full bg-coral px-3 py-1 text-[11px] font-extrabold tracking-[.12em] text-[#1737af]">50TH BIRTHDAY</span></motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute left-[4%] top-[19%] -z-10 size-[85%] rotate-12 rounded-[40%_55%_38%_60%] border-2 border-white/40 bg-party-sky/15 shadow-[12px_12px_0_#ffce3233]" />
        <motion.div {...entrance(1)} className="absolute bottom-[1%] left-[2%] z-20 w-[58%] -rotate-6 rounded-2xl border-2 border-white bg-coral p-4 text-[#1737af] shadow-[5px_6px_0_#234aa7] max-[540px]:p-3 max-[760px]:left-[7%] max-[760px]:w-[86%] max-[760px]:rotate-0 max-[760px]:text-center"><p className="text-xs font-extrabold tracking-wider uppercase">Meet us in Belfast</p><p className="mt-1 text-[clamp(1rem,1.7vw,1.4rem)] font-extrabold leading-tight">{event.venue}</p><p className="mt-1 text-xs font-semibold">May 16th, 2027 · 10am</p></motion.div>
        <motion.div {...entrance(1.1)} className="absolute right-0 bottom-[3%] z-20 max-[760px]:hidden w-[34%] rotate-8 rounded-2xl border-2 border-[#1737af] bg-gold p-3 text-center text-[#1737af] shadow-[4px_4px_0_white]"><span aria-hidden="true" className="inline-block animate-sparkle text-3xl paused:animate-none">✦</span><p className="text-[clamp(.85rem,1.3vw,1.05rem)] font-black leading-tight">OWAMBE<br/>READY?</p><p className="mt-1 text-xs font-semibold">Royal Blue &amp; Gold</p></motion.div>
        <span aria-hidden="true" className="pointer-events-none absolute -left-2 top-[12%] z-10 animate-float text-6xl max-[760px]:text-4xl text-coral paused:animate-none">✦</span><span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-[18%] z-10 animate-sparkle text-5xl max-[760px]:text-3xl text-white paused:animate-none">✧</span><span className="absolute top-[14%] -right-[1%] z-20 rotate-12 max-[760px]:top-[18%] max-[760px]:right-0 max-[760px]:px-3 max-[760px]:py-2 max-[760px]:text-sm rounded-full bg-gold px-5 py-3 text-lg font-extrabold text-[#1737af] shadow-[4px_4px_0_white]">16 MAY ’27 ✦</span><span className="absolute -bottom-7 inset-x-0 text-center text-xs text-muted">Prince Adekunle Alowoeshin · Celebrating 50</span><div className="pointer-events-none absolute -inset-[5%] animate-spotlight rounded-full bg-[radial-gradient(#7195ff66,transparent_68%)] paused:animate-none" aria-hidden="true" />
        <motion.div className="absolute inset-x-0 inset-y-[10%]" style={{ x: ringX, y: ringY }} aria-hidden="true">
          {[
            { inset: "inset-[6%]", pulse: "", orbit: "animate-orbit border-brand/45 border-l-gold shadow-[-7px_0_22px_#ffce320d]" },
            { inset: "inset-0", pulse: "[animation-delay:-2s]", orbit: "animate-orbit-reverse border-b-[#ffffff] before:bg-[#ffffff] before:shadow-[0_0_10px_#ffffff,0_0_25px_#ffffff80]" },
            { inset: "-inset-[5%]", pulse: "[animation-delay:-4s]", orbit: "animate-orbit-slow border-brand/30 border-r-gold/60 before:size-1" },
          ].map((ring, index) => <motion.div className={`absolute rounded-full ${ring.inset}`} key={index} initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: paused ? 0 : .5, delay: paused ? 0 : .8 + index * .14 }}><div className={`absolute inset-0 animate-breathe paused:animate-none ${ring.pulse}`}><div className={`absolute inset-0 rounded-full border border-[#f7f3e755] before:absolute before:top-[14%] before:left-[14%] before:size-2 before:rounded-full before:bg-gold before:shadow-[0_0_8px_#ffce32,0_0_24px_4px_#ffce3280] paused:animate-none ${ring.orbit}`} /></div></motion.div>)}
        </motion.div>
        <motion.div className="absolute aspect-square w-[82%]" style={{ x, y, rotateX, rotateY, transformPerspective: 1000 }} initial={{ scale: .85, filter: "blur(8px)", opacity: 0 }} animate={{ scale: 1, filter: "blur(0px)", opacity: 1 }} transition={{ duration: paused ? 0 : .7, delay: paused ? 0 : .7 }}>
          <div className="relative size-full overflow-hidden rounded-full bg-panel shadow-[0_0_0_1px_#ffce3245,0_0_50px_#7195ff5c,0_0_110px_#7195ff30]"><Image className="object-cover object-[50%_28%]" src="/IMG_5841.JPG.jpeg" alt="Prince Adekunle Alowoeshin smiling in white attire and a royal-blue cap" fill preload sizes="(max-width: 760px) 80vw, 45vw" /></div>
        </motion.div>
        <motion.div className="absolute right-[7%] bottom-[21%] left-[7%] z-10 text-center" initial={{ opacity: 0, y: 16, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: -8 }} transition={{ duration: paused ? 0 : .5, delay: paused ? 0 : 1.1 }}><span className="block animate-birthday font-[Georgia,serif] text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.1] italic text-shadow-[0_0_18px_#ffce3288,0_3px_12px_#416fd5] paused:animate-none">Happy 50th Birthday!</span></motion.div>

      </div>
    </div>
  </section>;
}

