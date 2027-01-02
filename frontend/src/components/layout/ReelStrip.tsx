"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const reels = [
  { id: "W1N6jU3TVnA", title: "Safari moment 1", href: "https://youtube.com/shorts/W1N6jU3TVnA" },
  { id: "IuM2VGClNTA", title: "Safari moment 2", href: "https://youtube.com/shorts/IuM2VGClNTA" },
  { id: "Xh-By-ebNEg", title: "Safari moment 3", href: "https://youtube.com/shorts/Xh-By-ebNEg" },
];

const SLOTS = {
  left: { x: -62, scale: 0.84, z: 10, opacity: 0.9, dim: 0.85 },
  center: { x: 0, scale: 1, z: 30, opacity: 1, dim: 1 },
  right: { x: 62, scale: 0.84, z: 10, opacity: 0.9, dim: 0.85 },
} as const;

function showOn(pathname: string) {
  return (
    pathname === "/accommodations" ||
    pathname.startsWith("/accommodations/") ||
    pathname === "/safaris" ||
    pathname.startsWith("/safaris/") ||
    pathname === "/destinations" ||
    pathname.startsWith("/destinations/") ||
    pathname === "/maasai-mara" ||
    pathname === "/luxury-budget-safaris" ||
    pathname === "/kenya-diani-beach" ||
    pathname === "/fly-in-safaris" ||
    pathname === "/photography-safaris" ||
    pathname === "/honeymoon-safaris" ||
    pathname === "/balloon-safaris"
  );
}

function embedSrc(id: string, playing: boolean) {
  const params = new URLSearchParams({
    autoplay: playing ? "1" : "0",
    mute: "1",
    playsinline: "1",
    loop: "1",
    playlist: id,
    rel: "0",
    modestbranding: "1",
    controls: playing ? "1" : "0",
  });
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}

export function ReelStrip() {
  const pathname = usePathname();
  const [front, setFront] = useState(1);
  const startX = useRef<number | null>(null);
  const wheelLock = useRef(0);

  if (!showOn(pathname) || reels.length === 0) return null;

  function shift(direction: 1 | -1) {
    setFront((current) => (current + direction + reels.length) % reels.length);
  }

  return (
    <section aria-labelledby="week-reels-title" className="overflow-x-clip bg-white py-10">
  <div className="mx-auto max-w-4xl px-4">
    <h2 id="week-reels-title" className="text-center text-2xl font-extrabold tracking-tight md:text-[32px]">
      What&apos;s happening this week
    </h2>
    <p className="sr-only">Swipe left to see the next reel. Only the middle video plays.</p>
    <div className="relative mt-6">
      <button
        type="button"
        aria-label="Previous reel"
        className="absolute top-1/2 left-0 z-50 h-24 w-12 -translate-y-1/2 cursor-pointer sm:w-16"
        onClick={() => shift(-1)}
      />
      <button
        type="button"
        aria-label="Next reel"
        className="absolute top-1/2 right-0 z-50 h-24 w-12 -translate-y-1/2 cursor-pointer sm:w-16"
        onClick={() => shift(1)}
      />
            <div
        role="region"
        aria-roledescription="carousel"
        aria-label="This week's safari reels"
        tabIndex={0}
        className="grid min-w-0 w-full touch-pan-y select-none justify-items-center overflow-hidden py-2 outline-none"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") shift(-1);
          if (event.key === "ArrowRight") shift(1);
        }}
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current === null) return;
          const delta = event.clientX - startX.current;
          startX.current = null;
          if (delta > 48) shift(-1);
          if (delta < -48) shift(1);
        }}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
          if (Math.abs(event.deltaX) < 24) return;
          const now = Date.now();
          if (now - wheelLock.current < 500) return;
          wheelLock.current = now;
          shift(event.deltaX > 0 ? 1 : -1);
        }}
      >
        {reels.map((reel, index) => {
          const offset = ((index - front + 1 + reels.length) % reels.length) - 1;
          if (Math.abs(offset) > 1 && reels.length > 3) return null;
          const active = offset === 0;
          const slot =
            active
              ? SLOTS.center
              : offset === 1 || (reels.length === 2 && offset !== 0)
                ? SLOTS.right
                : SLOTS.left;
          const visibleSlot = Math.abs(offset) <= 1 ? slot : offset > 0 ? SLOTS.right : SLOTS.left;

          return (
            <div
            key={reel.id}
            className="relative col-start-1 row-start-1 w-48 max-w-[68vw] min-w-0 shrink-0 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:w-64 sm:max-w-none"
            style={{
              transform: `translateX(${visibleSlot.x}%) scale(${visibleSlot.scale})`,
              zIndex: visibleSlot.z,
              opacity: Math.abs(offset) > 1 ? 0 : visibleSlot.opacity,
              filter: `brightness(${visibleSlot.dim})`,
              pointerEvents: Math.abs(offset) > 1 ? "none" : "auto",
            }}
          >
            <div className="relative aspect-[9/16] w-full min-w-0 overflow-hidden rounded-3xl bg-charcoal shadow-lg">
              <iframe
                title={reel.title}
                src={embedSrc(reel.id, active)}
                className={`absolute inset-0 block h-full w-full border-0 ${active ? "" : "pointer-events-none"}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {!active ? (
              <button
                type="button"
                aria-label={`Play ${reel.title}`}
                className="absolute inset-0 z-40 cursor-pointer rounded-3xl"
                onClick={() => setFront(index)}
              />
            ) : null}
          </div>
          );
        })}
      </div>
    </div>
  </div>
</section>
  );
}