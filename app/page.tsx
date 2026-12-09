"use client";

import CalendarLinks from "./calendar";
import PartyOpening from "./party-opening";
import PartyBalloons from "./party-balloons";
import CelebrantGallery from "./celebrant-gallery";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { event, products } from "./event";
import BirthdayHero, { celebrate } from "./birthday-hero";
import { motion, MotionConfig } from "framer-motion";

type Product = keyof typeof products;
type Mode = "reservation" | Product;


export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [requestId, setRequestId] = useState("");
  const submitting = useRef(false);
  const [mode, setMode] = useState<Mode>("reservation");
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");
  const [message, setMessage] = useState("");
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const product = mode === "reservation" ? null : products[mode];

  const paused = reduced || hidden;
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      setHidden(document.hidden);
      setScrolled(scrollY > 20);
    };
    const frame = requestAnimationFrame(update);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("scroll", update);
    };
  }, []);
  function open(nextMode: Mode) {
    setRequestId(crypto.randomUUID());
    setMode(nextMode);
    setQuantity(1);
    setStatus("idle");
    setMessage("");
    dialog.current?.showModal();
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const fields = new FormData(e.currentTarget);
    submitting.current = true;
    setStatus("pending");
    setMessage("");
    try {
      const response = await fetch("/api/celebration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fields),
          quantity,
          id: requestId,
          kind: product ? "merch-interest" : "attendance-interest",
          item: product ? mode : undefined,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus("idle");
        setMessage(result.error || "Please try again.");
        return;
      }
      setStatus("success");
      if (!paused) celebrate();
    } catch {
      setStatus("idle");
      setMessage("Something interrupted your submission. Please try again.");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="group/page relative isolate overflow-clip bg-[radial-gradient(ellipse_at_95%_8%,#ccedff22,transparent_30%),radial-gradient(ellipse_at_0%_40%,#ffb3aa20,transparent_26%),radial-gradient(ellipse_at_100%_75%,#ffce3218,transparent_28%),linear-gradient(170deg,#416fd5_15%,#496dc0_50%,#5168bb_75%,#416fd5)] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      data-motion={paused ? "paused" : "playing"}
    >
      <PartyOpening />
      <PartyBalloons />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden bg-[radial-gradient(ellipse_at_82%_46%,#7195ff66,transparent_54%),radial-gradient(ellipse_at_7%_0%,#ffffff14,transparent_48%)] after:absolute after:inset-0 after:bg-[linear-gradient(#ffffff04_1px,transparent_1px),linear-gradient(90deg,#ffffff04_1px,transparent_1px)] after:bg-size-[64px_64px] after:mask-[linear-gradient(black,transparent)]"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }, (_, index) => (
          <i
            className="absolute -top-5 h-2.5 w-[5px] animate-confetti bg-gold opacity-0 nth-[3n]:size-1.5 nth-[3n]:rounded-full nth-[3n]:bg-coral nth-[3n+1]:bg-party-sky paused:animate-none max-[760px]:nth-[n+13]:hidden motion-reduce:hidden"
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${index * -1.3}s`,
              animationDuration: `${12 + (index % 5)}s`,
            }}
          />
        ))}
      </div>
      <header
        className="mt-[30px] ml-[max(5.5%,calc((100%-1180px)/2))] flex w-fit max-w-[89%] items-center gap-7 rounded-full border border-brand/50 bg-[#3862c4e6] px-5 py-3 backdrop-blur-[16px] data-[scrolled=true]:border-gold max-[760px]:mt-4 max-[760px]:mx-auto max-[760px]:w-[calc(100%-32px)] max-[760px]:max-w-none max-[760px]:justify-between max-[760px]:gap-3 max-[760px]:px-4 max-[760px]:py-1 max-[380px]:gap-3 max-[380px]:px-3"
        data-scrolled={scrolled}
      >
        <a
          href="#"
          className="whitespace-nowrap text-[1.2rem] font-[750] tracking-[-.06em] max-[760px]:text-base max-[380px]:text-[15px]"
        >
          Prince’s Party
        </a>
        <nav
          className="flex gap-[30px] text-[15px] text-[#e0e8ff] [&_a]:transition-colors [&_a]:duration-200 hover:[&_a]:text-gold max-[760px]:gap-4 max-[760px]:text-sm max-[380px]:gap-3 max-[380px]:text-[13px] max-[760px]:[&_a]:inline-flex max-[760px]:[&_a]:min-h-11 max-[760px]:[&_a]:items-center"
          aria-label="Main navigation"
        >
          <a href="#details">The party</a>
          <a href="#shop">The look</a>
        </nav>
      </header>

      <main>
        <BirthdayHero paused={paused} reserve={() => open("reservation")} />
        <div role="img" aria-label="Birthday vibes, book launch, Owambe style" className="group/banner my-8 -rotate-2 overflow-hidden border-y-2 border-white bg-gold py-4 text-xl font-extrabold tracking-tight text-[#1637b0] shadow-[0_8px_0_#305bbd] sm:text-3xl">
          <div aria-hidden="true" className="flex w-max animate-marquee paused:animate-none group-hover/banner:[animation-play-state:paused]">
            {[0, 1].map(copy => <span key={copy} className="flex shrink-0 items-center gap-8 pr-8"><span>BIRTHDAY VIBES</span><span className="text-[#b54048]">✦</span><span>BOOK LAUNCH</span><span>✦</span><span>OWAMBE STYLE</span><span className="text-[#b54048]">✦</span></span>)}
          </div>
        </div>

        <section id="celebrant" aria-label="The celebrant and book launch" className="mx-auto mt-16 max-[760px]:mt-10 grid w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] items-stretch gap-7 md:grid-cols-[1.15fr_1fr]">
          <motion.article initial={{ opacity: 0, y: 35, rotate: -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: .2 }} whileHover={paused ? {} : { y: -8, rotate: -1 }} transition={{ type: "spring", stiffness: 130, damping: 18, duration: paused ? 0 : undefined }} className="relative overflow-hidden rounded-[28px] bg-party-sky p-7 text-[#1737af] max-[760px]:p-5 shadow-[6px_6px_0_#ffce32] md:p-10">
            <span className="text-sm font-extrabold tracking-widest uppercase">The man of the moment</span>
            <h2 className="mt-5 text-3xl max-[760px]:text-2xl leading-tight font-extrabold tracking-tight">{event.name}</h2>
            <p className="mt-5 leading-relaxed">Join us in Belfast to celebrate Prince Adekunle Alowoeshin’s 50th birthday, share the joy and mark the launch of his book.</p>
            <p className="mt-4 text-sm">A personal introduction to the celebrant will be shared here soon.</p>
            <span aria-hidden="true" className="mt-5 block text-5xl text-[#cc9300]">✦ ✧</span>
          </motion.article>
          <motion.article initial={{ opacity: 0, y: 35, rotate: 3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: .2 }} whileHover={paused ? {} : { y: -8, rotate: 1 }} transition={{ type: "spring", stiffness: 130, damping: 18, delay: paused ? 0 : .1 }} className="relative overflow-hidden rounded-[28px] border-2 border-white/70 bg-coral p-7 text-[#1737af] max-[760px]:p-5 md:p-10">
            <span className="text-sm font-extrabold tracking-widest text-[#1737af] uppercase">A 50th birthday. A book. A big celebration.</span>
            <h2 className="mt-5 text-4xl max-[760px]:text-3xl font-extrabold tracking-tight">A new chapter!</h2>
            <p className="mt-5 max-w-md leading-relaxed text-[#1737af]">The celebration includes a book launch alongside the birthday party. Come ready to celebrate both occasions with Prince Adekunle.</p>
            <p className="mt-5 rounded-xl border border-white/20 bg-white/10 p-4 text-sm">Book title, cover and launch programme to be announced.</p>
          </motion.article>
        </section>
        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: paused ? 0 : .6 }} id="details" aria-labelledby="details-title" className="mx-auto mt-16 max-[760px]:mt-10 grid w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] scroll-mt-8 overflow-hidden rounded-[28px] border border-white/40 bg-white shadow-[0_18px_50px_#23479f24] lg:grid-cols-[.8fr_1.5fr]">
          <div className="relative flex flex-col items-start bg-party-sky p-7 text-[#1737af] max-[760px]:p-5 sm:p-10">
            <p className="text-sm font-bold tracking-[.16em] uppercase">Your party invitation</p>
            <h2 id="details-title" className="mt-3 text-4xl font-extrabold tracking-tight">The big day</h2>
            <div className="mt-7 flex items-center gap-5">
              <div className="flex size-24 shrink-0 -rotate-3 flex-col items-center justify-center rounded-2xl bg-gold shadow-[4px_4px_0_#1737af]" aria-hidden="true"><span className="text-5xl leading-none font-extrabold">16</span><span className="mt-1 text-sm font-extrabold tracking-[.2em]">MAY</span></div>
              <p className="text-lg font-bold">Sunday, 2027<span className="mt-1 block text-base font-medium">10am · Belfast time</span></p>
            </div>
            <p className="mt-7 max-w-sm leading-relaxed">A 50th birthday celebration, a book launch and a reason to bring your best Owambe style.</p>
            <button onClick={() => open("reservation")} className="max-[760px]:w-full mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1737af] px-6 py-3 font-bold text-white! transition hover:-translate-y-1 hover:bg-[#244ac3]">Count me in</button>
          </div>
          <div className="p-7 text-[#1737af] max-[760px]:p-5 sm:p-10">
            <dl className="grid gap-7 sm:grid-cols-2 [&_dt]:mb-2 [&_dt]:text-sm [&_dt]:font-bold [&_dt]:tracking-wider [&_dt]:uppercase [&_dd]:text-lg [&_dd]:font-semibold [&_dd]:leading-relaxed">
              <div className="sm:col-span-2"><dt>Meet us here</dt><dd className="text-2xl!">{event.venue}<span className="mt-1 block text-base font-normal">{event.city}</span></dd><a className="mt-3 inline-flex min-h-10 items-center font-bold underline underline-offset-4" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue + ", " + event.city)}`} target="_blank" rel="noreferrer">Find the venue</a></div>
              <div className="border-t border-[#1737af20] pt-6"><dt>Dress to celebrate</dt><dd>{event.dressCode}</dd><p className="mt-2 flex items-center gap-2 text-sm"><span aria-hidden="true" className="size-4 rounded-full bg-[#416fd5]"/><span aria-hidden="true" className="size-4 rounded-full bg-gold"/>Royal Blue &amp; Gold</p></div>
              <div className="border-t border-[#1737af20] pt-6"><dt>Date &amp; time</dt><dd>{event.date}</dd><p className="mt-2 text-sm">{event.time}</p></div>
            </dl>
            <div className="mt-6 rounded-2xl bg-[#eff5ff] p-4 max-[760px]:[&_a]:w-full max-[760px]:[&_a]:min-h-11 max-[760px]:[&_a]:text-center"><p className="mb-3 font-bold">Save your spot on the calendar</p><div className="[&_a]:border-[#1737af40] [&_a]:text-[#1737af] hover:[&_a]:bg-[#1737af10]"><CalendarLinks /></div></div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: paused ? 0 : 0.6 }}
          className="mx-auto w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] scroll-mt-8 py-16 sm:py-20 [&>div:first-child]:mb-8 [&>div:first-child_p]:max-w-[560px] [&>div:first-child_p]:text-base [&>div:first-child_p]:leading-relaxed"
          id="shop"
          aria-labelledby="shop-title"
        >
          <div className="[&_h2]:text-[clamp(2rem,3vw,2.8rem)] [&_h2]:font-bold [&_h2]:leading-[1.2] [&_h2]:tracking-[-.055em] [&_p]:mt-2.5 [&_p]:text-[#e0e8ff]">
            <h2 id="shop-title">Bring the Owambe!</h2>
            <p>Cloth or cap? Register your interest and get ready to dress the part.</p>
          </div>
          <div className="grid grid-cols-2 gap-7 max-[680px]:grid-cols-1">
            {(Object.keys(products) as Product[]).map((key) => {
              const item = products[key];
              return (
                <motion.article
                  whileHover={paused ? {} : { y: -8, rotate: 1 }}
                  whileTap={paused ? {} : { scale: .985 }}
                  transition={{ type: "spring", stiffness: 180, damping: 18 }}
                  className="group/product flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/60 bg-white text-[#1737af] transition-[transform,border-color] duration-350 hover:-translate-y-1.5 hover:border-brand/50"
                  key={key}
                  data-reveal
                >
                  <div className="relative aspect-[1.5] overflow-hidden border-b border-line bg-[#24382e] [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-600 group-hover/product:[&_img]:scale-[1.045] max-[680px]:aspect-[1.35]">
                    <span className="absolute top-3 left-3 z-10 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-deep">Illustration · design to follow</span>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 600px) 90vw, 44vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-stretch gap-3 p-6 sm:p-8 [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:tracking-[-.025em] [&>p]:mb-3 [&>p]:text-[15px] [&>p]:leading-[1.7] [&>p]:text-[#345597]">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="max-[760px]:[&_button]:w-full max-[760px]:[&_button]:min-h-12 mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#1737af20] pt-5 [&_button]:mt-0 [&_button]:min-h-[46px] [&_button]:px-4 [&_button]:py-2.5 [&_button]:whitespace-nowrap">
                      <p className="text-base font-bold text-[#1737af] [&_span]:mt-1 [&_span]:block [&_span]:text-sm [&_span]:font-normal [&_span]:text-[#345597]">
                        Make it a full look
                        <span>Cloth & cap interest</span>
                      </p>
                      <button
                        className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border px-[23px] py-3 text-[15px] font-semibold transition-[transform,background,box-shadow] duration-250 hover:-translate-y-0.5 max-[540px]:px-[17px] border-[#1737af] bg-[#1737af] text-white! hover:bg-[#244ac3]"
                        onClick={() => open(key)}
                      >
                        I’m interested
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.section>
        <CelebrantGallery paused={paused} />
      </main>
      <footer className="mx-auto w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] flex justify-between gap-5 border-t border-line py-[26px] text-muted max-[540px]:text-sm">
        <a
          href="#"
          className="whitespace-nowrap text-[1.2rem] font-[750] tracking-[-.06em] max-[760px]:text-base max-[380px]:text-[15px]"
        >
          Prince’s Party
        </a>
        <span>{event.city}</span>
      </footer>

      <dialog
        className="m-auto w-[min(470px,92vw)] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[10px] border border-[#ded8c4] bg-ivory p-0 text-background shadow-[0_20px_80px_#000a] scheme-light backdrop:bg-background/80 open:animate-rise [&_:focus-visible]:outline-brand-deep"
        ref={dialog}
        aria-labelledby="form-title"
        onCancel={(e) => {
          if (submitting.current) e.preventDefault();
        }}
      >
        <div className="relative p-8 max-[540px]:p-5 [&_input]:text-base [&_select]:text-base [&_h2]:mt-[3px] [&_h2]:mr-[34px] [&_h2]:mb-5 [&_h2]:text-[1.65rem] [&_h2]:font-bold [&>p]:mb-3 [&>p]:text-background [&_form]:grid [&_form]:gap-3.5 [&_fieldset]:grid [&_fieldset]:min-w-0 [&_fieldset]:gap-3.5 [&_label]:grid [&_label]:gap-[5px] [&_label]:text-[15px] [&_input]:w-full [&_input]:min-w-0 [&_input]:appearance-none [&_input]:rounded-[10px] [&_input]:border [&_input]:border-[#8f9e88] [&_input]:bg-input [&_input]:px-3 [&_input]:py-[9px] [&_select]:w-full [&_select]:min-w-0 [&_select]:appearance-none [&_select]:rounded-[10px] [&_select]:border [&_select]:border-[#8f9e88] [&_select]:bg-input [&_select]:px-3 [&_select]:py-[9px] [&_select]:pr-[30px] [&_select]:bg-[linear-gradient(45deg,transparent_50%,#234ee7_50%),linear-gradient(135deg,#234ee7_50%,transparent_50%)] [&_select]:bg-size-[5px_5px] [&_select]:bg-position-[right_15px_center,right_10px_center] [&_select]:bg-no-repeat">
          <button
            type="button"
            className="absolute top-[9px] right-3 size-10 border-0 bg-transparent text-[1.7rem]"
            aria-label="Close"
            disabled={status === "pending"}
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          {status === "success" ? (
            <>
              <h2 id="form-title">
                {product ? "Interest registered!" : "You’re on the list!"}
              </h2>
              <p>
                {product
                  ? `Your interest in ${quantity} × ${product.name} has been saved. Final design, pricing and collection details are still to come.`
                  : `Your attendance interest for ${quantity} ${quantity === 1 ? "guest" : "guests"} has been registered. Add the celebration to your calendar below.`}
              </p>
              {!product && <div className="rounded-xl bg-background p-4 text-white"><CalendarLinks /></div>}
              <p className="text-sm [overflow-wrap:anywhere]">
                Reference {requestId}
              </p>
              <button
                className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border px-[23px] py-3 text-[15px] font-semibold transition-[transform,background,box-shadow] duration-250 hover:-translate-y-0.5 max-[540px]:px-[17px] border-gold-deep bg-gold-deep text-white! shadow-[0_7px_35px_#8b61234d] hover:bg-gold-hover hover:shadow-[0_8px_38px_#8b612370]"
                onClick={() => dialog.current?.close()}
              >
                Done
              </button>
            </>
          ) : (
            <>
              <h2 id="form-title">
                {product ? `Interested in ${product.name.toLowerCase()}?` : "Come celebrate with us!"}
              </h2>
              <form key={requestId} onSubmit={submit}>
                <fieldset disabled={status === "pending"}>
                  <label>
                    Full name
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={100}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                    />
                  </label>
                  <div className="flex gap-3 [&_label]:flex-1">
                    <label>
                      {product ? "Quantity" : "Number of guests"}
                      <select
                        name="quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                      >
                        {Array.from({ length: product ? 10 : 4 }, (_, i) => (
                          <option key={i + 1}>{i + 1}</option>
                        ))}
                      </select>
                    </label>

                  </div>
                </fieldset>
                {product && <p className="text-sm text-brand-deep">This records interest only. Pricing and collection details will be announced.</p>}
                {message && (
                  <p role="alert" className="text-[#c44545]">
                    {message}
                  </p>
                )}
                <button
                  className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border px-[23px] py-3 text-[15px] font-semibold transition-[transform,background,box-shadow] duration-250 hover:-translate-y-0.5 max-[540px]:px-[17px] border-gold-deep bg-gold-deep text-white! shadow-[0_7px_35px_#8b61234d] hover:bg-gold-hover hover:shadow-[0_8px_38px_#8b612370]"
                  disabled={status === "pending"}
                >
                  {status === "pending"
                    ? "Saving…"
                    : product
                      ? "Register interest"
                      : "Register attendance interest"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </div>
    </MotionConfig>
  );
}
