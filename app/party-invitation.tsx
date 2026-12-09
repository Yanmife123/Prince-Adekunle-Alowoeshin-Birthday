"use client";

import { motion, useReducedMotion } from "framer-motion";
import CalendarLinks from "./calendar";
import { event } from "./event";
import SectionSparks from "./section-sparks";

export default function PartyInvitation() {
  const reducedMotion = useReducedMotion();
  const reveal = {
    hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] as const } },
  };
  return <section id="details" aria-labelledby="details-title" className="relative mx-auto my-14 w-[calc(100%-32px)] max-w-[1040px] scroll-mt-8 sm:my-20">
    <div className="mb-6 text-center"><p className="text-xs font-bold tracking-[.18em] text-accent uppercase">One special day. Your invitation.</p><p className="mt-2 font-hand text-3xl text-ink">Keep the date. Bring the joy.</p></div>
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} variants={{ hidden: reveal.hidden, show: { ...reveal.show, transition: { ...reveal.show.transition, staggerChildren: reducedMotion ? 0 : .12, delayChildren: reducedMotion ? 0 : .1 } } }} className="grid rounded-[26px] border border-line bg-ivory shadow-[0_18px_50px_-35px_#294c7a60] md:grid-cols-[.34fr_.66fr]">
      <div className="relative rounded-t-[25px] border-b border-dashed border-ink/25 bg-[#f3e4bf] px-6 py-7 md:rounded-l-[25px] md:rounded-tr-none md:border-r md:border-b-0 md:px-9 md:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[16px] border border-white/65" />
        <motion.div aria-hidden="true" variants={{ hidden: { opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : .7, rotate: reducedMotion ? 8 : -20 }, show: { opacity: 1, scale: 1, rotate: 8, transition: { duration: reducedMotion ? 0 : .7, delay: reducedMotion ? 0 : .3, type: "spring", bounce: .18 } } }} className="absolute top-5 right-5 flex size-14 flex-col items-center justify-center rounded-full border-[3px] border-double border-gold bg-ink text-gold md:top-7 md:right-7"><span className="font-display text-2xl leading-none">50</span><span className="mt-1 text-[6px] font-bold tracking-[.2em]">& FABULOUS</span></motion.div>
        <p className="pr-12 text-[10px] font-bold tracking-[.22em] text-accent">SAVE THE DATE</p>
        <motion.dl variants={reveal} className="mt-5 flex items-center gap-5 md:mt-8 md:block">
          <div><dt className="sr-only">Date</dt><dd><time dateTime="2027-05-16" className="block"><span className="block font-display text-[6rem] leading-[.85] tracking-[-.06em] text-ink md:text-[8rem]">16</span><span className="mt-3 block text-sm font-bold tracking-[.18em] text-ink md:mt-4 md:text-base">MAY 2027</span></time></dd></div>
          <div className="border-l border-ink/20 pl-5 md:mt-7 md:border-t md:border-l-0 md:pt-5 md:pl-0"><dt className="sr-only">Day and time</dt><dd className="text-sm leading-relaxed text-ink"><span className="block font-bold">Sunday</span><time dateTime={event.countdownAt} className="mt-1 block">10:00 AM</time><span className="block text-xs text-muted">Belfast time</span></dd></div>
        </motion.dl>
        <motion.div variants={reveal} className="mt-7 hidden md:block"><p className="-rotate-3 font-hand text-[1.8rem] leading-tight text-accent">Fifty years.<br />So much to celebrate.</p><svg aria-hidden="true" viewBox="0 0 180 24" fill="none" className="mt-3 w-36 text-accent/65"><motion.path d="M5 14C40 3 113 3 171 10M25 20C72 12 119 12 151 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" variants={{ hidden: { pathLength: reducedMotion ? 1 : 0 }, show: { pathLength: 1, transition: { duration: reducedMotion ? 0 : .8, delay: reducedMotion ? 0 : .5 } } }} /></svg></motion.div>
        <span aria-hidden="true" className="absolute -bottom-3 -left-3 size-6 rounded-full border-r border-line bg-background md:top-[-12px] md:right-[-12px] md:bottom-auto md:left-auto md:rotate-45" />
        <span aria-hidden="true" className="absolute -right-3 -bottom-3 size-6 rounded-full border-l border-line bg-background md:rotate-45" />
      </div>
      <div className="relative min-w-0 px-6 py-8 sm:px-9 md:py-10">
        <SectionSparks />
        <motion.div variants={reveal}><p className="text-[10px] font-bold tracking-[.18em] text-accent uppercase">A very special 50th birthday</p>
        <h2 id="details-title" className="mt-3 font-display text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.08] tracking-tight text-ink">Your party <span className="inline-block -rotate-3 font-hand text-[1.18em] font-normal text-accent">invitation.</span></h2><p className="mt-3 text-sm leading-relaxed text-muted">Celebrating <span className="font-semibold text-ink">{event.name}</span></p></motion.div>
        <motion.dl variants={reveal} className="mt-7 divide-y divide-line">
          <div className="pb-5"><dt className="flex items-center gap-2 text-[10px] font-bold tracking-[.18em] text-accent uppercase"><span aria-hidden="true" className="h-px w-4 bg-gold" />The venue</dt><dd className="mt-2 text-xl font-semibold text-ink">{event.venue}<span className="mt-1 block text-sm font-normal leading-relaxed text-muted">59–63 Botanic Avenue, Belfast</span></dd><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue + ", " + event.city)}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-3 text-xs font-bold text-ink underline underline-offset-4">Get directions <span aria-hidden="true">↗</span></a></div>
          <div className="py-5"><dt className="flex items-center gap-2 text-[10px] font-bold tracking-[.18em] text-accent uppercase"><span aria-hidden="true" className="h-px w-4 bg-gold" />The dress code</dt><dd className="mt-2 flex flex-wrap items-center justify-between gap-3"><span><span className="block text-xl font-semibold text-ink">Owambe Style</span><span className="mt-1 block text-sm text-muted">Royal Blue &amp; Gold</span></span><span aria-hidden="true" className="flex -space-x-2 pr-1"><span className="size-9 rounded-full border-[3px] border-ivory bg-[#2855ae]" /><span className="size-9 rounded-full border-[3px] border-ivory bg-gold" /></span></dd></div>
        </motion.dl>
        <motion.div variants={reveal} className="mt-2 rounded-2xl border border-line/50 bg-party-sky/45 p-4"><div className="flex items-start gap-3"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 size-5 shrink-0 text-ink"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></svg><div><h3 className="text-sm font-bold text-ink">Let’s make it a date.</h3><p className="mt-1 text-xs leading-relaxed text-muted">Save the celebration to your calendar.</p></div></div><div className="mt-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:justify-center [&_a]:bg-ivory [&_a]:text-xs [&_a]:transition-colors [&_a]:duration-200 max-[440px]:[&_a]:w-full"><CalendarLinks /></div></motion.div>
      </div>
    </motion.div>
  </section>;
}
