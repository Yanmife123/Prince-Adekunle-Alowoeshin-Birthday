"use client";
import PartyOpening from "./party-opening";
import CelebrantGallery from "./celebrant-gallery";
import { useRef, useState, type FormEvent } from "react";
import { event, products } from "./event";
import BirthdayHero from "./birthday-hero";
import PartyInvitation from "./party-invitation";
import PartyBanner from "./party-banner";
import AttendanceInvitation from "./attendance-invitation";
import RegistrationDialog from "./registration-dialog";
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
    const product = mode === "reservation" ? null : products[mode];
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
        if (submitting.current)
            return;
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

        }
        catch {
            setStatus("idle");
            setMessage("Something interrupted your submission. Please try again.");
        }
        finally {
            submitting.current = false;
        }
    }
    return (<>
    <div className="group/page relative isolate overflow-clip motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none">
      <PartyOpening />
      <div className="bg-white pt-5 max-[760px]:pt-3">
      <header className="ml-[max(5.5%,calc((100%-1180px)/2))] flex w-fit max-w-[89%] items-center gap-8 rounded-full border border-brand-deep/40 px-5 py-2 text-ink max-[760px]:mx-auto max-[760px]:w-[calc(100%-32px)] max-[760px]:max-w-none max-[760px]:justify-between max-[760px]:gap-3 max-[760px]:px-3">
        <a href="#" className="whitespace-nowrap text-[1.2rem] font-[750] tracking-[-.06em] max-[760px]:text-base max-[380px]:text-[15px]">
          Prince’s Party
        </a>
        <nav className="flex gap-7 text-[15px] font-medium text-muted [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:decoration-accent [&_a]:underline-offset-8 [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-accent [&_a:hover]:underline max-[760px]:gap-4 max-[760px]:text-sm max-[380px]:gap-3 max-[380px]:text-[13px]" aria-label="Main navigation">
          <a href="#details">The party</a>
          <a href="#photos">Photos</a>
        </nav>
      </header>
      </div>

      <main>
        <BirthdayHero reserve={() => open("reservation")} />
        <PartyBanner />
        <CelebrantGallery />
        <PartyInvitation />
        <AttendanceInvitation register={() => open("reservation")} />
      </main>
      <footer className="mx-auto w-[89%] max-w-[1180px] max-[760px]:w-[calc(100%-32px)] flex justify-between gap-5 border-t border-line py-[26px] text-muted max-[540px]:text-sm">
        <a href="#" className="whitespace-nowrap text-[1.2rem] font-[750] tracking-[-.06em] max-[760px]:text-base max-[380px]:text-[15px]">
          Prince’s Party
        </a>
        <span>{event.city}</span>
      </footer>

      <RegistrationDialog dialogRef={dialog} product={product} quantity={quantity} status={status} message={message} requestId={requestId} onQuantityChange={setQuantity} onSubmit={submit} />
    </div>
    </>);
}
