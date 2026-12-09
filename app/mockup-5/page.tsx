import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { event, products } from "../event";

export const metadata: Metadata = {
  title: "Palette 5 Mockup | Dami’s Day",
  description: "A visual study of the birthday invitation in midnight blue, silver, and white.",
};

export default function PaletteFiveMockup() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#111d33] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(ellipse_45%_65%_at_79%_38%,#516da34d,transparent_70%),radial-gradient(ellipse_30%_40%_at_15%_20%,#7387a624,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30 bg-[linear-gradient(#b9c6dc12_1px,transparent_1px),linear-gradient(90deg,#b9c6dc12_1px,transparent_1px)] bg-size-[72px_72px] mask-[linear-gradient(black,transparent_75%)]" />

      <div className="relative mx-auto w-[89%] max-w-[1180px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b6c2d42e] py-6">
          <Link href="/" className="text-xl font-extrabold tracking-[-.06em]">Dami’s Day<span className="text-[#9eb6dc]">.</span></Link>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[.12em] uppercase">
            <span className="rounded-full border border-[#a8b9d441] px-3 py-2 text-[#c6d0e1]">Palette 05 · Visual mockup</span>
            <Link href="/" className="rounded-full border border-[#a8b9d470] px-4 py-2 text-white transition-colors hover:bg-white/10">See live palette 4</Link>
          </div>
        </div>

        <section className="grid items-center gap-8 py-14 md:grid-cols-[1fr_.9fr] md:gap-16 md:py-20" aria-labelledby="mockup-title">
          <div className="relative z-10">
            <p className="mb-6 text-xs font-bold tracking-[.26em] text-[#a4bce5] uppercase">You’re invited · Lagos, Nigeria</p>
            <h1 id="mockup-title" className="max-w-[700px] text-[clamp(3.5rem,7vw,7.5rem)] leading-[.98] font-extrabold tracking-[-.075em]">Uncle Dami<span className="block text-[#a8b9d6]">turns up.</span></h1>
            <p className="mt-7 max-w-[440px] text-lg leading-relaxed text-[#c6d0df]">An evening for the stories, the music, and the people who make every year count.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#details" className="inline-flex min-h-12 items-center rounded-lg bg-[#5574a8] px-6 font-bold text-white shadow-[0_12px_36px_#5079bd45] transition hover:-translate-y-0.5 hover:bg-[#6989bf]">Reserve a seat</Link>
              <a href="#mockup-details" className="inline-flex min-h-12 items-center rounded-lg border border-[#a8b9d46b] px-6 font-semibold text-white transition hover:bg-white/10">The evening</a>
            </div>
            <div className="mt-12 flex items-center gap-4 border-l-2 border-[#8aa4cf] pl-5 text-sm text-[#c6d0df]"><span className="font-bold text-white">24 APR 2027</span><span className="h-1 w-1 rounded-full bg-[#94aad0]" /><span>5:00 PM WAT</span></div>
          </div>

          <div className="relative mx-auto grid aspect-square w-[min(100%,500px)] place-items-center">
            <div aria-hidden="true" className="absolute inset-[-4%] rounded-full border border-[#95a8c045]" />
            <div aria-hidden="true" className="absolute inset-[4%] animate-[spin_38s_linear_infinite] rounded-full border border-[#8aa4cf83] border-t-[#dbe4f1] motion-reduce:animate-none" />
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-[#a8b9d455] shadow-[0_0_60px_#7193ce42]" />
            <div className="relative size-[72%] overflow-hidden rounded-full border-[5px] border-[#d3ddeb] shadow-[0_20px_100px_#020814a0]">
              <Image src="/IMG_5841.JPG.jpeg" alt="Prince Adekunle Alowoeshin in white attire and a royal-blue cap" fill priority sizes="(max-width: 768px) 75vw, 35vw" className="object-cover object-[50%_28%]" />
            </div>
            <div className="absolute right-[-3%] bottom-[5%] rotate-[-8deg] rounded-lg border border-[#dce6f48a] bg-[#182943e8] px-5 py-3 font-[Georgia,serif] text-[clamp(1.4rem,2.6vw,2.2rem)] italic text-white shadow-[0_8px_30px_#0308139e]">Happy Birthday!</div>
          </div>
        </section>

        <section id="mockup-details" className="grid gap-8 rounded-2xl border border-[#a8b9d452] bg-[#1b2b45d9] p-6 shadow-[0_24px_75px_#070d2050] sm:p-9 lg:grid-cols-[.85fr_1.5fr] lg:gap-14" aria-labelledby="mockup-details-title">
          <div>
            <p className="text-xs font-bold tracking-[.22em] text-[#a8b9d6] uppercase">01 / The invitation</p>
            <h2 id="mockup-details-title" className="mt-4 text-[clamp(2rem,3.2vw,3rem)] leading-tight font-bold tracking-[-.055em]">The evening</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#c6d0df]">Everything you need to plan your visit.</p>
          </div>
          <dl className="grid gap-5 border-t border-[#a8b9d43d] pt-6 sm:grid-cols-3 lg:border-t-0 lg:pt-0 [&_dt]:mb-2 [&_dt]:text-xs [&_dt]:font-bold [&_dt]:tracking-[.14em] [&_dt]:text-[#a8b9d6] [&_dt]:uppercase [&_dd]:font-semibold">
            <div><dt>When</dt><dd>{event.date}<span className="block text-sm font-normal text-[#c6d0df]">{event.time}</span></dd></div>
            <div><dt>Where</dt><dd>{event.venue}<span className="block text-sm font-normal text-[#c6d0df]">{event.city}</span></dd></div>
            <div><dt>Dress code</dt><dd>{event.dressCode}</dd></div>
          </dl>
        </section>

        <section className="py-20" aria-labelledby="mockup-shop-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-bold tracking-[.22em] text-[#a8b9d6] uppercase">02 / Party shop</p><h2 id="mockup-shop-title" className="mt-3 text-[clamp(2rem,3.2vw,3rem)] font-bold tracking-[-.055em]">For the occasion</h2></div>
            <p className="text-sm text-[#c6d0df]">Pay when you pick up your order at the party.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {Object.entries(products).map(([key, product]) => (
              <article key={key} className="grid overflow-hidden rounded-xl border border-[#a8b9d43d] bg-[#1b2b45] sm:grid-cols-[.85fr_1fr]">
                <div className="relative aspect-[1.3] bg-[#27334a] sm:aspect-auto sm:min-h-56"><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 89vw, 22vw" className="object-cover" /></div>
                <div className="flex flex-col justify-between gap-7 p-6"><div><h3 className="text-lg font-bold">{product.name}</h3><p className="mt-2 text-sm leading-relaxed text-[#c6d0df]">{product.description}</p></div><div className="border-t border-[#a8b9d43d] pt-4 text-lg font-bold text-[#dce6f4]">₦{product.price.toLocaleString("en-NG")}</div></div>
              </article>
            ))}
          </div>
        </section>
        <footer className="flex flex-wrap justify-between gap-4 border-t border-[#a8b9d43d] py-7 text-sm text-[#c6d0df]"><span>Palette 5 · Midnight Blue, Silver & White</span><Link href="/" className="font-semibold text-white underline underline-offset-4">Back to palette 4</Link></footer>
      </div>
    </main>
  );
}
