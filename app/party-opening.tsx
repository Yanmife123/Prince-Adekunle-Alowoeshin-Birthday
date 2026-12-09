"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function PartyOpening() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      const options = { particleCount: 32, spread: 65, startVelocity: 30, ticks: 160, colors: ["#ffce32", "#ffffff", "#b0ccff"], disableForReducedMotion: true };
      void confetti({ ...options, angle: 65, origin: { x: 0, y: .65 } });
      void confetti({ ...options, angle: 115, origin: { x: 1, y: .65 } });
    }, 1000);
    return () => { clearTimeout(timer); confetti.reset(); };
  }, []);

  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
    <div className="absolute inset-y-0 left-0 w-1/2 animate-curtain-left bg-[#3862c4]" />
    <div className="absolute inset-y-0 right-0 w-1/2 animate-curtain-right bg-[#3862c4]" />
    <div className="absolute inset-0 flex animate-opening-title flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="text-sm font-bold tracking-[.35em] text-white uppercase">You’re invited!</span>
      <span className="font-[Georgia,serif] text-[clamp(3rem,9vw,8rem)] leading-none italic text-gold">Let’s celebrate.</span>
      <span className="text-4xl text-white">✦</span>
    </div>
  </div>;
}
