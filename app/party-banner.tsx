import SectionReveal from "./section-reveal";

const messages = ["FIFTY & FABULOUS", "OWAMBE STYLE", "BELFAST · 16 MAY ’27", "HERE’S TO THE GOOD TIMES"];

export default function PartyBanner() {
  return <section aria-label="Birthday celebration ribbon" className="relative overflow-hidden bg-white py-7 sm:py-10">
    <p className="sr-only">Fifty and fabulous. Owambe style. Belfast, 16 May 2027. Here’s to the good times.</p>
    <SectionReveal>
      <div className="relative -left-6 w-[calc(100%+48px)] -rotate-[1.5deg] border-y-2 border-ivory bg-gold py-4 text-ink shadow-[0_6px_0_#294c7a] sm:py-5">
        <div aria-hidden="true" className="flex w-max motion-safe:animate-marquee motion-safe:[animation-duration:42s]">
          {[0, 1].map(copy => <div key={copy} className="flex min-w-screen shrink-0 items-center justify-around gap-7 pr-7 pl-1 sm:gap-10 sm:pr-10">{messages.map((message, index) => <span key={message} className="flex shrink-0 items-center gap-7 sm:gap-10"><span className="whitespace-nowrap text-lg font-extrabold tracking-[-.025em] sm:text-2xl lg:text-3xl">{message}</span><svg viewBox="0 0 32 32" fill="currentColor" style={{ animationDelay: `${index * -1.2}s` }} className={`size-5 shrink-0 motion-safe:animate-section-spark sm:size-7 ${index % 2 ? "text-ink" : "text-accent"}`}><path d="M16 1C18 11 21 14 31 16C21 18 18 21 16 31C14 21 11 18 1 16C11 14 14 11 16 1Z" /></svg></span>)}</div>)}
        </div>
      </div>
    </SectionReveal>
  </section>;
}
