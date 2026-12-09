"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { event } from "./event";

function subscribe(tick: () => void) {
  const timer = window.setInterval(tick, 1000);
  return () => window.clearInterval(timer);
}
const currentSecond = () => Math.floor(Date.now() / 1000);
const serverSecond = () => null;

export default function BirthdayCountdown() {
  const reducedMotion = useReducedMotion();
  const now = useSyncExternalStore<number | null>(subscribe, currentSecond, serverSecond);
  const remaining = now === null ? null : Math.max(0, Math.floor(Date.parse(event.countdownAt) / 1000) - now);
  const units = [
    { label: "Days", value: remaining === null ? null : Math.floor(remaining / 86400) },
    { label: "Hours", value: remaining === null ? null : Math.floor(remaining / 3600) % 24 },
    { label: "Minutes", value: remaining === null ? null : Math.floor(remaining / 60) % 60 },
    { label: "Seconds", value: remaining === null ? null : remaining % 60 },
  ];
  return <div className="mx-auto mt-8 max-w-[390px]">
    <p className="flex items-center justify-center gap-3 text-[10px] font-bold tracking-[.16em] text-accent uppercase"><span aria-hidden="true" className="text-gold">✦</span>{remaining === 0 ? "The celebration is here!" : "The countdown is on"}<span aria-hidden="true" className="text-gold">✦</span></p>
    <div role="timer" aria-label="Time until 16 May 2027 at 10 AM Belfast time" aria-live="off" className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(({ label, value }) => <div key={label} className={`relative overflow-hidden rounded-xl border px-1 pt-3.5 pb-3 shadow-[0_5px_12px_-9px_#294c7a60] ${label === "Seconds" ? "border-ink bg-ink text-gold" : "border-line bg-ivory text-ink"}`}><span aria-hidden="true" className={`absolute inset-x-0 top-1/2 border-t ${label === "Seconds" ? "border-white/10" : "border-line/35"}`} /><div className="relative flex h-9 items-center justify-center overflow-hidden sm:h-10"><motion.span key={value} initial={reducedMotion ? false : { y: 9, opacity: .25 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .28, ease: [.22, 1, .36, 1] }} className="block text-[1.85rem] leading-none font-semibold tabular-nums tracking-tight sm:text-[2.15rem]">{value === null ? "––" : String(value).padStart(2, "0")}</motion.span></div><span className={`relative mt-2 block text-[8px] font-bold tracking-[.12em] uppercase sm:text-[9px] ${label === "Seconds" ? "text-white/75" : "text-muted"}`}>{label}</span></div>)}
    </div>
    <p className="mt-3 text-[10px] tracking-[.04em] text-muted">16 May 2027 <span aria-hidden="true" className="px-1 text-gold">•</span> 10 AM, Belfast time</p>
  </div>;
}
