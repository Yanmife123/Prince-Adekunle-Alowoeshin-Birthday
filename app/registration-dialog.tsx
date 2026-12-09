"use client";

import type { FormEvent, RefObject } from "react";
import CalendarLinks from "./calendar";
import { event } from "./event";

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  product: { name: string } | null;
  quantity: number;
  status: "idle" | "pending" | "success";
  message: string;
  requestId: string;
  onQuantityChange: (quantity: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function RegistrationDialog({ dialogRef, product, quantity, status, message, requestId, onQuantityChange, onSubmit }: Props) {
  const pending = status === "pending";
  const success = status === "success";
  const inputClass = "mt-2 min-h-[52px] w-full min-w-0 rounded-xl border border-line bg-white px-4 py-3 text-base font-normal text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/65 focus:border-brand-deep focus:ring-3 focus:ring-party-sky user-invalid:border-accent";
  return <dialog ref={dialogRef} aria-labelledby="form-title" aria-describedby="form-description" onCancel={e => { if (pending) e.preventDefault(); }} className="m-auto max-h-[calc(100dvh-24px)] w-[min(500px,calc(100vw-24px))] overflow-y-auto overscroll-contain rounded-[26px] border border-line bg-ivory p-0 text-ink shadow-[0_25px_90px_#132b4d55] scheme-light backdrop:bg-ink/55 backdrop:backdrop-blur-sm">
    <div className="relative overflow-hidden bg-ink px-6 pt-7 pb-6 text-white sm:px-8">
      <div aria-hidden="true" className="absolute -right-5 -bottom-10 size-40 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute -right-1 -bottom-6 size-32 rounded-full border border-gold/20" />
      <button type="button" aria-label="Close" disabled={pending} onClick={() => dialogRef.current?.close()} className="absolute top-3 right-3 z-1 flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-2xl text-white transition-colors hover:bg-white/15">×</button>
      <p className="pr-10 text-[10px] font-bold tracking-[.2em] text-gold">PRINCE AT FIFTY <span aria-hidden="true" className="pl-2">✦</span></p>
      <h2 id="form-title" className="relative mt-3 pr-6 font-display text-[2.1rem] leading-tight tracking-tight text-white">{success ? product ? "Interest registered!" : "You’re on the list!" : product ? "Complete your Owambe look." : "Let’s celebrate together."}</h2>
      <p id="form-description" className="relative mt-2 text-sm text-white/75">{success ? "A little closer to the good times." : product ? `Register your interest in ${product.name.toLowerCase()}.` : "A special day for Prince Adekunle Alowoeshin."}</p>
    </div>
    <div className="px-6 pt-5 pb-7 sm:px-8">
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-line bg-party-sky/40 px-4 py-3">
        <div aria-hidden="true" className="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg bg-white text-ink"><span className="text-lg leading-none font-bold">16</span><span className="mt-1 text-[8px] font-bold tracking-[.13em]">MAY</span></div>
        <div><p className="text-xs font-bold text-ink">Sunday, 16 May 2027 · 10 AM</p><p className="mt-1 text-[11px] text-muted">{event.venue} · Belfast</p></div>
      </div>
      {success ? <div className="space-y-5">
        <div aria-hidden="true" className="flex size-11 items-center justify-center rounded-full border border-gold bg-gold/30 text-xl text-ink">✓</div>
        <p className="text-sm leading-relaxed text-muted">{product ? `Your interest in ${quantity} × ${product.name} has been saved. Final design, pricing and collection details are still to come.` : `Your attendance interest for ${quantity} ${quantity === 1 ? "guest" : "guests"} has been registered. Save the date below—we look forward to celebrating with you.`}</p>
        {!product && <div className="[&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:justify-center [&_a]:text-xs max-[440px]:[&_a]:w-full"><CalendarLinks /></div>}
        <p className="rounded-lg bg-party-sky/40 p-3 text-[10px] leading-relaxed text-muted [overflow-wrap:anywhere]">Registration reference<br /><span className="font-mono">{requestId}</span></p>
        <button type="button" onClick={() => dialogRef.current?.close()} className="min-h-[52px] w-full rounded-full bg-ink px-5 text-sm font-bold text-white hover:bg-brand-deep">All done</button>
      </div> : <form key={requestId} onSubmit={onSubmit} className="space-y-5">
        <fieldset disabled={pending} className="grid min-w-0 gap-5 disabled:opacity-65">
          <legend className="sr-only">{product ? "Your details and quantity" : "Your attendance details"}</legend>
          <label className="block text-xs font-bold text-ink">Full name<input name="name" autoComplete="name" placeholder="Your full name" autoFocus required maxLength={100} className={inputClass} /></label>
          <label className="block text-xs font-bold text-ink">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} className={inputClass} /></label>
          <label className="block text-xs font-bold text-ink">{product ? "Quantity" : "Who’s coming?"}<select name="quantity" value={quantity} onChange={e => onQuantityChange(Number(e.target.value))} className={`${inputClass} pr-4`}>
            {Array.from({ length: product ? 10 : 4 }, (_, i) => <option key={i + 1} value={i + 1}>{product ? `${i + 1} ${i ? "items" : "item"}` : i === 0 ? "Just me · 1 guest" : `${i + 1} guests · including me`}</option>)}
          </select><span className="mt-2 block text-[11px] font-normal text-muted">{product ? "Design, pricing and collection details will follow." : "Please include yourself in the guest total."}</span></label>
        </fieldset>
        {message && <p role="alert" className="rounded-xl border border-accent/25 bg-coral/20 px-4 py-3 text-sm leading-relaxed text-accent">{message}</p>}
        <button type="submit" disabled={pending} className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full border border-gold bg-gold px-5 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-[#f0cf8d] disabled:cursor-wait disabled:opacity-65">{pending ? <><span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />Saving your details…</> : <>{product ? "REGISTER INTEREST" : "REGISTER MY ATTENDANCE"}<span aria-hidden="true" className="text-lg">↗</span></>}</button>
        <p className="text-center text-[11px] leading-relaxed text-muted">{product ? "This registers interest only." : "Owambe Style · Royal Blue & Gold"}</p>
      </form>}
    </div>
  </dialog>;
}
