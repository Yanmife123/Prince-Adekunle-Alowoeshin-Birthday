"use client";

import SectionReveal from "./section-reveal";
import SectionSparks from "./section-sparks";

export default function AttendanceInvitation({ register }: { register: () => void }) {
  return <section id="register" aria-labelledby="register-title" className="mx-auto my-12 w-[calc(100%-32px)] max-w-[1180px] sm:my-16">
    <SectionReveal className="relative isolate overflow-hidden rounded-[30px] bg-ink text-white">
      <SectionSparks dark />
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/15 sm:inset-4" />
      <div className="relative grid items-center gap-4 px-7 py-9 sm:px-12 sm:py-12 md:grid-cols-[.4fr_.6fr] md:gap-10">
        <div aria-hidden="true" className="relative mx-auto mb-3 flex h-[150px] w-[190px] items-center justify-center md:mb-0 md:h-[280px] md:w-full">
          <div className="absolute size-[138px] rotate-[-12deg] rounded-full border border-gold/60 md:size-[245px]" />
          <div className="absolute size-[155px] rotate-12 rounded-full border border-white/15 md:size-[275px]" />
          <span className="-translate-y-2 font-display text-[110px] leading-none tracking-[-.08em] text-gold md:text-[185px]">50</span>
          <span className="absolute -bottom-1 left-1/2 w-max -translate-x-1/2 -rotate-6 rounded-lg border border-white/60 bg-coral px-4 py-1.5 font-hand text-xl text-ink md:bottom-2 md:px-5 md:text-2xl">Fifty. Full of life!</span>
          <svg viewBox="0 0 32 32" fill="currentColor" className="absolute top-1 right-1 size-6 text-gold md:-top-2 md:right-[10%] md:size-9"><path d="M16 1C18 11 21 14 31 16C21 18 18 21 16 31C14 21 11 18 1 16C11 14 14 11 16 1Z" /></svg>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" className="absolute bottom-8 -left-1 size-4 text-coral md:bottom-9 md:left-[5%] md:size-6"><path d="M16 1C18 11 21 14 31 16C21 18 18 21 16 31C14 21 11 18 1 16C11 14 14 11 16 1Z" /></svg>
        </div>
        <div className="min-w-0 text-center md:text-left">
          <p className="text-[10px] font-bold tracking-[.2em] text-gold uppercase">A celebration worth sharing</p>
          <h2 id="register-title" className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.06] tracking-[-.035em] text-white">The big five-oh.<span className="mt-1 block font-hand text-[1.05em] font-normal tracking-normal text-gold">Better with you.</span></h2>
          <p className="mx-auto mt-5 max-w-[400px] text-sm leading-relaxed text-white/80 md:ml-0">Join Prince Adekunle in Belfast for a birthday worth remembering. Let us know you’ll be there.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold text-white/80 md:justify-start"><time dateTime="2027-05-16T10:00:00+01:00">16 May 2027 · 10 AM</time><span aria-hidden="true" className="text-gold">✦</span><span>Shaftesbury Room, Belfast</span></div>
          <button type="button" onClick={register} className="group mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-4 rounded-full border border-gold bg-gold px-5 py-3 text-xs font-extrabold tracking-[.035em] text-ink transition-[background-color,translate,box-shadow] duration-250 hover:bg-[#f0cf8d] hover:shadow-[0_6px_24px_-10px_#e4bd7080] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 sm:w-auto sm:px-7 sm:text-sm">REGISTER YOUR ATTENDANCE <span aria-hidden="true" className="text-lg transition-transform duration-250 motion-safe:group-hover:translate-x-0.5">↗</span></button>
        </div>
      </div>
    </SectionReveal>
  </section>;
}
