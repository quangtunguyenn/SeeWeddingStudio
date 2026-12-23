"use client";

import Image from "next/image";
import type { ImageAsset } from "@/types";
import { gsap, MQ } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { site } from "@/data/site";
import { FacebookIcon } from "@/components/icons";
import { CurlyArrow, WaveDivider } from "@/components/ui/Ornaments";

/** Hai dải ảnh trượt ngược chiều theo cuộn — kiểu cuộn phim. */
export function Moments({ images }: { images: ImageAsset[] }) {
  const ref = useReveal<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      el.querySelectorAll<HTMLElement>("[data-strip]").forEach((strip, i) => {
        gsap.fromTo(strip, { xPercent: i ? -28 : 0 }, {
          xPercent: i ? 0 : -28, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
    });
    return () => mm.revert();
  });

  const half = Math.ceil(images.length / 2);
  const rows = [images.slice(0, half), images.slice(half)];

  return (
    <section ref={ref} aria-label="Khoảnh khắc" className="cv-auto relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto mb-14 flex max-w-6xl flex-col items-center px-6 text-center md:mb-20">
        <p data-reveal="up" className="eyebrow text-taupe">Khoảnh khắc</p>
        <h2 className="mt-5">
          <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">Những câu chuyện</span>
          <span data-reveal="lines" className="heading-bold block text-3xl md:text-5xl">được kể bằng ánh sáng</span>
        </h2>
        <a
          data-reveal="up"
          href={site.facebook}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-3 rounded-full border border-ink/25 px-5 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] transition-colors hover:bg-ink hover:text-paper"
        >
          <FacebookIcon className="h-4 w-4" /> Xem thêm trên Facebook
        </a>
      </div>

      <div className="relative -rotate-2 space-y-3 md:space-y-5">
        {rows.map((row, r) => (
          <div key={r} data-strip className="flex w-max gap-3 bg-ink px-3 py-3 md:gap-5 md:px-5 md:py-5">
            {[...row, ...row].map((img, i) => (
              <div key={`${img.src}-${i}`} className={`relative h-48 w-36 shrink-0 overflow-hidden md:h-80 md:w-60 ${i % 3 === 1 ? "rounded-t-full" : "rounded-xl"}`}>
                <Image quality={85} src={img.src} alt={i < row.length ? img.alt : ""} fill sizes="240px" className="object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <CurlyArrow className="absolute bottom-6 right-[10%] hidden h-16 w-24 rotate-180 text-ink/40 md:block" />
      <WaveDivider className="absolute inset-x-0 -bottom-px h-10 w-full text-paper md:h-16" />
    </section>
  );
}
