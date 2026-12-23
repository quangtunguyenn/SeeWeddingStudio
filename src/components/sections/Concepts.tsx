"use client";

import Image from "next/image";
import { useState } from "react";
import type { Concept } from "@/types";
import { gsap, MQ } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { rewindPinned } from "@/lib/scroll-control";
import { Lightbox } from "@/components/ui/Lightbox";
import { ArchLines, CurlyArrow, Sparkle } from "@/components/ui/Ornaments";
import { ArrowIcon } from "@/components/icons";

const toneStyle: Record<Concept["tone"], { bg: string; text: string; sub: string; line: string }> = {
  dark: { bg: "bg-ink", text: "text-paper", sub: "text-paper/65", line: "border-paper/25" },
  red: { bg: "bg-[#3b1416]", text: "text-paper", sub: "text-paper/70", line: "border-paper/25" },
  light: { bg: "bg-paper", text: "text-ink", sub: "text-mute", line: "border-line" },
  sage: { bg: "bg-[#e7e9e1]", text: "text-ink", sub: "text-ink/75", line: "border-ink/15" },
};

export function Concepts({ concepts }: { concepts: Concept[] }) {
  const [viewer, setViewer] = useState<{ concept: Concept; index: number } | null>(null);

  const ref = useReveal<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const track = el.querySelector<HTMLElement>("[data-track]");
      const pin = el.querySelector<HTMLElement>("[data-pin]");
      const bar = el.querySelector<HTMLElement>("[data-progress]");
      if (!track || !pin) return;
      const dist = () => track.scrollWidth - window.innerWidth;

      const scroll = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onEnterBack: rewindPinned,
          onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
        },
      });

      el.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        const cover = panel.querySelector("[data-cover]");
        const words = panel.querySelectorAll("[data-panel-text]");
        if (cover)
          gsap.fromTo(cover, { xPercent: -8, scale: 1.15, transformOrigin: "50% 0%" }, {
            xPercent: 8, scale: 1.15, ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
          });
        gsap.from(words, {
          y: 60, autoAlpha: 0, stagger: 0.08, duration: 1, ease: "expo.out",
          scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left 65%", toggleActions: "play none none reverse" },
        });
        gsap.from(panel.querySelectorAll("[data-thumb-card]"), {
          y: 120, rotate: (i: number) => (i % 2 ? 12 : -12), autoAlpha: 0, stagger: 0.1, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left 55%", toggleActions: "play none none reverse" },
        });
      });
    });
    return () => mm.revert();
  }, { eager: true });

  return (
    <section ref={ref} id="concept" className="relative bg-ink">
      <div data-pin className="relative overflow-hidden lg:h-svh">
        <div data-track className="flex flex-col lg:h-full lg:w-max lg:flex-row">
          {/* Panel mở đầu */}
          <div className="speckle relative flex shrink-0 flex-col justify-center px-6 py-24 text-paper md:px-16 lg:h-full lg:w-[44vw] lg:py-0">
            <p data-reveal="up" className="eyebrow text-taupe">Bộ sưu tập</p>
            <h2 className="mt-6">
              <span data-reveal="lines" className="font-display block text-6xl uppercase md:text-8xl">Concept</span>
              <span data-reveal="lines" className="heading-bold block text-4xl md:text-6xl">ảnh cưới</span>
            </h2>
            <p data-reveal="up" className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-paper/65">
              Bốn câu chuyện, bốn sắc thái — từ cổ điển sang trọng đến áo dài hoài niệm. Chọn concept hợp với cá tính của
              hai bạn, See lo phần còn lại.
            </p>
            <div data-reveal="up" className="mt-10 hidden items-center gap-4 lg:flex">
              <CurlyArrow className="h-14 w-20 rotate-[-10deg] text-paper/60" />
              <span className="eyebrow text-[0.6rem] text-paper/60">Cuộn để xem</span>
            </div>
            <ArchLines className="absolute bottom-0 right-10 hidden h-48 w-32 text-paper/15 lg:block" />
          </div>

          {concepts.map((c, i) => {
            const t = toneStyle[c.tone];
            return (
              <article
                key={c.id}
                data-panel
                className={`relative flex shrink-0 flex-col gap-10 overflow-hidden px-6 py-20 md:px-12 lg:flex-row lg:items-center lg:gap-14 lg:px-16 lg:h-full lg:w-[92vw] lg:py-0 xl:w-[84vw] ${t.bg} ${t.text}`}
              >
                {/* Ảnh bìa */}
                <button
                  type="button"
                  onClick={() => setViewer({ concept: c, index: 0 })}
                  className="group relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-t-full sm:w-[70%] lg:aspect-auto lg:h-[78vh] lg:max-h-[760px] lg:w-[34vw]"
                  aria-label={`Xem bộ ảnh concept ${c.name} ${c.nameAccent}`}
                >
                  <div data-cover className="absolute inset-0">
                    <Image quality={85} src={c.cover.src} alt={c.cover.alt} fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                  </div>
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-black/60 to-transparent pb-6 pt-16 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-paper opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100">
                    Xem bộ ảnh ({c.gallery.length})
                  </span>
                </button>

                {/* Nội dung */}
                <div className="relative flex-1">
                  <p data-panel-text className={`eyebrow ${t.sub}`}>
                    {String(i + 1).padStart(2, "0")} / {String(concepts.length).padStart(2, "0")} — {c.mood}
                  </p>
                  <h3 data-panel-text className="mt-5">
                    <span className="font-display block text-6xl md:text-8xl">{c.name}</span>
                    <span className="heading-bold block text-5xl md:text-7xl">{c.nameAccent}</span>
                  </h3>
                  <p data-panel-text className={`mt-6 max-w-md text-[0.95rem] leading-relaxed ${t.sub}`}>
                    {c.description}
                  </p>
                  <ul data-panel-text className="mt-6 flex flex-wrap gap-2">
                    {c.tags.map((tag) => (
                      <li key={tag} className={`rounded-full border px-3 py-1 text-[0.62rem] uppercase tracking-[0.15em] ${t.line}`}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <button
                    data-panel-text
                    type="button"
                    onClick={() => setViewer({ concept: c, index: 0 })}
                    className={`group mt-8 inline-flex items-center gap-3 border-b pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${t.line}`}
                  >
                    Xem trọn bộ ảnh
                    <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </button>

                  {/* Thumbnails xếp lệch kiểu polaroid */}
                  <div className="mt-10 flex gap-3 lg:mt-8">
                    {c.gallery.slice(1, 4).map((g, k) => (
                      <button
                        key={g.src}
                        type="button"
                        data-thumb-card
                        onClick={() => setViewer({ concept: c, index: k + 1 })}
                        className={`relative w-[30%] max-w-[150px] shrink-0 bg-paper p-1.5 pb-5 shadow-xl transition-transform duration-500 hover:-translate-y-2 lg:w-[7.5vw] lg:max-w-[120px] ${k === 1 ? "lg:-translate-y-3" : ""} ${k % 2 ? "rotate-3" : "-rotate-3"}`}
                        aria-label={`Xem ảnh ${k + 2} concept ${c.name} ${c.nameAccent}`}
                      >
                        <span className="relative block aspect-[3/4] overflow-hidden">
                          <Image quality={85} src={g.src} alt="" fill sizes="150px" className="object-cover" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <Sparkle className="animate-twinkle absolute right-8 top-10 h-8 w-8 text-taupe lg:right-14 lg:top-14" />
                <span className="font-display pointer-events-none absolute -bottom-10 right-4 hidden select-none text-[22vw] leading-none opacity-[0.05] lg:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </article>
            );
          })}
        </div>

        {/* Thanh tiến trình */}
        <div className="pointer-events-none absolute bottom-8 left-16 right-16 hidden h-px bg-paper/15 mix-blend-difference lg:block">
          <div data-progress className="h-full origin-left scale-x-0 bg-paper" />
        </div>
      </div>

      <Lightbox
        images={viewer?.concept.gallery ?? []}
        index={viewer?.index ?? null}
        title={viewer ? `Concept ${viewer.concept.name} ${viewer.concept.nameAccent}` : undefined}
        onIndex={(i) => setViewer((v) => (v && i !== null ? { ...v, index: i } : null))}
      />
    </section>
  );
}
