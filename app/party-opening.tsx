"use client";

const openingStars = [
  "top-[25%] left-[12%] size-7 text-gold sm:left-[20%] sm:size-11",
  "top-[30%] right-[10%] size-5 text-ink sm:right-[18%] sm:size-8",
  "bottom-[27%] left-[9%] size-5 text-coral sm:left-[16%] sm:size-8",
  "bottom-[24%] right-[14%] size-8 text-gold sm:right-[22%] sm:size-12",
  "top-[19%] right-[36%] size-3 text-accent/65 sm:size-5",
  "bottom-[18%] left-[37%] size-3 text-ink/50 sm:size-5",
];

export default function PartyOpening() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
    <div className="absolute inset-y-0 left-0 w-1/2 animate-curtain-left bg-white" />
    <div className="absolute inset-y-0 right-0 w-1/2 animate-curtain-right bg-white" />
    {openingStars.map((position, index) => <svg key={position} viewBox="0 0 40 40" fill={index % 2 ? "none" : "currentColor"} stroke="currentColor" strokeWidth="1.3" className={`absolute animate-opening-star ${position}`} style={{ animationDelay: `${index * .04}s` }}><path d="M20 2C22 14 26 18 38 20C26 22 22 26 20 38C18 26 14 22 2 20C14 18 18 14 20 2Z" /></svg>)}
    <div className="absolute inset-0 flex animate-opening-title flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="text-[10px] font-bold tracking-[.3em] text-accent uppercase sm:text-xs">You’re invited!</span>
      <span className="relative font-hand text-[clamp(3.4rem,9vw,8rem)] leading-none text-ink">Let’s celebrate.<svg viewBox="0 0 300 22" fill="none" className="absolute -bottom-4 left-[12%] w-[80%] text-gold sm:-bottom-5"><path pathLength="1" d="M5 14C77 1 199 2 294 10M39 21C123 10 201 11 260 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="animate-opening-line [stroke-dasharray:1]" /></svg></span>
      <span className="mt-6 flex items-center gap-3 text-[9px] font-semibold tracking-[.15em] text-muted sm:text-[11px]"><span className="text-gold">✦</span>50 YEARS · ONE SPECIAL DAY<span className="text-gold">✦</span></span>
    </div>
  </div>;
}
