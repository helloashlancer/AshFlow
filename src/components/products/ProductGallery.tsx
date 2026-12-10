"use client";
import { useRef, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const go = (i: number) => {
    setZoom(false);
    setIndex((i + count) % count);
  };

  function track(e: React.MouseEvent) {
    if (!zoom || !imgRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    imgRef.current.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      <div
        className="relative aspect-[4/5] flex-1 overflow-hidden bg-stone outline-offset-4"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${name} gallery`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || zoom) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div
          className={`absolute inset-0 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onPointerMove={track}
          onClick={(e) => {
            track(e);
            setZoom((z) => !z);
          }}
        >
          <div ref={imgRef} className="absolute inset-0 transition-transform duration-500 ease-[var(--ease)]" style={{ transform: zoom ? "scale(2.2)" : "scale(1)" }}>
            <SafeImage
              key={images[index]}
              src={images[index]}
              alt={`${name} — view ${index + 1} of ${count}`}
              fill
              priority={index === 0}
              quality={75}
              sizes="(min-width:1024px) 52vw, 100vw"
              className="anim-fade object-cover"
            />
          </div>
        </div>
        {count > 1 && (
          <>
            <button aria-label="Previous image" onClick={() => go(index - 1)} className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/85 text-lg backdrop-blur-sm transition hover:bg-ivory">
              ←
            </button>
            <button aria-label="Next image" onClick={() => go(index + 1)} className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/85 text-lg backdrop-blur-sm transition hover:bg-ivory">
              →
            </button>
          </>
        )}
        <button onClick={() => setZoom((z) => !z)} aria-pressed={zoom} className="eyebrow absolute bottom-3 left-3 min-h-11 bg-ivory/85 px-3 text-[10px] backdrop-blur-sm">
          {zoom ? "Zoom out" : "Zoom"}
        </button>
        <p className="eyebrow absolute right-3 bottom-3 bg-ivory/85 px-3 py-3 text-[10px] tabular-nums backdrop-blur-sm" aria-live="polite">
          {index + 1} / {count}
        </p>
      </div>
      {count > 1 && (
        <ul className="flex gap-2 lg:w-20 lg:flex-col" aria-label="Thumbnails">
          {images.map((src, i) => (
            <li key={src} className="w-16 lg:w-full">
              <button
                onClick={() => go(i)}
                aria-label={`Show view ${i + 1}`}
                aria-current={i === index}
                className={`relative block aspect-[4/5] w-full overflow-hidden bg-stone transition-opacity ${i === index ? "ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100"}`}
              >
                <SafeImage src={src} alt="" fill sizes="80px" quality={60} className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
