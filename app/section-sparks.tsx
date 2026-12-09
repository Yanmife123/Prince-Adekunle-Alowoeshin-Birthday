const positions = [
  "top-5 right-[5%] size-4 sm:size-5",
  "bottom-5 left-[4%] size-3 sm:size-4",
  "top-[48%] right-[1.5%] hidden size-3 lg:block",
  "top-[18%] left-[1.5%] hidden size-3 lg:block",
];

export default function SectionSparks({ dark = false }: { dark?: boolean }) {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
    {positions.map((position, index) => <svg key={position} viewBox="0 0 32 32" fill={index % 2 ? "none" : "currentColor"} stroke="currentColor" strokeWidth="1.2" className={`absolute opacity-60 motion-safe:animate-section-spark ${position} ${index % 2 ? dark ? "text-coral" : "text-accent/60" : "text-gold"}`} style={{ animationDelay: `${index * -1.4}s`, animationDuration: `${5.5 + index * .7}s` }}><path d="M16 2C18 11 21 14 30 16C21 18 18 21 16 30C14 21 11 18 2 16C11 14 14 11 16 2Z" /></svg>)}
  </div>;
}
