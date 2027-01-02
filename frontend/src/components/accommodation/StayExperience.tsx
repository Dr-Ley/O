"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronLeft, ChevronRight, Images, MapPin, Share2, X } from "lucide-react";

type Photo = { src: string; alt: string };

const tap = "transition-transform active:scale-95 motion-reduce:transform-none";
const round = `grid h-11 w-11 place-items-center rounded-full bg-white text-charcoal shadow-md ${tap}`;

export function StayHero({ photos, name }: { photos: Photo[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);

  const view = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const step = (by: number) => setOpen((current) => (current + by + photos.length) % photos.length);

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: name, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // The person closed the share sheet.
    }
  }

  const tiles = photos.slice(0, 5);
  const bento = tiles.length === 5;

  return (
    <div className="relative">
      {/* Phone: swipeable, edge to edge */}
      <div
        onScroll={(event) => setSlide(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:hidden"
      >
        {photos.map((photo, index) => (
          <button key={photo.src} type="button" onClick={() => view(index)} className="h-[62svh] w-full shrink-0 snap-center">
            <img src={photo.src} alt={photo.alt} loading={index ? "lazy" : "eager"} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Desktop: photo mosaic */}
      <div
        className={`hidden h-[32rem] gap-2 overflow-hidden rounded-3xl md:grid ${bento ? "grid-cols-4 grid-rows-2" : ""}`}
        style={bento ? undefined : { gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))`, gridTemplateRows: "minmax(0, 1fr)" }}
      >
        {tiles.map((photo, index) => (
          <button key={photo.src} type="button" onClick={() => view(index)} className={`group min-h-0 overflow-hidden ${bento && index === 0 ? "col-span-2 row-span-2" : ""}`}>
            <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none" />
          </button>
        ))}
      </div>

      <div className="absolute right-4 top-4 flex items-center gap-2">
        {copied ? <span role="status" className="rounded-full bg-black px-3 py-2 text-sm font-bold text-white">Link copied</span> : null}
        <button type="button" aria-label="Share this stay" onClick={() => void share()} className={round}>
          <Share2 className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <button type="button" onClick={() => view(slide)} className={`absolute bottom-10 right-4 flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold shadow-md md:bottom-4 ${tap}`}>
        <Images className="h-4 w-4" aria-hidden />
        <span className="md:hidden">{slide + 1} / {photos.length}</span>
        <span className="hidden md:inline">View all {photos.length} photos</span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} photos`}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-white"
      >
        <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
          <img src={photos[open]?.src} alt={photos[open]?.alt} className="min-h-0 max-w-full flex-1 object-contain" />
          <p className="text-center text-sm">{photos[open]?.alt}</p>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={round}><ChevronLeft aria-hidden /></button>
            <span className="text-sm">{open + 1} / {photos.length}</span>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={round}><ChevronRight aria-hidden /></button>
          </div>
        </div>
        <button type="button" aria-label="Close photos" onClick={() => dialog.current?.close()} className={`absolute right-4 top-4 ${round}`}>
          <X aria-hidden />
        </button>
      </dialog>
    </div>
  );
}

export function StayDock({ price, mapHref }: { price: string; mapHref: string }) {
  const [showTop, setShowTop] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    // Step aside while the enquiry form is on screen so it never covers the buttons.
    const form = document.getElementById("enquiry");
    const observer = new IntersectionObserver(([entry]) => setAtForm(entry.isIntersecting));
    if (form) observer.observe(form);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {showTop && !atForm ? (
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-28 right-4 z-30 lg:bottom-6 ${round}`}>
          <ArrowUp className="h-5 w-5" aria-hidden />
        </button>
      ) : null}
      {!atForm ? (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 rounded-t-3xl bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.1)] lg:hidden">
          <p className="min-w-0 flex-1 text-sm font-bold leading-tight">{price}</p>
          <a href={mapHref} target="_blank" rel="noreferrer" aria-label="Open in Maps" className={round}>
            <MapPin className="h-5 w-5" aria-hidden />
          </a>
          <a href="#enquiry" className={`flex h-12 items-center rounded-full bg-forest px-7 font-bold text-white ${tap}`}>Enquire</a>
        </div>
      ) : null}
    </>
  );
}