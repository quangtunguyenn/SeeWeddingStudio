"use client";

import Image from "next/image";
import type { ProcessStep } from "@/types";
import { gsap, MQ } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { Sparkle } from "@/components/ui/Ornaments";

const stepImages = [
  "/images/concepts/sen-07.webp",
  "/images/dresses/ao-dai-hong-04.webp",
  "/images/concepts/garden-06.webp",
  "/images/dresses/vay-cape-ren-02.webp",
  "/images/concepts/classic-09.webp",
  "/images/concepts/red-09.webp",
];

export function Process({ steps }: { steps: ProcessStep[] }) {
  const ref = useReveal<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(el.querySelector("[data-line]"), { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: el.querySelector("[data-steps]"), start: "top 70%", end: "bottom 70%", scrub: true },
      });
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        const dir = step.dataset.side === "right" ? 1 : -1;
        const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: "top 78%", once: true } });
        tl.from(step.querySelector("[data-dot]"), { scale: 0, duration: 0.6, ease: "back.out(3)" })
          .from(step.querySelector("[data-tick]"), { scaleX: 0, duration: 0.6, ease: "expo.out" }, 0.1)
          .from(step.querySelector("[data-num]"), { yPercent: 100, autoAlpha: 0, duration: 1, ease: "expo.out" }, 0.1)
          .from(step.querySelectorAll("[data-copy]"), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.2)
          .from(step.querySelector("[data-photo]"), { x: 80 * dir, rotate: 8 * dir, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, 0.15);
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="quy-trinh" className="cv-auto speckle relative overflow-hidden bg-ink py-24 text-paper md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <h2>
            <span data-reveal="lines" className="font-display block text-5xl uppercase md:text-7xl">Quy trình</span>
            <span data-reveal="lines" data-delay="0.1" className="heading-bold block text-4xl md:text-6xl">cùng See</span>
          </h2>
          <p data-reveal="up" className="max-w-xs text-[0.95rem] leading-relaxed text-paper/60 md:text-right">
            Sáu bước rõ ràng — hai bạn luôn biết mình đang ở đâu trong hành trình.
          </p>
        </div>

        <ol data-steps className="relative mt-20 md:mt-28">
          {/* Trục dọc */}
          <span className="absolute bottom-0 left-[0.4rem] top-0 w-px bg-paper/10 md:left-1/2" aria-hidden="true" />
          <span data-line className="absolute bottom-0 left-[0.4rem] top-0 w-px origin-top bg-paper md:left-1/2" aria-hidden="true" />

          {steps.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={s.id}
                data-step
                data-side={right ? "right" : "left"}
                className="relative grid grid-cols-1 gap-6 pb-16 pl-10 last:pb-0 md:grid-cols-2 md:gap-20 md:pb-24 md:pl-0"
              >
                <span data-dot className="absolute left-0 top-3 h-3.5 w-3.5 rounded-full border border-paper bg-ink md:left-1/2 md:-translate-x-1/2" />
                <span
                  data-tick
                  className={`absolute top-[1.15rem] hidden h-px w-12 bg-paper/60 md:block ${right ? "left-1/2 origin-left" : "right-1/2 origin-right"}`}
                />

                <div className={`${right ? "md:order-2 md:pl-4" : "md:pr-4 md:text-right"}`}>
                  <div className="overflow-hidden">
                    <p data-num className="font-display text-6xl leading-none md:text-7xl">{s.index}</p>
                  </div>
                  <h3 data-copy className="mt-4 text-sm font-bold uppercase tracking-[0.2em]">{s.title}</h3>
                  <p data-copy className={`mt-3 max-w-sm text-[0.92rem] leading-relaxed text-paper/60 ${right ? "" : "md:ml-auto"}`}>
                    {s.description}
                  </p>
                </div>

                <div className={`${right ? "md:order-1 md:flex md:justify-end md:pr-4" : "md:pl-4"}`}>
                  <div
                    data-photo
                    className={`relative w-[70%] max-w-[300px] overflow-hidden ${i % 3 === 0 ? "aspect-[4/3] rounded-2xl" : i % 3 === 1 ? "aspect-[3/4] rounded-t-full" : "aspect-square rounded-[2rem]"}`}
                  >
                    <Image quality={85} src={stepImages[i % stepImages.length]} alt="" fill sizes="300px" className="object-cover" />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-16 flex justify-center">
          <Sparkle className="animate-twinkle h-8 w-8 text-taupe" />
        </div>
      </div>
    </section>
  );
}
