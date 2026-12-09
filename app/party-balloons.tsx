export default function PartyBalloons() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(1500px,180svh)] overflow-hidden motion-reduce:hidden">
    {[
      { position: "left-[1%] top-[18%]", color: "from-[#fff5ad] via-gold to-[#b8914c]", delay: "-3s" },
      { position: "right-[1%] top-[43%]", color: "from-white via-party-sky to-[#8ba3b7]", delay: "-6s" },
      { position: "left-[3%] top-[73%]", color: "from-[#fff0ec] via-coral to-[#c18770]", delay: "-1s" },
    ].map((balloon, index) => <div key={index} className={`absolute animate-balloon opacity-45 paused:[animation-play-state:paused] ${balloon.position}`} style={{ animationDelay: balloon.delay }}>
      <div className={`relative h-28 w-20 rounded-[50%_50%_46%_46%] bg-linear-to-br shadow-[inset_-9px_-8px_18px_#00000018,0_8px_20px_#294c7a20] max-[760px]:h-20 max-[760px]:w-14 ${balloon.color}`}>
        <span className="absolute top-[15%] left-[20%] h-7 w-3 -rotate-20 rounded-full bg-white/55 blur-[1px]" />
        <span className="absolute -bottom-1 left-[calc(50%-4px)] size-2 rotate-45 bg-inherit" />
      </div>
      <svg viewBox="0 0 40 160" fill="none" className="mx-auto h-36 w-10 origin-top animate-ribbon paused:[animation-play-state:paused]" style={{ animationDelay: balloon.delay }}>
        <path d="M20 0C-8 36 48 48 20 80S-4 120 20 160" stroke="#7890ac" strokeOpacity=".65" strokeWidth="1.5" />
      </svg>
    </div>)}
  </div>;
}
