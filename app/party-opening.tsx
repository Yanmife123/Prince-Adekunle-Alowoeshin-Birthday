"use client";


export default function PartyOpening() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
    <div className="absolute inset-y-0 left-0 w-1/2 animate-curtain-left bg-white" />
    <div className="absolute inset-y-0 right-0 w-1/2 animate-curtain-right bg-white" />
    <div className="absolute inset-0 flex animate-opening-title flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="text-sm font-bold tracking-[.35em] text-ink uppercase">You’re invited!</span>
      <span className="font-hand text-[clamp(3rem,9vw,8rem)] leading-none text-ink">Let’s celebrate.</span>
      <span className="text-4xl text-ink">✦</span>
    </div>
  </div>;
}
