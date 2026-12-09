import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Save the Date | Prince Adekunle Alowoeshin’s 50th Birthday",
  description: "Save the date: May 16th, 2027. Celebrate Prince Adekunle Alowoeshin’s 50th birthday at Shaftesbury Room, 59-63 Botanic Avenue Belfast. Dress code: Owambe Style (Royal Blue and Gold).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className="scroll-smooth scheme-light motion-reduce:scroll-auto"><body className="bg-background font-sans text-base leading-[1.7] text-ink [&_h1]:font-display [&_h2]:font-display [&_h3]:font-display">{children}</body></html>;
}
