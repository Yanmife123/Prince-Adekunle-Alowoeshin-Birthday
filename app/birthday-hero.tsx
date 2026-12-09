"use client";

import { event } from "./event";
import HeroPortraits from "./hero-portraits";
import BirthdayCountdown from "./birthday-countdown";

const stars = [
  "top-7 left-[5%] size-5 text-gold sm:top-12 sm:left-[10%] sm:size-8",
  "top-24 right-[2%] size-4 text-coral sm:top-16 sm:right-[13%] sm:size-6",
  "top-[190px] left-[3%] hidden size-5 text-accent/60 lg:block",
  "top-[260px] right-[5%] hidden size-9 text-gold lg:block",
  "top-[380px] left-[12%] hidden size-7 text-party-sky lg:block",
  "top-[435px] right-[16%] hidden size-4 text-accent/65 lg:block",
];

export default function BirthdayHero({ reserve }: { reserve: () => void }) {
  return <section aria-labelledby="title" className="relative isolate overflow-hidden bg-white px-4 pt-9 pb-10 text-center sm:pt-10 sm:pb-14">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-[1280px]">{stars.map((style, index) => <svg key={index} viewBox="0 0 40 40" fill={index % 2 ? "none" : "currentColor"} stroke="currentColor" strokeWidth="1.3" className={`absolute motion-safe:animate-section-spark ${style}`} style={{ animationDelay: `${index * -1.1}s`, animationDuration: `${5.5 + index * .4}s` }}><path d="M20 2C22 14 26 18 38 20C26 22 22 26 20 38C18 26 14 22 2 20C14 18 18 14 20 2Z" /></svg>)}</div>
    <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 sm:w-[94%] sm:gap-14">
      <div className="min-w-0 motion-safe:animate-hero-arrive">
      <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[.22em] text-accent"><span aria-hidden="true" className="h-px w-8 bg-gold" />YOU ARE INVITED<span aria-hidden="true" className="h-px w-8 bg-gold" /></p>
      <p className="mt-4 font-display text-[clamp(1.3rem,3vw,2rem)] leading-tight text-ink">{event.name}</p>
      <h1 id="title" className="mt-3 flex flex-wrap items-baseline justify-center gap-x-[.18em] gap-y-2 text-[clamp(3.1rem,8.3vw,6.8rem)] leading-[1] font-semibold tracking-[-.05em] text-ink"><span className="relative isolate">50TH<svg aria-hidden="true" viewBox="0 0 240 24" fill="none" className="absolute -bottom-1 -left-[3%] -z-1 w-[106%] text-gold"><path d="M8 15C58 5 140 4 231 11M26 21C86 12 157 12 213 17" stroke="currentColor" strokeWidth="7" strokeLinecap="round" /></svg></span><span className="text-accent">BIRTHDAY<span aria-hidden="true" className="text-gold">.</span></span></h1>
      <p aria-label="Here’s to the good times!" className="mt-4 -rotate-2 font-hand text-[1.65rem] leading-tight text-accent sm:text-3xl">{["Here’s", "to", "the", "good", "times!"].map((word, index) => <span aria-hidden="true" key={word} className="mx-[.1em] inline-block motion-safe:animate-hero-word" style={{ animationDelay: `${3.15 + index * .12}s` }}>{word}</span>)}</p>
      <p className="mx-auto mt-3 max-w-[540px] text-sm leading-relaxed text-muted sm:text-base">Join Prince Adekunle Alowoeshin for his 50th birthday celebration in Belfast.</p>
      <button type="button" onClick={reserve} className="mt-6 inline-flex min-h-[50px] items-center justify-center gap-4 rounded-full bg-ink px-7 py-3 text-sm font-bold tracking-[.04em] text-white hover:bg-brand-deep">BOOK YOUR SEAT <span aria-hidden="true">↗</span></button>
      <BirthdayCountdown />
      </div>
      <HeroPortraits />
    </div>
  </section>;
}
