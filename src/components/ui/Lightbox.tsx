"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ImageAsset } from "@/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";
import { ChevronIcon, CloseIcon } from "@/components/icons";

type Props = {
  images: ImageAsset[];
  index: number | null;
  title?: string;
  onIndex: (i: number | null) => void;
};

/** Trình xem ảnh toàn màn hình: phím ←/→/Esc, vuốt trên mobile, dải thumbnail. */
export function Lightbox({ images, index, title, onIndex }: Props) {
  const lenis = useLenis();
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, go, onIndex, lenis]);

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
    },
    { dependencies: [open], scope: root },
  );

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo("[data-lb-img]", { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" });
      root.current?.querySelector(`[data-thumb="${index}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    },
    { dependencies: [index], scope: root },
  );

  if (!open || index === null) return null;
  const img = images[index];

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Xem ảnh"}
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex flex-col bg-ink/97 text-paper backdrop-blur-sm"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="font-display text-xl md:text-2xl">{title}</p>
        <div className="flex items-center gap-5">
          <span className="eyebrow text-[0.6rem] text-paper/60 tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => onIndex(null)} aria-label="Đóng" className="grid h-10 w-10 place-items-center rounded-full border border-paper/30 hover:bg-paper hover:text-ink">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onIndex(null)}>
        <div data-lb-img key={img.src} className="absolute inset-x-4 inset-y-2 md:inset-x-24">
          <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={85} className="object-contain" />
        </div>
        <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/30 hover:bg-paper hover:text-ink md:left-6 md:grid">
          <ChevronIcon className="h-5 w-5 rotate-180" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/30 hover:bg-paper hover:text-ink md:right-6 md:grid">
          <ChevronIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-4 md:justify-center md:px-8">
        {images.map((t, i) => (
          <button
            key={t.src}
            type="button"
            data-thumb={i}
            onClick={() => onIndex(i)}
            aria-label={`Ảnh ${i + 1}`}
            className={`relative h-16 w-12 shrink-0 overflow-hidden transition-all duration-300 md:h-20 md:w-14 ${i === index ? "opacity-100 ring-1 ring-paper ring-offset-2 ring-offset-ink" : "opacity-40 hover:opacity-80"}`}
          >
            <Image quality={85} src={t.src} alt="" fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
