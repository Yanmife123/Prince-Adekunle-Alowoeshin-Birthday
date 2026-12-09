"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function CelebrantGallery({ paused }: { paused: boolean }) {
  return <section aria-labelledby="gallery-title" className="relative mx-auto my-16 max-[760px]:my-10 w-[89%] max-[760px]:w-[calc(100%-32px)] max-w-[1180px] rounded-[32px] border border-white/30 bg-party-sky/10 p-5 sm:p-9">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-sm font-bold tracking-[.16em] text-gold uppercase">The celebrant, in pictures</p><h2 id="gallery-title" className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight">More moments. More joy.</h2></div>
      <p className="max-w-xs text-sm leading-relaxed text-muted">Portraits, smiles and favourite moments as we celebrate Prince Adekunle Alowoeshin’s 50th birthday.</p>
    </div>
    <p className="mb-3 text-sm text-muted md:hidden">Swipe to explore the gallery</p>
    <div className="grid items-start gap-5 md:grid-cols-3 max-md:grid-flow-col max-md:auto-cols-[86%] max-md:overflow-x-auto max-md:overscroll-x-contain max-md:snap-x max-md:snap-mandatory max-md:px-2 max-md:pt-4 max-md:pb-5">
      {[
        { title: "By the water", color: "bg-[#fff4d2]", rotate: -3, image: "/IMG_5835.JPG.jpeg", position: "50% 58%", alt: "Prince Adekunle in white attire and sunglasses beside a marina" },
        { title: "His own style", color: "bg-party-sky", rotate: 2, image: "/IMG_5836.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle wearing sunglasses, headphones and a red sweatshirt" },
        { title: "Looking the part", color: "bg-coral", rotate: -2, image: "/IMG_5837.JPG.jpeg", position: "50% 0%", alt: "Prince Adekunle seated in a cream outfit" },
        { title: "Shared smiles", color: "bg-party-sky", rotate: 2, image: "/IMG_5838.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle smiling beside a companion outdoors" },
        { title: "A little festive spirit", color: "bg-coral", rotate: -2, image: "/IMG_5839.JPG.jpeg", position: "50% 35%", alt: "Prince Adekunle and a companion posing beside a Christmas tree" },
        { title: "Taking it easy", color: "bg-[#fff4d2]", rotate: 2, image: "/IMG_5840.JPG.jpeg", position: "50% 0%", alt: "Prince Adekunle relaxing in grey casual clothes" },
      ].map((photo, index) => <motion.figure key={photo.title} tabIndex={0} aria-label={photo.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: paused ? 0 : .5, delay: paused ? 0 : index * .12 }} whileHover={paused ? {} : { y: -8, rotate: 0 }} className={`relative snap-center rounded-xl border border-white/70 p-3 text-[#1737af] shadow-[5px_8px_0_#234aa750] ${photo.color}`} style={{ rotate: paused ? 0 : photo.rotate }}>
        <div aria-hidden="true" className="absolute -top-3 left-[32%] z-10 h-6 w-[36%] -rotate-3 border border-white/50 bg-white/65" />
        <a href={photo.image} target="_blank" rel="noreferrer" aria-label={`View full photo: ${photo.title}`} className="relative block aspect-[6/5] overflow-hidden rounded-lg border border-[#1737af20] bg-white/35">
          <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 75vw, 28vw" className="object-cover" style={{ objectPosition: photo.position }} />
        </a>
        <figcaption className="px-1 pt-4 pb-2"><p className="text-lg font-extrabold">{photo.title}</p></figcaption>
      </motion.figure>)}
    </div>
  </section>;
}
